"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState, type FormEvent } from "react";
import { Plus } from "lucide-react";
import LoadingState from "@/components/loading-state";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Spinner } from "@/components/ui/spinner";
import { requestAddBookFormReset } from "@/lib/add-book-form-events";
import {
  deleteBook,
  encodeImageFile,
  bookCategories,
  getBooks,
  isBookCategory,
  updateBook,
  type Book,
} from "@/lib/books";
import { notify } from "@/lib/notifications";

export default function MyBooksContent() {
  const [books, setBooks] = useState<Book[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [loadError, setLoadError] = useState("");
  const [editingBook, setEditingBook] = useState<Book | null>(null);
  const [deletingBook, setDeletingBook] = useState<Book | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    let active = true;
    getBooks(true)
      .then((loadedBooks) => {
        if (active) setBooks(loadedBooks);
      })
      .catch((error: unknown) => {
        if (!active) return;
        const message =
          error instanceof Error ? error.message : "Could not load your books.";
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

  async function handleDelete() {
    if (!deletingBook) return;

    setIsDeleting(true);
    try {
      await deleteBook(deletingBook._id);
      setBooks((current) =>
        current.filter((book) => book._id !== deletingBook._id),
      );
      notify("Book deleted successfully.", "success");
      setDeletingBook(null);
    } catch (error) {
      notify(
        error instanceof Error ? error.message : "Could not delete this book.",
        "error",
      );
    } finally {
      setIsDeleting(false);
    }
  }

  return (
    <section className="mx-auto w-full max-w-360">
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3 sm:gap-4">
        <div>
          <h1 className="text-xl font-bold tracking-tight text-[#101917]">
            My Books
          </h1>
          <p className="mt-1 text-sm text-[#59615d]">
            Books you have added to the BookNook community.
          </p>
        </div>
        <Link
          href="/add-book"
          onClick={requestAddBookFormReset}
          className="inline-flex h-9 shrink-0 items-center gap-2 rounded-md bg-[#064b3c] px-3 text-xs font-semibold text-white hover:bg-[#043b30]"
        >
          <Plus className="size-4" />
          Add Book
        </Link>
      </div>

      {isLoading ? (
        <LoadingState label="Loading your books..." />
      ) : loadError ? (
        <p role="alert" className="rounded-lg bg-white p-6 text-sm text-red-700">
          {loadError}
        </p>
      ) : books.length === 0 ? (
        <div className="rounded-lg border border-dashed border-[#d9d8d1] bg-white p-8 text-center">
          <p className="text-sm text-[#59615d]">
            You have not added any books yet.
          </p>
          <Link
            href="/add-book"
            onClick={requestAddBookFormReset}
            className="mt-4 inline-flex h-9 items-center rounded-md bg-[#064b3c] px-4 text-xs font-semibold text-white"
          >
            Add your first book
          </Link>
        </div>
      ) : (
        <>
          <div className="space-y-3 lg:hidden">
            {books.map((book) => (
              <article
                key={book._id}
                className="rounded-lg border border-[#d9d8d1] bg-white p-3"
              >
                <div className="flex min-w-0 items-start gap-3">
                  <Image
                    src={book.image}
                    alt={`Cover of ${book.title}`}
                    width={48}
                    height={68}
                    className="h-[68px] w-12 shrink-0 rounded-sm border border-[#d9d8d1] object-contain"
                  />
                  <div className="min-w-0 flex-1">
                    <h2 className="break-words text-sm font-semibold text-[#101917]">
                      {book.title}
                    </h2>
                    <p className="mt-1 break-words text-xs text-[#59615d]">
                      {book.author}
                    </p>
                    <span className="mt-2 inline-flex rounded-full bg-[#f1f5f2] px-2 py-1 text-[10px] font-medium text-[#064b3c]">
                      {book.category}
                    </span>
                  </div>
                  <div className="shrink-0 rounded-md bg-[#f7f5f0] px-2 py-1.5 text-center">
                    <p className="text-[10px] text-[#59615d]">Available</p>
                    <p className="mt-0.5 text-sm font-semibold text-[#101917]">
                      {book.availableCopies}
                    </p>
                  </div>
                </div>
                <div className="mt-3 grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setEditingBook(book)}
                    className="h-10 rounded-md border border-[#d9d8d1] text-xs font-medium text-[#27312e] hover:bg-[#f5f4f0]"
                  >
                    Edit
                  </button>
                  <button
                    type="button"
                    onClick={() => setDeletingBook(book)}
                    className="h-10 rounded-md bg-red-700 text-xs font-semibold text-white hover:bg-red-800"
                  >
                    Delete
                  </button>
                </div>
              </article>
            ))}
          </div>

          <div className="hidden overflow-x-auto rounded-md border border-[#d9d8d1] bg-white lg:block">
            <table className="w-full min-w-200 border-collapse text-left">
              <thead className="bg-[#f7f5f0]">
                <tr className="h-10 border-b border-[#e7e4dc]">
                  <th scope="col" className="px-4 text-xs font-medium text-[#59615d]">
                    Book
                  </th>
                  <th scope="col" className="px-4 text-xs font-medium text-[#59615d]">
                    Author
                  </th>
                  <th scope="col" className="px-4 text-xs font-medium text-[#59615d]">
                    Category
                  </th>
                  <th scope="col" className="px-4 text-xs font-medium text-[#59615d]">
                    Available Copies
                  </th>
                  <th scope="col" className="px-4 text-right text-xs font-medium text-[#59615d]">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody>
                {books.map((book) => (
                  <tr
                    key={book._id}
                    className="border-b border-[#e7e4dc] last:border-b-0"
                  >
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-3">
                        <Image
                          src={book.image}
                          alt={`Cover of ${book.title}`}
                          width={40}
                          height={56}
                          className="h-14 w-10 rounded-sm border border-[#d9d8d1] object-contain"
                        />
                        <span className="text-sm font-semibold text-[#101917]">
                          {book.title}
                        </span>
                      </div>
                    </td>
                    <td className="px-4 text-sm text-[#39423e]">{book.author}</td>
                    <td className="px-4 text-sm text-[#39423e]">{book.category}</td>
                    <td className="px-4 text-sm text-[#39423e]">
                      {book.availableCopies}
                    </td>
                    <td className="px-4">
                      <div className="flex items-center justify-end gap-2">
                        <button
                          type="button"
                          onClick={() => setEditingBook(book)}
                          className="h-8 rounded border border-[#d9d8d1] px-3 text-xs font-medium hover:bg-[#f5f4f0]"
                        >
                          Edit
                        </button>
                        <button
                          type="button"
                          onClick={() => setDeletingBook(book)}
                          className="h-8 rounded bg-red-700 px-3 text-xs font-semibold text-white hover:bg-red-800"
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
        </>
      )}

      {editingBook && (
        <EditBookDialog
          book={editingBook}
          onClose={() => setEditingBook(null)}
          onSaved={(updatedBook) => {
            setBooks((current) =>
              current.map((book) =>
                book._id === updatedBook._id ? updatedBook : book,
              ),
            );
            setEditingBook(null);
            notify("Book updated successfully.", "success");
          }}
        />
      )}

      <AlertDialog
        open={Boolean(deletingBook)}
        onOpenChange={(open) => {
          if (!open && !isDeleting) setDeletingBook(null);
        }}
      >
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete this book?</AlertDialogTitle>
            <AlertDialogDescription>
              {deletingBook
                ? `"${deletingBook.title}" will be removed from the library.`
                : "This book will be removed from the library."}
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel disabled={isDeleting}>Cancel</AlertDialogCancel>
            <AlertDialogAction
              disabled={isDeleting}
              onClick={handleDelete}
              className="bg-red-700 text-white hover:bg-red-800"
            >
              {isDeleting ? "Deleting..." : "Delete"}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </section>
  );
}

function EditBookDialog({
  book,
  onClose,
  onSaved,
}: {
  book: Book;
  onClose: () => void;
  onSaved: (book: Book) => void;
}) {
  const [isSaving, setIsSaving] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const title = formData.get("title");
    const author = formData.get("author");
    const category = formData.get("category");
    const description = formData.get("description");
    const cover = formData.get("cover");
    const additionalCopies = Number(formData.get("additionalCopies"));

    if (
      typeof title !== "string" ||
      typeof author !== "string" ||
      typeof category !== "string" ||
      typeof description !== "string" ||
      !isBookCategory(category) ||
      !Number.isSafeInteger(additionalCopies) ||
      additionalCopies < 0
    ) {
      notify("Complete all book details correctly.", "error");
      return;
    }

    if (
      cover instanceof File &&
      cover.size > 0 &&
      (!["image/png", "image/jpeg", "image/webp"].includes(cover.type) ||
        cover.size > 5 * 1024 * 1024)
    ) {
      notify("Choose a PNG, JPG, or WebP image up to 5 MB.", "error");
      return;
    }

    setIsSaving(true);
    try {
      const input = {
        title: title.trim(),
        author: author.trim(),
        category,
        description: description.trim(),
        additionalCopies,
        ...(cover instanceof File && cover.size > 0
          ? {
              imageData: await encodeImageFile(cover),
              imageType: cover.type,
            }
          : {}),
      };
      onSaved(await updateBook(book._id, input));
    } catch (error) {
      notify(
        error instanceof Error ? error.message : "Could not update this book.",
        "error",
      );
    } finally {
      setIsSaving(false);
    }
  }

  return (
    <Dialog open onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>Edit book</DialogTitle>
          <DialogDescription>Update the book details and save.</DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-3">
          <label className="block text-xs font-medium">
            Book Title
            <input
              name="title"
              defaultValue={book.title}
              required
              maxLength={160}
              className="mt-1 h-10 w-full rounded-md border border-[#d9d8d1] px-3"
            />
          </label>
          <label className="block text-xs font-medium">
            Author
            <input
              name="author"
              defaultValue={book.author}
              required
              maxLength={120}
              className="mt-1 h-10 w-full rounded-md border border-[#d9d8d1] px-3"
            />
          </label>
          <label className="block text-xs font-medium">
            Category
            <select
              name="category"
              defaultValue={book.category}
              className="mt-1 h-10 w-full rounded-md border border-[#d9d8d1] px-3"
            >
              {bookCategories.map((category) => (
                <option key={category} value={category}>
                  {category}
                </option>
              ))}
            </select>
          </label>
          <label className="block text-xs font-medium">
            Short Description
            <textarea
              name="description"
              defaultValue={book.description}
              required
              maxLength={2000}
              rows={4}
              className="mt-1 w-full rounded-md border border-[#d9d8d1] px-3 py-2"
            />
          </label>
          <label className="block text-xs font-medium">
            Add Available Copies
            <input
              name="additionalCopies"
              type="number"
              min="0"
              step="1"
              defaultValue="0"
              required
              className="mt-1 h-10 w-full rounded-md border border-[#d9d8d1] px-3"
            />
            <span className="mt-1 block text-xs font-normal text-[#59615d]">
              Current available copies: {book.availableCopies}. Enter how many
              new copies to add.
            </span>
          </label>
          <label className="block text-xs font-medium">
            Replace Image (optional)
            <input
              name="cover"
              type="file"
              accept="image/png,image/jpeg,image/webp"
              className="mt-1 block w-full text-xs"
            />
          </label>
          <button
            type="submit"
            disabled={isSaving}
            className="flex h-10 w-full items-center justify-center gap-2 rounded-md bg-[#064b3c] text-sm font-semibold text-white disabled:opacity-60"
          >
            {isSaving && <Spinner />}
            {isSaving ? "Saving..." : "Save Changes"}
          </button>
        </form>
      </DialogContent>
    </Dialog>
  );
}
