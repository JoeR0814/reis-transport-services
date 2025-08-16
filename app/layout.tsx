import type { Metadata } from 'next';
import { Geist } from 'next/font/google';
import './globals.css';
import dynamic from 'next/dynamic';

// Client Components with SSR
const Navbar = dynamic(() => import('./components/Navbar'), { ssr: true });
const Footer = dynamic(() => import('./components/Footer'), { ssr: true });

const geist = Geist({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-geist',
});

export const metadata: Metadata = {
  title: 'Reis Transporting Services | Professional Trucking Solutions',
  description: 'Your reliable partner for safe and efficient transportation solutions. Specializing in general goods transport with our professional trucking services.',
  keywords: ['trucking', 'transportation', 'freight', 'hauling', 'delivery', 'transport services'],
  authors: [{ name: 'Joe Reis' }],
  creator: 'Reis Transporting Services',
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#1e40af' },
    { media: '(prefers-color-scheme: dark)', color: '#1e40af' },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={geist.variable}>
      <body className="font-sans bg-gray-50 min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-grow pt-20">{children}</main>
        <Footer />
      </body>
    </html>
  );
}

