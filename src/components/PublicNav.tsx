import Link from 'next/link';
import { Menu } from 'lucide-react';
import { Logo } from './Logo';

export function PublicNav() {
  return (
    <header className="sticky top-0 z-40 border-b border-black/10 bg-cream/90 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 lg:px-8">
        <Link href="/"><Logo /></Link>
        <nav className="hidden items-center gap-8 text-sm font-medium md:flex">
          <Link href="/#amenities">Amenities</Link>
          <Link href="/#gallery">Gallery</Link>
          <Link href="/#reviews">Reviews</Link>
          <Link href="/#location">Location</Link>
          <Link href="/properties/juniper-house" className="btn-primary py-2.5">Book Direct</Link>
        </nav>
        <button className="rounded-xl border border-black/10 p-2 md:hidden" aria-label="Open menu"><Menu /></button>
      </div>
    </header>
  );
}
