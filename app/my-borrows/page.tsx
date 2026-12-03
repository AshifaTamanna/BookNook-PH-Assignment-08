import type { Metadata } from "next";
import MyBorrowsContent from "@/components/my-borrows-content";
import RequireAuth from "@/components/require-auth";

export const metadata: Metadata = {
  title: "BookNook | My Borrows",
  description: "View and return books you have borrowed from BookNook.",
};

export default function MyBorrowsPage() {
  return (
    <RequireAuth>
      <MyBorrowsContent />
    </RequireAuth>
  );
}
