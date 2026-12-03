import type { Metadata } from "next";
import AddBookForm from "@/components/add-book-form";
import RequireAuth from "@/components/require-auth";

export const metadata: Metadata = {
  title: "BookNook | Add Book",
  description: "Share a book from your personal shelf with the community.",
};

export default function AddBookPage() {
  return (
    <RequireAuth>
      <section className="mx-auto mt-2 w-full max-w-[600px] pb-8">
        <header className="mb-3">
          <h1 className="text-2xl font-bold tracking-tight text-[#101917]">
            Add a Book
          </h1>
          <p className="mt-1 text-sm text-[#59615d]">
            Share a title from your shelf so neighbors can borrow it.
          </p>
        </header>
        <AddBookForm />
      </section>
    </RequireAuth>
  );
}
