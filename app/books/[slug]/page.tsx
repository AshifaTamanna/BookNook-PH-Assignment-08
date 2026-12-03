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
    <section className="mx-auto w-full max-w-[920px]">
      <Link
        href="/books"
        className="mb-6 inline-flex items-center gap-2 text-xs font-medium text-[#064b3c] transition-colors hover:text-[#043b30]"
      >
        <ArrowLeft className="size-3.5" />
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
    <article className="grid grid-cols-1 gap-6 rounded-xl border border-[#d9d8d1] bg-white p-5 md:grid-cols-[320px_minmax(0,1fr)] md:gap-8 md:p-8">
      <div className="flex min-h-[300px] items-center justify-center rounded-lg border border-[#e1dfd7] bg-[#f5f3ed] p-6 md:min-h-[400px]">
        <div className="relative aspect-[0.74] w-full max-w-[260px] overflow-hidden rounded-sm shadow-md">
          <Image
            src={book.image}
            alt={`Cover of ${book.title}`}
            fill
            sizes="(max-width: 639px) calc(100vw - 100px), 260px"
            className="object-contain"
            priority
          />
        </div>
      </div>

      <div className="flex flex-col items-start">
        <div className="flex flex-wrap items-center gap-2">
          <span className="rounded-full bg-[#ffe0d6] px-3 py-1.5 text-[10px] font-medium text-[#5b2b1f]">
            {book.category}
          </span>
          <span className="rounded-full bg-[#e1e9e4] px-3 py-1.5 text-[10px] font-medium text-[#455a50]">
            {book.copies} {book.copies === 1 ? "copy" : "copies"} available
          </span>
        </div>

        <h1 className="mt-5 text-3xl font-bold leading-tight tracking-tight text-[#101917] md:text-[34px]">
          {book.title}
        </h1>
        <p className="mt-1.5 text-base font-medium text-[#27312e]">
          by {book.author}
        </p>
        <p className="mt-5 text-sm leading-[1.65] text-[#59615d]">
          {book.description}
        </p>

        <div className="mt-5 grid w-full grid-cols-2 gap-4 rounded-md border border-[#e1dfd7] bg-[#f7f5f0] px-4 py-4">
          <div>
            <p className="text-[11px] text-[#59615d]">Added By</p>
            <p className="mt-1 text-base font-semibold text-[#101917]">
              Daniel Brooks
            </p>
          </div>
          <div>
            <p className="text-[11px] text-[#59615d]">Loan Period</p>
            <p className="mt-1 text-xs font-medium text-[#27312e]">
              14 days
            </p>
          </div>
        </div>

        <button
          type="button"
          className="mt-6 inline-flex h-11 items-center gap-2.5 rounded-md bg-[#064b3c] px-5 text-xs font-semibold text-white transition-colors hover:bg-[#043b30]"
        >
          <BookOpen className="size-4" />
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
      className="grid animate-pulse grid-cols-1 gap-6 rounded-xl border border-[#d9d8d1] bg-white p-5 md:grid-cols-[320px_minmax(0,1fr)] md:gap-8 md:p-8"
    >
      <div className="min-h-[300px] rounded-lg bg-[#f5f3ed] md:min-h-[400px]" />
      <div className="space-y-4">
        <div className="h-6 w-40 rounded-full bg-[#e7e4dc]" />
        <div className="h-10 w-3/4 rounded bg-[#e7e4dc]" />
        <div className="h-5 w-1/3 rounded bg-[#e7e4dc]" />
        <div className="h-20 rounded bg-[#f5f3ed]" />
        <div className="h-16 rounded bg-[#f5f3ed]" />
        <div className="h-11 w-40 rounded bg-[#e7e4dc]" />
      </div>
    </article>
  );
}
