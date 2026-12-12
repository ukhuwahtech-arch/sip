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
  title: 'eRPH KPM Guest Dashboard',
  description: 'A neumorphic guest dashboard built with Next.js and Tailwind CSS',
};

export interface LayoutProps {
  children: React.ReactNode;
}

export default function RootLayout({ children }: LayoutProps) {
  return (
    <html lang="ms" className={poppins.variable}>
      <body className={`${poppins.className} text-[1rem] antialiased`}>
        {children}
      </body>
    </html>
  );
}