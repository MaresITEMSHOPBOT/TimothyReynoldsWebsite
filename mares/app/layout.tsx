import type { Metadata, Viewport } from "next";
import { Caveat, Fraunces, DM_Sans } from "next/font/google";
import { Toaster } from "sonner";

import { Nav } from "@/components/layout/nav";
import { Footer } from "@/components/layout/footer";
import { CartDrawer } from "@/components/layout/cart-drawer";
import { StarsBg } from "@/components/shared/stars-bg";
import { NoiseOverlay } from "@/components/shared/noise-overlay";
import { SkipToContent } from "@/components/shared/skip-to-content";
import { Loader } from "@/components/shared/loader";

import "./globals.css";

const caveat = Caveat({
  subsets: ["latin", "latin-ext"],
  variable: "--font-caveat",
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const fraunces = Fraunces({
  subsets: ["latin", "latin-ext"],
  variable: "--font-fraunces",
  weight: ["300", "400", "500", "700"],
  style: ["normal", "italic"],
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin", "latin-ext"],
  variable: "--font-dm-sans",
  weight: ["300", "400", "500", "700"],
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#060B09",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL("https://mares.cz"),
  title: {
    default: "MARES — Jsme to co nosíme",
    template: "%s · MARES",
  },
  description:
    "Udržitelná česká streetwear značka. Reversibilní mikiny z recyklované bavlny, vyrobené v Portugalsku. #OpenYourEyes",
  keywords: [
    "MARES",
    "streetwear",
    "udržitelná móda",
    "recyklovaná bavlna",
    "reversibilní mikina",
    "česká značka",
    "Open Your Eyes",
  ],
  authors: [{ name: "Adam Mareš" }],
  creator: "MARES",
  openGraph: {
    type: "website",
    locale: "cs_CZ",
    url: "https://mares.cz",
    title: "MARES — Jsme to co nosíme",
    description:
      "Udržitelná česká streetwear značka. Reversibilní mikiny z recyklované bavlny.",
    siteName: "MARES",
  },
  twitter: {
    card: "summary_large_image",
    title: "MARES — Jsme to co nosíme",
    description: "Udržitelná česká streetwear značka.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="cs"
      className={`${caveat.variable} ${fraunces.variable} ${dmSans.variable}`}
      suppressHydrationWarning
    >
      <body className="bg-bg text-cream antialiased">
        <SkipToContent />
        <Loader />
        <StarsBg />
        <NoiseOverlay />
        <Nav />
        <main id="main" className="relative z-10">
          {children}
        </main>
        <Footer />
        <CartDrawer />
        <Toaster
          position="bottom-right"
          theme="dark"
          toastOptions={{
            style: {
              background: "var(--color-bg-card)",
              border: "1px solid var(--color-line-strong)",
              color: "var(--color-cream)",
            },
          }}
        />
      </body>
    </html>
  );
}
