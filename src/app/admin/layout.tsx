import Link from 'next/link';

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return <main className="min-h-screen bg-cream"><div className="border-b border-black/10 bg-white"><div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4"><Link href="/admin" className="font-serif text-2xl text-sage">DirectBnB Admin</Link><nav className="flex gap-4 text-sm font-semibold"><Link href="/admin/properties">Properties</Link><Link href="/admin/bookings">Bookings</Link><Link href="/admin/calendars">Calendars</Link><Link href="/">Public site</Link></nav></div></div><div className="mx-auto max-w-7xl px-4 py-8">{children}</div></main>;
}
