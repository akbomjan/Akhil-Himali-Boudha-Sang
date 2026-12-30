import type { Metadata, Viewport } from "next";
import { Analytics } from "@vercel/analytics/next";
import { Noto_Sans_Devanagari, Playfair_Display } from "next/font/google";
import "./globals.css";

const notoSans = Noto_Sans_Devanagari({
  variable: "--font-noto-sans",
  subsets: ["devanagari", "latin"],
});

const playfairDisplay = Playfair_Display({
  variable: "--font-playfair-display",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "All Nepal Himalayan Buddhist Association",
    template: "%s | All Nepal Himalayan Buddhist Association",
  },
  description:
    "Guided by Buddhist wisdom and compassion, the All Nepal Himalayan Buddhist Association preserves Himalayan Buddhist heritage and supports education, healthcare and humanitarian development across Nepal.",
  applicationName: "All Nepal Himalayan Buddhist Association",
  openGraph: {
    title: "All Nepal Himalayan Buddhist Association",
    description: "Compassion Beyond Boundaries. Preserving heritage and serving humanity.",
    type: "website",
    locale: "en_US",
  },
};

export const viewport: Viewport = {
  themeColor: "#C66A32",
  colorScheme: "light",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" data-scroll-behavior="smooth" className={`${notoSans.variable} ${playfairDisplay.variable} bg-background antialiased`}>
      <body className="min-h-full flex flex-col font-sans">
        {children}
        <Analytics />
      </body>
    </html>
  );
}
