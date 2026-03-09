import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "Ecoyaan — Sustainable Shopping Checkout",
  description:
    "Shop sustainably with Ecoyaan. Eco-friendly products with a transparent, trust-first checkout experience.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={inter.variable}>
      <body className={`${inter.className} min-h-screen bg-gray-50 text-gray-900 antialiased`}>
        <header className="sticky top-0 z-50 border-b border-gray-100 bg-white/80 backdrop-blur-md">
          <div className="mx-auto flex h-14 max-w-5xl items-center justify-between px-4">
            <a href="/cart" className="flex items-center gap-2">
              <span className="text-xl font-extrabold tracking-tight text-emerald-700">
                eco
                <span className="text-gray-900">yaan</span>
              </span>
            </a>
            <div className="flex items-center gap-1 text-xs text-gray-500">
              <svg
                className="h-4 w-4 text-emerald-600"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
                />
              </svg>
              Secure Checkout
            </div>
          </div>
        </header>
        <main className="mx-auto max-w-5xl px-4 py-6">{children}</main>
        <footer className="mt-auto border-t border-gray-100 bg-white py-6 text-center text-xs text-gray-400">
          © 2026 Ecoyaan · Sustainable living starts here
        </footer>
      </body>
    </html>
  );
}
