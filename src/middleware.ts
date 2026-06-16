import { NextRequest, NextResponse } from 'next/server';

export function middleware(req: NextRequest) {
  if (!req.nextUrl.pathname.startsWith('/admin')) return NextResponse.next();

  const adminEmail = process.env.ADMIN_EMAIL ?? 'admin@example.com';
  const adminPassword = process.env.ADMIN_PASSWORD ?? 'change-this-password';
  const auth = req.headers.get('authorization');

  if (auth?.startsWith('Basic ')) {
    const [email, password] = atob(auth.slice(6)).split(':');
    if (email === adminEmail && password === adminPassword) return NextResponse.next();
  }

  return new NextResponse('Authentication required', {
    status: 401,
    headers: { 'WWW-Authenticate': 'Basic realm="DirectBnB Admin"' }
  });
}

export const config = { matcher: ['/admin/:path*'] };
