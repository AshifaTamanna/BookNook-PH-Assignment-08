"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { Mail } from "lucide-react";

type AuthFormProps = {
  mode: "login" | "register";
};

export default function AuthForm({ mode }: AuthFormProps) {
  const isRegister = mode === "register";
  const [message, setMessage] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setMessage(
      "Authentication is not connected yet. Your details were not submitted.",
    );
  }

  return (
    <section className="w-full max-w-[360px] rounded-lg border border-[#d9d8d1] bg-white p-5 shadow-sm sm:p-6">
      <header className="mb-5">
        <h1 className="text-2xl font-bold tracking-tight text-[#101917]">
          {isRegister ? "Create your account" : "Welcome back"}
        </h1>
        <p className="mt-1 text-[11px] text-[#59615d]">
          {isRegister
            ? "Join BookNook to borrow and share books."
            : "Log in to borrow books and manage your shelf."}
        </p>
      </header>

      <form onSubmit={handleSubmit} className="space-y-3">
        {isRegister && (
          <div>
            <label
              htmlFor="auth-name"
              className="mb-1 block text-[10px] font-medium text-[#27312e]"
            >
              Name
            </label>
            <input
              id="auth-name"
              name="name"
              type="text"
              autoComplete="name"
              required
              placeholder="Your name"
              className="h-10 w-full rounded-md border border-[#d9d8d1] bg-white px-2.5 text-xs text-[#27312e] outline-none placeholder:text-[#8b918e] focus:border-[#064b3c] focus:ring-1 focus:ring-[#064b3c]/20"
            />
          </div>
        )}

        <div>
          <label
            htmlFor="auth-email"
            className="mb-1 block text-[10px] font-medium text-[#27312e]"
          >
            Email
          </label>
          <div className="relative">
            <Mail
              aria-hidden="true"
              className="absolute top-1/2 left-2.5 size-3.5 -translate-y-1/2 text-[#59615d]"
            />
            <input
              id="auth-email"
              name="email"
              type="email"
              autoComplete="email"
              defaultValue={isRegister ? undefined : "maya.lin@booknook.org"}
              required
              placeholder="you@example.com"
              className="h-10 w-full rounded-md border border-[#d9d8d1] bg-white pl-9 pr-2.5 text-xs text-[#27312e] outline-none placeholder:text-[#8b918e] focus:border-[#064b3c] focus:ring-1 focus:ring-[#064b3c]/20"
            />
          </div>
        </div>

        <div>
          <div className="mb-1 flex items-center justify-between gap-2">
            <label
              htmlFor="auth-password"
              className="block text-[10px] font-medium text-[#27312e]"
            >
              Password
            </label>
            {!isRegister && (
              <button
                type="button"
                onClick={() =>
                  setMessage("Password recovery is not available yet.")
                }
                className="text-[9px] font-medium text-[#064b3c] hover:underline"
              >
                Forgot Password?
              </button>
            )}
          </div>
          <input
            id="auth-password"
            name="password"
            type="password"
            autoComplete={isRegister ? "new-password" : "current-password"}
            required
            minLength={8}
            placeholder="Enter your password"
            className="h-10 w-full rounded-md border border-[#d9d8d1] bg-white px-2.5 text-xs text-[#27312e] outline-none placeholder:text-[#8b918e] focus:border-[#064b3c] focus:ring-1 focus:ring-[#064b3c]/20"
          />
        </div>

        <button
          type="submit"
          className="flex h-10 w-full items-center justify-center rounded-md bg-[#064b3c] text-[11px] font-semibold text-white transition-colors hover:bg-[#043b30]"
        >
          {isRegister ? "Register" : "Log In"}
        </button>
      </form>

      {message && (
        <p
          role="status"
          className="mt-3 rounded-md bg-[#f7f5f0] px-3 py-2 text-[10px] leading-4 text-[#59615d]"
        >
          {message}
        </p>
      )}

      <div className="my-4 flex items-center gap-2">
        <span className="h-px flex-1 bg-[#e1dfd7]" />
        <span className="text-[9px] text-[#59615d]">OR</span>
        <span className="h-px flex-1 bg-[#e1dfd7]" />
      </div>

      <button
        type="button"
        onClick={() =>
          setMessage("Google sign-in is not configured yet.")
        }
        className="flex h-10 w-full items-center justify-center gap-2 rounded-md border border-[#d9d8d1] bg-white text-[11px] font-medium text-[#27312e] transition-colors hover:bg-[#f5f4f0]"
      >
        <span aria-hidden="true" className="text-sm font-semibold">
          G
        </span>
        Continue with Google
      </button>

      <p className="mt-4 text-center text-[10px] text-[#59615d]">
        {isRegister ? "Already have an account?" : "New to BookNook?"}{" "}
        <Link
          href={isRegister ? "/login" : "/register"}
          className="font-medium text-[#064b3c] hover:underline"
        >
          {isRegister ? "Log in" : "Register"}
        </Link>
      </p>
    </section>
  );
}
