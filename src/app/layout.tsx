import type {Metadata} from 'next';
import './globals.css';
import { Toaster } from '@/components/ui/toaster';
import { MobileGuard } from '@/components/mobile-guard';

export const metadata: Metadata = {
  title: 'MarketPulse Terminal',
  description: 'A Bank of America internal demo tool inspired by the Bloomberg Terminal.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="true" />
        <link href="https://fonts.googleapis.com/css2?family=Arial&family=IBM+Plex+Mono:wght@400;500;700&display=swap" rel="stylesheet" />
      </head>
      <body className="font-body antialiased min-w-[1280px] bg-black">
        <MobileGuard>
          {children}
          <div className="scanline" />
        </MobileGuard>
        <Toaster />
      </body>
    </html>
  );
}
