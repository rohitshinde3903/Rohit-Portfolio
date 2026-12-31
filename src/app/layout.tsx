import type { Metadata, Viewport } from 'next';
import React from 'react';
import '../app/globals.css';
import CustomCursor from './components/ui/CustomCursor';

export const metadata: Metadata = {
  title: 'Rohit Shinde — The Game Changer | AI Engineer & Systems Architect',
  description:
    'Rohit Shinde — AI Engineer, Systems Architect, Builder. Transforming ideas into high-throughput systems and autonomous experiences.',
  icons: {
    icon: '/images/icon.ico',
  },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500;600;700&family=Space+Grotesk:wght@300;400;500;600;700&family=Syne:wght@700;800;900&display=swap"
          rel="stylesheet"
        />
      </head>
      <body
        className="bg-obsidian text-slate-100 font-sans antialiased selection:bg-white selection:text-black overflow-hidden"
        suppressHydrationWarning
      >
        <div className="paper-grain" aria-hidden="true" />
        <CustomCursor />
        {children}
      </body>
    </html>
  );
}
