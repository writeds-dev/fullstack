import { NextRequest, NextResponse } from "next/server";

function slugify(input: string) {
  return input
    .toString()
    .normalize("NFKD")
    .replace(/[^\w\s-]/g, "")
    .trim()
    .replace(/[\s_-]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .toLowerCase();
}

// ---------- Type guards & helpers ----------
type Json = string | number | boolean | null | Json[] | { [k: string]: Json };

function isRecord(value: unknown): value is Record<string, unknown> {
  return !!value && typeof value === "object" && !Array.isArray(value);
}

function isArrayOfRecords(value: unknown): value is Array<Record<string, unknown>> {
  return Array.isArray(value) && value.every(isRecord);
}

function getProp<T extends Json>(obj: Record<string, unknown>, key: string): T | undefined {
  const v = obj[key];
  return v as T | undefined;
}

function coerceString(v: unknown): string | null {
  if (typeof v === "string") return v;
  if (typeof v === "number" || v instanceof Date) return String(v);
  return null;
}

function coerceISODate(v: unknown): string | null {
  if (v == null) return null;
  const d = new Date(v as unknown as string);
  return isNaN(d.getTime()) ? null : d.toISOString();
}

// ---------- Dynamic items extraction ----------
function extractItems(payload: unknown): Array<Record<string, unknown>> {
  // Try common shapes: { data }, { data: { docs } }, { results }, { items }, { list }, array/root
  const candidates: unknown[] = [];
  if (isRecord(payload)) {
    candidates.push(payload.data, isRecord(payload.data) ? payload.data.docs : undefined);
    candidates.push(payload.results, payload.items, payload.list);
  }
  candidates.push(payload);

  for (const c of candidates) {
    if (isArrayOfRecords(c)) return c;
  }
  return [];
}

// ---------- Field readers ----------
function getSlug(item: Record<string, unknown>): string | null {
  const directCandidates = [
    "slug",
    "seoSlug",
    "seo_slug",
    "seo_url",
    "url_slug",
    "activitySlug",
    "permalink",
    "path",
    "url",
  ] as const;

  for (const key of directCandidates) {
    const raw = getProp<Json>(item, key);
    const s = coerceString(raw);
    if (s && s.trim()) {
      const clean = s.startsWith("http")
        ? new URL(s).pathname.split("/").filter(Boolean).pop()
        : s.split("/").filter(Boolean).pop();
      return slugify(clean || s);
    }
  }

  const title = coerceString(getProp<Json>(item, "title"));
  if (title) return slugify(title);

  const id = getProp<Json>(item, "id") ?? getProp<Json>(item, "_id") ?? getProp<Json>(item, "uuid");
  const idStr = coerceString(id);
  if (idStr) return slugify(idStr);

  return null;
}

function getLastMod(item: Record<string, unknown>): string {
  const dateKeys = [
    "updatedAt",
    "modifiedAt",
    "updated_at",
    "modified_at",
    "createdAt",
    "created_at",
  ] as const;

  for (const key of dateKeys) {
    const iso = coerceISODate(getProp<Json>(item, key));
    if (iso) return iso;
  }
  return new Date().toISOString();
}

// ---------- Route ----------
type UrlEntry = { loc: string; lastmod: string; changefreq: string; priority: string };

export async function GET(request: NextRequest) {
  const proto = request.headers.get("x-forwarded-proto") || "https";
  const host = request.headers.get("host") || "localhost:4200";
  const baseUrl = `${proto}://${host}`;

  // Static URLs (keep as-is; fix typos if needed)
  const staticUrls: string[] = [
    "/",
    "/franchise-investment",
    "/franchiese-model/fine-dining-franchise",
    "/franchiese-model/fast-casual-franchise",
    "/blogs",
    "/about",
    "/about/Mission",
    "/why-choose-us",
    "/contact",
  ];

  const entries: UrlEntry[] = staticUrls.map((u) => ({
    loc: `${baseUrl}${u}`,
    lastmod: new Date().toISOString(),
    changefreq: "weekly",
    priority: "0.8",
  }));

  // Dynamic blogs
  try {
    const res = await fetch(
      "https://api.tablacuisine.com/api/website/activity?pagination=true&type=BLOG&page=1&limit=5000&website=TABLAFRANCHISE",
      { next: { revalidate: 3600 } }
    );

    if (res.ok) {
      const payload: unknown = await res.json();
      const items = extractItems(payload);

      for (const item of items) {
        const slug = getSlug(item);
        if (!slug) continue;

        entries.push({
          loc: `${baseUrl}/blogs/${slug}`,
          lastmod: getLastMod(item),
          changefreq: "weekly",
          priority: "0.7",
        });
      }
    } else {
      console.error("Sitemap blog fetch failed:", res.status, await res.text().catch(() => ""));
    }
  } catch (err) {
    console.error("Error fetching blogs for sitemap:", err);
  }

  // De-duplicate by loc
  const seen = new Set<string>();
  const deduped = entries.filter((e) => {
    if (seen.has(e.loc)) return false;
    seen.add(e.loc);
    return true;
  });

  const sitemap =
    `<?xml version="1.0" encoding="UTF-8"?>\n` +
    `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
    deduped
      .map(
        (e) => `  <url>
    <loc>${e.loc}</loc>
    <lastmod>${e.lastmod}</lastmod>
    <changefreq>${e.changefreq}</changefreq>
    <priority>${e.priority}</priority>
  </url>`
      )
      .join("\n") +
    `\n</urlset>`;

  return new NextResponse(sitemap, {
    headers: { "Content-Type": "application/xml" },
  });
}
