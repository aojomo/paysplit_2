import { Suspense } from 'react';
import { AdminUserRoute } from '@/features/admin/components/admin-user-route';

export default function AdminUserPage() {
  return <Suspense fallback={<div className="p-8 text-sm text-[#687686]">Loading user profile…</div>}><AdminUserRoute/></Suspense>;
}
