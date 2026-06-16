import { notFound } from 'next/navigation';
import { prisma } from '@/lib/prisma';
import { PublicNav } from '@/components/PublicNav';
import { BookingWidget } from '@/components/BookingWidget';
import { PropertySummary } from '@/components/PropertySummary';
import { TrustBar } from '@/components/TrustBar';
import { formatMoney } from '@/lib/money';
import { Flame, MapPin, Star, Wifi } from 'lucide-react';

export default async function PropertyPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const property = await prisma.property.findUnique({
    where: { slug },
    include: { images: { orderBy: { sortOrder: 'asc' } }, reviews: true, amenities: { include: { amenity: true } } }
  });
  if (!property) notFound();
  return (
    <main>
      <PublicNav />
      <section className="relative overflow-hidden bg-ink text-white">
        <img src={property.heroImage} alt={property.name} className="absolute inset-0 h-full w-full object-cover opacity-55" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-transparent" />
        <div className="relative mx-auto max-w-7xl px-4 py-16 lg:grid lg:grid-cols-[1fr_520px] lg:gap-10 lg:px-8 lg:py-24">
          <div className="self-center">
            <p className="mb-3 flex items-center gap-2 text-white/80"><MapPin size={18}/>{property.location}</p>
            <h1 className="font-serif text-5xl leading-tight md:text-7xl">{property.name}</h1>
            <p className="mt-5 max-w-2xl text-xl text-white/85">{property.tagline}</p>
          </div>
          <div className="mt-8 text-ink lg:mt-0"><BookingWidget propertySlug={property.slug} compact /></div>
        </div>
      </section>
      <section className="mx-auto max-w-7xl px-4 py-8 lg:px-8"><TrustBar /></section>
      <section className="mx-auto grid max-w-7xl gap-6 px-4 py-10 lg:grid-cols-[1.25fr_.75fr] lg:px-8">
        <div id="gallery" className="card overflow-hidden p-4">
          <div className="grid grid-cols-2 gap-3 md:grid-cols-4">{property.images.map(img => <img key={img.id} src={img.url} alt={img.alt} className="h-44 w-full rounded-2xl object-cover" />)}</div>
        </div>
        <div className="card p-6">
          <h2 className="font-serif text-3xl">Property highlights</h2>
          <p className="mt-3 text-black/70">{property.description}</p>
          <div className="mt-5"><PropertySummary property={property} /></div>
          <p className="mt-5 font-semibold">From {formatMoney(property.baseNightlyRate)} per night</p>
        </div>
      </section>
      <section id="amenities" className="mx-auto max-w-7xl px-4 py-10 lg:px-8">
        <h2 className="font-serif text-4xl">Amenities</h2>
        <div className="mt-6 grid grid-cols-2 gap-4 md:grid-cols-4">{property.amenities.map(({ amenity }) => <div key={amenity.id} className="rounded-2xl border border-black/10 bg-white/80 p-5"><Wifi className="mb-3 h-6 w-6 text-sage"/><div className="font-semibold">{amenity.name}</div></div>)}</div>
      </section>
      <section id="reviews" className="mx-auto max-w-7xl px-4 py-10 lg:px-8">
        <h2 className="font-serif text-4xl">Guest Reviews</h2>
        <div className="mt-6 grid gap-4 md:grid-cols-3">{property.reviews.map(review => <div key={review.id} className="card p-6"><div className="mb-3 flex text-yellow-500">{Array.from({length: review.rating}).map((_,i)=><Star key={i} fill="currentColor" size={18}/>)}</div><p className="text-black/75">“{review.body}”</p><div className="mt-4 text-sm font-semibold">— {review.guestName}</div></div>)}</div>
      </section>
      <section id="location" className="mx-auto max-w-7xl px-4 py-10 lg:px-8"><div className="card grid gap-6 p-6 md:grid-cols-2"><div><h2 className="font-serif text-4xl">Great Location</h2><p className="mt-4 text-black/70">{property.address ?? property.location}. Minutes from local restaurants, attractions, and scenic day trips.</p></div><div className="rounded-3xl bg-sand/50 p-8 text-center"><MapPin className="mx-auto h-12 w-12 text-sage"/><p className="mt-3 font-semibold">Map placeholder</p><p className="text-sm text-black/60">Replace with Google Maps or Mapbox embed.</p></div></div></section>
    </main>
  );
}
