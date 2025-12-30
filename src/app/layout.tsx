import "@/styles/globals.css";

import { type Metadata } from "next";
import { Inter, Montserrat } from "next/font/google";
import { ConvexClientProvider } from "@/providers/ConvexClientProvider";
import { Toaster } from "@/components/ui/sonner";
import ErrorBoundary from "@/components/layout/ErrorBoundary";

export const metadata: Metadata = {
  title: "Мебели на Андрей Какрински",
  description: "Модерно дърводелство и мебели по поръчка в София и Нови Искър",
  icons: [{ rel: "icon", url: "/favicon.ico" }],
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
  return (
    <html
      lang="bg"
      className={`${montserrat.variable} ${inter.variable}`}
      suppressHydrationWarning
    >
      <body className="font-sans antialiased">
        <ConvexClientProvider>
          <ErrorBoundary>
            {children}
          </ErrorBoundary>
          <Toaster position="top-center" />
        </ConvexClientProvider>
      </body>
    </html>
  );
}
