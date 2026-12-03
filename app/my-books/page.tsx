import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Plus } from "lucide-react";
import { books } from "@/lib/books";

export const metadata: Metadata = {
  title: "My Books | BookNook",
  description: "Manage the books you have contributed to BookNook.",
};

const myBookSlugs = new Set([
  "notes-of-a-field-botanist",
  "the-fox-and-the-brass-lantern",
]);

const myBooks = books
  .filter((book) => myBookSlugs.has(book.slug))
  .sort((first, second) => first.title.localeCompare(second.title));

export default function MyBooksPage() {
  return (
    <section className="mx-auto w-full max-w-[1440px]">
      <div className="mb-5 flex items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-bold tracking-tight text-[#101917]">
            My Books
          </h1>
          <p className="mt-0.5 text-[10px] text-[#59615d]">
            Books you have contributed to BookNook. Edit details or remove a
            listing.
          </p>
        </div>
        <Link
          href="/books/new"
          className="inline-flex h-8 shrink-0 items-center gap-1.5 rounded-md bg-[#064b3c] px-3 text-[10px] font-semibold text-white transition-colors hover:bg-[#043b30]"
        >
          <Plus className="size-3" />
          Add Book
        </Link>
      </div>

      <div className="overflow-x-auto rounded-md border border-[#d9d8d1] bg-white">
        <table className="w-full min-w-[680px] border-collapse text-left">
          <colgroup>
            <col className="w-[43%]" />
            <col className="w-[15%]" />
            <col className="w-[13%]" />
            <col className="w-[10%]" />
            <col className="w-[19%]" />
          </colgroup>
          <thead className="bg-[#f7f5f0]">
            <tr className="h-7 border-b border-[#e7e4dc]">
              <th
                scope="col"
                className="px-3 text-[8px] font-medium uppercase tracking-wide text-[#59615d]"
              >
                Book
              </th>
              <th
                scope="col"
                className="px-3 text-[8px] font-medium uppercase tracking-wide text-[#59615d]"
              >
                Author
              </th>
              <th
                scope="col"
                className="px-3 text-[8px] font-medium uppercase tracking-wide text-[#59615d]"
              >
                Category
              </th>
              <th
                scope="col"
                className="px-3 text-[8px] font-medium uppercase tracking-wide text-[#59615d]"
              >
                Copies
              </th>
              <th
                scope="col"
                className="px-3 text-right text-[8px] font-medium uppercase tracking-wide text-[#59615d]"
              >
                Actions
              </th>
            </tr>
          </thead>
          <tbody>
            {myBooks.map((book) => (
              <tr
                key={book.slug}
                className="h-[52px] border-b border-[#e7e4dc] last:border-b-0"
              >
                <td className="px-3 py-2">
                  <div className="flex items-center gap-2.5">
                    <Image
                      src={book.image}
                      alt={`Cover of ${book.title}`}
                      width={28}
                      height={38}
                      className="h-[34px] w-7 shrink-0 rounded-sm border border-[#d9d8d1] object-contain"
                    />
                    <span className="text-[10px] font-semibold text-[#101917]">
                      {book.title}
                    </span>
                  </div>
                </td>
                <td className="px-3 text-[9px] text-[#39423e]">
                  {book.author}
                </td>
                <td className="px-3">
                  <span className="rounded-full bg-[#ffe0d6] px-2 py-0.5 text-[8px] font-medium text-[#5b2b1f]">
                    {book.category}
                  </span>
                </td>
                <td className="px-3 text-[9px] text-[#39423e]">
                  {book.copies}
                </td>
                <td className="px-3">
                  <div className="flex items-center justify-end gap-1.5">
                    <button
                      type="button"
                      aria-label={`Edit ${book.title}`}
                      className="h-6 rounded border border-[#d9d8d1] bg-white px-2 text-[8px] font-medium text-[#27312e] transition-colors hover:bg-[#f5f4f0]"
                    >
                      Edit
                    </button>
                    <button
                      type="button"
                      aria-label={`Delete ${book.title}`}
                      className="h-6 rounded bg-[#b91c1c] px-2 text-[8px] font-semibold text-white transition-colors hover:bg-[#991b1b]"
                    >
                      Delete
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
