'use client';

import { useParams } from 'next/navigation';
import { AdminShell } from './admin-shell';
import { AdminUserDetail } from './admin-user-detail';

export function AdminUserRoute() {
  const params = useParams<{ id: string }>();
  return <AdminShell><AdminUserDetail id={params.id}/></AdminShell>;
}
