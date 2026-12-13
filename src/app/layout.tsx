import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { config } from "@content/config";
import { t } from "@/lib/contenu";
import "./globals.css";

// Plus Jakarta Sans en local, police variable (OFL), graisses 400 à 800. Aucune requête vers un tiers.
const jakarta = localFont({
  src: "./fonts/plus-jakarta-sans-latin.woff2",
  variable: "--font-jakarta",
  weight: "400 800",
  display: "swap",
  preload: true,
});
const jakartaExt = localFont({
  src: "./fonts/plus-jakarta-sans-latin-ext.woff2",
  variable: "--font-jakarta-ext",
  weight: "400 800",
  display: "swap",
  preload: false,
});

const indexable = !!config.siteUrl;

export const metadata: Metadata = {
  ...(config.siteUrl ? { metadataBase: new URL(config.siteUrl) } : {}),
  title: t.meta.title,
  description: t.meta.description,
  applicationName: config.nom,
  robots: indexable ? { index: true, follow: true } : { index: false, follow: false },
  ...(config.siteUrl ? { alternates: { canonical: "/" } } : {}),
  openGraph: {
    type: "website",
    locale: "fr_FR",
    siteName: config.nom,
    title: t.meta.title,
    description: t.meta.description,
    ...(config.siteUrl ? { url: "/" } : {}),
    images: [{ url: "/og-bebop360.png", width: 1200, height: 630, alt: t.hero.titre }],
  },
  twitter: { card: "summary_large_image", title: t.meta.title, description: t.meta.description, images: ["/og-bebop360.png"] },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  themeColor: "#ffffff",
  colorScheme: "light",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="fr" className={`${jakarta.variable} ${jakartaExt.variable}`}>
      <head>
        {/* Marque la présence de JS : sans JS, les réponses repliées restent visibles. */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
      </head>
      <body className="min-h-dvh">{children}</body>
    </html>
  );
}
