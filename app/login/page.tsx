import type { Metadata } from "next";
import AuthForm from "@/components/auth-form";

export const metadata: Metadata = {
  title: "Log In | BookNook",
  description: "Log in to borrow books and manage your BookNook shelf.",
};

export default function LoginPage() {
  return (
    <section className="mx-auto flex min-h-[calc(100vh-9rem)] w-full max-w-[1440px] items-center justify-center py-8">
      <AuthForm mode="login" />
    </section>
  );
}
