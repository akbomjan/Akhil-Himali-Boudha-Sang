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
    "Preserving Himalayan Buddhist heritage and serving people throughout Nepal through education, healthcare, and humanitarian initiatives.",
  applicationName: "All Nepal Himalayan Buddhist Association",
  openGraph: {
    title: "All Nepal Himalayan Buddhist Association",
    description: "Compassion Beyond Boundaries. Preserving Heritage. Empowering People. Serving Humanity.",
    type: "website",
    locale: "en_US",
  },
};

export const viewport: Viewport = {
  themeColor: "#4A1729",
  colorScheme: "light",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${notoSans.variable} ${playfairDisplay.variable} bg-background antialiased`}>
      <body className="min-h-full flex flex-col font-sans">
        {children}
        <Analytics />
      </body>
    </html>
  );
}
