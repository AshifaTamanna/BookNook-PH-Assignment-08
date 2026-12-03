import type { Metadata } from "next";
import AuthForm from "@/components/auth-form";

export const metadata: Metadata = {
  title: "Register | BookNook",
  description: "Create a BookNook account to borrow and share books.",
};

export default function RegisterPage() {
  return (
    <section className="mx-auto flex min-h-[calc(100vh-9rem)] w-full max-w-[1440px] items-center justify-center py-8">
      <AuthForm mode="register" />
    </section>
  );
}
