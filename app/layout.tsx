import type { Metadata } from "next";
import { Inter, Outfit } from "next/font/google";
import "./globals.css";
import Header from "./components/Header";
import Footer from "./components/Footer";
import AdSenseLoader from './components/AdSenseLoader';
import CookieConsentBanner from './components/CookieConsentBanner';

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "I Am Monkey – Free Online Browser Game",
    template: "%s | I Am Monkey",
  },
  description:
    "Play I Am Monkey online free — Play I Am Monkey free online — no download, no account needed. No download, no account needed.",
  keywords: [
    "I Am Monkey",
    "I Am Monkey online",
    "I Am Monkey free",
    "free online game",
    "browser game",
    "casual game",
  ],
  authors: [{ name: "I Am Monkey Team" }],
  creator: "I Am Monkey",
  publisher: "I Am Monkey",
  metadataBase: new URL("https://iammonkey.online"),
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "I Am Monkey",
    title: "I Am Monkey – Free Online Browser Game",
    description:
      "Play I Am Monkey free in your browser — Play I Am Monkey free online — no download, no account needed.",
    url: "https://iammonkey.online",
  },
  twitter: {
    card: "summary_large_image",
    title: "I Am Monkey – Free Online Browser Game",
    description:
      "Play I Am Monkey free online — no download, no account needed. Play free online!",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

function getPublisherId() {
  const raw = process.env.NEXT_PUBLIC_ADSENSE_PUBLISHER_ID;
  if (!raw) return '';
  return raw.startsWith('ca-pub-') ? raw : `ca-pub-${raw}`;
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const publisherId = getPublisherId();

  return (
    <html lang="en">
        <head>
        <AdSenseLoader publisherId={publisherId} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "WebSite",
              name: "I Am Monkey",
              url: "https://iammonkey.online",
              description:
                "Play I Am Monkey free online — no download, no account needed.",
              potentialAction: {
                "@type": "SearchAction",
                target: {
                  "@type": "EntryPoint",
                  urlTemplate: "https://iammonkey.online/blog?q={search_term_string}",
                },
                "query-input": "required name=search_term_string",
              },
            }),
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Organization",
              name: "I Am Monkey",
              url: "https://iammonkey.online",
              logo: {
                "@type": "ImageObject",
                url: "https://iammonkey.online/og-image.png",
              },
              contactPoint: {
                "@type": "ContactPoint",
                contactType: "customer support",
                url: "https://iammonkey.online/contact",
              },
            }),
          }}
        />
      </head>
      <body className={`${inter.variable} ${outfit.variable}`}>
        <Header />
        <main>{children}</main>
        <Footer />
        <CookieConsentBanner />
      </body>
    </html>
  );
}
