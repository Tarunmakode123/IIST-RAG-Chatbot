"use client";

import { useEffect, useRef, useState } from "react";
import { INITIAL_MOCK_CONVERSATIONS } from "@/data/mockResponses";
import {
  askCampusAssistant,
  deriveConversationTitle,
} from "@/services/chatService";
import {
  ChatMessage as ChatMessageType,
  Conversation,
  FeedbackType,
  SuggestedTopic,
} from "@/types/chat";
import { Sidebar } from "@/components/layout/Sidebar";
import { ChatHeader } from "@/components/layout/ChatHeader";
import { AboutModal } from "@/components/layout/AboutModal";
import { WelcomeScreen } from "@/components/chat/WelcomeScreen";
import { ChatMessage } from "@/components/chat/ChatMessage";
import { TypingIndicator } from "@/components/chat/TypingIndicator";
import { ErrorState } from "@/components/chat/ErrorState";
import { ChatInput } from "@/components/chat/ChatInput";

export default function HomePage() {
  const [conversations, setConversations] = useState<Conversation[]>(
    INITIAL_MOCK_CONVERSATIONS
  );
  const [activeConversationId, setActiveConversationId] = useState<
    string | null
  >(null);
  const [inputValue, setInputValue] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [lastFailedPrompt, setLastFailedPrompt] = useState<string | null>(null);

  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isAboutOpen, setIsAboutOpen] = useState(false);

  const messagesEndRef = useRef<HTMLDivElement>(null);

  const activeConversation =
    conversations.find((c) => c.id === activeConversationId) ?? null;
  const messages = activeConversation?.messages ?? [];

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages.length, isLoading, errorMessage]);

  const sendQuery = async (
    rawQuery: string,
    options?: { startFresh?: boolean; topicLabel?: string }
  ) => {
    const query = rawQuery.trim();
    if (!query || isLoading) return;

    setErrorMessage(null);
    setLastFailedPrompt(null);

    const now = new Date().toISOString();
    const userMessage: ChatMessageType = {
      id: `msg-u-${Date.now()}`,
      role: "user",
      content: query,
      createdAt: now,
    };

    let targetConversationId = options?.startFresh ? null : activeConversationId;

    if (!targetConversationId) {
      const newConvId = `conv-${Date.now()}`;
      const newConversation: Conversation = {
        id: newConvId,
        title: deriveConversationTitle(query),
        topic: options?.topicLabel,
        createdAt: now,
        updatedAt: now,
        messages: [userMessage],
      };
      setConversations((prev) => [newConversation, ...prev]);
      setActiveConversationId(newConvId);
      targetConversationId = newConvId;
    } else {
      setConversations((prev) =>
        prev.map((conv) =>
          conv.id === targetConversationId
            ? {
                ...conv,
                updatedAt: now,
                messages: [...conv.messages, userMessage],
              }
            : conv
        )
      );
    }

    if (!options?.startFresh) {
      setInputValue("");
    }
    setIsLoading(true);

    try {
      const existingHistory =
        conversations
          .find((c) => c.id === targetConversationId)
          ?.messages.map((m) => ({ role: m.role, content: m.content })) ?? [];

      const response = await askCampusAssistant({
        query,
        conversationId: targetConversationId,
        history: existingHistory,
      });

      const assistantMessage: ChatMessageType = {
        id: `msg-a-${Date.now()}`,
        role: "assistant",
        content: response.answer,
        sources: response.sources,
        isDemo: response.isDemo,
        createdAt: new Date().toISOString(),
        feedback: null,
      };

      setConversations((prev) =>
        prev.map((conv) =>
          conv.id === targetConversationId
            ? {
                ...conv,
                updatedAt: assistantMessage.createdAt,
                messages: [...conv.messages, assistantMessage],
              }
            : conv
        )
      );
    } catch (err) {
      const fallbackMsg =
        err instanceof Error
          ? err.message
          : "An unexpected error occurred while generating a response.";
      setErrorMessage(fallbackMsg);
      setLastFailedPrompt(query);
    } finally {
      setIsLoading(false);
    }
  };

  const handleNewChat = () => {
    setActiveConversationId(null);
    setErrorMessage(null);
    setLastFailedPrompt(null);
    setInputValue("");
  };

  const handleClearConversation = () => {
    if (!activeConversationId) return;
    setConversations((prev) =>
      prev.filter((conv) => conv.id !== activeConversationId)
    );
    setActiveConversationId(null);
    setErrorMessage(null);
    setLastFailedPrompt(null);
  };

  const handleSelectConversation = (id: string) => {
    setActiveConversationId(id);
    setErrorMessage(null);
    setLastFailedPrompt(null);
  };

  const handleSelectTopic = (topic: SuggestedTopic) => {
    void sendQuery(topic.prompt, {
      startFresh: true,
      topicLabel: topic.label,
    });
  };

  const handleFeedback = (messageId: string, feedback: FeedbackType) => {
    if (!activeConversationId) return;
    setConversations((prev) =>
      prev.map((conv) =>
        conv.id === activeConversationId
          ? {
              ...conv,
              messages: conv.messages.map((msg) =>
                msg.id === messageId ? { ...msg, feedback } : msg
              ),
            }
          : conv
      )
    );
  };

  const handleRetry = () => {
    if (!lastFailedPrompt) return;
    void sendQuery(lastFailedPrompt);
  };

  return (
    <div className="flex h-dvh w-full overflow-hidden bg-slate-50 text-slate-900">
      <Sidebar
        conversations={conversations}
        activeConversationId={activeConversationId}
        isCollapsed={isSidebarCollapsed}
        isMobileOpen={isMobileMenuOpen}
        onToggleCollapse={() => setIsSidebarCollapsed((prev) => !prev)}
        onCloseMobile={() => setIsMobileMenuOpen(false)}
        onNewChat={handleNewChat}
        onSelectConversation={handleSelectConversation}
        onSelectTopic={handleSelectTopic}
        onOpenAbout={() => setIsAboutOpen(true)}
      />

      <div className="flex min-w-0 flex-1 flex-col">
        <ChatHeader
          isSidebarCollapsed={isSidebarCollapsed}
          onExpandSidebar={() => setIsSidebarCollapsed(false)}
          onOpenMobileMenu={() => setIsMobileMenuOpen(true)}
          onClearConversation={handleClearConversation}
          hasMessages={messages.length > 0}
        />

        <main className="min-h-0 flex-1 overflow-y-auto">
          {messages.length === 0 ? (
            <div className="flex min-h-full items-center justify-center">
              <WelcomeScreen
                onSelectSuggestion={(question) => void sendQuery(question)}
              />
            </div>
          ) : (
            <div className="mx-auto w-full max-w-3xl space-y-5 px-3 py-6 sm:px-6">
              {messages.map((message) => (
                <ChatMessage
                  key={message.id}
                  message={message}
                  onFeedback={handleFeedback}
                />
              ))}

              {isLoading && <TypingIndicator />}

              {errorMessage && (
                <ErrorState message={errorMessage} onRetry={handleRetry} />
              )}

              <div ref={messagesEndRef} />
            </div>
          )}
        </main>

        <ChatInput
          value={inputValue}
          onChange={setInputValue}
          onSend={() => void sendQuery(inputValue)}
          isLoading={isLoading}
        />
      </div>

      <AboutModal
        isOpen={isAboutOpen}
        onClose={() => setIsAboutOpen(false)}
        onAskAboutIIST={() =>
          void sendQuery("Tell me about IIST Indore", {
            startFresh: true,
            topicLabel: "About IIST",
          })
        }
      />
    </div>
  );
}
