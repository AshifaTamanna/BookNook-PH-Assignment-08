"use client";

import { useEffect, useState } from "react";
import BookCard from "@/components/book-card";
import LoadingState from "@/components/loading-state";
import {
  bookCategories,
  getBooks,
  type Book,
  type BookCategory,
} from "@/lib/books";
import { notify } from "@/lib/notifications";

const categories: Array<"All" | BookCategory> = ["All", ...bookCategories];

type BookCatalogProps = {
  initialCategory: "All" | BookCategory;
};

export default function BookCatalog({
  initialCategory,
}: BookCatalogProps) {
  const [activeCategory, setActiveCategory] = useState(initialCategory);
  const [books, setBooks] = useState<Book[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [loadError, setLoadError] = useState("");

  useEffect(() => {
    let active = true;
    getBooks()
      .then((loadedBooks) => {
        if (active) setBooks(loadedBooks);
      })
      .catch((error: unknown) => {
        if (!active) return;
        const message =
          error instanceof Error ? error.message : "Could not load books.";
        setLoadError(message);
        notify(message, "error");
      })
      .finally(() => {
        if (active) setIsLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (initialCategory === "All" || isLoading) {
      return;
    }

    const frameId = window.requestAnimationFrame(() => {
      document
        .getElementById(`category-${initialCategory.toLowerCase()}`)
        ?.scrollIntoView({ behavior: "smooth", block: "start" });
    });

    return () => window.cancelAnimationFrame(frameId);
  }, [initialCategory, isLoading]);

  const filteredBooks =
    activeCategory === "All"
      ? books
      : books.filter((book) => book.category === activeCategory);

  return (
    <section className="mx-auto w-full max-w-[1440px]">
      <div className="mb-5">
        <h1 className="text-2xl font-bold tracking-tight text-[#101917]">
          All Books
        </h1>
        <p className="mt-1 text-xs text-[#59615d]">
          Browse every book shared by the BookNook community.
        </p>
      </div>

      <nav
        aria-label="Filter books by category"
        className="mb-5 flex flex-wrap gap-1.5"
      >
        {categories.map((category) => {
          const active = activeCategory === category;

          return (
            <button
              key={category}
              id={`category-${category.toLowerCase()}`}
              type="button"
              aria-pressed={active}
              onClick={() => setActiveCategory(category)}
              className={`scroll-mt-24 rounded-full border px-3 py-1 text-[10px] font-medium transition-colors ${
                active
                  ? "border-[#064b3c] bg-[#064b3c] text-white"
                  : "border-[#d9d8d1] bg-white text-[#39423e] hover:border-[#9baea6]"
              }`}
            >
              {category}
            </button>
          );
        })}
      </nav>

      {isLoading ? (
        <LoadingState label="Loading books..." />
      ) : loadError ? (
        <p role="alert" className="rounded-lg bg-white p-6 text-sm text-red-700">
          {loadError}
        </p>
      ) : filteredBooks.length === 0 ? (
        <p className="rounded-lg border border-dashed border-[#d9d8d1] bg-white p-8 text-center text-sm text-[#59615d]">
          No books found in this category yet.
        </p>
      ) : (
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3">
          {filteredBooks.map((book) => (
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
