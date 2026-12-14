
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.scss";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://rezanikafarin1937.github.io/resume/"),

  title: {
    default: "Reza Nikafarin | Frontend Developer",
    template: "%s | Reza Nikafarin",
  },

  description:
    "Professional resume of Reza Nikafarin, Frontend Developer specializing in React, Next.js, JavaScript and TypeScript.",

  applicationName: "Reza Nikafarin Resume",

  authors: [
    {
      name: "Reza Nikafarin",
      url: "https://rezanikafarin1937.github.io/poyapage/",
    },
  ],

  creator: "Reza Nikafarin",

  robots: {
    index: true,
    follow: true,
  },

  openGraph: {
    type: "profile",
    siteName: "Reza Nikafarin Resume",
    title: "Reza Nikafarin | Frontend Developer",
    description:
      "Professional resume of Reza Nikafarin, Frontend Developer specializing in React and Next.js.",
    url: "/",
    locale: "en_US",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="fa" className={`${geistSans.variable} ${geistMono.variable}`}>
      <body>{children}</body>
    </html>
  );
}
