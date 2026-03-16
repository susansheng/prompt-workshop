-- 在 Supabase SQL Editor 中执行此脚本

-- 1. 创建提示词表
create table if not exists prompts (
  id uuid default gen_random_uuid() primary key,
  title text not null,
  prompt_text text not null,
  negative_prompt text,
  model text not null default 'Midjourney',
  category text not null default '其他',
  tags text[] default '{}',
  image_urls text[] default '{}',
  notes text,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

-- 2. 创建索引（加速搜索）
create index if not exists idx_prompts_category on prompts(category);
create index if not exists idx_prompts_model on prompts(model);
create index if not exists idx_prompts_created_at on prompts(created_at desc);

-- 3. 启用 RLS（行级安全）
alter table prompts enable row level security;

-- 4. RLS 策略：所有人可读，所有人可写（个人项目，通过密码保护编辑入口）
create policy "允许所有人读取" on prompts for select using (true);
create policy "允许所有人插入" on prompts for insert with check (true);
create policy "允许所有人更新" on prompts for update using (true);
create policy "允许所有人删除" on prompts for delete using (true);

-- 5. 创建 Storage Bucket（在 Supabase Dashboard > Storage 中手动创建）
-- Bucket 名称: prompt-images
-- 权限: Public
