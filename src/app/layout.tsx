/*
 * Copyright (c) Igor Wiśniewski <igor@wisstack.pl>
 * Własność kodu źródłowego: Igor Wiśniewski (igor@wisstack.pl)
 */
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import ScrollProgressBar from "@/comps/ScrollProgressBar";
import Script  from "next/script";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "LWRO - Strona Główna",
  description: "Szkoła Jazdy LWRO Wrocław: Kursy prawa jazdy kat. B. Bezstresowa nauka, wysoka zdawalność.",
  authors: [{ name: "Igor Wiśniewski", url: "https://wisstack.pl" }],
  creator: "Igor Wiśniewski <igor@wisstack.pl>",
  other: {
    "code-owner": "Igor Wiśniewski <igor@wisstack.pl>",
    "copyright": "© Igor Wiśniewski (igor@wisstack.pl). Wszelkie prawa do kodu źródłowego zastrzeżone.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-code-owner="Igor Wiśniewski <igor@wisstack.pl>">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
      <ScrollProgressBar/>
        {children}
      <Script
          strategy="afterInteractive"
          src="https://www.googletagmanager.com/gtag/js?id=AW-16570063009"
      />
      <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'AW-16570063009');
          `}
      </Script>
      </body>
    </html>
  );
}
