import { BadgeCheck, Headphones, ShieldCheck, Zap } from 'lucide-react';
const items = [
  [ShieldCheck, 'Secure Booking', 'Your info is protected'],
  [BadgeCheck, 'Best Rate', 'Guaranteed direct rate'],
  [Headphones, 'Direct Host Support', 'Before and during your stay'],
  [Zap, 'Instant Confirmation', 'Book and relax']
] as const;
export function TrustBar() {
  return <div className="grid grid-cols-2 gap-3 md:grid-cols-4">{items.map(([Icon,title,sub]) => <div className="rounded-2xl border border-black/10 bg-white/75 p-4" key={title}><Icon className="mb-2 h-6 w-6 text-sage"/><div className="font-semibold">{title}</div><div className="text-sm text-black/60">{sub}</div></div>)}</div>;
}
