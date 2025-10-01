import { NextRequest, NextResponse } from 'next/server';

export function GET(request: NextRequest) {
  const host = request.headers.get('host') || '';

  const content = `
User-agent: *
Disallow: 
Disallow: /terms-and-condition
Disallow: /privacy-policy
Disallow: /cdn-cgi/l/email-protection
Sitemap: https://${host}/sitemap.xml
`;

  return new NextResponse(content, {
    headers: {
      'Content-Type': 'text/plain',
    },
  });
}
