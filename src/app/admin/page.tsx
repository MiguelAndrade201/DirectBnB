import { prisma } from '@/lib/prisma';
import { formatMoney } from '@/lib/money';

export default async function AdminDashboard() {
  const [properties, bookings, feeds] = await Promise.all([prisma.property.count(), prisma.booking.findMany({ include: { property: true, guest: true }, orderBy: { createdAt: 'desc' }, take: 5 }), prisma.calendarFeed.count()]);
  const revenue = bookings.reduce((sum,b)=>sum+b.total,0);
  return <div><h1 className="font-serif text-4xl">Dashboard</h1><div className="mt-6 grid gap-4 md:grid-cols-3"><div className="card p-6"><div className="text-sm text-black/60">Properties</div><div className="text-4xl font-bold">{properties}</div></div><div className="card p-6"><div className="text-sm text-black/60">Calendar feeds</div><div className="text-4xl font-bold">{feeds}</div></div><div className="card p-6"><div className="text-sm text-black/60">Recent booking value</div><div className="text-4xl font-bold">{formatMoney(revenue)}</div></div></div><h2 className="mt-10 font-serif text-3xl">Recent bookings</h2><div className="mt-4 overflow-hidden rounded-3xl border bg-white"><table className="w-full text-left text-sm"><thead className="bg-sand/40"><tr><th className="p-4">Guest</th><th>Property</th><th>Dates</th><th>Total</th><th>Status</th></tr></thead><tbody>{bookings.map(b=><tr className="border-t" key={b.id}><td className="p-4">{b.guest.firstName} {b.guest.lastName}</td><td>{b.property.name}</td><td>{b.checkIn.toDateString()} → {b.checkOut.toDateString()}</td><td>{formatMoney(b.total)}</td><td>{b.status}</td></tr>)}</tbody></table></div></div>;
}
