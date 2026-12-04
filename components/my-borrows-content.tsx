"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { House } from "lucide-react";
import LoadingState from "@/components/loading-state";
import { Spinner } from "@/components/ui/spinner";
import { getBorrows, returnBorrow, type Borrow } from "@/lib/books";
import { notify } from "@/lib/notifications";

function formatDate(value: string) {
  return new Date(value).toLocaleDateString(undefined, {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

export default function MyBorrowsContent() {
  const [borrows, setBorrows] = useState<Borrow[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [loadError, setLoadError] = useState("");
  const [returningId, setReturningId] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    getBorrows()
      .then((items) => {
        if (active) setBorrows(items);
      })
      .catch((error: unknown) => {
        if (!active) return;
        const message =
          error instanceof Error ? error.message : "Could not load your borrows.";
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

  async function handleReturn(borrow: Borrow) {
    setReturningId(borrow._id);
    try {
      await returnBorrow(borrow._id);
      setBorrows((current) =>
        current.filter((item) => item._id !== borrow._id),
      );
      notify(`"${borrow.bookTitle}" returned successfully.`, "success");
    } catch (error) {
      notify(
        error instanceof Error ? error.message : "Could not return this book.",
        "error",
      );
    } finally {
      setReturningId(null);
    }
  }

  return (
    <section className="mx-auto w-full max-w-360">
      {!isLoading && !loadError && borrows.length === 0 ? (
        <div className="flex min-h-[62vh] flex-col items-center justify-center px-4 text-center">
          <span className="rounded-full bg-[#ffe0d6] px-3 py-1.5 text-xs font-semibold text-[#5b2b1f]">
            All books returned
          </span>
          <h1 className="mt-4 text-3xl font-bold tracking-tight text-[#101917]">
            This shelf is empty.
          </h1>
          <p className="mt-3 max-w-md text-sm leading-6 text-[#59615d]">
            You&apos;ve returned all your borrowed books. Browse the shelf to
            find your next read.
          </p>
          <Link
            href="/"
            className="mt-6 inline-flex h-10 items-center gap-2 rounded-md bg-[#064b3c] px-5 text-sm font-semibold text-white transition-colors hover:bg-[#043b30]"
          >
            <House className="size-4" />
            Back to Home
          </Link>
        </div>
      ) : (
        <>
          <div className="mb-5">
            <h1 className="text-xl font-bold tracking-tight text-[#101917]">
              My Borrows
            </h1>
            <p className="mt-1 text-sm text-[#59615d]">
              Books you currently have checked out from BookNook.
            </p>
          </div>

          {isLoading ? (
            <LoadingState label="Loading your borrowed books..." />
          ) : loadError ? (
            <p
              role="alert"
              className="rounded-lg bg-white p-6 text-sm text-red-700"
            >
              {loadError}
            </p>
          ) : (
            <>
              <div className="space-y-3 lg:hidden">
                {borrows.map((borrow) => (
                  <article
                    key={borrow._id}
                    className="rounded-lg border border-[#d9d8d1] bg-white p-3"
                  >
                    <div className="flex min-w-0 items-start gap-3">
                      <Image
                        src={borrow.bookImage}
                        alt={`Cover of ${borrow.bookTitle}`}
                        width={48}
                        height={68}
                        className="h-[68px] w-12 shrink-0 rounded-sm border border-[#d9d8d1] object-contain"
                      />
                      <div className="min-w-0 flex-1">
                        <h2 className="break-words text-sm font-semibold text-[#101917]">
                          {borrow.bookTitle}
                        </h2>
                        <dl className="mt-3 grid grid-cols-2 gap-3">
                          <div>
                            <dt className="text-[10px] font-medium text-[#59615d]">
                              Borrowed
                            </dt>
                            <dd className="mt-0.5 text-xs text-[#39423e]">
                              {formatDate(borrow.borrowedAt)}
                            </dd>
                          </div>
                          <div>
                            <dt className="text-[10px] font-medium text-[#59615d]">
                              Return by
                            </dt>
                            <dd className="mt-0.5 text-xs text-[#39423e]">
                              {formatDate(borrow.returnDate)}
                            </dd>
                          </div>
                        </dl>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleReturn(borrow)}
                      disabled={returningId === borrow._id}
                      className="mt-3 inline-flex h-10 w-full items-center justify-center gap-2 rounded-md bg-[#064b3c] text-xs font-semibold text-white hover:bg-[#043b30] disabled:opacity-60"
                    >
                      {returningId === borrow._id && <Spinner />}
                      {returningId === borrow._id
                        ? "Returning..."
                        : "Return Book"}
                    </button>
                  </article>
                ))}
              </div>

              <div className="hidden overflow-x-auto rounded-md border border-[#d9d8d1] bg-white lg:block">
                <table className="w-full min-w-160 border-collapse text-left">
                  <thead className="bg-[#f7f5f0]">
                    <tr className="h-10 border-b border-[#e7e4dc]">
                      <th
                        scope="col"
                        className="px-4 text-xs font-medium text-[#59615d]"
                      >
                        Book
                      </th>
                      <th
                        scope="col"
                        className="px-4 text-xs font-medium text-[#59615d]"
                      >
                        Borrow Date
                      </th>
                      <th
                        scope="col"
                        className="px-4 text-xs font-medium text-[#59615d]"
                      >
                        Return Date
                      </th>
                      <th
                        scope="col"
                        className="px-4 text-right text-xs font-medium text-[#59615d]"
                      >
                        Action
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {borrows.map((borrow) => (
                      <tr
                        key={borrow._id}
                        className="border-b border-[#e7e4dc] last:border-b-0"
                      >
                        <td className="px-4 py-3">
                          <div className="flex items-center gap-3">
                            <Image
                              src={borrow.bookImage}
                              alt={`Cover of ${borrow.bookTitle}`}
                              width={40}
                              height={56}
                              className="h-14 w-10 rounded-sm border border-[#d9d8d1] object-contain"
                            />
                            <span className="text-sm font-semibold text-[#101917]">
                              {borrow.bookTitle}
                            </span>
                          </div>
                        </td>
                        <td className="px-4 text-sm text-[#39423e]">
                          {formatDate(borrow.borrowedAt)}
                        </td>
                        <td className="px-4 text-sm text-[#39423e]">
                          {formatDate(borrow.returnDate)}
                        </td>
                        <td className="px-4 text-right">
                          <button
                            type="button"
                            onClick={() => handleReturn(borrow)}
                            disabled={returningId === borrow._id}
                            className="inline-flex h-8 items-center justify-center gap-2 rounded-md bg-[#064b3c] px-3 text-xs font-semibold text-white hover:bg-[#043b30] disabled:opacity-60"
                          >
                            {returningId === borrow._id && <Spinner />}
                            {returningId === borrow._id
                              ? "Returning..."
                              : "Return Book"}
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </>
          )}
        </>
      )}
    </section>
  );
}
