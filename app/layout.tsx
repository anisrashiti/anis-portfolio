import type { Metadata, Viewport } from 'next';
import localFont from 'next/font/local';
import './globals.css';

const archivo = localFont({
  src: '../public/fonts/archivo-black.ttf',
  variable: '--font-mark',
  display: 'swap',
});
const manrope = localFont({
  src: [
    { path: '../public/fonts/manrope-regular.woff2', weight: '400' },
    { path: '../public/fonts/manrope-semibold.woff2', weight: '600' },
  ],
  variable: '--font-manrope',
  display: 'swap',
});

const title = 'Anis Rashiti — Independent Developer';
const description =
  'Independent developer based in Prishtina, Kosovo. Thoughtful websites and distinctive digital experiences at the intersection of design and development.';

export const metadata: Metadata = {
  metadataBase: new URL('https://anisrashiti.dev'),
  title,
  description,
  alternates: { canonical: '/' },
  openGraph: { title, description, url: '/', type: 'website' },
};

export const viewport: Viewport = { themeColor: '#0f0f0f' };

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${manrope.variable} ${archivo.variable}`}>
      <body>{children}</body>
    </html>
  );
}
