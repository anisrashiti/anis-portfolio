import type { Metadata } from 'next';
import localFont from 'next/font/local';
import './globals.css';
const manrope = localFont({
  src: [
    {
      path: '../public/fonts/manrope-regular.woff2',
      weight: '400',
      style: 'normal',
    },
    {
      path: '../public/fonts/manrope-semibold.woff2',
      weight: '600',
      style: 'normal',
    },
  ],
  variable: '--font-manrope',
  display: 'swap',
});
export const metadata: Metadata = {
  metadataBase: new URL('https://anis-rashiti-portfolio.anisbaba.chatgpt.site'),
  title: 'Anis Rashiti — Independent Developer',
  description:
    'Independent developer based in Prishtina, Kosovo. Thoughtful websites and distinctive digital experiences at the intersection of design and development.',
};
export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={manrope.variable}>
      <body>{children}</body>
    </html>
  );
}
