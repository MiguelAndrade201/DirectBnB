import './globals.css';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'DirectBnB Starter',
  description: 'Direct booking website for vacation rental properties'
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
