import { getTokenFromClient } from "./get-token-from-client";

export const bookCategories = [
  "Fiction",
  "Science",
  "History",
  "Kids",
  "Others",
] as const;

export type BookCategory = (typeof bookCategories)[number];

export function isBookCategory(value: string): value is BookCategory {
  return bookCategories.some((category) => category === value);
}

export type Book = {
  _id: string;
  title: string;
  author: string;
  category: BookCategory;
  image: string;
  description: string;
  availableCopies: number;
  addedBy: {
    name: string;
    email: string;
  };
  addedAt: string;
};

export type Borrow = {
  _id: string;
  bookId: string;
  bookTitle: string;
  bookImage: string;
  userEmail: string;
  borrowedAt: string;
  returnDate: string;
};

export type BookInput = {
  title: string;
  author: string;
  category: BookCategory;
  description: string;
  availableCopies?: number;
  additionalCopies?: number;
  imageData?: string;
  imageType?: string;
};

const apiBaseUrl = (
  process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8000"
).replace(/\/$/, "");

async function request<T>(
  path: string,
  init: RequestInit = {},
  authenticated = false,
): Promise<T> {
  const headers = new Headers(init.headers);
  if (init.body && !headers.has("Content-Type")) {
    headers.set("Content-Type", "application/json");
  }
  if (authenticated) {
    const token = await getTokenFromClient();
    if (!token) {
      throw new Error("Please sign in first.");
    }
    headers.set("Authorization", `Bearer ${token}`);
  }

  const response = await fetch(`${apiBaseUrl}${path}`, {
    ...init,
    headers,
    credentials: "include",
  });

  let data: unknown;
  try {
    data = await response.json();
  } catch {
    data = null;
  }

  if (!response.ok) {
    const message =
      typeof data === "object" &&
      data !== null &&
      "message" in data &&
      typeof data.message === "string"
        ? data.message
        : "The request could not be completed.";
    throw new Error(message);
  }

  return data as T;
}

export function getBooks(mine = false) {
  return request<Book[]>(`/books${mine ? "?mine=true" : ""}`, {}, mine);
}

export function getBook(id: string) {
  return request<Book>(`/books/${encodeURIComponent(id)}`, {}, true);
}

export function createBook(book: BookInput) {
  return request<Book>("/books", {
    method: "POST",
    body: JSON.stringify(book),
  }, true);
}

export function updateBook(id: string, book: BookInput) {
  return request<Book>(`/books/${encodeURIComponent(id)}`, {
    method: "PATCH",
    body: JSON.stringify(book),
  }, true);
}

export function deleteBook(id: string) {
  return request<{ message: string }>(`/books/${encodeURIComponent(id)}`, {
    method: "DELETE",
  }, true);
}

export function getBorrows() {
  return request<Borrow[]>("/borrows", {}, true);
}

export function createBorrow(bookId: string) {
  return request<Borrow>("/borrows", {
    method: "POST",
    body: JSON.stringify({ bookId }),
  }, true);
}

export function returnBorrow(id: string) {
  return request<{ message: string }>(`/borrows/${encodeURIComponent(id)}`, {
    method: "DELETE",
  }, true);
}

export function uploadProfileImage(imageData: string, imageType: string) {
  return request<{ image: string }>("/profile/image", {
    method: "POST",
    body: JSON.stringify({ imageData, imageType }),
  }, true);
}

export function encodeImageFile(file: File) {
  return new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result !== "string") {
        reject(new Error("Could not read the selected image."));
        return;
      }

      const base64 = reader.result.split(",", 2)[1];
      if (!base64) {
        reject(new Error("Could not encode the selected image."));
        return;
      }
      resolve(base64);
    };
    reader.onerror = () => reject(new Error("Could not read the selected image."));
    reader.readAsDataURL(file);
  });
}
