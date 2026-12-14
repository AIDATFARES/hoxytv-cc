import { Rethink_Sans, Red_Hat_Text } from 'next/font/google';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { FloatingWhatsApp } from '@/components/Chrome';
import { JsonLd } from '@/components/ui';
import { site } from '@/config/site';
import { graph, organizationLd, websiteLd } from '@/lib/jsonld';
import '@/styles/tokens.css';
import '@/styles/base.css';
import '@/styles/components.css';
import '@/styles/sections.css';
import '@/styles/mi.css';
import '@/styles/tt.css';
import '@/styles/hx.css';

const instrument = Red_Hat_Text({ subsets: ['latin'], variable: '--font-body-face', display: 'swap' });
const archivo = Rethink_Sans({ subsets: ['latin'], variable: '--font-head', display: 'swap' });

export const metadata = {
  metadataBase: new URL(site.url),
  title: { default: 'HoxyTV | Best IPTV Provider, 4K Sport & 200,000+ VOD', template: '%s | HoxyTV' },
  description: site.description,
  applicationName: site.name,
  manifest: '/manifest.webmanifest',
  formatDetection: { telephone: false },
  openGraph: {
    siteName: site.name,
    type: 'website',
    locale: site.ogLocale,
    images: [{ url: site.ogImage, width: 1200, height: 630, alt: 'HoxyTV: 4K IPTV with 50,000+ live channels and 200,000+ VOD movies and series' }],
  },
  twitter: { card: 'summary_large_image' },
  ...verificationMeta(),
};

/** Only emit verification tags that have a real code in config/site.js. */
function verificationMeta() {
  const { google, bing, yandex } = site.verification || {};
  if (!google && !bing && !yandex) return {};
  return {
    verification: {
      ...(google ? { google } : {}),
      ...(yandex ? { yandex } : {}),
      ...(bing ? { other: { 'msvalidate.01': bing } } : {}),
    },
  };
}

export const viewport = {
  themeColor: site.themeColor,
  colorScheme: 'light',
};

export default function RootLayout({ children }) {
  return (
    <html lang={site.locale} className={`${instrument.variable} ${archivo.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
      </head>
      <body>
                <a href="#main" className="skip-link">
          Skip to content
        </a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <FloatingWhatsApp />
        <JsonLd data={graph(organizationLd(), websiteLd())} />
      </body>
    </html>
  );
}
