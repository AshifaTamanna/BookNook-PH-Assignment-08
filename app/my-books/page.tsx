import type { Metadata } from "next";
import MyBooksContent from "@/components/my-books-content";
import RequireAuth from "@/components/require-auth";

export const metadata: Metadata = {
  title: "BookNook | My Books",
  description: "Manage the books you have contributed to BookNook.",
};

export default function MyBooksPage() {
  return (
    <RequireAuth>
      <MyBooksContent />
    </RequireAuth>
  );
}
