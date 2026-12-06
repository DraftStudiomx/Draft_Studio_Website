import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { NextIntlClientProvider } from "next-intl";
import { getLocale, getMessages } from "next-intl/server";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { GoogleAnalytics } from "@next/third-parties/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Draft Studio · Estudio de diseño y desarrollo web en León, México",
    template: "%s — Draft Studio",
  },
  description:
    "Estudio digital en León, Gto. Sitios web, e-commerce y automatización con IA hechos a medida para equipos en México, USA y el mundo.",
  keywords: [
    "web design", "web development", "diseño web", "desarrollo web",
    "branding", "SEO", "Next.js", "automatización con IA", "AI automation",
    "León", "Guanajuato", "México", "Draft Studio",
  ],
  authors:  [{ name: "Draft Studio", url: "https://draftstudio.mx" }],
  creator:  "Draft Studio",
  metadataBase: new URL("https://draftstudio.mx"),
  openGraph: {
    type:            "website",
    locale:          "es_MX",
    alternateLocale: "en_US",
    url:             "https://draftstudio.mx",
    siteName:        "Draft Studio",
    title:           "Draft Studio · Estudio de diseño y desarrollo web",
    description:     "Sitios web, e-commerce y automatización con IA hechos a medida. León, México · USA · Mundo.",
    images: [{ url: "https://draftstudio.mx/opengraph-image", width: 1200, height: 630, alt: "Draft Studio" }],
  },
  twitter: {
    card:        "summary_large_image",
    title:       "Draft Studio · Estudio de diseño y desarrollo web",
    description: "Sitios web, e-commerce y automatización con IA hechos a medida. León, México · USA · Mundo.",
    images:      ["https://draftstudio.mx/opengraph-image"],
  },
  robots: {
    index:  true,
    follow: true,
    googleBot: {
      index:               true,
      follow:              true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet":       -1,
    },
  },
  icons: {
    icon: [
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/favicon-96x96.png", sizes: "96x96", type: "image/png" },
    ],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180" }],
  },
  manifest: "/site.webmanifest",
};

/**
 * Root layout — provides <html>, <body>, and a base NextIntlClientProvider.
 * The [locale]/layout.tsx adds its own scoped provider on top (nested providers are fine).
 * suppressHydrationWarning allows [locale]/layout to set lang dynamically.
 */
export default async function RootLayout({ children }: { children: React.ReactNode }) {
  // Base provider so top-level routes (app/page.tsx, app/contact/page.tsx, etc.)
  // can use next-intl hooks without their own layout wrapper.
  const messages = await getMessages();
  // Server-rendered lang so crawlers (Google, Bing) see the page language.
  const locale   = await getLocale();

  return (
    <html lang={locale === "en" ? "en" : "es-MX"} suppressHydrationWarning className={`${geistSans.variable} ${geistMono.variable}`}>
      <head>
        {/* Performance: preconnect to Sanity CDN */}
        <link rel="preconnect" href="https://cdn.sanity.io" />
        <link rel="dns-prefetch" href="https://cdn.sanity.io" />
        {/* Theme color — light / dark */}
        <meta name="theme-color" media="(prefers-color-scheme: light)" content="#F1EEE5" />
        <meta name="theme-color" media="(prefers-color-scheme: dark)"  content="#0E0E12" />
      </head>
      <body className="min-h-screen antialiased">
        <NextIntlClientProvider messages={messages}>
          {children}
        </NextIntlClientProvider>
        <Analytics />
        <SpeedInsights />
        {process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID && (
          <GoogleAnalytics gaId={process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID} />
        )}
      </body>
    </html>
  );
}
