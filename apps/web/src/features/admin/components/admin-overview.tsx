'use client';

import Link from 'next/link';
import { useQuery } from '@tanstack/react-query';
import { ArrowRight, ChevronRight, Search } from 'lucide-react';
import { adminRequest, dateTime, money, type AdminOverview } from '../admin-client';

function Metric({ title, value, caption }: { title: string; value: string; caption: string }) {
  return <article className="min-w-0 rounded-xl bg-gradient-to-br from-[#edf8ff] to-white p-4"><div className="flex items-center justify-between text-xs text-[#637080]">{title}<ChevronRight size={14}/></div><p className="mt-3 truncate text-[21px] font-semibold">{value}</p><p className="mt-1 text-[10px] text-[#718096]">{caption}</p></article>;
}
function Panel({ title, children, href }: { title: string; children: React.ReactNode; href: string }) {
  return <section className="min-w-0 rounded-xl border border-[#e7ebef] bg-white p-3"><div className="mb-3 flex items-center justify-between"><h2 className="text-sm font-semibold">{title}</h2><button aria-label={`Search ${title}`} className="rounded-md border border-[#e5eaf0] p-1.5"><Search size={13}/></button></div>{children}<Link href={href} className="mt-3 flex items-center justify-end gap-1 text-[11px] text-[#168ff0]">View full list<ArrowRight size={12}/></Link></section>;
}
export function AdminOverview() {
  const query = useQuery({ queryKey: ['admin-overview'], queryFn: () => adminRequest<AdminOverview>('/admin/overview') });
  if (query.isPending) return <p className="p-8 text-sm text-[#687686]">Loading administrator overview…</p>;
  if (query.isError) return <div role="alert" className="rounded-lg bg-red-50 p-4 text-sm text-red-700">{query.error.message}<button className="ml-3 underline" onClick={()=>void query.refetch()}>Retry</button></div>;
  const { metrics } = query.data;
  return <div>
    <div className="mb-5"><h1 className="text-lg font-semibold">Good afternoon!</h1><p className="text-xs text-[#687686]">{new Date().toLocaleDateString('en-NG',{weekday:'long',year:'numeric',month:'long',day:'numeric'})}</p></div>
    <div className="grid grid-cols-2 gap-3 xl:grid-cols-4"><Metric title="Total Users" value={metrics.totalUsers.toLocaleString()} caption="Enrolled customers"/><Metric title="Verified Users" value={metrics.verifiedUsers.toLocaleString()} caption={metrics.totalUsers ? `${Math.round(metrics.verifiedUsers * 100 / metrics.totalUsers)}% of registered users` : 'No users yet'}/><Metric title="Pending Verification" value={metrics.pendingVerifications.toLocaleString()} caption="Awaiting KYC review"/><Metric title="Total Salary Paid" value={money(metrics.salaryPaidMinor,metrics.salaryPaidCurrency)} caption="Confirmed salary receipts"/></div>
    <div className="mt-4 grid gap-4 xl:grid-cols-2">
      <Panel title="Recent Users" href="/admin/users"><div className="overflow-x-auto"><table className="w-full min-w-[540px] text-left text-[11px]"><thead className="text-[#687686]"><tr><th className="py-2">Employee</th><th>Joined</th><th>Verification</th><th>Account</th></tr></thead><tbody>{query.data.recentUsers.map(user=><tr key={user.id} className="border-t border-[#edf0f3]"><td className="py-2"><Link className="font-medium hover:text-[#168ff0]" href={`/admin/users/${user.id}`}>{user.name || user.email}</Link><div className="text-[10px] text-[#778391]">{user.email}</div></td><td>{dateTime(user.joinedAt)}</td><td><span className={user.kycStatus==='APPROVED'?'text-emerald-600':'text-amber-600'}>{user.kycStatus.replaceAll('_',' ')}</span></td><td>{user.country ?? '—'}</td></tr>)}</tbody></table></div>{query.data.recentUsers.length===0&&<p className="py-6 text-center text-xs text-[#778391]">No users found.</p>}</Panel>
      <Panel title="Recent Salary payment" href="/admin/users"><div className="overflow-x-auto"><table className="w-full min-w-[520px] text-left text-[11px]"><thead className="text-[#687686]"><tr><th className="py-2">Employee</th><th>Reference</th><th>Status</th><th className="text-right">Amount</th></tr></thead><tbody>{query.data.recentSalaryReceipts.map(receipt=><tr key={receipt.id} className="border-t border-[#edf0f3]"><td className="py-2">{receipt.userName || receipt.userEmail}<div className="text-[10px] text-[#778391]">{receipt.userEmail}</div></td><td className="max-w-24 truncate">{receipt.reference}</td><td className="text-emerald-600">Confirmed</td><td className="text-right font-medium">{money(receipt.amountMinor,receipt.currency)}</td></tr>)}</tbody></table></div>{query.data.recentSalaryReceipts.length===0&&<p className="py-6 text-center text-xs text-[#778391]">No confirmed salary receipts yet.</p>}</Panel>
    </div>
  </div>;
}
