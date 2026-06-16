import Link from 'next/link';
import { prisma } from '@/lib/prisma';
import { PublicNav } from '@/components/PublicNav';
import { BookingWidget } from '@/components/BookingWidget';
import { PropertyCard } from '@/components/PropertyCard';
import { TrustBar } from '@/components/TrustBar';

export default async function HomePage() {
  const properties = await prisma.property.findMany({ where: { status: 'LIVE' }, include: { reviews: true } });
  const primary = properties[0];
  return (
    <main>
      <PublicNav />
      <section className="relative overflow-hidden bg-ink text-white">
        <img src={primary?.heroImage} alt="Vacation rental" className="absolute inset-0 h-full w-full object-cover opacity-55" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/35 to-transparent" />
        <div className="relative mx-auto max-w-7xl px-4 py-20 lg:px-8 lg:py-28">
          <div className="max-w-2xl">
            <h1 className="font-serif text-5xl leading-tight md:text-7xl">Book Your Stay Direct</h1>
            <p className="mt-5 max-w-xl text-xl text-white/85">Get the best rate, secure booking, and direct host support for your next getaway.</p>
          </div>
          <div className="mt-8 max-w-3xl text-ink"><BookingWidget propertySlug={primary?.slug ?? 'juniper-house'} /></div>
        </div>
      </section>
      <section className="mx-auto max-w-7xl px-4 py-8 lg:px-8"><TrustBar /></section>
      <section className="mx-auto max-w-7xl px-4 py-12 lg:px-8">
        <div className="mb-8 flex items-end justify-between gap-4">
          <div><p className="label">Direct booking properties</p><h2 className="font-serif text-4xl">Choose your escape</h2></div>
          <Link className="btn-secondary hidden md:block" href="/properties/juniper-house">View Featured Property</Link>
        </div>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">{properties.map(p => <PropertyCard key={p.id} property={p} />)}</div>
      </section>
      <section className="bg-sage text-white">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 py-16 lg:grid-cols-[1fr_auto] lg:px-8">
          <div><h2 className="font-serif text-4xl">Ready for a better stay?</h2><p className="mt-3 text-white/80">Book direct for personal service, a seamless experience, and campaign-specific pages for every property.</p></div>
          <Link href="/properties/juniper-house" className="self-center rounded-2xl bg-white px-6 py-4 font-semibold text-sage">Book Your Stay Now →</Link>
        </div>
      </section>
    </main>
  );
}
