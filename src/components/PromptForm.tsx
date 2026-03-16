"use client";

import { useState } from "react";
import { Prompt, MODELS, CATEGORIES } from "@/types/database";
import { X, Upload, Loader2 } from "lucide-react";

interface Props {
  initial?: Prompt;
  onSubmit: (data: Omit<Prompt, "id" | "created_at" | "updated_at">) => void;
  onCancel: () => void;
  isSubmitting: boolean;
}

export default function PromptForm({
  initial,
  onSubmit,
  onCancel,
  isSubmitting,
}: Props) {
  const [title, setTitle] = useState(initial?.title || "");
  const [promptText, setPromptText] = useState(initial?.prompt_text || "");
  const [negativePrompt, setNegativePrompt] = useState(
    initial?.negative_prompt || ""
  );
  const [model, setModel] = useState(initial?.model || MODELS[0]);
  const [category, setCategory] = useState(initial?.category || CATEGORIES[0]);
  const [tagsInput, setTagsInput] = useState(
    initial?.tags?.join(", ") || ""
  );
  const [imageUrls, setImageUrls] = useState<string[]>(
    initial?.image_urls || []
  );
  const [notes, setNotes] = useState(initial?.notes || "");
  const [uploading, setUploading] = useState(false);

  const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files) return;

    setUploading(true);
    for (const file of Array.from(files)) {
      const formData = new FormData();
      formData.append("file", file);

      const res = await fetch("/api/upload", {
        method: "POST",
        body: formData,
      });

      if (res.ok) {
        const { url } = await res.json();
        setImageUrls((prev) => [...prev, url]);
      }
    }
    setUploading(false);
  };

  const removeImage = (index: number) => {
    setImageUrls((prev) => prev.filter((_, i) => i !== index));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const tags = tagsInput
      .split(/[,，]/)
      .map((t) => t.trim())
      .filter(Boolean);

    onSubmit({
      title,
      prompt_text: promptText,
      negative_prompt: negativePrompt || null,
      model,
      category,
      tags,
      image_urls: imageUrls,
      notes: notes || null,
    });
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4"
      onClick={onCancel}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-border bg-background p-6"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mb-6 flex items-center justify-between">
          <h2 className="text-lg font-semibold">
            {initial ? "编辑提示词" : "新增提示词"}
          </h2>
          <button onClick={onCancel} className="text-muted hover:text-foreground">
            <X className="h-5 w-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* 标题 */}
          <div>
            <label className="mb-1 block text-xs text-muted">标题 *</label>
            <input
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full rounded-lg border border-border bg-card px-3 py-2 text-sm focus:border-accent focus:outline-none"
              placeholder="例如：赛博朋克城市夜景"
            />
          </div>

          {/* 提示词 */}
          <div>
            <label className="mb-1 block text-xs text-muted">提示词 *</label>
            <textarea
              required
              rows={4}
              value={promptText}
              onChange={(e) => setPromptText(e.target.value)}
              className="w-full rounded-lg border border-border bg-card px-3 py-2 font-mono text-sm focus:border-accent focus:outline-none"
              placeholder="输入完整提示词..."
            />
          </div>

          {/* 反向提示词 */}
          <div>
            <label className="mb-1 block text-xs text-muted">
              反向提示词（可选）
            </label>
            <textarea
              rows={2}
              value={negativePrompt}
              onChange={(e) => setNegativePrompt(e.target.value)}
              className="w-full rounded-lg border border-border bg-card px-3 py-2 font-mono text-sm focus:border-accent focus:outline-none"
              placeholder="不希望出现的元素..."
            />
          </div>

          {/* 模型和分类 */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="mb-1 block text-xs text-muted">模型</label>
              <select
                value={model}
                onChange={(e) => setModel(e.target.value)}
                className="w-full rounded-lg border border-border bg-card px-3 py-2 text-sm focus:border-accent focus:outline-none"
              >
                {MODELS.map((m) => (
                  <option key={m} value={m}>
                    {m}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="mb-1 block text-xs text-muted">分类</label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full rounded-lg border border-border bg-card px-3 py-2 text-sm focus:border-accent focus:outline-none"
              >
                {CATEGORIES.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* 标签 */}
          <div>
            <label className="mb-1 block text-xs text-muted">
              标签（逗号分隔）
            </label>
            <input
              value={tagsInput}
              onChange={(e) => setTagsInput(e.target.value)}
              className="w-full rounded-lg border border-border bg-card px-3 py-2 text-sm focus:border-accent focus:outline-none"
              placeholder="例如：赛博朋克, 霓虹灯, 城市"
            />
          </div>

          {/* 图片上传 */}
          <div>
            <label className="mb-1 block text-xs text-muted">效果图</label>
            <div className="flex flex-wrap gap-3">
              {imageUrls.map((url, i) => (
                <div key={i} className="group relative h-24 w-24">
                  <img
                    src={url}
                    alt=""
                    className="h-full w-full rounded-lg object-cover"
                  />
                  <button
                    type="button"
                    onClick={() => removeImage(i)}
                    className="absolute -right-1.5 -top-1.5 rounded-full bg-danger p-0.5 text-white opacity-0 transition-opacity group-hover:opacity-100"
                  >
                    <X className="h-3 w-3" />
                  </button>
                </div>
              ))}
              <label className="flex h-24 w-24 cursor-pointer flex-col items-center justify-center rounded-lg border-2 border-dashed border-border text-muted hover:border-accent hover:text-accent">
                {uploading ? (
                  <Loader2 className="h-6 w-6 animate-spin" />
                ) : (
                  <>
                    <Upload className="h-5 w-5" />
                    <span className="mt-1 text-xs">上传</span>
                  </>
                )}
                <input
                  type="file"
                  accept="image/*"
                  multiple
                  onChange={handleUpload}
                  className="hidden"
                />
              </label>
            </div>
          </div>

          {/* 备注 */}
          <div>
            <label className="mb-1 block text-xs text-muted">
              使用技巧（可选）
            </label>
            <textarea
              rows={3}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              className="w-full rounded-lg border border-border bg-card px-3 py-2 text-sm focus:border-accent focus:outline-none"
              placeholder="分享使用心得、参数建议等..."
            />
          </div>

          {/* 提交 */}
          <div className="flex justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={onCancel}
              className="rounded-lg border border-border px-4 py-2 text-sm text-muted hover:text-foreground"
            >
              取消
            </button>
            <button
              type="submit"
              disabled={isSubmitting}
              className="rounded-lg bg-accent px-4 py-2 text-sm font-medium text-white hover:bg-accent-hover disabled:opacity-50"
            >
              {isSubmitting ? "保存中..." : "保存"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
