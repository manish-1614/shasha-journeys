import Link from 'next/link';
import { Compass, Inbox, Calculator, ShieldCheck, Truck, Lock } from 'lucide-react';

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen flex flex-col bg-[#FBF8F3] text-[#57493B] font-sans selection:bg-[#B45309] selection:text-white">
      {/* Operator Admin Header */}
      <header className="bg-[#F4EFEA] border-b border-[#2A2118]/10 px-6 py-3 sticky top-0 z-50 shadow-sm">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-[#B45309] flex items-center justify-center text-white font-bold text-sm shadow-sm">
              OP
            </div>
            <div>
              <span className="font-serif text-base font-bold text-[#2A2118]">ShaSha Operator Console</span>
              <span className="block text-[10px] font-mono text-[#B45309] font-medium">Operator: Abhishek Saha</span>
            </div>
          </div>

          <nav className="flex items-center gap-6 text-xs font-mono font-medium">
            <Link href="/admin" className="text-[#57493B] hover:text-[#B45309] flex items-center gap-1.5 transition-colors">
              <Calculator className="w-4 h-4 text-[#B45309]" />
              <span>Quoter & Dashboard</span>
            </Link>
            <Link href="/admin?tab=enquiries" className="text-[#57493B] hover:text-[#B45309] flex items-center gap-1.5 transition-colors">
              <Inbox className="w-4 h-4 text-[#B45309]" />
              <span>Enquiries Inbox</span>
            </Link>
            <Link href="/admin?tab=vendors" className="text-[#57493B] hover:text-[#B45309] flex items-center gap-1.5 transition-colors">
              <Truck className="w-4 h-4 text-[#1F5C4B]" />
              <span>Homestay & Vendor Registry</span>
            </Link>
          </nav>

          <div className="flex items-center gap-2 text-xs font-mono text-[#1F5C4B] bg-[#1F5C4B]/10 px-3 py-1 rounded border border-[#1F5C4B]/20 font-medium">
            <Lock className="w-3.5 h-3.5" />
            <span>Authenticated</span>
          </div>
        </div>
      </header>

      <main className="flex-1 p-6 max-w-7xl mx-auto w-full">{children}</main>
    </div>
  );
}
