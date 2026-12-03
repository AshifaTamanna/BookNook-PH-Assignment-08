"use client";

import { useState, type ChangeEvent, type FormEvent } from "react";
import { CloudUpload, Plus } from "lucide-react";

const categories = ["Fiction", "Science", "History", "Kids", "Other"];
const maxCoverSize = 5 * 1024 * 1024;

export default function AddBookForm() {
  const [coverFileName, setCoverFileName] = useState("");
  const [coverError, setCoverError] = useState("");
  const [formMessage, setFormMessage] = useState("");

  function handleCoverChange(event: ChangeEvent<HTMLInputElement>) {
    const file = event.currentTarget.files?.[0];
    setCoverError("");
    setFormMessage("");

    if (!file) {
      setCoverFileName("");
      return;
    }

    if (!["image/png", "image/jpeg"].includes(file.type)) {
      setCoverError("Choose a PNG or JPG image.");
      setCoverFileName("");
      event.currentTarget.value = "";
      return;
    }

    if (file.size > maxCoverSize) {
      setCoverError("The cover image must be 5 MB or smaller.");
      setCoverFileName("");
      event.currentTarget.value = "";
      return;
    }

    setCoverFileName(file.name);
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setFormMessage(
      "Book submissions are not connected to a library service yet, so this book was not saved.",
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-lg border border-[#d9d8d1] bg-white p-6 sm:px-7 sm:pb-10 sm:pt-7"
    >
      <div className="grid grid-cols-1 gap-x-3 gap-y-3 sm:grid-cols-2">
        <div>
          <label
            htmlFor="book-title"
            className="mb-1 block text-[10px] font-medium text-[#27312e]"
          >
            Book Title
          </label>
          <input
            id="book-title"
            name="title"
            type="text"
            required
            placeholder="e.g., The Overstory"
            className="h-10 w-full rounded-md border border-[#d9d8d1] bg-white px-2.5 text-[10px] text-[#27312e] outline-none placeholder:text-[#8b918e] focus:border-[#064b3c] focus:ring-1 focus:ring-[#064b3c]/20"
          />
        </div>

        <div>
          <label
            htmlFor="book-author"
            className="mb-1 block text-[10px] font-medium text-[#27312e]"
          >
            Author Name
          </label>
          <input
            id="book-author"
            name="author"
            type="text"
            required
            placeholder="e.g., Richard Powers"
            className="h-10 w-full rounded-md border border-[#d9d8d1] bg-white px-2.5 text-[10px] text-[#27312e] outline-none placeholder:text-[#8b918e] focus:border-[#064b3c] focus:ring-1 focus:ring-[#064b3c]/20"
          />
        </div>

        <div>
          <label
            htmlFor="book-category"
            className="mb-1 block text-[10px] font-medium text-[#27312e]"
          >
            Category
          </label>
          <select
            id="book-category"
            name="category"
            defaultValue="Fiction"
            className="h-10 w-full rounded-md border border-[#d9d8d1] bg-white px-2.5 text-[10px] text-[#27312e] outline-none focus:border-[#064b3c] focus:ring-1 focus:ring-[#064b3c]/20"
          >
            {categories.map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor="book-copies"
            className="mb-1 block text-[10px] font-medium text-[#27312e]"
          >
            Total Copies
          </label>
          <input
            id="book-copies"
            name="copies"
            type="number"
            min="1"
            defaultValue="2"
            required
            className="h-10 w-full rounded-md border border-[#d9d8d1] bg-white px-2.5 text-[10px] text-[#27312e] outline-none focus:border-[#064b3c] focus:ring-1 focus:ring-[#064b3c]/20"
          />
        </div>

        <div className="sm:col-span-2">
          <label
            htmlFor="book-cover"
            className="mb-1 block text-[10px] font-medium text-[#27312e]"
          >
            Book Cover Image
          </label>
          <label
            htmlFor="book-cover"
            className="flex min-h-[104px] cursor-pointer flex-col items-center justify-center rounded-md border border-dashed border-[#c9c7bf] bg-[#f7f5f0] px-3 py-3 text-center transition-colors hover:border-[#9baea6] focus-within:ring-2 focus-within:ring-[#064b3c]/20"
          >
            <input
              id="book-cover"
              name="cover"
              type="file"
              accept="image/png,image/jpeg,.png,.jpg,.jpeg"
              required
              aria-describedby={coverError ? "cover-error" : "cover-help"}
              aria-invalid={Boolean(coverError)}
              onChange={handleCoverChange}
              className="sr-only"
            />
            <CloudUpload className="mb-1 size-4 text-[#064b3c]" />
            <span className="text-[10px] font-medium text-[#27312e]">
              {coverFileName || "Upload cover image"}
            </span>
            <span id="cover-help" className="mt-0.5 text-[9px] text-[#59615d]">
              PNG or JPG up to 5MB
            </span>
          </label>
          {coverError && (
            <p id="cover-error" className="mt-1 text-[10px] text-red-700">
              {coverError}
            </p>
          )}
        </div>

        <div className="sm:col-span-2">
          <label
            htmlFor="book-description"
            className="mb-1 block text-[10px] font-medium text-[#27312e]"
          >
            Short Description
          </label>
          <textarea
            id="book-description"
            name="description"
            required
            rows={2}
            placeholder="Write a brief summary for fellow readers..."
            className="h-[82px] w-full resize-y rounded-md border border-[#d9d8d1] bg-white px-2.5 py-2 text-[10px] text-[#27312e] outline-none placeholder:text-[#8b918e] focus:border-[#064b3c] focus:ring-1 focus:ring-[#064b3c]/20"
          />
        </div>
      </div>

      <div className="mt-3 grid grid-cols-1 gap-x-3 gap-y-3 border-t border-[#e7e4dc] pt-3 sm:grid-cols-2">
        <div>
          <label
            htmlFor="added-by-name"
            className="mb-1 block text-[10px] font-medium text-[#27312e]"
          >
            Added By (Name)
          </label>
          <input
            id="added-by-name"
            name="addedByName"
            type="text"
            value="Maya Lin"
            readOnly
            className="h-10 w-full rounded-md border border-[#d9d8d1] bg-[#f7f5f0] px-2.5 text-[10px] text-[#59615d]"
          />
        </div>

        <div>
          <label
            htmlFor="added-by-email"
            className="mb-1 block text-[10px] font-medium text-[#27312e]"
          >
            Added By (Email)
          </label>
          <input
            id="added-by-email"
            name="addedByEmail"
            type="email"
            value="maya.lin@booknook.org"
            readOnly
            className="h-10 w-full rounded-md border border-[#d9d8d1] bg-[#f7f5f0] px-2.5 text-[10px] text-[#59615d]"
          />
        </div>
      </div>

      <div className="mt-4 flex flex-col items-end gap-2">
        <button
          type="submit"
          className="inline-flex h-10 items-center gap-2 rounded-md bg-[#064b3c] px-5 text-[10px] font-semibold text-white transition-colors hover:bg-[#043b30] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#064b3c]"
        >
          <Plus className="size-3.5" />
          Add Book
        </button>
        {formMessage && (
          <p role="status" className="text-right text-[10px] text-[#8b4b17]">
            {formMessage}
          </p>
        )}
      </div>
    </form>
  );
}
