import type { Metadata, Viewport } from "next";
import { Analytics } from "@vercel/analytics/next";
import { Geist_Mono, Noto_Sans_Devanagari } from "next/font/google";
import "./globals.css";

const notoSans = Noto_Sans_Devanagari({
  variable: "--font-noto-sans",
  subsets: ["devanagari", "latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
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
  themeColor: "#FAF9F6",
  colorScheme: "light",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${notoSans.variable} ${geistMono.variable} bg-background antialiased`}>
      <body className="min-h-full flex flex-col font-sans">
        {children}
        <Analytics />
      </body>
    </html>
  );
}
