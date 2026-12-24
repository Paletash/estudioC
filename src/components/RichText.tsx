import React from "react";
import { RichBlock } from "@/types/platform";

interface InlineRichTextProps {
  text: string;
}

const INLINE_TOKEN_REGEX =
  /(\*\*[^*]+\*\*|\*[^*\n]+\*|`[^`]+`|https?:\/\/[^\s)>\]]+)/g;

export function InlineRichText({ text }: InlineRichTextProps) {
  const parts: React.ReactNode[] = [];
  let lastIndex = 0;
  let match: RegExpExecArray | null;
  const regex = new RegExp(INLINE_TOKEN_REGEX.source, "g");

  while ((match = regex.exec(text)) !== null) {
    if (match.index > lastIndex) {
      parts.push(text.slice(lastIndex, match.index));
    }

    const token = match[0];
    const key = `${match.index}-${token.slice(0, 12)}`;

    if (token.startsWith("**") && token.endsWith("**")) {
      parts.push(
        <strong key={key} className="font-semibold text-ink">
          <InlineRichText text={token.slice(2, -2)} />
        </strong>
      );
    } else if (token.startsWith("*") && token.endsWith("*")) {
      parts.push(
        <em key={key} className="italic">
          <InlineRichText text={token.slice(1, -1)} />
        </em>
      );
    } else if (token.startsWith("`") && token.endsWith("`")) {
      parts.push(
        <code
          key={key}
          className="rounded bg-subtle px-1.5 py-0.5 font-mono text-[0.85em] text-ink"
        >
          {token.slice(1, -1)}
        </code>
      );
    } else if (token.startsWith("http://") || token.startsWith("https://")) {
      const cleanUrl = token.replace(/[.,;:'"]+$/, "");
      const trailing = token.slice(cleanUrl.length);
      parts.push(
        <React.Fragment key={key}>
          <a
            href={cleanUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-accent underline decoration-accent/40 underline-offset-2 hover:text-accent-hover break-all"
          >
            {cleanUrl}
          </a>
          {trailing}
        </React.Fragment>
      );
    } else {
      parts.push(token);
    }

    lastIndex = regex.lastIndex;
  }

  if (lastIndex < text.length) {
    parts.push(text.slice(lastIndex));
  }

  return <>{parts}</>;
}

interface RichBlocksProps {
  blocks: RichBlock[];
}

export function RichBlocks({ blocks }: RichBlocksProps) {
  return (
    <div className="space-y-4">
      {blocks.map((block, index) => {
        if (block.type === "subheading") {
          return (
            <h3
              key={index}
              className="pt-3 font-serif text-lg sm:text-xl font-semibold text-ink"
            >
              <InlineRichText text={block.text} />
            </h3>
          );
        }

        if (block.type === "paragraph") {
          return (
            <p key={index} className="text-sm text-ink leading-relaxed">
              <InlineRichText text={block.text} />
            </p>
          );
        }

        if (block.type === "quote") {
          return (
            <blockquote
              key={index}
              className="border-l-2 border-accent pl-4 py-1 text-sm italic text-ink bg-surface/60 rounded-r-lg"
            >
              <InlineRichText text={block.text} />
            </blockquote>
          );
        }

        if (block.type === "code") {
          return (
            <pre
              key={index}
              className="overflow-x-auto rounded-lg border border-border-subtle bg-paper p-3.5 font-mono text-xs leading-relaxed text-ink whitespace-pre-wrap"
            >
              {block.content}
            </pre>
          );
        }

        if (block.type === "list") {
          const ListTag = block.ordered ? "ol" : "ul";
          return (
            <ListTag
              key={index}
              className={`space-y-2 pl-5 text-sm text-ink leading-relaxed ${
                block.ordered ? "list-decimal" : "list-disc"
              }`}
            >
              {block.items.map((item, itemIdx) => (
                <li key={itemIdx}>
                  <InlineRichText text={item} />
                </li>
              ))}
            </ListTag>
          );
        }

        if (block.type === "table") {
          return (
            <div
              key={index}
              className="overflow-x-auto rounded-xl border border-border-subtle bg-surface"
            >
              <table className="w-full min-w-[520px] border-collapse text-left text-xs sm:text-sm">
                <thead>
                  <tr className="border-b border-border-subtle bg-paper">
                    {block.headers.map((header, hIdx) => (
                      <th
                        key={hIdx}
                        scope="col"
                        className="px-4 py-3 font-semibold text-ink"
                      >
                        <InlineRichText text={header} />
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-border-subtle">
                  {block.rows.map((row, rIdx) => (
                    <tr key={rIdx} className="align-top">
                      {row.map((cell, cIdx) => (
                        <td key={cIdx} className="px-4 py-3 text-ink-muted leading-relaxed">
                          <InlineRichText text={cell} />
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          );
        }

        return null;
      })}
    </div>
  );
}
