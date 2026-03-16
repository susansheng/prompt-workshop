"use client";

import { Prompt } from "@/types/database";
import { Copy, Check } from "lucide-react";
import { useState } from "react";

interface Props {
  prompt: Prompt;
  onClick: () => void;
}

export default function PromptCard({ prompt, onClick }: Props) {
  const [copied, setCopied] = useState(false);

  const handleCopy = (e: React.MouseEvent) => {
    e.stopPropagation();
    navigator.clipboard.writeText(prompt.prompt_text);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  return (
    <div
      onClick={onClick}
      className="group cursor-pointer rounded-xl border border-border bg-card transition-all hover:border-border-hover hover:bg-card-hover"
    >
      {/* 效果图 */}
      {prompt.image_urls.length > 0 && (
        <div className="relative aspect-[4/3] overflow-hidden rounded-t-xl">
          <img
            src={prompt.image_urls[0]}
            alt={prompt.title}
            className="h-full w-full object-cover transition-transform group-hover:scale-105"
          />
          {prompt.image_urls.length > 1 && (
            <span className="absolute bottom-2 right-2 rounded-md bg-black/60 px-2 py-0.5 text-xs text-white">
              +{prompt.image_urls.length - 1}
            </span>
          )}
        </div>
      )}

      <div className="p-4">
        {/* 标题 */}
        <h3 className="mb-2 text-sm font-medium text-foreground line-clamp-1">
          {prompt.title}
        </h3>

        {/* 提示词预览 */}
        <p className="mb-3 text-xs text-muted line-clamp-2 font-mono">
          {prompt.prompt_text}
        </p>

        {/* 底部信息 */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="rounded-md bg-accent/10 px-2 py-0.5 text-xs text-accent">
              {prompt.model}
            </span>
            <span className="text-xs text-muted">{prompt.category}</span>
          </div>

          <button
            onClick={handleCopy}
            className="rounded-md p-1.5 text-muted transition-colors hover:bg-border hover:text-foreground"
            title="复制提示词"
          >
            {copied ? (
              <Check className="h-3.5 w-3.5 text-green-500" />
            ) : (
              <Copy className="h-3.5 w-3.5" />
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
