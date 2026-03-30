import type { Metadata } from "next";
import { BLOG_URL, BLOG_RU_URL, SITE_NAME, SITE_DESCRIPTION_EN } from "@/lib/constants";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(BLOG_URL),
  title: {
    default: `${SITE_NAME} Blog — Fitness, Nutrition & AI Technologies`,
    template: `%s | ${SITE_NAME}`,
  },
  description: SITE_DESCRIPTION_EN,
  openGraph: {
    type: "website",
    siteName: SITE_NAME,
  },
  twitter: {
    card: "summary_large_image",
  },
  alternates: {
    languages: {
      en: BLOG_URL,
      ru: BLOG_RU_URL,
    },
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=Space+Grotesk:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen bg-bg font-body text-text-main antialiased">
        {children}
      </body>
    </html>
  );
}
