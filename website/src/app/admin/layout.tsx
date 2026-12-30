import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { Public_Sans } from "next/font/google";

const publicSans = Public_Sans({
  subsets: ["latin"],
  variable: "--font-admin-sans",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.ADMIN_SITE_URL ?? "https://admin.himalayanbuddhist.org"),
  title: {
    default: "Administration Portal | All Nepal Himalayan Buddhist Association",
    template: "%s | Admin Portal · ANHBA",
  },
  description: "Administration portal for the All Nepal Himalayan Buddhist Association.",
  robots: { index: false, follow: false },
};

export const viewport: Viewport = {
  themeColor: "#382052",
  colorScheme: "light",
};

export default function AdminLayout({ children }: { children: ReactNode }) {
  return <div className={`admin-root flex min-h-screen w-full flex-1 flex-col ${publicSans.variable}`}>{children}</div>;
}
