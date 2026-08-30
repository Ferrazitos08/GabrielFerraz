import "./globals.css";
import { Inter, Cormorant_Garamond } from "next/font/google";
import Navigation from "./components/Navigation";
import type { Metadata } from "next";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-cormorant",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://gabrielferraz.com"),

  title: {
    default: "Gabriel Ferraz — Film Editor & Filmmaker",
    template: "%s — Gabriel Ferraz",
  },

  description:
    "Gabriel Ferraz is a Brazilian film editor and filmmaker working across cinema, music and audiovisual storytelling.",

  keywords: [
    "Gabriel Ferraz",
    "Gabriel Ferraz editor",
    "Gabriel Ferraz filmmaker",
    "film editor",
    "filmmaker",
    "video editor",
    "audiovisual",
    "cinema",
  ],

  authors: [
    {
      name: "Gabriel Ferraz",
      url: "https://gabrielferraz.com",
    },
  ],

  creator: "Gabriel Ferraz",

  alternates: {
    canonical: "https://gabrielferraz.com",
  },

  openGraph: {
    title: "Gabriel Ferraz — Film Editor & Filmmaker",
    description:
      "Gabriel Ferraz is a Brazilian film editor and filmmaker working across cinema, music and audiovisual storytelling.",
    url: "https://gabrielferraz.com",
    siteName: "Gabriel Ferraz",
    locale: "en_US",
    type: "website",
  },

  twitter: {
    card: "summary_large_image",
    title: "Gabriel Ferraz — Film Editor & Filmmaker",
    description:
      "Gabriel Ferraz is a Brazilian film editor and filmmaker working across cinema, music and audiovisual storytelling.",
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={`${inter.variable} ${cormorant.variable}`}>
        <Navigation />
        {children}
      </body>
    </html>
  );
}
