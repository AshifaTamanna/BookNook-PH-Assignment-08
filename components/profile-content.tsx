"use client";

import Link from "next/link";
import { BookOpen, Mail, UserRound } from "lucide-react";
import { useAuth } from "@/components/auth-provider";

export default function ProfileContent() {
  const { user } = useAuth();

  return (
    <section className="mx-auto w-full max-w-[720px]">
      <header className="mb-5">
        <h1 className="text-2xl font-bold tracking-tight text-[#101917]">
          My Profile
        </h1>
        <p className="mt-1 text-sm text-[#59615d]">
          Your BookNook account details.
        </p>
      </header>

      {user ? (
        <div className="rounded-xl border border-[#d9d8d1] bg-white p-6 shadow-sm sm:p-8">
          <div className="flex items-center gap-4">
            <span className="flex size-14 items-center justify-center rounded-full bg-[#e8f3e3] text-[#064b3c]">
              <UserRound className="size-7" />
            </span>
            <div>
              <h2 className="text-lg font-semibold text-[#101917]">
                {user.name}
              </h2>
              <p className="mt-1 flex items-center gap-2 text-sm text-[#59615d]">
                <Mail className="size-4" />
                {user.email}
              </p>
            </div>
          </div>

          <div className="mt-6 flex flex-wrap gap-3 border-t border-[#e7e4dc] pt-5">
            <Link
              href="/my-books"
              className="inline-flex h-9 items-center gap-2 rounded-md border border-[#d9d8d1] px-3 text-sm font-medium text-[#27312e] transition-colors hover:bg-[#f5f4f0]"
            >
              <BookOpen className="size-4" />
              My Books
            </Link>
            <Link
              href="/my-borrows"
              className="inline-flex h-9 items-center rounded-md bg-[#064b3c] px-3 text-sm font-semibold text-white transition-colors hover:bg-[#043b30]"
            >
              My Borrows
            </Link>
          </div>
        </div>
      ) : (
        <div className="rounded-xl border border-[#d9d8d1] bg-white p-6">
          <p className="text-sm text-[#59615d]">
            Log in to view your account profile.
          </p>
          <Link
            href="/login"
            className="mt-4 inline-flex h-9 items-center rounded-md bg-[#064b3c] px-3 text-sm font-semibold text-white transition-colors hover:bg-[#043b30]"
          >
            Log In
          </Link>
        </div>
      )}
    </section>
  );
}
