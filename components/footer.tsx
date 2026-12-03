"use client";

import { usePathname } from "next/navigation";
import { BookOpen, Camera, Globe } from "lucide-react";

export default function Footer() {
  const pathname = usePathname();
  const isAuthPage = pathname === "/login" || pathname === "/register";

  return (
    <footer className="border-t border-[#e1ddd5] bg-[#f7f4ee]">
      {!isAuthPage && (
        <div className="mx-auto grid w-full max-w-[1440px] gap-7 px-4 py-8 sm:min-h-[210px] sm:grid-cols-3 sm:gap-8 sm:px-6 sm:pt-12 sm:pb-8">
        <div>
          <div className="flex items-center gap-2 text-xl font-bold tracking-tight text-[#111c1a]">
            <BookOpen
              aria-hidden="true"
              className="size-5 fill-[#064b3c] text-[#064b3c]"
              strokeWidth={2.2}
            />
            <span>BookNook</span>
          </div>
          <p className="mt-3 max-w-[350px] text-sm leading-6 text-[#59615d]">
            A neighborhood online library where readers share, borrow, and
            return books together.
          </p>
        </div>

        <div>
          <h2 className="text-sm font-semibold text-[#101917]">Contact</h2>
          <div className="mt-2 space-y-1 text-sm leading-6 text-[#59615d]">
            <a
              href="mailto:bn@booknook.org"
              className="block transition-colors hover:text-[#064b3c]"
            >
              bn@booknook.org
            </a>
            <a
              href="tel:+8801312205353"
              className="block transition-colors hover:text-[#064b3c]"
            >
              +8801312205353
            </a>
            <p>Dhaka, Bangladesh</p>
          </div>
        </div>

        <div>
          <h2 className="text-sm font-semibold text-[#101917]">Follow Us</h2>
          <div className="mt-3 flex items-center gap-3" aria-label="Social media">
            <span
              aria-label="X"
              className="flex size-10 items-center justify-center rounded-md border border-[#d9d8d1] bg-white text-base font-semibold text-[#27312e]"
            >
              X
            </span>
            <span
              aria-label="Instagram"
              className="flex size-10 items-center justify-center rounded-md border border-[#d9d8d1] bg-white text-[#27312e]"
            >
              <Camera aria-hidden="true" className="size-[18px]" />
            </span>
            <span
              aria-label="Website"
              className="flex size-10 items-center justify-center rounded-md border border-[#d9d8d1] bg-white text-[#27312e]"
            >
              <Globe aria-hidden="true" className="size-[18px]" />
            </span>
          </div>
        </div>
        </div>
      )}

      <div
        className={`px-4 py-4 text-center text-sm text-[#59615d] ${
          isAuthPage ? "" : "border-t border-[#e1ddd5]"
        }`}
      >
        © 2026 BookNook. All rights reserved.
      </div>
    </footer>
  );
}
