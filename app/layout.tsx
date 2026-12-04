import type { Metadata } from "next";
import { Google_Sans } from "next/font/google";
import { Suspense } from "react";
import { AuthProvider } from "@/components/auth-provider";
import { Toaster } from "@/components/ui/toast";
import Footer from "@/components/footer";
import Navbar from "@/components/navbar";
import "./globals.css";

const googleSans = Google_Sans({
  subsets: ["latin"],
});




export const metadata: Metadata = {
  title: "BookNook",
  description:
    "Discover, share, and borrow books from readers in your community.",
  icons: {
    icon: "/favicon.svg",
  },
  openGraph: {
    title: "BookNook",
    description:
      "Discover, share, and borrow books from readers in your community.",
    siteName: "BookNook",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "BookNook",
    description:
      "Discover, share, and borrow books from readers in your community.",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${googleSans.className} h-full antialiased`}
    >
      <body className="flex min-h-screen flex-col">
        <AuthProvider>
          <Toaster />
          <Suspense
            fallback={
              <header
                aria-hidden="true"
                className="h-14 border-b border-[#e7e4dc] bg-white"
              />
            }
          >
            <Navbar />
          </Suspense>
          <main className="w-full flex-1 bg-[#faf8f3] px-1.5 py-5 sm:px-4">
            {children}
          </main>
          <Suspense
            fallback={
              <footer className="border-t border-[#e1ddd5] bg-[#f7f4ee]">
                <div className="px-4 py-4 text-center text-sm text-[#59615d]">
                  © 2026 BookNook. All rights reserved.
                </div>
              </footer>
            }
          >
            <Footer />
          </Suspense>
        </AuthProvider>
      </body>
    </html>
  );
}
