import Link from "next/link";
import { House } from "lucide-react";

export default function NotFound() {
  return (
    <section className="mx-auto flex min-h-[50vh] max-w-xl flex-col items-center justify-center text-center">
      <p className="rounded-full bg-[#ffe0d6] px-3 py-1.5 text-xs font-semibold text-[#5b2b1f]">
        Error 404
      </p>
      <h1 className="mt-4 text-3xl font-bold tracking-tight text-[#101917]">
        This shelf is empty.
      </h1>
      <p className="mt-3 max-w-md text-sm leading-6 text-[#59615d]">
        We couldn&apos;t find the page you&apos;re looking for. It may have been
        moved or returned to another shelf.
      </p>
      <Link
        href="/"
        className="mt-6 inline-flex h-10 items-center gap-2 rounded-md bg-[#064b3c] px-5 text-sm font-semibold text-white hover:bg-[#043b30]"
      >
        <House className="size-4" />
        Back to Home
      </Link>
    </section>
  );
}
