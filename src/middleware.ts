// src/middleware.ts
import { createServerClient, type CookieOptions } from '@supabase/ssr';
import { NextResponse, type NextRequest } from 'next/server';

const SUPABASE_AUTH_COOKIE_PATTERN = /^sb-.*-auth-token(?:\.\d+)?$/;

function hasSupabaseAuthCookie(request: NextRequest): boolean {
  return request.cookies
    .getAll()
    .some((cookie) => SUPABASE_AUTH_COOKIE_PATTERN.test(cookie.name));
}

function isMissingSessionError(error: {
  name?: string | undefined;
  code?: string | undefined;
  message?: string | undefined;
}): boolean {
  return (
    error.name === 'AuthSessionMissingError' ||
    error.code === 'session_not_found' ||
    error.message === 'Auth session missing!'
  );
}

export async function middleware(request: NextRequest): Promise<NextResponse> {
  let response = NextResponse.next({
    request: {
      headers: request.headers,
    },
  });

  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const publishableKey = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;

  if (!url || !publishableKey) {
    return response;
  }

  const supabase = createServerClient(url, publishableKey, {
    cookies: {
      getAll() {
        return request.cookies.getAll();
      },
      setAll(
        cookiesToSet: Array<{
          name: string;
          value: string;
          options: CookieOptions;
        }>
      ) {
        response = NextResponse.next({
          request: {
            headers: request.headers,
          },
        });
        for (const cookie of cookiesToSet) {
          response.cookies.set(cookie.name, cookie.value, cookie.options);
        }
      },
    },
  });

  let user = null;
  if (hasSupabaseAuthCookie(request)) {
    try {
      const { data, error } = await supabase.auth.getUser();
      if (!error) {
        user = data.user;
      } else if (!isMissingSessionError(error)) {
        console.error('Middleware supabase.auth.getUser error:', error.message);
      }
    } catch (err) {
      console.error('Middleware supabase.auth.getUser exception:', err);
    }
  }

  const { pathname, search } = request.nextUrl;
  const isProtectedDashboard =
    pathname === '/dashboard' || pathname.startsWith('/dashboard/');

  if (isProtectedDashboard && !user) {
    const loginUrl = new URL('/login', request.url);
    const nextTarget = `${pathname}${search}`;
    loginUrl.searchParams.set('next', nextTarget);
    return NextResponse.redirect(loginUrl);
  }

  if (user && (pathname === '/' || pathname === '/login')) {
    return NextResponse.redirect(new URL('/dashboard', request.url));
  }

  return response;
}

export const config = {
  matcher: [
    '/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)',
  ],
};