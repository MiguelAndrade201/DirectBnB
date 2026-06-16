import { redirect } from 'next/navigation';
import { prisma } from '@/lib/prisma';

async function createProperty(formData: FormData) {
  'use server';
  const name = String(formData.get('name'));
  const slug = String(formData.get('slug'));
  await prisma.property.create({ data: { name, slug, tagline: String(formData.get('tagline')), location: String(formData.get('location')), description: String(formData.get('description')), maxGuests: Number(formData.get('maxGuests')), bedrooms: Number(formData.get('bedrooms')), bathrooms: Number(formData.get('bathrooms')), baseNightlyRate: Number(formData.get('baseNightlyRate')) * 100, cleaningFee: Number(formData.get('cleaningFee') || 0) * 100, serviceFee: Number(formData.get('serviceFee') || 0) * 100, heroImage: String(formData.get('heroImage')), status: 'LIVE' } });
  redirect('/admin/properties');
}

export default function NewPropertyPage() {
  return <div><h1 className="font-serif text-4xl">Add Property</h1><form action={createProperty} className="mt-6 grid max-w-2xl gap-4"><input className="input" name="name" placeholder="Property name" required/><input className="input" name="slug" placeholder="url-slug" required/><input className="input" name="location" placeholder="Location" required/><input className="input" name="tagline" placeholder="Short tagline" required/><textarea className="input" name="description" placeholder="Description" required/><input className="input" name="heroImage" placeholder="Hero image URL" required/><div className="grid grid-cols-3 gap-3"><input className="input" name="maxGuests" type="number" placeholder="Guests" required/><input className="input" name="bedrooms" type="number" placeholder="Bedrooms" required/><input className="input" name="bathrooms" type="number" step=".5" placeholder="Bathrooms" required/></div><div className="grid grid-cols-3 gap-3"><input className="input" name="baseNightlyRate" type="number" placeholder="Nightly $" required/><input className="input" name="cleaningFee" type="number" placeholder="Cleaning $"/><input className="input" name="serviceFee" type="number" placeholder="Service $"/></div><button className="btn-primary">Create Property</button></form></div>;
}
