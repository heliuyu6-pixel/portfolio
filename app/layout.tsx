import type { Metadata } from 'next';
import { Geist, Geist_Mono } from 'next/font/google';
import './globals.css';

const geistSans = Geist({ variable: '--font-geist-sans', subsets: ['latin'] });
const geistMono = Geist_Mono({ variable: '--font-geist-mono', subsets: ['latin'] });
const siteOrigin = process.env.NEXT_PUBLIC_SITE_ORIGIN ?? 'https://he-liuyu-portfolio.heliuyu6.chatgpt.site';

export const metadata: Metadata = {
  metadataBase: new URL(siteOrigin),
  title: '何柳雨 — Visual Designer',
  description: '何柳雨的品牌、视觉系统与创意设计作品集。Curiosity transformed into visual systems you can feel.',
  openGraph: {
    title: '何柳雨 / HE LIUYU — Visual Designer',
    description: 'I turn curiosity into visual systems you can feel.',
    images: [{ url: '/og.png', width: 1200, height: 630, alt: '何柳雨视觉设计作品集' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: '何柳雨 / HE LIUYU — Visual Designer',
    description: 'I turn curiosity into visual systems you can feel.',
    images: ['/og.png'],
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="zh-CN"><body className={`${geistSans.variable} ${geistMono.variable}`}>{children}</body></html>;
}
