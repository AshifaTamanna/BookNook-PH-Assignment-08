import type { Metadata } from "next";
import BookCatalog from "@/components/book-catalog";
import { bookCategories } from "@/lib/books";

export const metadata: Metadata = {
  title: "BookNook | All Books",
  description: "Browse books shared by readers in your community.",
};

export const instant = false;

type BooksPageProps = PageProps<"/books">;

export default async function BooksPage({ searchParams }: BooksPageProps) {
  const { category } = await searchParams;
  const initialCategory =
    typeof category === "string"
      ? (bookCategories.find(
          (availableCategory) =>
            availableCategory.toLowerCase() === category.toLowerCase(),
        ) ?? "All")
      : "All";

  return <BookCatalog initialCategory={initialCategory} />;
}
