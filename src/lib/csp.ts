const isDev = process.env.NODE_ENV !== 'production';

// The waitlist form posts to the backend API from the browser, so its origin
// has to be allowed in connect-src.
function apiOrigin(): string {
  const raw = process.env.NEXT_PUBLIC_API_BASE_URL;
  if (!raw) return '';
  try {
    return new URL(raw).origin;
  } catch {
    return '';
  }
}

// Scripts run only with this request's nonce. 'strict-dynamic' lets those scripts
// load others (Next's chunks, the Meta Pixel library) without listing each host.
export function buildContentSecurityPolicy(nonce: string): string {
  return [
    "default-src 'self'",
    `script-src 'self' 'nonce-${nonce}' 'strict-dynamic' https://connect.facebook.net${isDev ? " 'unsafe-eval'" : ''}`,
    "style-src 'self' 'unsafe-inline'",
    "img-src 'self' data: blob: https://www.facebook.com",
    "font-src 'self' data:",
    "media-src 'self'",
    `connect-src 'self' ${apiOrigin()} https://www.facebook.com https://connect.facebook.net${isDev ? ' ws:' : ''}`,
    "frame-src 'self' https://www.facebook.com",
    "frame-ancestors 'self'",
    "object-src 'none'",
    "base-uri 'self'",
    "form-action 'self'",
    ...(isDev ? [] : ['upgrade-insecure-requests']),
  ]
    .map((directive) => directive.replace(/\s+/g, ' ').trim())
    .join('; ');
}
