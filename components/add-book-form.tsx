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
import {
  getAddBookFieldErrors,
  type AddBookField,
  type AddBookFieldErrors,
} from "@/lib/book-validation";
import { notify } from "@/lib/notifications";

const maxCoverSize = 5 * 1024 * 1024;
const allowedTypes = ["image/png", "image/jpeg", "image/webp"];

export default function AddBookForm() {
  const router = useRouter();
  const { user } = useAuth();
  const formRef = useRef<HTMLFormElement>(null);
  const [coverFile, setCoverFile] = useState<File | null>(null);
  const [coverError, setCoverError] = useState("");
  const [fieldErrors, setFieldErrors] = useState<AddBookFieldErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    function resetForm() {
      formRef.current?.reset();
      setCoverFile(null);
      setCoverError("");
      setFieldErrors({});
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
      setCoverFile(null);
      event.currentTarget.value = "";
    } else if (file && file.size > maxCoverSize) {
      setCoverError("The cover image must be 5 MB or smaller.");
      setCoverFile(null);
      event.currentTarget.value = "";
    }
  }

  function clearFieldError(field: AddBookField) {
    setFieldErrors((current) => {
      if (!current[field]) return current;
      const next = { ...current };
      delete next[field];
      return next;
    });
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);
    const title = formData.get("title");
    const author = formData.get("author");
    const category = formData.get("category");
    const description = formData.get("description");
    const availableCopies = Number(formData.get("availableCopies"));
    const values = {
      title: typeof title === "string" ? title.trim() : "",
      author: typeof author === "string" ? author.trim() : "",
      category: typeof category === "string" ? category : "",
      description: typeof description === "string" ? description.trim() : "",
      availableCopies,
    };
    const errors = getAddBookFieldErrors(values);
    setFieldErrors(errors);
    setCoverError(coverFile ? "" : "Choose a cover image.");

    if (
      Object.keys(errors).length > 0 ||
      !coverFile ||
      !isBookCategory(values.category)
    ) {
      return;
    }
    if (!user) {
      notify("Please sign in first.", "error");
      return;
    }

    setIsSubmitting(true);
    try {
      const imageData = await encodeImageFile(coverFile);
      await createBook({
        title: values.title,
        author: values.author,
        category: values.category,
        description: values.description,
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
      noValidate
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
            aria-invalid={Boolean(fieldErrors.title)}
            aria-describedby={fieldErrors.title ? "book-title-error" : undefined}
            onChange={() => clearFieldError("title")}
            className={`h-10 w-full rounded-md border bg-white px-2.5 text-xs outline-none focus:border-[#064b3c] ${
              fieldErrors.title ? "border-red-600" : "border-[#d9d8d1]"
            }`}
          />
          {fieldErrors.title && (
            <p id="book-title-error" role="alert" className="mt-1 text-xs text-red-700">
              {fieldErrors.title}
            </p>
          )}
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
            aria-invalid={Boolean(fieldErrors.author)}
            aria-describedby={fieldErrors.author ? "book-author-error" : undefined}
            onChange={() => clearFieldError("author")}
            className={`h-10 w-full rounded-md border bg-white px-2.5 text-xs outline-none focus:border-[#064b3c] ${
              fieldErrors.author ? "border-red-600" : "border-[#d9d8d1]"
            }`}
          />
          {fieldErrors.author && (
            <p id="book-author-error" role="alert" className="mt-1 text-xs text-red-700">
              {fieldErrors.author}
            </p>
          )}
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
            aria-invalid={Boolean(fieldErrors.category)}
            aria-describedby={
              fieldErrors.category ? "book-category-error" : undefined
            }
            onChange={() => clearFieldError("category")}
            className={`h-10 w-full rounded-md border bg-white px-2.5 text-xs outline-none focus:border-[#064b3c] ${
              fieldErrors.category ? "border-red-600" : "border-[#d9d8d1]"
            }`}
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
          {fieldErrors.category && (
            <p id="book-category-error" role="alert" className="mt-1 text-xs text-red-700">
              {fieldErrors.category}
            </p>
          )}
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
            aria-invalid={Boolean(fieldErrors.availableCopies)}
            aria-describedby={
              fieldErrors.availableCopies ? "book-copies-error" : undefined
            }
            onChange={() => clearFieldError("availableCopies")}
            className={`h-10 w-full rounded-md border bg-white px-2.5 text-xs outline-none focus:border-[#064b3c] ${
              fieldErrors.availableCopies
                ? "border-red-600"
                : "border-[#d9d8d1]"
            }`}
          />
          {fieldErrors.availableCopies && (
            <p id="book-copies-error" role="alert" className="mt-1 text-xs text-red-700">
              {fieldErrors.availableCopies}
            </p>
          )}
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
              aria-invalid={Boolean(coverError)}
              aria-describedby={coverError ? "book-cover-error" : undefined}
              className="sr-only"
            />
            <CloudUpload className="mb-1 size-4 text-[#064b3c]" />
            <span className="text-xs font-medium">
              {coverFile?.name ?? "Upload a PNG, JPG, or WebP cover"}
            </span>
            <span className="mt-1 text-[10px] text-[#59615d]">Up to 5 MB</span>
          </label>
          {coverError && (
            <p id="book-cover-error" role="alert" className="mt-1 text-xs text-red-700">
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
            aria-invalid={Boolean(fieldErrors.description)}
            aria-describedby={
              fieldErrors.description ? "book-description-error" : undefined
            }
            onChange={() => clearFieldError("description")}
            className={`w-full resize-y rounded-md border bg-white px-2.5 py-2 text-xs outline-none focus:border-[#064b3c] ${
              fieldErrors.description ? "border-red-600" : "border-[#d9d8d1]"
            }`}
          />
          {fieldErrors.description && (
            <p id="book-description-error" role="alert" className="mt-1 text-xs text-red-700">
              {fieldErrors.description}
            </p>
          )}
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
