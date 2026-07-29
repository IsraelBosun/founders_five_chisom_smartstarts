"use client";

import { getSupabase } from "./supabase-browser";

export const IMAGE_BUCKET = "site-images";

export async function uploadImage(file) {
  const supabase = getSupabase();
  const ext = (file.name.split(".").pop() || "jpg").toLowerCase();
  const path = `uploads/${crypto.randomUUID()}.${ext}`;

  const { error } = await supabase.storage
    .from(IMAGE_BUCKET)
    .upload(path, file, { cacheControl: "3600", upsert: false });
  if (error) throw error;

  const { data } = supabase.storage.from(IMAGE_BUCKET).getPublicUrl(path);
  return data.publicUrl;
}
