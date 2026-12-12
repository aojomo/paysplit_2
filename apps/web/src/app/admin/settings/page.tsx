'use client';
import { useQuery } from '@tanstack/react-query';
import { AdminShell } from '@/features/admin/components/admin-shell';
import { adminRequest } from '@/features/admin/admin-client';
export default function AdminSettingsPage() {
  const session=useQuery({queryKey:['admin-session'],queryFn:()=>adminRequest<{email:string;firstName:string|null;lastName:string|null}>('/admin/session')});
  return <AdminShell><div className="mb-4"><h1 className="text-lg font-semibold">Settings</h1><p className="text-xs text-[#687686]">Administrator account</p></div><section className="max-w-2xl rounded-xl border border-[#e7ebef] bg-white p-5"><h2 className="text-sm font-semibold">Account details</h2><p className="mt-3 text-sm">{[session.data?.firstName,session.data?.lastName].filter(Boolean).join(' ')||'—'}</p><p className="mt-1 text-xs text-[#687686]">{session.data?.email||'Loading account…'}</p><p className="mt-4 border-t border-[#edf0f3] pt-3 text-xs text-[#687686]">Administrator access is managed by the application operator.</p></section></AdminShell>;
}
