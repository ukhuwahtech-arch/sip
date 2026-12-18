// src/app/layout.tsx
import type { Metadata } from 'next';
import { Poppins } from 'next/font/google';
import './globals.css';

const poppins = Poppins({
  subsets: ['latin'],
  weight: ['400', '500', '700'],
  variable: '--font-poppins',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'eRPH Online',
  description: 'Sistem Integrasi Pengajaran',
  icons: {
    icon: '/images/jata-kedah.png',
    apple: '/images/jata-kedah.png',
  },
  openGraph: {
    title: 'eRPH Online',
    description: 'Sistem Integrasi Pengajaran',
    siteName: 'eRPH Online',
    images: ['/images/jata-kedah.png'],
  },
};

export interface LayoutProps {
  children: React.ReactNode;
}

export default function RootLayout({ children }: LayoutProps) {
  return (
    <html lang="ms" className={poppins.variable}>
      <body className={`${poppins.className} antialiased`}>
        {children}
      </body>
    </html>
  );
}