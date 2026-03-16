"use client";

import { CATEGORIES, MODELS } from "@/types/database";

interface Props {
  category: string;
  model: string;
  onCategoryChange: (value: string) => void;
  onModelChange: (value: string) => void;
}

export default function FilterBar({
  category,
  model,
  onCategoryChange,
  onModelChange,
}: Props) {
  return (
    <div className="flex flex-wrap gap-2">
      {/* 分类筛选 */}
      <div className="flex flex-wrap gap-1.5">
        <button
          onClick={() => onCategoryChange("")}
          className={`rounded-lg px-3 py-1.5 text-xs transition-colors ${
            !category
              ? "bg-accent text-white"
              : "bg-card text-muted hover:text-foreground border border-border"
          }`}
        >
          全部
        </button>
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            onClick={() => onCategoryChange(cat === category ? "" : cat)}
            className={`rounded-lg px-3 py-1.5 text-xs transition-colors ${
              category === cat
                ? "bg-accent text-white"
                : "bg-card text-muted hover:text-foreground border border-border"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* 模型筛选 */}
      <div className="ml-auto flex gap-1.5">
        <select
          value={model}
          onChange={(e) => onModelChange(e.target.value)}
          className="rounded-lg border border-border bg-card px-3 py-1.5 text-xs text-muted focus:border-accent focus:outline-none"
        >
          <option value="">全部模型</option>
          {MODELS.map((m) => (
            <option key={m} value={m}>
              {m}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
}
