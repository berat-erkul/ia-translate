import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Synonym Visual Vocabulary",
  description:
    "Search an English word and discover synonyms arranged in a visual circle, each paired with an image to help it stick in your memory.",
  openGraph: {
    title: "Synonym Visual Vocabulary",
    description:
      "Search a word, see synonyms with images to boost your memory.",
    type: "website",
    locale: "en_US",
    siteName: "Synonym Visual Vocabulary",
  },
  twitter: {
    card: "summary",
    title: "Synonym Visual Vocabulary",
    description:
      "Search a word, see synonyms with images to boost your memory.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
