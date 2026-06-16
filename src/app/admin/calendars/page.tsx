import { redirect } from 'next/navigation';
import { prisma } from '@/lib/prisma';

async function addFeed(formData: FormData) {
  'use server';
  await prisma.calendarFeed.create({
    data: {
      propertyId: String(formData.get('propertyId')),
      name: String(formData.get('name')),
      source: String(formData.get('source')),
      feedUrl: String(formData.get('feedUrl'))
    }
  });
  redirect('/admin/calendars');
}

async function addManualBlock(formData: FormData) {
  'use server';
  await prisma.calendarBlock.create({
    data: {
      propertyId: String(formData.get('propertyId')),
      source: 'MANUAL',
      startDate: new Date(String(formData.get('startDate'))),
      endDate: new Date(String(formData.get('endDate'))),
      title: String(formData.get('title') || 'Manual block'),
      notes: String(formData.get('notes') || '')
    }
  });
  redirect('/admin/calendars');
}

async function syncFeeds() {
  'use server';
  const { syncAllFeeds } = await import('@/lib/ical');
  await syncAllFeeds();
  redirect('/admin/calendars');
}

export default async function CalendarsPage() {
  const [properties, feeds, blocks] = await Promise.all([
    prisma.property.findMany(),
    prisma.calendarFeed.findMany({ include: { property: true } }),
    prisma.calendarBlock.findMany({ include: { property: true }, orderBy: { startDate: 'asc' }, take: 50 })
  ]);

  return (
    <div>
      <div className="flex items-center justify-between">
        <h1 className="font-serif text-4xl">Calendar Feeds</h1>
        <form action={syncFeeds}><button className="btn-primary">Sync All Feeds</button></form>
      </div>

      <section className="mt-6 grid gap-6 lg:grid-cols-2">
        <form action={addFeed} className="card grid gap-3 p-5">
          <h2 className="font-serif text-2xl">Add Airbnb / Booking.com iCal Feed</h2>
          <select name="propertyId" className="input">{properties.map(p => <option key={p.id} value={p.id}>{p.name}</option>)}</select>
          <select name="source" className="input"><option value="AIRBNB">Airbnb</option><option value="BOOKING_COM">Booking.com</option><option value="VRBO">VRBO</option></select>
          <input name="name" className="input" placeholder="Feed name, e.g. Airbnb calendar" required />
          <input name="feedUrl" className="input" placeholder="https://...ics" required />
          <button className="btn-primary">Add Feed</button>
        </form>

        <form action={addManualBlock} className="card grid gap-3 p-5">
          <h2 className="font-serif text-2xl">Manually Block Dates</h2>
          <select name="propertyId" className="input">{properties.map(p => <option key={p.id} value={p.id}>{p.name}</option>)}</select>
          <input name="title" className="input" placeholder="Reason, e.g. Maintenance" />
          <div className="grid grid-cols-2 gap-3"><input name="startDate" className="input" type="date" required /><input name="endDate" className="input" type="date" required /></div>
          <textarea name="notes" className="input" placeholder="Internal notes" />
          <button className="btn-primary">Block Dates</button>
        </form>
      </section>

      <h2 className="mt-10 font-serif text-3xl">Feeds</h2>
      <div className="mt-4 grid gap-3">{feeds.map(f => <div key={f.id} className="rounded-2xl bg-white p-4"><strong>{f.name}</strong> · {f.source} · {f.property.name}<div className="truncate text-xs text-black/50">{f.feedUrl}</div><div className="text-xs text-black/50">Last synced: {f.lastSyncedAt?.toLocaleString() ?? 'Never'}</div></div>)}</div>

      <h2 className="mt-10 font-serif text-3xl">Blocked Dates</h2>
      <div className="mt-4 grid gap-2">{blocks.map(b => <div key={b.id} className="rounded-xl bg-white p-3 text-sm">{b.property.name}: {b.startDate.toLocaleDateString()} → {b.endDate.toLocaleDateString()} · {b.source} · {b.title}</div>)}</div>

      <h2 className="mt-10 font-serif text-3xl">Your Direct iCal Feeds</h2>
      <div className="mt-4 grid gap-2">{properties.map(p => <div key={p.id} className="rounded-xl bg-white p-3 text-sm"><strong>{p.name}</strong><div className="truncate text-black/60">/api/properties/{p.slug}/ical</div><p className="text-xs text-black/50">Import this URL into Airbnb / Booking.com to block direct bookings there.</p></div>)}</div>
    </div>
  );
}
