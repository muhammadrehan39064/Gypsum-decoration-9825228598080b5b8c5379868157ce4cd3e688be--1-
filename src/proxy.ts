import { NextResponse, type NextRequest } from 'next/server';
import { englishServices } from '@/data/en';

const knownEnglishPaths = new Set([
  '/en',
  '/en/',
  '/en/about',
  '/en/services',
  '/en/gallery',
  '/en/contact',
  ...englishServices.map(service => `/en/services/${service.slug}`),
]);

// Next.js can only compose a global 404 from one root layout. Because this app
// has separate Arabic and English root layouts, unmatched /en URLs are routed
// to a real English page and returned with a 404 status here, before the app
// router can fall back to the Arabic global-not-found document.
export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  // Normalize one or more trailing slashes before lookup so Next.js can still
  // issue its normal trailing-slash redirect for valid English routes.
  const normalized = pathname.length > 1 ? pathname.replace(/\/+$/, '') : pathname;
  if (knownEnglishPaths.has(normalized)) return NextResponse.next();
  return NextResponse.rewrite(new URL('/en/404', request.url), { status: 404 });
}

export const config = {
  matcher: ['/en/:path*'],
};
