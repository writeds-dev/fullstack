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
function extractItems(payload: any): any[] {
  const candidates = [
    payload?.data,
    payload?.data?.docs,
    payload?.results,
    payload?.items,
    payload?.list,
    payload
  ];
  for (const c of candidates) {
    if (Array.isArray(c)) return c;
  }
  return [];
}
function getSlug(item: any): string | null {
  const direct =
    item?.slug ||
    item?.seoSlug ||
    item?.seo_slug ||
    item?.seo_url ||
    item?.url_slug ||
    item?.activitySlug ||
    item?.permalink ||
    item?.path ||
    item?.url;

  if (typeof direct === "string" && direct.trim()) {
    const clean = direct.startsWith("http")
      ? new URL(direct).pathname.split("/").filter(Boolean).pop()
      : direct.split("/").filter(Boolean).pop();
    return slugify(clean || direct);
  }
  if (item?.title) return slugify(item.title);
  const id = item?.id || item?._id || item?.uuid;
  if (id) return slugify(String(id));

  return null;
}
function getLastMod(item: any): string {
  const dt =
    item?.updatedAt ||
    item?.modifiedAt ||
    item?.updated_at ||
    item?.modified_at ||
    item?.createdAt ||
    item?.created_at;
  const d = dt ? new Date(dt) : new Date();
  return isNaN(d.getTime()) ? new Date().toISOString() : d.toISOString();
}

export async function GET(request: NextRequest) {
  const proto = request.headers.get("x-forwarded-proto") || "https";
  const host = request.headers.get("host") || "localhost:4200";
  const baseUrl = `${proto}://${host}`;

  // Static URLs
  const staticUrls = [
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

  type UrlEntry = { loc: string; lastmod: string; changefreq: string; priority: string };

  const entries: UrlEntry[] = [
    ...staticUrls.map((u) => ({
      loc: `${baseUrl}${u}`,
      lastmod: new Date().toISOString(),
      changefreq: "weekly",
      priority: "0.8",
    })),
  ];

  // Fetch dynamic blogs
  try {
    const res = await fetch(
      "https://api.tablacuisine.com/api/website/activity?pagination=true&type=BLOG&page=1&limit=5000&website=TABLAFRANCHISE",
      { next: { revalidate: 3600 } }
    );

    if (res.ok) {
      const payload = await res.json();
      const items = extractItems(payload);

      for (const item of items) {
        const slug = getSlug(item);
        if (!slug) continue;

        const loc = `${baseUrl}/blogs/${slug}`;
        const lastmod = getLastMod(item);

        entries.push({
          loc,
          lastmod,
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

  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${deduped
  .map(
    (e) => `  <url>
    <loc>${e.loc}</loc>
    <lastmod>${e.lastmod}</lastmod>
    <changefreq>${e.changefreq}</changefreq>
    <priority>${e.priority}</priority>
  </url>`
  )
  .join("\n")}
</urlset>`;

  return new NextResponse(sitemap, {
    headers: { "Content-Type": "application/xml" },
  });
}
