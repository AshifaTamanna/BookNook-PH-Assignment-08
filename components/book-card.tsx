"use client";

import Image from "next/image";
import Link from "next/link";
import { useAuth } from "@/components/auth-provider";
import type { Book } from "@/lib/books";

type BookCardProps = {
  book: Book;
  imageClassName: string;
  roomy?: boolean;
};

export default function BookCard({
  book,
  imageClassName,
  roomy = false,
}: BookCardProps) {
  const { user } = useAuth();

  return (
    <article className="overflow-hidden rounded-md border border-[#d9d8d1] bg-white">
      <div className={`relative ${imageClassName} bg-[#f5f3ed]`}>
        <Image
          src={book.image}
          alt={`Cover of ${book.title}`}
          fill
          sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 33vw"
          className="object-contain"
        />
      </div>

      <div className={`px-3 pb-3 ${roomy ? "pt-4" : "pt-2.5"}`}>
        <div className="flex items-center justify-between gap-2">
          <span className="rounded-full bg-[#ffe0d6] px-2 py-0.5 text-[9px] font-medium text-[#5b2b1f]">
            {book.category}
          </span>
          <span className="text-[10px] text-[#59615d]">Shared by a reader</span>
        </div>
        <h2
          className={`${
            roomy ? "mt-2.5" : "mt-1.5"
          } truncate text-xs font-semibold text-[#101917]`}
        >
          {book.title}
        </h2>
        <p className="mt-1 text-[10px] text-[#59615d]">by {book.author}</p>
        <p
          className={`mt-1 text-[10px] ${
            book.availableCopies > 0 ? "text-[#59615d]" : "font-semibold text-red-700"
          }`}
        >
          {book.availableCopies > 0
            ? `${book.availableCopies} ${book.availableCopies === 1 ? "copy" : "copies"} available`
            : "Not Available"}
        </p>
        <div className="mt-2.5 border-t border-[#e7e4dc] pt-2">
          <Link
            href={user ? `/books/${book._id}` : "/login"}
            className="flex h-8 items-center justify-center rounded-md bg-[#064b3c] text-[10px] font-semibold text-white transition-colors hover:bg-[#043b30]"
          >
            View Details
          </Link>
        </div>
      </div>
    </article>
  );
}
