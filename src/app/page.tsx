"use client";

import { useState, useEffect, useCallback } from "react";
import { Prompt } from "@/types/database";
import { isAuthenticated } from "@/lib/auth";
import { Plus, Lock, LogOut } from "lucide-react";
import SearchBar from "@/components/SearchBar";
import FilterBar from "@/components/FilterBar";
import PromptCard from "@/components/PromptCard";
import PromptDetail from "@/components/PromptDetail";
import PromptForm from "@/components/PromptForm";
import LoginDialog from "@/components/LoginDialog";

export default function Home() {
  const [prompts, setPrompts] = useState<Prompt[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");
  const [model, setModel] = useState("");
  const [selectedPrompt, setSelectedPrompt] = useState<Prompt | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [editingPrompt, setEditingPrompt] = useState<Prompt | undefined>();
  const [showLogin, setShowLogin] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const fetchPrompts = useCallback(async () => {
    setLoading(true);
    const params = new URLSearchParams();
    if (search) params.set("search", search);
    if (category) params.set("category", category);
    if (model) params.set("model", model);

    const res = await fetch(`/api/prompts?${params}`);
    const data = await res.json();
    setPrompts(Array.isArray(data) ? data : []);
    setLoading(false);
  }, [search, category, model]);

  useEffect(() => {
    setIsAdmin(isAuthenticated());
  }, []);

  useEffect(() => {
    const timer = setTimeout(fetchPrompts, 300);
    return () => clearTimeout(timer);
  }, [fetchPrompts]);

  const handleCreate = async (
    data: Omit<Prompt, "id" | "created_at" | "updated_at">
  ) => {
    setSubmitting(true);
    await fetch("/api/prompts", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    setShowForm(false);
    setSubmitting(false);
    fetchPrompts();
  };

  const handleUpdate = async (
    data: Omit<Prompt, "id" | "created_at" | "updated_at">
  ) => {
    if (!editingPrompt) return;
    setSubmitting(true);
    await fetch(`/api/prompts/${editingPrompt.id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    setShowForm(false);
    setEditingPrompt(undefined);
    setSelectedPrompt(null);
    setSubmitting(false);
    fetchPrompts();
  };

  const handleDelete = async () => {
    if (!selectedPrompt || !confirm("确定删除这条提示词？")) return;
    await fetch(`/api/prompts/${selectedPrompt.id}`, { method: "DELETE" });
    setSelectedPrompt(null);
    fetchPrompts();
  };

  const handleEdit = () => {
    if (selectedPrompt) {
      setEditingPrompt(selectedPrompt);
      setSelectedPrompt(null);
      setShowForm(true);
    }
  };

  const handleAddClick = () => {
    if (!isAdmin) {
      setShowLogin(true);
      return;
    }
    setEditingPrompt(undefined);
    setShowForm(true);
  };

  return (
    <div className="min-h-screen">
      {/* 顶栏 */}
      <header className="sticky top-0 z-40 border-b border-border bg-background/80 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <h1 className="text-xl font-bold tracking-tight">提示词作坊</h1>
          <div className="flex items-center gap-3">
            {isAdmin ? (
              <>
                <button
                  onClick={handleAddClick}
                  className="flex items-center gap-1.5 rounded-lg bg-accent px-4 py-2 text-sm font-medium text-white hover:bg-accent-hover"
                >
                  <Plus className="h-4 w-4" />
                  新增
                </button>
                <button
                  onClick={() => {
                    setIsAdmin(false);
                    sessionStorage.removeItem("prompt-workshop-auth");
                  }}
                  className="rounded-lg p-2 text-muted hover:text-foreground"
                  title="退出管理"
                >
                  <LogOut className="h-4 w-4" />
                </button>
              </>
            ) : (
              <button
                onClick={() => setShowLogin(true)}
                className="flex items-center gap-1.5 rounded-lg border border-border px-3 py-2 text-sm text-muted hover:text-foreground"
              >
                <Lock className="h-3.5 w-3.5" />
                管理
              </button>
            )}
          </div>
        </div>
      </header>

      {/* 主内容 */}
      <main className="mx-auto max-w-7xl px-6 py-6">
        {/* 搜索和筛选 */}
        <div className="mb-6 space-y-4">
          <SearchBar value={search} onChange={setSearch} />
          <FilterBar
            category={category}
            model={model}
            onCategoryChange={setCategory}
            onModelChange={setModel}
          />
        </div>

        {/* 提示词列表 */}
        {loading ? (
          <div className="flex justify-center py-20">
            <div className="h-6 w-6 animate-spin rounded-full border-2 border-accent border-t-transparent" />
          </div>
        ) : prompts.length === 0 ? (
          <div className="py-20 text-center">
            <p className="text-muted">
              {search || category || model
                ? "没有匹配的提示词"
                : "还没有提示词，点击右上角「新增」开始收集"}
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
            {prompts.map((prompt) => (
              <PromptCard
                key={prompt.id}
                prompt={prompt}
                onClick={() => setSelectedPrompt(prompt)}
              />
            ))}
          </div>
        )}
      </main>

      {/* 详情弹窗 */}
      {selectedPrompt && (
        <PromptDetail
          prompt={selectedPrompt}
          isAdmin={isAdmin}
          onClose={() => setSelectedPrompt(null)}
          onEdit={handleEdit}
          onDelete={handleDelete}
        />
      )}

      {/* 表单弹窗 */}
      {showForm && (
        <PromptForm
          initial={editingPrompt}
          onSubmit={editingPrompt ? handleUpdate : handleCreate}
          onCancel={() => {
            setShowForm(false);
            setEditingPrompt(undefined);
          }}
          isSubmitting={submitting}
        />
      )}

      {/* 登录弹窗 */}
      {showLogin && (
        <LoginDialog
          onSuccess={() => {
            setIsAdmin(true);
            setShowLogin(false);
          }}
          onClose={() => setShowLogin(false)}
        />
      )}
    </div>
  );
}
