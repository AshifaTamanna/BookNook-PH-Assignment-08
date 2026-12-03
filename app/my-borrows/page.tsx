import type { Metadata } from "next";
import Image from "next/image";
import { books } from "@/lib/books";

export const metadata: Metadata = {
  title: "My Borrows | BookNook",
  description: "View the books you have borrowed from BookNook.",
};

const borrowDates: Record<string, { borrowDate: string; returnDate: string }> = {
  "the-pinewood-almanac": {
    borrowDate: "Nov 24, 2026",
    returnDate: "Dec 08, 2026",
  },
  "mapping-the-night-sky": {
    borrowDate: "Nov 29, 2026",
    returnDate: "Dec 13, 2026",
  },
  "stones-of-the-mediterranean": {
    borrowDate: "Dec 01, 2026",
    returnDate: "Dec 15, 2026",
  },
};

const borrowedBooks = books.flatMap((book) => {
  const dates = borrowDates[book.slug];
  return dates ? [{ ...book, ...dates }] : [];
});

export default function MyBorrowsPage() {
  return (
    <section className="mx-auto w-full max-w-[1440px]">
      <div className="mb-5">
        <h1 className="text-xl font-bold tracking-tight text-[#101917]">
          My Borrows
        </h1>
        <p className="mt-0.5 text-[10px] text-[#59615d]">
          Books you currently have checked out from BookNook.
        </p>
      </div>

      <div className="overflow-x-auto rounded-md border border-[#d9d8d1] bg-white">
        <table className="w-full min-w-[560px] border-collapse text-left">
          <colgroup>
            <col className="w-[45%]" />
            <col className="w-[18%]" />
            <col className="w-[18%]" />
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
                Borrow Date
              </th>
              <th
                scope="col"
                className="px-3 text-[8px] font-medium uppercase tracking-wide text-[#59615d]"
              >
                Return Date
              </th>
              <th
                scope="col"
                className="px-3 text-right text-[8px] font-medium uppercase tracking-wide text-[#59615d]"
              >
                Action
              </th>
            </tr>
          </thead>
          <tbody>
            {borrowedBooks.map((book) => (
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
                <td className="px-3 font-mono text-[8px] text-[#39423e]">
                  {book.borrowDate}
                </td>
                <td className="px-3 font-mono text-[8px] text-[#39423e]">
                  {book.returnDate}
                </td>
                <td className="px-3">
                  <div className="flex justify-end">
                    <button
                      type="button"
                      aria-label={`Return ${book.title}`}
                      className="h-6 rounded bg-[#064b3c] px-2.5 text-[8px] font-semibold text-white transition-colors hover:bg-[#043b30]"
                    >
                      Return Book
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
