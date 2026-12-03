import Link from "next/link";
import { ArrowRight } from "lucide-react";

const categories = [
  { name: "Fiction", count: 42 },
  { name: "Science", count: 28 },
  { name: "History", count: 19 },
  { name: "Kids", count: 24 },
];

export default function TopCategories() {
  return (
    <section
      aria-labelledby="top-categories-heading"
      className="mx-auto mt-8 w-full max-w-[1440px] pb-2"
    >
      <div className="mb-4">
        <h2
          id="top-categories-heading"
          className="text-xl font-bold tracking-tight text-[#101917] sm:text-2xl"
        >
          Top Categories
        </h2>
        <p className="mt-0.5 text-xs text-[#59615d]">
          Jump straight into the shelves our readers visit most.
        </p>
      </div>

      <div className="grid grid-cols-2 gap-2 sm:grid-cols-4 sm:gap-3">
        {categories.map((category) => (
          <Link
            key={category.name}
            href={`/books?category=${category.name.toLowerCase()}`}
            className="group flex h-[72px] items-center justify-between gap-3 rounded-md border border-[#d9d8d1] bg-white px-4 py-3 transition-colors hover:border-[#9baea6] hover:bg-[#fdfcf9]"
          >
            <span className="flex flex-col">
              <span className="text-xs font-semibold leading-tight text-[#101917]">
                {category.name}
              </span>
              <span className="text-[10px] leading-tight text-[#59615d]">
                {category.count} titles
              </span>
            </span>
            <ArrowRight className="size-3.5 shrink-0 text-[#064b3c] transition-transform group-hover:translate-x-0.5" />
          </Link>
        ))}
      </div>
    </section>
  );
}
