import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import profile from "@content/profile.json";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: `${profile.name} — ${profile.title}`,
  description: profile.tagline,
  // Drives the preview card shown when the link is shared. Share targets need
  // an absolute image URL on a PUBLIC host, so host resolution order matters:
  //
  //   NEXT_PUBLIC_SITE_URL         - set this once a custom domain exists
  //   VERCEL_PROJECT_PRODUCTION_URL - the stable production domain
  //   VERCEL_URL                    - last resort; see warning below
  //
  // VERCEL_URL is deliberately not preferred. It is the per-deployment
  // hostname, which Vercel guards with deployment protection: fetching the
  // image there 302s to vercel.com/sso-api, so crawlers get a login page and
  // the card renders with no image. It also changes on every push.
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ??
      (process.env.VERCEL_PROJECT_PRODUCTION_URL
        ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
        : process.env.VERCEL_URL
          ? `https://${process.env.VERCEL_URL}`
          : "http://localhost:3000"),
  ),
  openGraph: {
    title: `${profile.name} — ${profile.title}`,
    description: profile.tagline,
    type: "website",
    siteName: profile.name,
  },
  twitter: {
    card: "summary_large_image",
    title: `${profile.name} — ${profile.title}`,
    description: profile.tagline,
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${inter.variable} h-full`}>
      <body className="min-h-full flex flex-col font-sans">{children}</body>
    </html>
  );
}
