import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  FlaskConical,
  Landmark,
  UsersRound,
} from "lucide-react";

const categories = [
  { name: "Fiction", icon: BookOpen },
  { name: "Science", icon: FlaskConical },
  { name: "History", icon: Landmark },
  { name: "Kids", icon: UsersRound },
];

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
          <span aria-hidden="true" className="h-9 w-2 rounded-full bg-[#168443]" />
          Top Categories
        </h2>
        <p className="mt-2 text-sm text-[#414944] sm:text-base">
          Jump into your favorite genres and discover great reads.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4 sm:gap-4">
        {categories.map(({ name, icon: Icon }) => (
          <Link
            key={name}
            href={`/books?category=${name.toLowerCase()}`}
            className="group flex min-h-[88px] items-center gap-4 rounded-xl border border-[#e1dfd8] bg-white px-4 py-3 shadow-sm transition-all hover:-translate-y-0.5 hover:border-[#c5dfc2] hover:shadow-md sm:px-5"
          >
            <span className="flex size-14 shrink-0 items-center justify-center rounded-xl bg-[#e8f3e3] text-[#168443]">
              <Icon aria-hidden="true" className="size-8" strokeWidth={2.2} />
            </span>
            <span className="min-w-0 flex-1 text-base font-bold text-[#101917] sm:text-lg">
              {name}
            </span>
            <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-[#edf6e9] text-[#168443] transition-colors group-hover:bg-[#dff0da]">
              <ArrowRight className="size-5" />
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
}
