import Link from 'next/link';
import { Compass, Inbox, Calculator, ShieldCheck, Truck, Lock } from 'lucide-react';

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen flex flex-col bg-slate-950 text-amber-100 font-sans selection:bg-orange-500 selection:text-white">
      {/* Operator Admin Header */}
      <header className="bg-slate-900 border-b border-amber-500/20 px-6 py-3 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-orange-600 flex items-center justify-center text-white font-bold text-sm">
              OP
            </div>
            <div>
              <span className="font-serif text-base font-bold text-amber-100">ShaSha Operator Console</span>
              <span className="block text-[10px] font-mono text-amber-400/80">Operator: Abhishek Saha</span>
            </div>
          </div>

          <nav className="flex items-center gap-6 text-xs font-mono">
            <Link href="/admin" className="text-amber-200 hover:text-amber-400 flex items-center gap-1.5">
              <Calculator className="w-4 h-4 text-orange-400" />
              <span>Quoter & Dashboard</span>
            </Link>
            <Link href="/admin?tab=enquiries" className="text-amber-200 hover:text-amber-400 flex items-center gap-1.5">
              <Inbox className="w-4 h-4 text-amber-400" />
              <span>Enquiries Inbox</span>
            </Link>
            <Link href="/admin?tab=vendors" className="text-amber-200 hover:text-amber-400 flex items-center gap-1.5">
              <Truck className="w-4 h-4 text-emerald-400" />
              <span>Homestay & Vendor Registry</span>
            </Link>
          </nav>

          <div className="flex items-center gap-2 text-xs font-mono text-emerald-400 bg-emerald-950/40 px-3 py-1 rounded border border-emerald-500/20">
            <Lock className="w-3.5 h-3.5" />
            <span>Authenticated</span>
          </div>
        </div>
      </header>

      <main className="flex-1 p-6 max-w-7xl mx-auto w-full">{children}</main>
    </div>
  );
}
