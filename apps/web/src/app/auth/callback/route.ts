import { createServerClient } from '@supabase/ssr';
import { cookies } from 'next/headers';
import { NextResponse, type NextRequest } from 'next/server';

export async function GET(request: NextRequest) {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;
  if (!url || !key) return redirectWithError(request, '/?auth=login', 'auth_not_configured');
  const code = request.nextUrl.searchParams.get('code');
  const tokenHash = request.nextUrl.searchParams.get('token_hash');
  const requestedNext = request.nextUrl.searchParams.get('next');
  const next =
    requestedNext === '/recover' || requestedNext === '/?auth=register'
      ? requestedNext
      : '/dashboard';
  if (!code && !tokenHash) {
    return redirectWithError(
      request,
      next === '/dashboard' ? '/?auth=login' : next,
      'missing_code',
    );
  }
  const cookieStore = await cookies();
  const supabase = createServerClient(url, key, {
    cookies: {
      getAll() {
        return cookieStore.getAll();
      },
      setAll(values) {
        for (const { name, value, options } of values) cookieStore.set(name, value, options);
      },
    },
  });
  const tokenType = request.nextUrl.searchParams.get('type');
  const supportedTokenTypes = [
    'signup',
    'invite',
    'magiclink',
    'recovery',
    'email_change',
    'email',
  ];
  const result = code
    ? await supabase.auth.exchangeCodeForSession(code)
    : tokenType && supportedTokenTypes.includes(tokenType)
      ? await supabase.auth.verifyOtp({
          token_hash: tokenHash!,
          type: tokenType as
            'signup' | 'invite' | 'magiclink' | 'recovery' | 'email_change' | 'email',
        })
      : { error: new Error('Unsupported confirmation link') };
  return result.error
    ? redirectWithError(
        request,
        next === '/dashboard' ? '/?auth=login' : next,
        'verification_failed',
      )
    : NextResponse.redirect(new URL(next, request.url));
}

function redirectWithError(request: NextRequest, destination: string, error: string) {
  const url = new URL(destination, request.url);
  url.searchParams.set('error', error);
  return NextResponse.redirect(url);
}
