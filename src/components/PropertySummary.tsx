import { Bath, BedDouble, Users, Wifi, KeyRound } from 'lucide-react';

export function PropertySummary({ property }: { property: { maxGuests: number; bedrooms: number; bathrooms: number; name: string } }) {
  const items = [
    [Users, `${property.maxGuests} Guests`],
    [BedDouble, `${property.bedrooms} Bedrooms`],
    [Bath, `${property.bathrooms} Bathrooms`],
    [Wifi, 'Fast Wi‑Fi'],
    [KeyRound, 'Self Check-In']
  ] as const;
  return <div className="grid grid-cols-2 gap-3 sm:grid-cols-5">{items.map(([Icon,label]) => <div key={label} className="rounded-2xl border border-black/10 bg-white/80 p-4 text-center"><Icon className="mx-auto mb-2 h-5 w-5 text-sage"/><div className="text-sm font-semibold">{label}</div></div>)}</div>;
}
