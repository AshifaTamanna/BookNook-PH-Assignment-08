import type { Metadata } from "next";
import BookCatalog from "@/components/book-catalog";

export const metadata: Metadata = {
  title: "BookNook | All Books",
  description: "Browse books shared by readers in your community.",
};

export default function BooksPage() {
  return <BookCatalog />;
}
