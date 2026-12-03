import type { Metadata } from "next";
import AddBookForm from "@/components/add-book-form";

export const metadata: Metadata = {
  title: "Add a Book | BookNook",
  description: "Share a book from your personal shelf with the community.",
};

export default function AddBookPage() {
  return (
    <section className="mx-auto mt-2 w-full max-w-[464px] pb-8">
      <header className="mb-3">
        <h1 className="text-[28px] font-bold tracking-tight text-[#101917]">
          Add a Book
        </h1>
        <p className="mt-1 text-[11px] text-[#59615d]">
          Share a title from your personal shelf so neighbors can borrow it.
        </p>
      </header>

      <AddBookForm />
    </section>
  );
}
