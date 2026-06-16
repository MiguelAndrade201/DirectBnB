import Link from 'next/link';
import { prisma } from '@/lib/prisma';

export default async function AdminProperties() {
  const properties = await prisma.property.findMany({ orderBy: { createdAt: 'desc' } });
  return <div><div className="flex items-center justify-between"><h1 className="font-serif text-4xl">Properties</h1><Link href="/admin/properties/new" className="btn-primary">Add Property</Link></div><div className="mt-6 grid gap-4">{properties.map(p=><div key={p.id} className="card flex flex-col gap-4 p-4 md:flex-row md:items-center"><img src={p.heroImage} className="h-32 w-full rounded-2xl object-cover md:w-48" alt=""/><div className="flex-1"><h2 className="font-serif text-2xl">{p.name}</h2><p className="text-black/60">{p.location} · Sleeps {p.maxGuests}</p><p className="mt-2 text-sm text-black/60">/{p.slug}</p></div><Link className="btn-secondary" href={`/properties/${p.slug}`}>View</Link></div>)}</div></div>;
}
