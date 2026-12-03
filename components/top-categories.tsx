import Link from "next/link";

const categories = ["Fiction", "Science", "History", "Kids"];

export default function TopCategories() {
  return (
    <section
      aria-labelledby="top-categories-heading"
      className="mx-auto mt-8 w-full max-w-[1440px] pb-2 sm:mt-10"
    >
      <div className="mb-6">
        <h2
          id="top-categories-heading"
          className="flex items-center gap-4 text-2xl font-bold tracking-tight text-[#101917] sm:text-3xl"
        >
          <span aria-hidden="true" className="h-9 w-2 rounded-full bg-[#064b3c]" />
          Top Categories
        </h2>
        <p className="mt-2 text-sm text-[#414944] sm:text-base">
          Jump into your favorite genres and discover great reads.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4 sm:gap-4">
        {categories.map((category) => (
          <Link
            key={category}
            href={`/books?category=${category.toLowerCase()}#category-${category.toLowerCase()}`}
            className="group flex min-h-[88px] flex-col justify-center rounded-xl border border-[#d9d8d1] bg-white px-5 py-4 shadow-sm transition-colors hover:border-[#064b3c]"
          >
            <span className="text-base font-bold text-[#101917] sm:text-lg">
              {category}
            </span>
            <span className="mt-1 text-xs font-medium text-[#064b3c]">
              Explore category
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
}
