import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'GSAP + Next.js Motion Studio',
  description: 'SSR-safe GSAP 3.15 timelines, ScrollTrigger, and matchMedia in Next.js 16 App Router.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
