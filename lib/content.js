import { cache } from "react";
import { contentDefaults } from "./content-defaults";

// Deep-merge DB overrides on top of the defaults. Objects merge key by key;
// arrays and primitives from the DB replace the default entirely.
export function mergeContent(defaults, override) {
  if (override === undefined || override === null) return defaults;
  if (Array.isArray(defaults) || Array.isArray(override)) return override;
  if (typeof defaults === "object" && typeof override === "object") {
    const result = { ...defaults };
    for (const key of Object.keys(override)) {
      result[key] = mergeContent(defaults[key], override[key]);
    }
    return result;
  }
  return override;
}

// Fetch all edited content sections from Supabase and merge them over the
// defaults. Falls back to defaults entirely if Supabase is unreachable or
// not configured, so the public site can never break.
async function fetchContent(fetchOptions) {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !key) return contentDefaults;

  try {
    const res = await fetch(`${url}/rest/v1/site_content?select=key,value`, {
      headers: { apikey: key, Authorization: `Bearer ${key}` },
      ...fetchOptions,
    });
    if (!res.ok) return contentDefaults;
    const rows = await res.json();
    const merged = { ...contentDefaults };
    for (const row of rows) {
      if (row.key in contentDefaults) {
        merged[row.key] = mergeContent(contentDefaults[row.key], row.value);
      }
    }
    return merged;
  } catch {
    return contentDefaults;
  }
}

export const getContent = cache(() =>
  fetchContent({ next: { revalidate: 30, tags: ["site-content"] } })
);

// Uncached read used by the admin dashboard so edits always start from the
// latest saved state rather than a stale 30s cache.
export function getContentFresh() {
  return fetchContent({ cache: "no-store" });
}
