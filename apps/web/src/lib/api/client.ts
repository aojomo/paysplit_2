import { getSupabaseBrowserClient } from '../supabase/client';

const apiBase = process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:4000';
export async function apiRequest<T>(path: string, init: RequestInit = {}): Promise<T> {
  const {
    data: { session },
  } = await getSupabaseBrowserClient().auth.getSession();
  if (!session?.access_token) throw new Error('Your session has expired. Sign in again.');
  const response = await fetch(new URL(path, apiBase), {
    ...init,
    headers: {
      'Content-Type': 'application/json',
      Authorization: 'Bearer ' + session.access_token,
      ...init.headers,
    },
  });
  const body = await response.json().catch(() => null);
  if (!response.ok) throw new Error(body?.message ?? 'The request could not be completed.');
  return body as T;
}
