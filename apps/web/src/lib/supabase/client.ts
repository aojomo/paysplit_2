import { createBrowserClient } from '@supabase/ssr';
import type { CookieOptions } from '@supabase/ssr';

let client: ReturnType<typeof createBrowserClient> | undefined;
let rememberSession: boolean | null = null;
const REMEMBER_SESSION_SECONDS = 30 * 24 * 60 * 60;

export function setRememberSession(remember: boolean) {
  rememberSession = remember;
}

function writeAuthCookie(name: string, value: string, options: CookieOptions) {
  // Override Supabase's default cookie lifetime only when the login form sets a preference.
  const cookieParts = [`${encodeURIComponent(name)}=${encodeURIComponent(value)}`];
  const path = options.path ?? '/';
  cookieParts.push(`Path=${path}`);

  if (options.domain) cookieParts.push(`Domain=${options.domain}`);
  if (options.sameSite) cookieParts.push(`SameSite=${options.sameSite}`);

  if (typeof options.maxAge === 'number') {
    if (options.maxAge === 0) {
      cookieParts.push('Max-Age=0');
    } else if (rememberSession === true) {
      cookieParts.push(`Max-Age=${REMEMBER_SESSION_SECONDS}`);
    } else if (rememberSession === null) {
      cookieParts.push(`Max-Age=${options.maxAge}`);
    }
  }

  if (options.expires instanceof Date) {
    cookieParts.push(`Expires=${options.expires.toUTCString()}`);
  }

  if (options.secure || window.location.protocol === 'https:') {
    cookieParts.push('Secure');
  }

  document.cookie = cookieParts.join('; ');
}

export function getSupabaseBrowserClient() {
  if (client) return client;
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;
  if (!url || !key)
    throw new Error('Supabase Auth is not configured. Set the web environment variables.');
  client = createBrowserClient(url, key, {
    cookies: {
      getAll() {
        return document.cookie
          .split(/;\s*/)
          .filter(Boolean)
          .map((cookie) => {
            const separator = cookie.indexOf('=');
            const decode = (value: string) => {
              try {
                return decodeURIComponent(value);
              } catch {
                return value;
              }
            };
            return {
              name: decode(cookie.slice(0, separator)),
              value: decode(cookie.slice(separator + 1)),
            };
          });
      },
      setAll(cookies) {
        cookies.forEach(({ name, value, options }) => writeAuthCookie(name, value, options));
      },
    },
  });
  return client;
}
