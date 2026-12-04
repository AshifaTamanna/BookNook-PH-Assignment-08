"use client";

import {
  useEffect,
  useRef,
  useState,
  type ChangeEvent,
  type FormEvent,
} from "react";
import { useRouter } from "next/navigation";
import { CloudUpload, Plus } from "lucide-react";
import { useAuth } from "@/components/auth-provider";
import { Spinner } from "@/components/ui/spinner";
import {
  addBookFormResetEvent,
} from "@/lib/add-book-form-events";
import {
  bookCategories,
  createBook,
  encodeImageFile,
  isBookCategory,
} from "@/lib/books";
import { notify } from "@/lib/notifications";

const maxCoverSize = 5 * 1024 * 1024;
const allowedTypes = ["image/png", "image/jpeg", "image/webp"];

export default function AddBookForm() {
  const router = useRouter();
  const { user } = useAuth();
  const formRef = useRef<HTMLFormElement>(null);
  const [coverFile, setCoverFile] = useState<File | null>(null);
  const [coverError, setCoverError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    function resetForm() {
      formRef.current?.reset();
      setCoverFile(null);
      setCoverError("");
    }

    window.addEventListener(addBookFormResetEvent, resetForm);
    return () => {
      window.removeEventListener(addBookFormResetEvent, resetForm);
    };
  }, []);

  function handleCoverChange(event: ChangeEvent<HTMLInputElement>) {
    const file = event.currentTarget.files?.[0] ?? null;
    setCoverError("");
    setCoverFile(file);

    if (file && !allowedTypes.includes(file.type)) {
      setCoverError("Choose a PNG, JPG, or WebP image.");
      notify("Choose a PNG, JPG, or WebP image.", "error");
      setCoverFile(null);
      event.currentTarget.value = "";
    } else if (file && file.size > maxCoverSize) {
      setCoverError("The cover image must be 5 MB or smaller.");
      notify("The cover image must be 5 MB or smaller.", "error");
      setCoverFile(null);
      event.currentTarget.value = "";
    }
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    if (!user || !coverFile) {
      setCoverError("Choose a cover image before submitting.");
      notify("Choose a cover image before submitting.", "error");
      return;
    }

    const formData = new FormData(form);
    const title = formData.get("title");
    const author = formData.get("author");
    const category = formData.get("category");
    const description = formData.get("description");
    const availableCopies = Number(formData.get("availableCopies"));

    if (
      typeof title !== "string" ||
      typeof author !== "string" ||
      typeof category !== "string" ||
      typeof description !== "string" ||
      !isBookCategory(category) ||
      !Number.isSafeInteger(availableCopies) ||
      availableCopies < 1
    ) {
      notify("Complete all book details correctly.", "error");
      return;
    }

    setIsSubmitting(true);
    try {
      const imageData = await encodeImageFile(coverFile);
      await createBook({
        title: title.trim(),
        author: author.trim(),
        category,
        description: description.trim(),
        availableCopies,
        imageData,
        imageType: coverFile.type,
      });
      form.reset();
      setCoverFile(null);
      setCoverError("");
      notify("Book added successfully.", "success");
      router.push("/my-books");
      router.refresh();
    } catch (error) {
      notify(
        error instanceof Error ? error.message : "Could not add this book.",
        "error",
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <form
      ref={formRef}
      onSubmit={handleSubmit}
      id="add-book-form"
      className="rounded-lg border border-[#d9d8d1] bg-white p-6 sm:px-7 sm:pb-10 sm:pt-7"
    >
      <div className="grid grid-cols-1 gap-x-3 gap-y-3 sm:grid-cols-2">
        <div>
          <label htmlFor="book-title" className="mb-1 block text-xs font-medium">
            Book Title
          </label>
          <input
            id="book-title"
            name="title"
            type="text"
            required
            maxLength={160}
            className="h-10 w-full rounded-md border border-[#d9d8d1] bg-white px-2.5 text-xs outline-none focus:border-[#064b3c]"
          />
        </div>
        <div>
          <label htmlFor="book-author" className="mb-1 block text-xs font-medium">
            Author Name
          </label>
          <input
            id="book-author"
            name="author"
            type="text"
            required
            maxLength={120}
            className="h-10 w-full rounded-md border border-[#d9d8d1] bg-white px-2.5 text-xs outline-none focus:border-[#064b3c]"
          />
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="book-category" className="mb-1 block text-xs font-medium">
            Category
          </label>
          <select
            id="book-category"
            name="category"
            defaultValue=""
            required
            className="h-10 w-full rounded-md border border-[#d9d8d1] bg-white px-2.5 text-xs outline-none focus:border-[#064b3c]"
          >
            <option value="" disabled>
              Select a category
            </option>
            {bookCategories.map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label
            htmlFor="book-copies"
            className="mb-1 block text-xs font-medium"
          >
            Number of Copies
          </label>
          <input
            id="book-copies"
            name="availableCopies"
            type="number"
            min="1"
            step="1"
            defaultValue="1"
            required
            className="h-10 w-full rounded-md border border-[#d9d8d1] bg-white px-2.5 text-xs outline-none focus:border-[#064b3c]"
          />
        </div>
        <div className="sm:col-span-2">
          <label
            htmlFor="book-cover"
            className="mb-1 block text-xs font-medium"
          >
            Book Image
          </label>
          <label
            htmlFor="book-cover"
            className="flex min-h-24 cursor-pointer flex-col items-center justify-center rounded-md border border-dashed border-[#c9c7bf] bg-[#f7f5f0] px-3 py-3 text-center hover:border-[#9baea6]"
          >
            <input
              id="book-cover"
              name="cover"
              type="file"
              accept="image/png,image/jpeg,image/webp"
              required
              onChange={handleCoverChange}
              className="sr-only"
            />
            <CloudUpload className="mb-1 size-4 text-[#064b3c]" />
            <span className="text-xs font-medium">
              {coverFile?.name ?? "Upload a PNG, JPG, or WebP cover"}
            </span>
            <span className="mt-1 text-[10px] text-[#59615d]">Up to 5 MB</span>
          </label>
          {coverError && (
            <p role="alert" className="mt-1 text-xs text-red-700">
              {coverError}
            </p>
          )}
        </div>
        <div className="sm:col-span-2">
          <label
            htmlFor="book-description"
            className="mb-1 block text-xs font-medium"
          >
            Short Description
          </label>
          <textarea
            id="book-description"
            name="description"
            required
            maxLength={2000}
            rows={4}
            className="w-full resize-y rounded-md border border-[#d9d8d1] bg-white px-2.5 py-2 text-xs outline-none focus:border-[#064b3c]"
          />
        </div>
        <div>
          <label
            htmlFor="added-by-name"
            className="mb-1 block text-xs font-medium"
          >
            User Name
          </label>
          <input
            id="added-by-name"
            value={user?.name ?? ""}
            readOnly
            className="h-10 w-full rounded-md border border-[#d9d8d1] bg-[#f7f5f0] px-2.5 text-xs text-[#59615d]"
          />
        </div>
        <div>
          <label
            htmlFor="added-by-email"
            className="mb-1 block text-xs font-medium"
          >
            User Email
          </label>
          <input
            id="added-by-email"
            value={user?.email ?? ""}
            readOnly
            className="h-10 w-full rounded-md border border-[#d9d8d1] bg-[#f7f5f0] px-2.5 text-xs text-[#59615d]"
          />
        </div>
      </div>

      <div className="mt-5 flex justify-end border-t border-[#e7e4dc] pt-4">
        <button
          type="submit"
          disabled={isSubmitting}
          className="inline-flex h-10 items-center gap-2 rounded-md bg-[#064b3c] px-5 text-xs font-semibold text-white hover:bg-[#043b30] disabled:opacity-60"
        >
          {isSubmitting ? (
            <Spinner />
          ) : (
            <Plus className="size-4" />
          )}
          {isSubmitting ? "Saving book..." : "Add Book"}
        </button>
      </div>
    </form>
  );
}
