import type { Metadata } from "next";
import { Google_Sans } from "next/font/google";
import { AuthProvider } from "@/components/auth-provider";
import Footer from "@/components/footer";
import Navbar from "@/components/navbar";
import "./globals.css";

const googleSans = Google_Sans({
  subsets: ["latin"],
});




export const metadata: Metadata = {
  title: "BookNook | Neighborhood Book Exchange",
  description:
    "Discover, share, and borrow books from readers in your community.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${googleSans.className} h-full antialiased`}
    >
      <body className="flex min-h-screen flex-col">
        <AuthProvider>
          <Navbar />
          <main className="w-full flex-1 bg-[#faf8f3] px-1.5 py-5 sm:px-4">
            {children}
          </main>
          <Footer />
        </AuthProvider>
      </body>
    </html>
  );
}
