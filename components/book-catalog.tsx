"use client";

import { useState } from "react";
import BookCard from "@/components/book-card";
import { books } from "@/lib/books";

const categories = ["All", "Fiction", "Science", "History", "Kids", "Other"];

export default function BookCatalog() {
  const [activeCategory, setActiveCategory] = useState("All");
  const filteredBooks =
    activeCategory === "All"
      ? books
      : books.filter((book) => book.category === activeCategory);

  return (
    <section className="mx-auto w-full max-w-[1440px]">
      <div className="mb-5 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-[#101917]">
            All Books
          </h1>
          <p className="mt-1 text-xs text-[#59615d]">
            Browse every book shared by the BookNook community.
          </p>
        </div>

        <nav aria-label="Filter books by category" className="flex flex-wrap gap-1.5">
          {categories.map((category) => {
            const active = activeCategory === category;

            return (
              <button
                key={category}
                type="button"
                aria-pressed={active}
                onClick={() => setActiveCategory(category)}
                className={`rounded-full border px-3 py-1 text-[10px] font-medium transition-colors ${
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
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3">
        {filteredBooks.map((book) => (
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
