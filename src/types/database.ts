export interface Prompt {
  id: string;
  title: string;
  prompt_text: string;
  negative_prompt: string | null;
  model: string;
  category: string;
  tags: string[];
  image_urls: string[];
  notes: string | null;
  created_at: string;
  updated_at: string;
}

export interface Database {
  public: {
    Tables: {
      prompts: {
        Row: Prompt;
        Insert: Omit<Prompt, "id" | "created_at" | "updated_at">;
        Update: Partial<Omit<Prompt, "id" | "created_at">>;
      };
    };
  };
}

// 可选模型
export const MODELS = [
  "Midjourney",
  "Stable Diffusion",
  "DALL-E",
  "Flux",
  "Firefly",
  "其他",
] as const;

// 可选分类
export const CATEGORIES = [
  "UI设计",
  "插画",
  "图标",
  "材质",
  "场景",
  "人物",
  "产品",
  "Logo",
  "海报",
  "其他",
] as const;
