import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import "./public-site.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL('https://californiamailer.com'),
  title: "CaliforniaMailer",
  description: "Direct mail management for California territories",
  manifest: "/manifest.json",
  openGraph: {
    title: "CaliforniaMailer",
    description: "Shared postcard advertising that puts local businesses in North Salinas mailboxes.",
    url: "https://californiamailer.com",
    siteName: "CaliforniaMailer",
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "CaliforniaMailer" }],
    type: "website",
  },
  twitter: { card: "summary_large_image", images: ["/og-image.png"] },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://californiamailer-1998.firebaseapp.com" crossOrigin="anonymous" />
        <link rel="preconnect" href="https://apis.google.com" />
        <meta name="theme-color" content="#2563eb" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="default" />
        <link rel="apple-touch-icon" href="/icon-192.png" />
      <script defer src="https://yfd-umami.vercel.app/script.js" data-website-id="10996bb9-7a87-4101-ad58-0fcfd26b2be2"></script>
      </head>
      <body className={`${geistSans.variable} ${geistMono.variable}`}>
        {children}
       </body>
     </html>
  );
}
