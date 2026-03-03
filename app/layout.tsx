import type { Metadata } from "next";
import { DM_Sans, DM_Mono } from "next/font/google";
import "./globals.css";

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
  weight: ["400", "600", "700", "800"],
});
const dmMono = DM_Mono({
  subsets: ["latin"],
  variable: "--font-dm-mono",
  weight: ["400", "500"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://yourdomain.com"), // change this
  title: "roastmycode — Savage AI Code Roaster",
  description:
    "Paste your GitHub repo and let savage AI roast your code. Public repos only. Emotional damage guaranteed.",

  openGraph: {
    title: "🔥 roastmycode",
    description:
      "Think your code is clean? Paste your GitHub repo and find out.",
    url: "https://yourdomain.com", // change this
    siteName: "roastmycode",
    images: [
      {
        url: "/og-image.png", // put this image in /public
        width: 1200,
        height: 630,
        alt: "roastmycode - savage AI code roast",
      },
    ],
    locale: "en_US",
    type: "website",
  },

  twitter: {
    card: "summary_large_image",
    title: "🔥 roastmycode",
    description: "Paste your GitHub repo and let savage AI roast your code.",
    images: ["/og-image.png"],
    creator: "@yourhandle", // optional
  },

  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={`${dmSans.variable} ${dmMono.variable}`}>
        {children}
      </body>
    </html>
  );
}
