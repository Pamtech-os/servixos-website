import { NextResponse, type NextRequest } from 'next/server';

import { buildContentSecurityPolicy } from '@/lib/csp';

// Next reads the nonce from the request's CSP header and puts it on its own scripts;
// the layout reads x-nonce for the theme script.
export function proxy(request: NextRequest) {
  const nonce = Buffer.from(crypto.randomUUID()).toString('base64');
  const csp = buildContentSecurityPolicy(nonce);

  const requestHeaders = new Headers(request.headers);
  requestHeaders.set('x-nonce', nonce);
  requestHeaders.set('Content-Security-Policy', csp);

  const response = NextResponse.next({ request: { headers: requestHeaders } });
  response.headers.set('Content-Security-Policy', csp);
  return response;
}

export const config = {
  matcher: [
    {
      // Pages only: static files, images and prefetches don't need a fresh nonce.
      source: '/((?!_next/static|_next/image|favicon.ico|videos/|.*\\.(?:png|jpg|jpeg|svg|webp|ico|mp4|webm|txt|xml)$).*)',
      missing: [
        { type: 'header', key: 'next-router-prefetch' },
        { type: 'header', key: 'purpose', value: 'prefetch' },
      ],
    },
  ],
};
