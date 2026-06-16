import { NextResponse } from 'next/server';
import { z } from 'zod';
import { prisma } from '@/lib/prisma';
import { isAvailable } from '@/lib/availability';

const schema = z.object({
  propertyId: z.string(), firstName: z.string(), lastName: z.string(), email: z.string().email(), phone: z.string().optional().nullable(),
  checkIn: z.string(), checkOut: z.string(), guests: z.number(), nights: z.number(), nightlyRate: z.number(), cleaningFee: z.number(), serviceFee: z.number(), taxes: z.number(), total: z.number(), notes: z.string().optional().nullable()
});

export async function POST(req: Request) {
  const parsed = schema.safeParse(await req.json());
  if (!parsed.success) return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 });
  const data = parsed.data;
  const checkIn = new Date(data.checkIn); const checkOut = new Date(data.checkOut);
  const availability = await isAvailable(data.propertyId, checkIn, checkOut);
  if (!availability.available) return NextResponse.json({ error: 'Dates unavailable', conflict: availability.conflict }, { status: 409 });
  const guest = await prisma.guest.create({ data: { firstName: data.firstName, lastName: data.lastName, email: data.email, phone: data.phone ?? undefined } });
  const booking = await prisma.booking.create({ data: { propertyId: data.propertyId, guestId: guest.id, checkIn, checkOut, guests: data.guests, nights: data.nights, nightlyRate: data.nightlyRate, cleaningFee: data.cleaningFee, serviceFee: data.serviceFee, taxes: data.taxes, total: data.total, notes: data.notes ?? undefined, status: 'PENDING' } });
  return NextResponse.json({ bookingId: booking.id });
}
