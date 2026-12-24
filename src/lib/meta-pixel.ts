import { getCookieConsent } from '@/lib/cookie-consent';

type Fbq = ((...args: unknown[]) => void) & {
  callMethod?: (...args: unknown[]) => void;
  queue: unknown[][];
  push: Fbq;
  loaded: boolean;
  version: string;
};

declare global {
  interface Window {
    fbq?: Fbq;
    _fbq?: Fbq;
  }
}

// Unset outside production so local and preview traffic stays out of the ad data.
export const META_PIXEL_ID = process.env.NEXT_PUBLIC_META_PIXEL_ID;

export function enableMetaPixel() {
  if (!META_PIXEL_ID) return;

  // Already loaded on this page, so the visitor is opting back in.
  if (window.fbq) {
    window.fbq('consent', 'grant');
    return;
  }

  // Meta's standard snippet, run from this bundle rather than as inline script text,
  // which the Content-Security-Policy blocks. Calls queue until fbevents.js loads.
  const fbq = function (...args: unknown[]) {
    if (fbq.callMethod) fbq.callMethod(...args);
    else fbq.queue.push(args);
  } as Fbq;
  fbq.push = fbq;
  fbq.loaded = true;
  fbq.version = '2.0';
  fbq.queue = [];
  window.fbq = fbq;
  window._fbq ??= fbq;

  const script = document.createElement('script');
  script.async = true;
  script.src = 'https://connect.facebook.net/en_US/fbevents.js';
  document.head.appendChild(script);

  fbq('init', META_PIXEL_ID);
  fbq('track', 'PageView');
}

export function disableMetaPixel() {
  window.fbq?.('consent', 'revoke');

  // Meta sets these on the root domain, so clear them there and on the current host.
  const rootDomain = window.location.hostname.replace(/^www\./, '');
  for (const name of ['_fbp', '_fbc']) {
    document.cookie = `${name}=; Max-Age=0; path=/`;
    document.cookie = `${name}=; Max-Age=0; path=/; domain=.${rootDomain}`;
  }
}

export function trackWaitlistLead() {
  if (getCookieConsent() === 'granted') window.fbq?.('track', 'Lead');
}
