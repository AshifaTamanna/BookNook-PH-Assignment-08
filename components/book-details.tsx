"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState, type FormEvent } from "react";
import { ArrowLeft, BookOpen, Info } from "lucide-react";
import { useAuth } from "@/components/auth-provider";
import LoadingState from "@/components/loading-state";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Spinner } from "@/components/ui/spinner";
import {
  createBorrow,
  getBook,
  getBorrows,
  type Book,
} from "@/lib/books";
import { notify } from "@/lib/notifications";

type BorrowStatus =
  | "checking"
  | "available"
  | "borrowed"
  | "unavailable"
  | "error";

export default function BookDetails({ bookId }: { bookId: string }) {
  const { user } = useAuth();
  const userEmail = user?.email ?? null;
  const [book, setBook] = useState<Book | null>(null);
  const availableCopies = book?.availableCopies;
  const [isLoading, setIsLoading] = useState(true);
  const [loadError, setLoadError] = useState("");
  const [isBorrowOpen, setIsBorrowOpen] = useState(false);
  const [isBorrowing, setIsBorrowing] = useState(false);
  const [borrowStatusResult, setBorrowStatusResult] = useState<{
    bookId: string;
    userEmail: string | null;
    status: BorrowStatus;
  }>({ bookId, userEmail: null, status: "checking" });
  const borrowStatus =
    borrowStatusResult.bookId === bookId &&
    borrowStatusResult.userEmail === userEmail
      ? borrowStatusResult.status
      : "checking";
  const isOwner =
    book !== null &&
    userEmail !== null &&
    book.addedBy.email.toLowerCase() === userEmail.toLowerCase();

  useEffect(() => {
    let active = true;
    getBook(bookId)
      .then((loadedBook) => {
        if (active) setBook(loadedBook);
      })
      .catch((error: unknown) => {
        if (!active) return;
        const message =
          error instanceof Error ? error.message : "Could not load this book.";
        setLoadError(message);
        notify(message, "error");
      })
      .finally(() => {
        if (active) setIsLoading(false);
      });

    return () => {
      active = false;
    };
  }, [bookId, user?.name]);

  useEffect(() => {
    if (!userEmail) return;

    let active = true;
    getBorrows()
      .then((borrows) => {
        if (!active) return;
        const alreadyBorrowed = borrows.some(
          (borrow) => borrow.bookId === bookId,
        );
        setBorrowStatusResult({
          bookId,
          userEmail,
          status: alreadyBorrowed
            ? "borrowed"
            : availableCopies === 0
              ? "unavailable"
              : "available",
        });
      })
      .catch((error: unknown) => {
        if (!active) return;
        const message =
          error instanceof Error
            ? error.message
            : "Could not check your borrow status.";
        setBorrowStatusResult({ bookId, userEmail, status: "error" });
        notify(message, "error");
      });

    return () => {
      active = false;
    };
  }, [availableCopies, bookId, userEmail]);

  async function handleBorrow(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!book) return;

    setIsBorrowing(true);
    try {
      await createBorrow(book._id);
      setBook((current) =>
        current
          ? {
              ...current,
              availableCopies: Math.max(0, current.availableCopies - 1),
            }
          : current,
      );
      setBorrowStatusResult({
        bookId,
        userEmail,
        status: "borrowed",
      });
      notify("Book borrowed. Return it within 14 days.", "success");
      setIsBorrowOpen(false);
    } catch (error) {
      if (
        error instanceof Error &&
        error.message === "You already borrowed this book."
      ) {
        setBorrowStatusResult({
          bookId,
          userEmail,
          status: "borrowed",
        });
      } else if (
        error instanceof Error &&
        error.message === "This book is not available."
      ) {
        setBook((current) =>
          current ? { ...current, availableCopies: 0 } : current,
        );
        setBorrowStatusResult({
          bookId,
          userEmail,
          status: "unavailable",
        });
      }
      notify(
        error instanceof Error ? error.message : "Could not borrow this book.",
        "error",
      );
    } finally {
      setIsBorrowing(false);
    }
  }

  return (
    <section className="mx-auto w-full max-w-[920px]">
      <Link
        href="/books"
        className="mb-6 inline-flex items-center gap-2 text-sm font-medium text-[#064b3c] hover:text-[#043b30]"
      >
        <ArrowLeft className="size-4" />
        Back to All Books
      </Link>

      {isLoading ? (
        <LoadingState label="Loading book details..." />
      ) : loadError || !book ? (
        <div className="rounded-xl border border-[#d9d8d1] bg-white p-8 text-center">
          <h1 className="text-xl font-semibold text-[#101917]">
            {loadError.includes("not found") ? "Book not found" : "Could not load book"}
          </h1>
          <p role="alert" className="mt-2 text-sm text-[#59615d]">
            {loadError || "This book is not available."}
          </p>
        </div>
      ) : (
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
            <span className="rounded-full bg-[#ffe0d6] px-3 py-1.5 text-xs font-medium text-[#5b2b1f]">
              {book.category}
            </span>
            <h1 className="mt-5 text-3xl font-bold leading-tight tracking-tight text-[#101917]">
              {book.title}
            </h1>
            <p className="mt-1.5 text-base font-medium text-[#27312e]">
              by {book.author}
            </p>
            <p className="mt-5 text-sm leading-[1.65] text-[#59615d]">
              {book.description}
            </p>

            <div className="mt-5 w-full rounded-md border border-[#e1dfd7] bg-[#f7f5f0] px-4 py-4">
              <p className="text-xs text-[#59615d]">Added by</p>
              <p className="mt-1 text-sm font-semibold text-[#101917]">
                {book.addedBy.name}
              </p>
              <p className="mt-0.5 text-xs text-[#59615d]">
                {book.addedBy.email}
              </p>
              <p className="mt-3 text-xs text-[#59615d]">
                Added {new Date(book.addedAt).toLocaleDateString()}
              </p>
              <p className="mt-3 text-sm font-semibold text-[#27312e]">
                {book.availableCopies > 0
                  ? `${book.availableCopies} ${
                      book.availableCopies === 1 ? "copy" : "copies"
                    } available`
                  : "Not Available"}
              </p>
            </div>

            {isOwner ? (
              <div
                role="status"
                className="mt-6 flex w-full items-start gap-3 rounded-lg bg-[#e1f3dd] px-4 py-4 text-[#21542a]"
              >
                <Info className="mt-0.5 size-5 shrink-0" />
                <div>
                  <p className="text-sm font-semibold">Not available for you</p>
                  <p className="mt-1 text-sm">
                    You can&apos;t borrow your own book.
                  </p>
                </div>
              </div>
            ) : (
              <>
                <button
                  type="button"
                  onClick={() => setIsBorrowOpen(true)}
                  disabled={borrowStatus !== "available"}
                  className="mt-6 inline-flex h-11 items-center gap-2.5 rounded-md bg-[#064b3c] px-5 text-sm font-semibold text-white hover:bg-[#043b30] disabled:cursor-not-allowed disabled:bg-[#8b9691]"
                >
                  <BookOpen className="size-4" />
                  {borrowStatus === "borrowed"
                    ? "Already Borrowed"
                    : borrowStatus === "checking"
                      ? "Checking Borrow Status..."
                      : borrowStatus === "error"
                        ? "Borrow Unavailable"
                        : borrowStatus === "unavailable"
                          ? "Not Available"
                          : "Borrow This Book"}
                </button>
                {borrowStatus === "borrowed" && (
                  <p className="mt-2 text-sm text-[#59615d]">
                    You already have this book borrowed.
                  </p>
                )}
                {borrowStatus === "unavailable" && (
                  <p className="mt-2 text-sm text-red-700">
                    No copies are available right now.
                  </p>
                )}
                {borrowStatus === "error" && (
                  <p role="alert" className="mt-2 text-sm text-red-700">
                    Could not verify your borrow status. Refresh the page to try
                    again.
                  </p>
                )}
              </>
            )}
          </div>
        </article>
      )}

      <Dialog open={isBorrowOpen} onOpenChange={setIsBorrowOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Confirm book borrow</DialogTitle>
            <DialogDescription>
              The book will be due 14 days from today.
            </DialogDescription>
          </DialogHeader>
          <form onSubmit={handleBorrow} className="space-y-4">
            <label className="block text-xs font-medium text-[#27312e]">
              User Name
              <input
                value={user?.name ?? ""}
                readOnly
                className="mt-1 h-10 w-full rounded-md border border-[#d9d8d1] bg-[#f7f5f0] px-3"
              />
            </label>
            <label className="block text-xs font-medium text-[#27312e]">
              User Email
              <input
                value={user?.email ?? ""}
                readOnly
                className="mt-1 h-10 w-full rounded-md border border-[#d9d8d1] bg-[#f7f5f0] px-3"
              />
            </label>
            <button
              type="submit"
              disabled={isBorrowing}
              className="flex h-10 w-full items-center justify-center gap-2 rounded-md bg-[#064b3c] text-sm font-semibold text-white hover:bg-[#043b30] disabled:opacity-60"
            >
              {isBorrowing && <Spinner />}
              {isBorrowing ? "Saving borrow..." : "Confirm Borrow"}
            </button>
          </form>
        </DialogContent>
      </Dialog>
    </section>
  );
}
