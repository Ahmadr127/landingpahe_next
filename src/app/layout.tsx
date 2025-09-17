import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "./navbar/Navbar";
import Footer from "./footer/Footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Ahmad Rifai · Portfolio",
  description: "Portfolio sederhana Ahmad Rifai, Teknik Informatika.",
  metadataBase: new URL("https://example.com"),
  openGraph: {
    title: "Ahmad Rifai · Portfolio",
    description: "Portfolio sederhana Ahmad Rifai, Teknik Informatika.",
    url: "https://example.com",
    siteName: "Ahmad Rifai Portfolio",
    images: [
      { url: "/next.svg", width: 1200, height: 630, alt: "Preview" },
    ],
    locale: "id_ID",
    type: "website",
  },
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
