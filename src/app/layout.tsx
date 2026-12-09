import type { Metadata, Viewport } from 'next';
import { Cormorant_Garamond, Inter, Montserrat, Syne, Plus_Jakarta_Sans, Space_Grotesk, JetBrains_Mono } from 'next/font/google';
import AnimatedNavigation from '@/components/navigation/AnimatedNavigation';
import FloatingLamp from '@/components/ui/FloatingLamp';
import { PageTransitionProvider } from '@/components/transitions/PageTransitionProvider';
import './globals.css';

const cormorant = Cormorant_Garamond({
  variable: '--font-serif-cormorant',
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  style: ['normal', 'italic'],
  display: 'swap',
});

const inter = Inter({
  variable: '--font-sans-inter',
  subsets: ['latin'],
  display: 'swap',
});

const montserrat = Montserrat({
  variable: '--font-montserrat-var',
  subsets: ['latin'],
  weight: ['600', '700', '800', '900'],
  display: 'swap',
});

const syne = Syne({
  variable: '--font-hero-syne',
  subsets: ['latin'],
  weight: ['700', '800'],
  display: 'swap',
});

const plusJakarta = Plus_Jakarta_Sans({
  variable: '--font-display-jakarta',
  subsets: ['latin'],
  weight: ['600', '700', '800'],
  display: 'swap',
});

const spaceGrotesk = Space_Grotesk({
  variable: '--font-display-space',
  subsets: ['latin'],
  weight: ['600', '700'],
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  variable: '--font-mono-jetbrains',
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Parampreet Singh — Developer · Creative Thinker',
  description:
    'Building digital experiences, solving real problems, and exploring what’s next in technology.',
  icons: {
    icon: '/favicon.ico',
  },
};

export const viewport: Viewport = {
  themeColor: '#FFFFFF',
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${cormorant.variable} ${inter.variable} ${montserrat.variable} ${syne.variable} ${plusJakarta.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable}`}>
      <body className="min-h-screen bg-white text-[#111111] antialiased selection:bg-neutral-200 selection:text-black">
        <PageTransitionProvider>
          {/* Premium Full-Screen Split-Panel Navigation Menu */}
          <AnimatedNavigation />
          <main>{children}</main>
          {/* Minimal Animated Metallic Desk Lamp with Name Reveal */}
          <FloatingLamp />
        </PageTransitionProvider>
      </body>
    </html>
  );
}
