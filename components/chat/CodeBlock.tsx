"use client";

import { useState } from "react";
import { Check, Copy, ExternalLink } from "lucide-react";
import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";
import { vscDarkPlus } from "react-syntax-highlighter/dist/esm/styles/prism";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils/cn";

interface CodeBlockProps {
  language: string;
  children: string;
}

export function CodeBlock({ language, children }: CodeBlockProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    await navigator.clipboard.writeText(children);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="relative my-2 rounded-lg overflow-hidden border border-white/10 max-w-full">
      <div className="flex items-center justify-between px-4 py-2 bg-white/5 border-b border-white/10 max-w-full">
        <span className="text-xs text-muted-foreground font-mono lowercase truncate">
          {language || "code"}
        </span>
        <Button
          variant="ghost"
          size="sm"
          onClick={handleCopy}
          className="h-8 px-2 hover:bg-white/10 flex-shrink-0"
        >
          {copied ? (
            <Check className="h-4 w-4 text-green-500" />
          ) : (
            <Copy className="h-4 w-4" />
          )}
          <span className="ml-2 text-xs whitespace-nowrap">{copied ? "Copied!" : "Copy"}</span>
        </Button>
      </div>
      <SyntaxHighlighter
        language={language || "text"}
        style={vscDarkPlus}
        customStyle={{
          margin: 0,
          padding: "1rem",
          fontSize: "0.875rem",
          background: "#0d0d0d",
          borderRadius: "0",
        }}
        wrapLines
        showLineNumbers
        lineProps={{
          style: {
            display: "block",
            wordBreak: "break-all",
            whiteSpace: "pre-wrap",
          },
        }}
        codeTagProps={{
          style: {
            wordBreak: "break-all",
            whiteSpace: "pre-wrap",
          },
        }}
      >
        {children}
      </SyntaxHighlighter>
    </div>
  );
}

interface MarkdownContentProps {
  content: string;
}

export function MarkdownContent({ content }: MarkdownContentProps) {
  // Simple markdown-like parsing for code blocks
  const parts = content.split(/(```[\s\S]*?```)/g);

  // URL regex pattern
  const urlPattern = /(https?:\/\/[^\s<]+[^<.,:;"')\]\s])/g;

  return (
    <div className="prose prose-invert prose-sm max-w-none leading-relaxed">
      {parts.map((part, index) => {
        if (part.startsWith("```") && part.endsWith("```")) {
          const lines = part.slice(3, -3).split("\n");
          const language = lines[0]?.trim() || "";
          const code = lines.slice(1).join("\n");
          // Remove trailing newline from code
          const trimmedCode = code.replace(/\n+$/, "");
          return <CodeBlock key={index} language={language}>{trimmedCode}</CodeBlock>;
        }
        
        // Handle inline code
        const inlineParts = part.split(/(`[^`]+`)/g);
        return (
          <span key={index}>
            {inlineParts.map((inlinePart, i) => {
              if (inlinePart.startsWith("`") && inlinePart.endsWith("`")) {
                return (
                  <code
                    key={i}
                    className="px-1.5 py-0.5 bg-white/10 rounded text-sm font-mono text-primary"
                  >
                    {inlinePart.slice(1, -1)}
                  </code>
                );
              }
              // Handle URLs with target="_blank"
              const urlParts = inlinePart.split(urlPattern);
              return (
                <span key={i}>
                  {urlParts.map((urlPart, j) => {
                    if (urlPattern.test(urlPart)) {
                      return (
                        <a
                          key={j}
                          href={urlPart}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-primary hover:text-primary/80 underline inline-flex items-center gap-1"
                        >
                          {urlPart}
                          <ExternalLink className="w-3 h-3" />
                        </a>
                      );
                    }
                    // Handle bold text
                    const boldParts = urlPart.split(/(\*\*[^*]+\*\*)/g);
                    return (
                      <span key={j}>
                        {boldParts.map((boldPart, k) => {
                          if (boldPart.startsWith("**") && boldPart.endsWith("**")) {
                            return (
                              <strong key={k}>{boldPart.slice(2, -2)}</strong>
                            );
                          }
                          // Handle line breaks - display normally, growing downward
                          return boldPart.split("\n").map((line, l, arr) => (
                            <span key={l}>
                              {line}
                              {l < arr.length - 1 && <br />}
                            </span>
                          ));
                        })}
                      </span>
                    );
                  })}
                </span>
              );
            })}
          </span>
        );
      })}
    </div>
  );
}
