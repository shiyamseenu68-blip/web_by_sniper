import './globals.css';
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';

const inter = Inter({ subsets: ['latin'], weight: ['300', '400', '600', '700', '800'] });

export const metadata: Metadata = {
  metadataBase: new URL('https://shiyam-site.vercel.app'),
  title: 'Shiyam — Web Developer & Creative Programmer',
  description: 'Premium portfolio of Shiyam, a passionate web developer from India. Specializing in Frontend Development, JavaScript Applications, and Creative Web Experiences.',
  keywords: ['Shiyam', 'Web Developer', 'Frontend Developer', 'JavaScript Developer', 'Portfolio', 'React', 'Next.js'],
  authors: [{ name: 'Shiyam' }],
  openGraph: {
    title: 'Shiyam — Web Developer & Creative Programmer',
    description: 'Premium portfolio of Shiyam, a passionate web developer from India.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Shiyam — Web Developer & Creative Programmer',
    description: 'Premium portfolio of Shiyam, a passionate web developer from India.',
  },
  robots: 'index, follow',
  viewport: 'width=device-width, initial-scale=1',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={inter.className}>{children}</body>
    </html>
  );
}
