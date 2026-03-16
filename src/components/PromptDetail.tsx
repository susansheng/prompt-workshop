"use client";

import { Prompt } from "@/types/database";
import { X, Copy, Check, Pencil, Trash2, ChevronLeft, ChevronRight } from "lucide-react";
import { useState } from "react";

interface Props {
  prompt: Prompt;
  isAdmin: boolean;
  onClose: () => void;
  onEdit: () => void;
  onDelete: () => void;
}

export default function PromptDetail({
  prompt,
  isAdmin,
  onClose,
  onEdit,
  onDelete,
}: Props) {
  const [copied, setCopied] = useState(false);
  const [copiedNeg, setCopiedNeg] = useState(false);
  const [imageIndex, setImageIndex] = useState(0);

  const handleCopy = (text: string, setter: (v: boolean) => void) => {
    navigator.clipboard.writeText(text);
    setter(true);
    setTimeout(() => setter(false), 1500);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4"
      onClick={onClose}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-border bg-background"
        onClick={(e) => e.stopPropagation()}
      >
        {/* 关闭按钮 */}
        <button
          onClick={onClose}
          className="absolute right-4 top-4 z-10 rounded-full bg-black/50 p-2 text-white/70 hover:text-white"
        >
          <X className="h-5 w-5" />
        </button>

        {/* 图片展示 */}
        {prompt.image_urls.length > 0 && (
          <div className="relative aspect-video w-full bg-black">
            <img
              src={prompt.image_urls[imageIndex]}
              alt={prompt.title}
              className="h-full w-full object-contain"
            />
            {prompt.image_urls.length > 1 && (
              <>
                <button
                  onClick={() =>
                    setImageIndex(
                      (imageIndex - 1 + prompt.image_urls.length) %
                        prompt.image_urls.length
                    )
                  }
                  className="absolute left-2 top-1/2 -translate-y-1/2 rounded-full bg-black/50 p-2 text-white/70 hover:text-white"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <button
                  onClick={() =>
                    setImageIndex(
                      (imageIndex + 1) % prompt.image_urls.length
                    )
                  }
                  className="absolute right-2 top-1/2 -translate-y-1/2 rounded-full bg-black/50 p-2 text-white/70 hover:text-white"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
                <div className="absolute bottom-3 left-1/2 flex -translate-x-1/2 gap-1.5">
                  {prompt.image_urls.map((_, i) => (
                    <button
                      key={i}
                      onClick={() => setImageIndex(i)}
                      className={`h-1.5 w-1.5 rounded-full ${
                        i === imageIndex ? "bg-white" : "bg-white/40"
                      }`}
                    />
                  ))}
                </div>
              </>
            )}
          </div>
        )}

        <div className="p-6">
          {/* 标题和操作 */}
          <div className="mb-4 flex items-start justify-between">
            <div>
              <h2 className="text-xl font-semibold">{prompt.title}</h2>
              <div className="mt-2 flex items-center gap-2">
                <span className="rounded-md bg-accent/10 px-2 py-0.5 text-xs text-accent">
                  {prompt.model}
                </span>
                <span className="rounded-md bg-card px-2 py-0.5 text-xs text-muted">
                  {prompt.category}
                </span>
                {prompt.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-md bg-card px-2 py-0.5 text-xs text-muted"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
            </div>
            {isAdmin && (
              <div className="flex gap-2">
                <button
                  onClick={onEdit}
                  className="rounded-lg p-2 text-muted hover:bg-card hover:text-foreground"
                >
                  <Pencil className="h-4 w-4" />
                </button>
                <button
                  onClick={onDelete}
                  className="rounded-lg p-2 text-muted hover:bg-card hover:text-danger"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            )}
          </div>

          {/* 提示词 */}
          <div className="mb-4 rounded-lg border border-border bg-card p-4">
            <div className="mb-2 flex items-center justify-between">
              <span className="text-xs font-medium text-muted">提示词</span>
              <button
                onClick={() => handleCopy(prompt.prompt_text, setCopied)}
                className="flex items-center gap-1 rounded-md px-2 py-1 text-xs text-muted hover:bg-border hover:text-foreground"
              >
                {copied ? (
                  <>
                    <Check className="h-3 w-3 text-green-500" />
                    已复制
                  </>
                ) : (
                  <>
                    <Copy className="h-3 w-3" />
                    复制
                  </>
                )}
              </button>
            </div>
            <p className="whitespace-pre-wrap font-mono text-sm leading-relaxed">
              {prompt.prompt_text}
            </p>
          </div>

          {/* 反向提示词 */}
          {prompt.negative_prompt && (
            <div className="mb-4 rounded-lg border border-border bg-card p-4">
              <div className="mb-2 flex items-center justify-between">
                <span className="text-xs font-medium text-muted">
                  反向提示词
                </span>
                <button
                  onClick={() =>
                    handleCopy(prompt.negative_prompt!, setCopiedNeg)
                  }
                  className="flex items-center gap-1 rounded-md px-2 py-1 text-xs text-muted hover:bg-border hover:text-foreground"
                >
                  {copiedNeg ? (
                    <>
                      <Check className="h-3 w-3 text-green-500" />
                      已复制
                    </>
                  ) : (
                    <>
                      <Copy className="h-3 w-3" />
                      复制
                    </>
                  )}
                </button>
              </div>
              <p className="whitespace-pre-wrap font-mono text-sm leading-relaxed text-muted">
                {prompt.negative_prompt}
              </p>
            </div>
          )}

          {/* 备注 */}
          {prompt.notes && (
            <div className="rounded-lg border border-border bg-card p-4">
              <span className="mb-2 block text-xs font-medium text-muted">
                使用技巧
              </span>
              <p className="whitespace-pre-wrap text-sm leading-relaxed">
                {prompt.notes}
              </p>
            </div>
          )}

          {/* 时间 */}
          <p className="mt-4 text-xs text-muted">
            创建于 {new Date(prompt.created_at).toLocaleDateString("zh-CN")}
          </p>
        </div>
      </div>
    </div>
  );
}
