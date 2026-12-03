import type { Metadata } from "next";
import Image from "next/image";
import { Bookmark, BookOpen, UsersRound } from "lucide-react";
import AuthForm from "@/components/auth-form";

export const metadata: Metadata = {
  title: "Register | BookNook",
  description: "Create a BookNook account to borrow and share books.",
};

const memberBenefits = [
  {
    Icon: BookOpen,
    title: "Borrow & Read",
    description: "Access a wide collection of books.",
  },
  {
    Icon: Bookmark,
    title: "Save Your Favorites",
    description: "Keep track of books you love.",
  },
  {
    Icon: UsersRound,
    title: "Join a Reading Community",
    description: "Share and discover with fellow readers.",
  },
];

export default function RegisterPage() {
  return (
    <section className="mx-auto flex min-h-[calc(100vh-9rem)] w-full max-w-[1440px] items-center justify-center py-4">
      <div className="grid min-h-[540px] w-full max-w-[900px] grid-cols-1 overflow-hidden rounded-2xl border border-[#d9d8d1] bg-white shadow-sm md:min-h-[600px] md:grid-cols-2">
        <aside className="relative hidden min-h-[600px] overflow-hidden md:block">
          <Image
            src="/assets/banner.png"
            alt=""
            fill
            sizes="(max-width: 767px) 100vw, 450px"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-[#082f24]/95 via-[#0b392b]/85 to-[#15381f]/60" />
          <div className="relative z-10 flex h-full min-h-[600px] flex-col p-8 text-white lg:p-10">
            <h2 className="max-w-[340px] text-3xl font-semibold leading-tight tracking-tight lg:text-[34px]">
              Become a Member of BookNook
            </h2>
            <p className="mt-3 max-w-[320px] text-sm leading-5 text-white/85">
              Create a reader account to share, borrow, and discover books.
            </p>

            <ul className="mt-7 space-y-4">
              {memberBenefits.map(({ Icon, title, description }) => (
                <li key={title} className="flex items-center gap-3">
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-white/15">
                    <Icon aria-hidden="true" className="size-5" />
                  </span>
                  <span>
                    <span className="block text-sm font-semibold">{title}</span>
                    <span className="mt-0.5 block text-xs text-white/80">
                      {description}
                    </span>
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </aside>

        <div className="flex items-center justify-center bg-white">
          <AuthForm mode="register" />
        </div>
      </div>
    </section>
  );
}
