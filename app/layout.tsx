import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Link from "next/link";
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
  title: {
    default: "trrtx blog",
    template: "%s · trrtx blog",
  },
  description: "A personal blog with occasional interactive widgets.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} ${geistMono.variable}`}>
        <header className="site-header">
          <nav className="site-nav">
            <Link href="/" className="site-nav__logo">
              trrtx
            </Link>
          </nav>
        </header>
        <div className="site-content">{children}</div>
        <footer className="site-footer">
          <p>© {new Date().getFullYear()} trrtx</p>
        </footer>
      </body>
    </html>
  );
}
