import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { ArrowLeft, BookOpen } from "lucide-react";
import { books } from "@/lib/books";

type BookDetailsPageProps = PageProps<"/books/[slug]">;

export function generateStaticParams() {
  return books.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({
  params,
}: BookDetailsPageProps): Promise<Metadata> {
  const { slug } = await params;
  const book = books.find((item) => item.slug === slug);

  if (!book) {
    return { title: "Book not found | BookNook" };
  }

  return {
    title: `${book.title} | BookNook`,
    description: book.description,
  };
}

export default function BookDetailsPage({
  params,
}: BookDetailsPageProps) {
  return (
    <section className="mx-auto w-full max-w-[744px]">
      <Link
        href="/books"
        className="mb-5 inline-flex items-center gap-1.5 text-[11px] font-medium text-[#064b3c] transition-colors hover:text-[#043b30]"
      >
        <ArrowLeft className="size-3" />
        Back to All Books
      </Link>

      <Suspense fallback={<BookDetailsFallback />}>
        <BookDetails params={params} />
      </Suspense>
    </section>
  );
}

async function BookDetails({
  params,
}: Pick<BookDetailsPageProps, "params">) {
  const { slug } = await params;
  const book = books.find((item) => item.slug === slug);

  if (!book) {
    notFound();
  }

  return (
    <article className="grid grid-cols-1 gap-6 rounded-lg border border-[#d9d8d1] bg-white p-4 sm:grid-cols-[275px_minmax(0,1fr)] sm:p-6">
      <div className="flex min-h-[260px] items-center justify-center rounded-md border border-[#e1dfd7] bg-[#f5f3ed] p-5 sm:min-h-[343px]">
        <div className="relative aspect-[0.74] w-[70%] max-w-[194px] overflow-hidden rounded-sm shadow-md">
          <Image
            src={book.image}
            alt={`Cover of ${book.title}`}
            fill
            sizes="(max-width: 639px) 70vw, 194px"
            className="object-contain"
            priority
          />
        </div>
      </div>

      <div className="flex flex-col items-start">
        <div className="flex flex-wrap items-center gap-2">
          <span className="rounded-full bg-[#ffe0d6] px-2.5 py-1 text-[9px] font-medium text-[#5b2b1f]">
            {book.category}
          </span>
          <span className="rounded-full bg-[#e1e9e4] px-2.5 py-1 text-[9px] font-medium text-[#455a50]">
            {book.copies} {book.copies === 1 ? "copy" : "copies"} available
          </span>
        </div>

        <h1 className="mt-4 text-2xl font-bold leading-tight tracking-tight text-[#101917] sm:text-[27px]">
          {book.title}
        </h1>
        <p className="mt-1 text-sm font-medium text-[#27312e]">
          by {book.author}
        </p>
        <p className="mt-4 text-[12px] leading-[1.55] text-[#59615d]">
          {book.description}
        </p>

        <div className="mt-4 grid w-full grid-cols-2 gap-4 rounded-md border border-[#e1dfd7] bg-[#f7f5f0] px-3 py-3">
          <div>
            <p className="text-[9px] text-[#59615d]">Added By</p>
            <p className="mt-0.5 text-sm font-semibold text-[#101917]">
              Daniel Brooks
            </p>
          </div>
          <div>
            <p className="text-[9px] text-[#59615d]">Loan Period</p>
            <p className="mt-0.5 text-[10px] font-medium text-[#27312e]">
              14 days
            </p>
          </div>
        </div>

        <button
          type="button"
          className="mt-5 inline-flex h-[34px] items-center gap-2 rounded-md bg-[#064b3c] px-4 text-[10px] font-semibold text-white transition-colors hover:bg-[#043b30]"
        >
          <BookOpen className="size-3.5" />
          Borrow This Book
        </button>
      </div>
    </article>
  );
}

function BookDetailsFallback() {
  return (
    <article
      aria-label="Loading book details"
      aria-busy="true"
      className="grid animate-pulse grid-cols-1 gap-6 rounded-lg border border-[#d9d8d1] bg-white p-4 sm:grid-cols-[275px_minmax(0,1fr)] sm:p-6"
    >
      <div className="min-h-[260px] rounded-md bg-[#f5f3ed] sm:min-h-[343px]" />
      <div className="space-y-4">
        <div className="h-5 w-36 rounded-full bg-[#e7e4dc]" />
        <div className="h-8 w-3/4 rounded bg-[#e7e4dc]" />
        <div className="h-4 w-1/3 rounded bg-[#e7e4dc]" />
        <div className="h-16 rounded bg-[#f5f3ed]" />
        <div className="h-14 rounded bg-[#f5f3ed]" />
        <div className="h-[34px] w-36 rounded bg-[#e7e4dc]" />
      </div>
    </article>
  );
}
