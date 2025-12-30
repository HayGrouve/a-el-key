import "@/styles/globals.css";

import { type Metadata, type Viewport } from "next";
import { Inter, Montserrat } from "next/font/google";
import { ConvexClientProvider } from "@/providers/ConvexClientProvider";
import { Toaster } from "@/components/ui/sonner";
import ErrorBoundary from "@/components/layout/ErrorBoundary";
import { BASE_URL } from "@/lib/constants";

export const metadata: Metadata = {
  // ... existing metadata ...
  metadataBase: new URL(BASE_URL),
  title: {
    default: "Мебели на Андрей Какрински | София и Нови Искър",
    template: "%s | Андрей Какрински",
  },
  description:
    "Професионално дърводелство и изработка на мебели по поръчка в София и Нови Искър. Кухни, спални, гардероби и уникални решения от масив и МДФ.",
  keywords: [
    "мебели по поръчка",
    "дърводелски услуги софия",
    "кухни по поръчка",
    "изработка на мебели нови искър",
    "мебели от масив",
    "андрай какрински",
    "а-ел-кей мебели",
  ],
  authors: [{ name: "Андрей Какрински" }],
  creator: "Андрей Какрински",
  publisher: "Андрей Какрински",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Мебели на Андрей Какрински",
    description:
      "Модерно дърводелство и мебели по поръчка с качество без компромис.",
    url: BASE_URL,
    siteName: "Мебели Андрей Какрински",
    locale: "bg_BG",
    type: "website",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Мебели Андрей Какрински",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Мебели на Андрей Какрински",
    description: "Модерно дърводелство и мебели по поръчка.",
    images: ["/og-image.jpg"],
  },
  icons: {
    icon: [
      { url: "/favicon.ico" },
      { url: "/icon.png", type: "image/png", sizes: "32x32" },
    ],
    apple: [{ url: "/apple-icon.png", sizes: "180x180", type: "image/png" }],
  },
  manifest: "/manifest.json",
};

export const viewport: Viewport = {
  themeColor: "#0F172A",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

const montserrat = Montserrat({
  subsets: ["latin", "cyrillic"],
  variable: "--font-montserrat",
});

const inter = Inter({
  subsets: ["latin", "cyrillic"],
  variable: "--font-inter",
});

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: "Мебели Андрей Какрински",
    image: `${BASE_URL}/logo.png`,
    "@id": BASE_URL,
    url: BASE_URL,
    telephone: "+359876566262",
    email: "kakrinski@abv.bg",
    address: {
      "@type": "PostalAddress",
      streetAddress: "гр. Нови Искър",
      addressLocality: "София",
      postalCode: "1218",
      addressCountry: "BG",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: 42.8,
      longitude: 23.35,
    },
    openingHoursSpecification: {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
      ],
      opens: "09:00",
      closes: "18:00",
    },
    priceRange: "$$",
  };

  return (
    <html
      lang="bg"
      className={`${montserrat.variable} ${inter.variable}`}
      // Lock to light mode
      style={{ colorScheme: "light" }}
      suppressHydrationWarning
    >
      <body className="bg-white font-sans text-slate-900 antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <ConvexClientProvider>
          <ErrorBoundary>{children}</ErrorBoundary>
          <Toaster position="top-center" />
        </ConvexClientProvider>
      </body>
    </html>
  );
}
