"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Moon,
} from "lucide-react";

const links = [
  { label: "Home", href: "/" },
  { label: "All Books", href: "/books" },
  { label: "Add Book", href: "/books/new" },
  { label: "My Books", href: "/my-books" },
  { label: "My Borrows", href: "/my-borrows" },
];

export default function Navbar() {
  const pathname = usePathname();
  const isAuthPage = pathname === "/login" || pathname === "/register";
  const visibleLinks = isAuthPage ? links.slice(0, 2) : links;

  return (
    <header className="z-10 border-b border-[#e7e4dc] bg-white">
      <div className="mx-auto flex h-14 w-full max-w-[1440px] items-center justify-between px-3 sm:px-5">
        <Link
          href="/"
          className="flex shrink-0 items-center gap-2 text-sm font-bold tracking-tight text-[#111c1a]"
          aria-label="BookNook home"
        >
          <Image
            src="/assets/navbar.png"
            alt="BookNook"
            width={2172}
            height={724}
            priority
            className="h-10 w-[116px] object-contain"
          />
        </Link>

        <nav aria-label="Main navigation" className="hidden items-center gap-5 sm:flex">
          {visibleLinks.map(({ label, href }) => {
            const active = pathname === href;

            return (
              <Link
                key={label}
                href={href}
                aria-current={active ? "page" : undefined}
                className={`border-b pb-1 text-[11px] font-medium transition-colors ${
                  active
                    ? "border-[#064b3c] text-[#064b3c]"
                    : "border-transparent text-[#29302d] hover:border-[#9baea6] hover:text-[#064b3c]"
                }`}
              >
                {label}
              </Link>
            );
          })}
        </nav>

        <div className="flex shrink-0 items-center gap-2">
          <button
            type="button"
            aria-label="Toggle dark mode"
            className="flex size-8 items-center justify-center rounded-md border border-[#d9d8d1] text-[#27312e] transition-colors hover:bg-[#f5f4f0]"
          >
            <Moon className="size-3.5" />
          </button>
          <Link
            href="/login"
            aria-current={pathname === "/login" ? "page" : undefined}
            className="inline-flex h-8 items-center rounded-md border border-[#d9d8d1] bg-white px-3 text-[10px] font-medium text-[#27312e] transition-colors hover:bg-[#f5f4f0]"
          >
            Login
          </Link>
          <Link
            href="/register"
            aria-current={pathname === "/register" ? "page" : undefined}
            className="inline-flex h-8 items-center rounded-md bg-[#064b3c] px-3 text-[10px] font-semibold text-white transition-colors hover:bg-[#043b30]"
          >
            Register
          </Link>
        </div>
      </div>
    </header>
  );
}
