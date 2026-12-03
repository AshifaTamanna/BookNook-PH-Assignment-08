import Link from "next/link";
import { ArrowRight } from "lucide-react";
import BookCard from "@/components/book-card";
import { books } from "@/lib/books";

export default function NewArrivals() {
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

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3 sm:gap-4">
        {books.slice(0, 6).map((book) => (
          <BookCard
            key={book.title}
            book={book}
            imageClassName="h-72 sm:h-80"
            roomy
          />
        ))}
      </div>
    </section>
  );
}
