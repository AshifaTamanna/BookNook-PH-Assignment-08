"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useEffect, useState } from "react";
import BookCard from "@/components/book-card";
import LoadingState from "@/components/loading-state";
import { getBooks, type Book } from "@/lib/books";
import { notify } from "@/lib/notifications";

export default function NewArrivals() {
  const [books, setBooks] = useState<Book[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let active = true;
    getBooks()
      .then((loadedBooks) => {
        if (active) setBooks(loadedBooks.slice(0, 6));
      })
      .catch((error: unknown) => {
        if (active) {
          notify(
            error instanceof Error ? error.message : "Could not load new books.",
            "error",
          );
        }
      })
      .finally(() => {
        if (active) setIsLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  return (
    <section
      aria-labelledby="new-arrivals-heading"
      className="mx-auto mt-8 w-full max-w-[1440px] pb-8"
    >
      <div className="mb-4 flex items-end justify-between gap-4">
        <div>
          <h2
            id="new-arrivals-heading"
            className="text-xl font-bold tracking-tight text-[#101917] sm:text-2xl"
          >
            New Arrivals
          </h2>
          <p className="mt-0.5 text-xs text-[#59615d]">
            The latest 6 titles added to the BookNook shelf.
          </p>
        </div>
        <Link
          href="/books"
          className="inline-flex h-8 shrink-0 items-center gap-2 rounded-md border border-[#d9d8d1] bg-white px-3 text-[10px] font-medium text-[#27312e] transition-colors hover:bg-[#f5f4f0]"
        >
          See All Books
          <ArrowRight className="size-3" />
        </Link>
      </div>

      {isLoading ? (
        <LoadingState label="Loading new arrivals..." />
      ) : books.length === 0 ? (
        <p className="rounded-lg border border-dashed border-[#d9d8d1] bg-white p-6 text-center text-sm text-[#59615d]">
          No books have been added yet. Be the first to share one.
        </p>
      ) : (
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3 sm:gap-4">
          {books.map((book) => (
            <BookCard
              key={book._id}
              book={book}
              imageClassName="h-72 sm:h-80"
              roomy
            />
          ))}
        </div>
      )}
    </section>
  );
}
