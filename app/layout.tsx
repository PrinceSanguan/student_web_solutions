import { Analytics } from '@vercel/analytics/next';
import { SpeedInsights } from '@vercel/speed-insights/next';
import type { Metadata, Viewport } from 'next';
import { Inter, Oswald } from 'next/font/google';

import { MARK_PATH, SHARE_PATH, SITE_NAME, SITE_URL } from '@/lib/site';

import './globals.css';

const inter = Inter({
    subsets: ['latin'],
    weight: ['400', '600'],
    variable: '--font-inter',
    display: 'swap',
});

/** Headline font of the brand kit and the app banners. */
const oswald = Oswald({
    subsets: ['latin'],
    weight: ['600'],
    variable: '--font-oswald',
    display: 'swap',
});

const description = 'Custom business systems, websites, mobile apps and games, made in the Philippines by Prince Sanguan.';

export const metadata: Metadata = {
    metadataBase: new URL(SITE_URL),
    title: { default: SITE_NAME, template: `%s | ${SITE_NAME}` },
    description,
    alternates: { canonical: '/' },
    openGraph: {
        type: 'website',
        locale: 'en_PH',
        siteName: SITE_NAME,
        url: '/',
        title: SITE_NAME,
        description,
        images: [{ url: SHARE_PATH, width: 1200, height: 630, alt: `${SITE_NAME}: We don't hand over demos. We hand over systems.` }],
    },
    twitter: { card: 'summary_large_image', title: SITE_NAME, description, images: [SHARE_PATH] },
    icons: { icon: MARK_PATH, shortcut: MARK_PATH, apple: MARK_PATH },
};

export const viewport: Viewport = {
    width: 'device-width',
    initialScale: 1,
    colorScheme: 'light',
    themeColor: '#ffffff',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
    return (
        <html lang="en" className={`${inter.variable} ${oswald.variable}`}>
            <body className="antialiased">
                {children}
                {/* Both report only from a Vercel deployment; locally they are no-ops. */}
                <Analytics />
                <SpeedInsights />
            </body>
        </html>
    );
}
