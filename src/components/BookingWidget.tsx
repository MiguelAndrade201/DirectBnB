'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';

export function BookingWidget({ propertySlug, compact = false }: { propertySlug: string; compact?: boolean }) {
  const router = useRouter();
  const [checkIn, setCheckIn] = useState('2026-07-10');
  const [checkOut, setCheckOut] = useState('2026-07-14');
  const [guests, setGuests] = useState('4');
  const [promo, setPromo] = useState('');

  function submit(e: React.FormEvent) {
    e.preventDefault();
    const params = new URLSearchParams({ checkIn, checkOut, guests, promo });
    router.push(`/properties/${propertySlug}/book?${params.toString()}`);
  }

  return (
    <form onSubmit={submit} className="card p-4 md:p-5">
      <div className={compact ? 'grid gap-3' : 'grid gap-3 md:grid-cols-3'}>
        <label><span className="label">Check-in</span><input className="input mt-1" type="date" value={checkIn} onChange={e => setCheckIn(e.target.value)} required /></label>
        <label><span className="label">Check-out</span><input className="input mt-1" type="date" value={checkOut} onChange={e => setCheckOut(e.target.value)} required /></label>
        <label><span className="label">Guests</span><select className="input mt-1" value={guests} onChange={e => setGuests(e.target.value)}>{Array.from({ length: 12 }, (_, i) => i + 1).map(n => <option key={n}>{n}</option>)}</select></label>
      </div>
      <div className="mt-3 grid gap-3 md:grid-cols-[1fr_auto]">
        <label><span className="label">Promo code optional</span><input className="input mt-1" placeholder="Enter code" value={promo} onChange={e => setPromo(e.target.value)} /></label>
        <button className="btn-primary mt-5 md:min-w-52" type="submit">Check Availability</button>
      </div>
    </form>
  );
}
