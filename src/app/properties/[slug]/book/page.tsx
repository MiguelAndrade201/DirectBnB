import { notFound } from 'next/navigation';
import { prisma } from '@/lib/prisma';
import { formatMoney } from '@/lib/money';
import { nightsBetween } from '@/lib/dates';
import { isAvailable } from '@/lib/availability';
import BookingForm from './BookingForm';

export default async function BookPage({ params, searchParams }: { params: Promise<{ slug: string }>, searchParams: Promise<Record<string,string|undefined>> }) {
  const { slug } = await params;
  const sp = await searchParams;
  const property = await prisma.property.findUnique({ where: { slug } });
  if (!property) notFound();
  const checkIn = new Date(sp.checkIn ?? '');
  const checkOut = new Date(sp.checkOut ?? '');
  const guests = Number(sp.guests ?? 1);
  const nights = nightsBetween(checkIn, checkOut);
  const availability = nights > 0 ? await isAvailable(property.id, checkIn, checkOut) : { available: false, conflict: null };
  const taxes = Math.round((property.baseNightlyRate * nights + property.cleaningFee + property.serviceFee) * 0.08);
  const total = property.baseNightlyRate * nights + property.cleaningFee + property.serviceFee + taxes;

  return <main className="min-h-screen bg-cream px-4 py-8"><div className="mx-auto max-w-3xl"><div className="card p-6"><h1 className="font-serif text-4xl">Reserve {property.name}</h1><p className="mt-2 text-black/60">{property.location} · {guests} guests · {nights} nights</p><div className="mt-6 rounded-2xl bg-white p-5"><div className="flex justify-between"><span>Nightly rate x {nights}</span><span>{formatMoney(property.baseNightlyRate*nights)}</span></div><div className="mt-2 flex justify-between"><span>Cleaning fee</span><span>{formatMoney(property.cleaningFee)}</span></div><div className="mt-2 flex justify-between"><span>Service fee</span><span>{formatMoney(property.serviceFee)}</span></div><div className="mt-2 flex justify-between"><span>Estimated taxes</span><span>{formatMoney(taxes)}</span></div><div className="mt-4 border-t pt-4 flex justify-between text-xl font-bold"><span>Total</span><span>{formatMoney(total)}</span></div></div>{!availability.available ? <div className="mt-4 rounded-2xl bg-red-50 p-4 text-red-700">Those dates are unavailable. Please go back and choose new dates.</div> : <BookingForm propertyId={property.id} checkIn={sp.checkIn!} checkOut={sp.checkOut!} guests={guests} nights={nights} nightlyRate={property.baseNightlyRate} cleaningFee={property.cleaningFee} serviceFee={property.serviceFee} taxes={taxes} total={total} />}</div></div></main>;
}
