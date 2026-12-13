import React from "react";

interface MarkdownContentProps {
  content: string;
}

/**
 * Renders inline markdown tokens (links, bold, italic, inline code) safely as React nodes.
 */
function renderInline(text: string): React.ReactNode[] {
  const tokenRegex =
    /(\[[^\]]+\]\([^)]+\)|\*\*[^*]+\*\*|\*[^*]+\*|`[^`]+`)/g;
  const parts = text.split(tokenRegex);

  return parts.map((part, index) => {
    if (!part) return null;

    // Markdown link: [label](url)
    const linkMatch = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    if (linkMatch) {
      const [, label, href] = linkMatch;
      const isSafeUrl =
        href.startsWith("https://") ||
        href.startsWith("http://") ||
        href.startsWith("#");
      if (isSafeUrl) {
        return (
          <a
            key={index}
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-[#0F2942] underline decoration-orange-400/70 underline-offset-2 hover:text-orange-700 transition-colors"
          >
            {label}
          </a>
        );
      }
      return <span key={index}>{label}</span>;
    }

    // Bold: **text**
    if (part.startsWith("**") && part.endsWith("**") && part.length > 4) {
      return (
        <strong key={index} className="font-semibold text-slate-900">
          {part.slice(2, -2)}
        </strong>
      );
    }

    // Italic: *text*
    if (part.startsWith("*") && part.endsWith("*") && part.length > 2) {
      return (
        <em key={index} className="italic text-slate-700">
          {part.slice(1, -1)}
        </em>
      );
    }

    // Inline code: `code`
    if (part.startsWith("`") && part.endsWith("`") && part.length > 2) {
      return (
        <code
          key={index}
          className="rounded bg-slate-100 px-1.5 py-0.5 font-mono text-[0.85em] text-[#0F2942]"
        >
          {part.slice(1, -1)}
        </code>
      );
    }

    return <React.Fragment key={index}>{part}</React.Fragment>;
  });
}

export function MarkdownContent({ content }: MarkdownContentProps) {
  const lines = content.split("\n");
  const blocks: React.ReactNode[] = [];
  let i = 0;

  while (i < lines.length) {
    const line = lines[i];
    const trimmed = line.trim();

    if (!trimmed) {
      i++;
      continue;
    }

    // Blockquote
    if (trimmed.startsWith(">")) {
      const quoteLines: string[] = [];
      while (i < lines.length && lines[i].trim().startsWith(">")) {
        quoteLines.push(lines[i].trim().replace(/^>\s?/, ""));
        i++;
      }
      blocks.push(
        <blockquote
          key={`bq-${i}`}
          className="my-2.5 rounded-lg border-l-3 border-orange-500 bg-orange-50/70 px-3.5 py-2.5 text-xs leading-relaxed text-slate-700"
        >
          {renderInline(quoteLines.join(" "))}
        </blockquote>
      );
      continue;
    }

    // Headings
    if (trimmed.startsWith("### ")) {
      blocks.push(
        <h3
          key={`h3-${i}`}
          className="mt-3.5 mb-1.5 text-sm font-semibold tracking-tight text-[#0F2942]"
        >
          {renderInline(trimmed.slice(4))}
        </h3>
      );
      i++;
      continue;
    }

    if (trimmed.startsWith("## ")) {
      blocks.push(
        <h2
          key={`h2-${i}`}
          className="mt-4 mb-2 text-base font-semibold tracking-tight text-[#0F2942]"
        >
          {renderInline(trimmed.slice(3))}
        </h2>
      );
      i++;
      continue;
    }

    if (trimmed.startsWith("# ")) {
      blocks.push(
        <h1
          key={`h1-${i}`}
          className="mt-4 mb-2 text-lg font-bold tracking-tight text-[#0F2942]"
        >
          {renderInline(trimmed.slice(2))}
        </h1>
      );
      i++;
      continue;
    }

    // Unordered list
    if (/^[-*]\s+/.test(trimmed)) {
      const items: string[] = [];
      while (i < lines.length && /^\s*[-*]\s+/.test(lines[i])) {
        items.push(lines[i].trim().replace(/^[-*]\s+/, ""));
        i++;
      }
      blocks.push(
        <ul
          key={`ul-${i}`}
          className="my-2 space-y-1.5 pl-5 list-disc marker:text-orange-500 text-sm leading-relaxed text-slate-700"
        >
          {items.map((item, idx) => (
            <li key={idx}>{renderInline(item)}</li>
          ))}
        </ul>
      );
      continue;
    }

    // Ordered list (with optional indented sub-bullets)
    if (/^\d+\.\s+/.test(trimmed)) {
      const items: Array<{ main: string; subItems: string[] }> = [];
      while (i < lines.length && /^\d+\.\s+/.test(lines[i].trim())) {
        const main = lines[i].trim().replace(/^\d+\.\s+/, "");
        const subItems: string[] = [];
        i++;
        while (
          i < lines.length &&
          /^\s+[-*]\s+/.test(lines[i])
        ) {
          subItems.push(lines[i].trim().replace(/^[-*]\s+/, ""));
          i++;
        }
        items.push({ main, subItems });
      }
      blocks.push(
        <ol
          key={`ol-${i}`}
          className="my-2 space-y-2 pl-5 list-decimal marker:font-semibold marker:text-[#0F2942] text-sm leading-relaxed text-slate-700"
        >
          {items.map((item, idx) => (
            <li key={idx}>
              <div>{renderInline(item.main)}</div>
              {item.subItems.length > 0 && (
                <ul className="mt-1 space-y-1 pl-4 list-disc marker:text-slate-400 text-sm text-slate-600">
                  {item.subItems.map((sub, subIdx) => (
                    <li key={subIdx}>{renderInline(sub)}</li>
                  ))}
                </ul>
              )}
            </li>
          ))}
        </ol>
      );
      continue;
    }

    // Paragraph
    const paraLines: string[] = [];
    while (
      i < lines.length &&
      lines[i].trim() !== "" &&
      !/^(#{1,3}\s|[-*]\s|\d+\.\s|>)/.test(lines[i].trim())
    ) {
      paraLines.push(lines[i].trim());
      i++;
    }
    blocks.push(
      <p
        key={`p-${i}`}
        className="my-2 text-sm leading-relaxed text-slate-700"
      >
        {renderInline(paraLines.join(" "))}
      </p>
    );
  }

  return <div className="space-y-1">{blocks}</div>;
}
