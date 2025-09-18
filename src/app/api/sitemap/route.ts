import { NextRequest, NextResponse } from 'next/server';

export function GET(request: NextRequest) {

    const host = request.headers.get('host') || '';

    const baseUrl = `https://${host}`;

     const urls = [
        "/",
        "/franchise-investment",
        "/franchiese-model/fine-dining-franchise",
        "/franchiese-model/fast-casual-franchise",
        "/blogs",
        "/about",
        "/about/Mission",
        "/why-choose-us",
        "/contact"
          ];

    const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  ${urls
            .map(
                (url) => `
    <url>
      <loc>${baseUrl}${url}</loc>
      <lastmod>${new Date().toISOString()}</lastmod>
      <changefreq>weekly</changefreq>
      <priority>1</priority>
    </url>
  `
            )
            .join('')}
</urlset>`;

    return new NextResponse(sitemap, {
        headers: {
            'Content-Type': 'application/xml',
        },
    });
}
