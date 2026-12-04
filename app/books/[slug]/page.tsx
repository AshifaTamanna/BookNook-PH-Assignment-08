import type { Metadata } from "next";
import { headers } from "next/headers";
import { notFound } from "next/navigation";
import BookDetails from "@/components/book-details";
import RequireAuth from "@/components/require-auth";
import { getApiBaseUrl } from "@/lib/api-base-url";
import { getTokenFromServer } from "@/lib/get-token-from-server";

export const metadata: Metadata = {
  title: "BookNook | Book Details",
};

export const instant = false;

type BookDetailsPageProps = PageProps<"/books/[slug]">;

export default async function BookDetailsPage({
  params,
}: BookDetailsPageProps) {
  const { slug } = await params;
  if (!/^[a-f\d]{24}$/i.test(slug)) {
    notFound();
  }

  const requestHeaders = await headers();
  const token = requestHeaders.get("cookie")
    ? await getTokenFromServer()
    : undefined;
  if (token) {
    const response = await fetch(
      `${getApiBaseUrl()}/books/${encodeURIComponent(slug)}`,
      {
        headers: { Authorization: `Bearer ${token}` },
        cache: "no-store",
      },
    );
    if (response.status === 400 || response.status === 404) {
      notFound();
    }
    if (response.status >= 500) {
      throw new Error("Could not verify that this book is available.");
    }
  }

  return (
    <RequireAuth>
      <BookDetails bookId={slug} />
    </RequireAuth>
  );
}
