export type MessageRole = "user" | "assistant";

export type FeedbackType = "helpful" | "not_helpful" | null;

export interface SourceReference {
  id: string;
  title: string;
  category: string;
  pageNumber?: number;
  url: string;
  snippet?: string;
}

export interface ChatMessage {
  id: string;
  role: MessageRole;
  content: string;
  createdAt: string;
  sources?: SourceReference[];
  isDemo?: boolean;
  feedback?: FeedbackType;
  error?: string;
}

export interface Conversation {
  id: string;
  title: string;
  topic?: string;
  createdAt: string;
  updatedAt: string;
  messages: ChatMessage[];
}

export interface SuggestedTopic {
  id: string;
  label: string;
  prompt: string;
  iconName:
    | "GraduationCap"
    | "BookOpen"
    | "IndianRupee"
    | "Award"
    | "Briefcase"
    | "Building2"
    | "CalendarDays";
}

export interface SuggestionCardItem {
  id: string;
  title: string;
  question: string;
  category: string;
  iconName: "GraduationCap" | "BookOpen" | "Award" | "Building2";
}

/**
 * Request payload designed for future FastAPI + Supabase pgvector RAG backend.
 */
export interface ChatQueryRequest {
  query: string;
  conversationId: string;
  history?: Array<{
    role: MessageRole;
    content: string;
  }>;
}

/**
 * Response payload designed for future FastAPI + Supabase pgvector RAG backend.
 */
export interface ChatQueryResponse {
  answer: string;
  sources: SourceReference[];
  isDemo: boolean;
  model?: string;
  latencyMs?: number;
}
