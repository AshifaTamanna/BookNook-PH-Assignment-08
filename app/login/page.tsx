import type { Metadata } from "next";
import Image from "next/image";
import AuthForm from "@/components/auth-form";

export const metadata: Metadata = {
  title: "Log In | BookNook",
  description: "Log in to borrow books and manage your BookNook shelf.",
};

export default function LoginPage() {
  return (
    <section className="mx-auto flex min-h-[calc(100vh-9rem)] w-full max-w-[1440px] items-center justify-center py-4">
      <div className="grid min-h-[530px] w-full max-w-[860px] grid-cols-1 overflow-hidden rounded-2xl border border-[#d9d8d1] bg-white shadow-sm md:grid-cols-[0.9fr_1.1fr]">
        <aside className="relative hidden min-h-[530px] overflow-hidden md:block">
          <Image
            src="/assets/banner3.png"
            alt=""
            fill
            sizes="(max-width: 767px) 100vw, 405px"
            className="object-cover object-[30%_center]"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-[#1b2b13]/60 via-[#172b13]/65 to-[#122718]/75" />
          <div className="relative z-10 flex min-h-[530px] flex-col justify-center p-8 text-white lg:p-10">
            <h2 className="max-w-[320px] text-3xl font-semibold leading-tight tracking-tight">
              Welcome back to BookNook
            </h2>
            <span className="mt-4 h-[3px] w-12 rounded-full bg-[#78c29b]" />
            <p className="mt-4 max-w-[300px] text-sm leading-5 text-white/90">
              Log in to borrow books, manage your shelf, and continue your
              reading journey.
            </p>
          </div>
        </aside>

        <div className="flex items-center justify-center bg-white">
          <AuthForm mode="login" />
        </div>
      </div>
    </section>
  );
}
