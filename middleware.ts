import createMiddleware from 'next-intl/middleware';
import { NextResponse, type NextRequest } from 'next/server';
import { routing } from './i18n/routing';

const intlMiddleware = createMiddleware(routing);

export function middleware(request: NextRequest) {
  const path = request.nextUrl.pathname;

  // 后台与 API 不走多语言重定向
  if (path.startsWith('/admin') || path.startsWith('/api/')) {
    return NextResponse.next();
  }
  const response = intlMiddleware(request);

  // next-intl 默认用 307 临时跳转，改为 301 永久跳转，便于搜索引擎合并 / 与 /en 的权重
  if (response.status === 307 || response.status === 308) {
    const location = response.headers.get('location');
    if (location) {
      return NextResponse.redirect(new URL(location, request.url), 301);
    }
  }

  return response;
}

export const config = {
  matcher: ['/', '/(en|zh)/:path*', '/((?!_next|_vercel|api|admin|.*\\..*).*)'],
};
