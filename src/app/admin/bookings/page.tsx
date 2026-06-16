import { prisma } from '@/lib/prisma';
import { formatMoney } from '@/lib/money';

export default async function AdminBookings() {
  const bookings = await prisma.booking.findMany({ include: { property: true, guest: true }, orderBy: { createdAt: 'desc' } });
  return <div><h1 className="font-serif text-4xl">Bookings</h1><div className="mt-6 overflow-hidden rounded-3xl border bg-white"><table className="w-full text-left text-sm"><thead className="bg-sand/40"><tr><th className="p-4">Guest</th><th>Property</th><th>Dates</th><th>Guests</th><th>Total</th><th>Status</th></tr></thead><tbody>{bookings.map(b=><tr className="border-t" key={b.id}><td className="p-4"><div className="font-semibold">{b.guest.firstName} {b.guest.lastName}</div><div className="text-black/50">{b.guest.email}</div></td><td>{b.property.name}</td><td>{b.checkIn.toLocaleDateString()} → {b.checkOut.toLocaleDateString()}</td><td>{b.guests}</td><td>{formatMoney(b.total)}</td><td>{b.status}</td></tr>)}</tbody></table></div></div>;
}
