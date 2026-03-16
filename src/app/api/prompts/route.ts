import { NextRequest, NextResponse } from "next/server";
import { getSupabase } from "@/lib/supabase";

// 获取提示词列表
export async function GET(req: NextRequest) {
  const supabase = getSupabase();
  const { searchParams } = new URL(req.url);
  const search = searchParams.get("search") || "";
  const category = searchParams.get("category") || "";
  const model = searchParams.get("model") || "";

  let query = supabase
    .from("prompts")
    .select("*")
    .order("created_at", { ascending: false });

  if (category) {
    query = query.eq("category", category);
  }
  if (model) {
    query = query.eq("model", model);
  }
  if (search) {
    query = query.or(
      `title.ilike.%${search}%,prompt_text.ilike.%${search}%,notes.ilike.%${search}%`
    );
  }

  const { data, error } = await query;

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json(data);
}

// 新增提示词
export async function POST(req: NextRequest) {
  const supabase = getSupabase();
  const body = await req.json();

  const { data, error } = await supabase
    .from("prompts")
    .insert(body)
    .select()
    .single();

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json(data);
}
