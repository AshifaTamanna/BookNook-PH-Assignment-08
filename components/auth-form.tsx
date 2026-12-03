"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import {
  Eye,
  EyeOff,
  Image as ImageIcon,
  LockKeyhole,
  Mail,
  UserRound,
} from "lucide-react";

type AuthFormProps = {
  mode: "login" | "register";
};

export default function AuthForm({ mode }: AuthFormProps) {
  const isRegister = mode === "register";
  const fieldHeight = isRegister ? "h-9" : "h-10";
  const [message, setMessage] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setMessage(
      "Authentication is not connected yet. Your details were not submitted.",
    );
  }

  return (
    <section
      className={`w-full rounded-lg border border-[#d9d8d1] bg-white shadow-sm ${
        isRegister
          ? "max-w-[440px] border-0 p-5 shadow-none sm:px-8 sm:py-7"
          : "max-w-[360px] p-5 sm:p-6"
      }`}
    >
      <header className={isRegister ? "mb-4 text-center" : "mb-5"}>
        <h1
          className={`font-bold tracking-tight text-[#101917] ${
            isRegister ? "text-3xl" : "text-2xl"
          }`}
        >
          {isRegister ? "Join BookNook" : "Welcome back"}
        </h1>
        <p
          className={`mt-1 text-[#59615d] ${
            isRegister ? "text-xs" : "text-[11px]"
          }`}
        >
          {isRegister
            ? "Create a reader account to share and borrow books."
            : "Log in to borrow books and manage your shelf."}
        </p>
      </header>

      <form
        onSubmit={handleSubmit}
        className={isRegister ? "space-y-2.5" : "space-y-3"}
      >
        {isRegister && (
          <div>
            <label
              htmlFor="auth-name"
              className="mb-1 block text-xs font-semibold text-[#27312e]"
            >
              Name <span className="text-red-600">*</span>
            </label>
            <div className="relative">
              <UserRound
                aria-hidden="true"
                className="absolute top-1/2 left-3 size-4 -translate-y-1/2 text-[#59615d]"
              />
              <input
                id="auth-name"
                name="name"
                type="text"
                autoComplete="name"
                required
                placeholder="Enter your full name"
                className={`${fieldHeight} w-full rounded-md border border-[#d9d8d1] bg-white pl-10 pr-3 text-xs text-[#27312e] outline-none placeholder:text-[#8b918e] focus:border-[#064b3c] focus:ring-1 focus:ring-[#064b3c]/20`}
              />
            </div>
          </div>
        )}

        <div>
          <label
            htmlFor="auth-email"
            className={`mb-1 block font-semibold text-[#27312e] ${
              isRegister ? "text-xs" : "text-[10px]"
            }`}
          >
            Email {isRegister && <span className="text-red-600">*</span>}
          </label>
          <div className="relative">
            <Mail
              aria-hidden="true"
              className={`absolute top-1/2 -translate-y-1/2 text-[#59615d] ${
                isRegister ? "left-3 size-4" : "left-2.5 size-3.5"
              }`}
            />
            <input
              id="auth-email"
              name="email"
              type="email"
              autoComplete="email"
              defaultValue={isRegister ? undefined : "maya.lin@booknook.org"}
              required
              placeholder={
                isRegister ? "Enter your email address" : "you@example.com"
              }
              className={`${fieldHeight} w-full rounded-md border border-[#d9d8d1] bg-white ${
                isRegister ? "pl-10 pr-3" : "pl-9 pr-2.5"
              } text-xs text-[#27312e] outline-none placeholder:text-[#8b918e] focus:border-[#064b3c] focus:ring-1 focus:ring-[#064b3c]/20`}
            />
          </div>
        </div>

        {isRegister && (
          <div>
            <label
              htmlFor="auth-photo-url"
              className="mb-1 block text-xs font-semibold text-[#27312e]"
            >
              Photo URL <span className="font-normal">(Optional)</span>
            </label>
            <div className="relative">
              <ImageIcon
                aria-hidden="true"
                className="absolute top-1/2 left-3 size-4 -translate-y-1/2 text-[#59615d]"
              />
              <input
                id="auth-photo-url"
                name="photoUrl"
                type="url"
                autoComplete="url"
                placeholder="Paste an image URL (e.g. https://example.com/avatar.jpg)"
                className={`${fieldHeight} w-full rounded-md border border-[#d9d8d1] bg-white pl-10 pr-3 text-xs text-[#27312e] outline-none placeholder:text-[#8b918e] focus:border-[#064b3c] focus:ring-1 focus:ring-[#064b3c]/20`}
              />
            </div>
          </div>
        )}

        <div>
          <div className="mb-1 flex items-center justify-between gap-2">
            <label
              htmlFor="auth-password"
              className={`block font-semibold text-[#27312e] ${
                isRegister ? "text-xs" : "text-[10px]"
              }`}
            >
              Password {isRegister && <span className="text-red-600">*</span>}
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
          <div className="relative">
            {isRegister && (
              <LockKeyhole
                aria-hidden="true"
                className="absolute top-1/2 left-3 size-4 -translate-y-1/2 text-[#59615d]"
              />
            )}
            <input
              id="auth-password"
              name="password"
              type={showPassword ? "text" : "password"}
              autoComplete={isRegister ? "new-password" : "current-password"}
              required
              minLength={isRegister ? 6 : 8}
              pattern={isRegister ? "(?=.*[a-z])(?=.*[A-Z]).{6,}" : undefined}
              title={
                isRegister
                  ? "Use at least one uppercase letter, one lowercase letter, and 6 characters."
                  : undefined
              }
              placeholder={
                isRegister ? "Create a strong password" : "Enter your password"
              }
              className={`${fieldHeight} w-full rounded-md border border-[#d9d8d1] bg-white ${
                isRegister ? "pl-10 pr-10" : "px-2.5"
              } text-xs text-[#27312e] outline-none placeholder:text-[#8b918e] focus:border-[#064b3c] focus:ring-1 focus:ring-[#064b3c]/20`}
            />
            <button
              type="button"
              aria-label={showPassword ? "Hide password" : "Show password"}
              onClick={() => setShowPassword((visible) => !visible)}
              className="absolute top-1/2 right-3 -translate-y-1/2 text-[#59615d] hover:text-[#064b3c]"
            >
              {showPassword ? (
                <Eye className="size-4" />
              ) : (
                <EyeOff className="size-4" />
              )}
            </button>
          </div>
          {isRegister && (
            <ul className="mt-2 space-y-1 text-[11px] text-[#39423e]">
              <li className="flex items-center gap-1.5">
                <span
                  aria-hidden="true"
                  className="size-2 shrink-0 rounded-full border border-[#77807b]"
                />
                At least one uppercase letter (A-Z)
              </li>
              <li className="flex items-center gap-1.5">
                <span
                  aria-hidden="true"
                  className="size-2 shrink-0 rounded-full border border-[#77807b]"
                />
                At least one lowercase letter (a-z)
              </li>
              <li className="flex items-center gap-1.5">
                <span
                  aria-hidden="true"
                  className="size-2 shrink-0 rounded-full border border-[#77807b]"
                />
                Minimum 6 characters
              </li>
            </ul>
          )}
        </div>

        <button
          type="submit"
          className={`flex w-full items-center justify-center rounded-md bg-[#064b3c] text-[11px] font-semibold text-white transition-colors hover:bg-[#043b30] ${
            isRegister ? "h-9 text-xs" : "h-10"
          }`}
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
        className={`flex w-full items-center justify-center gap-2 rounded-md border border-[#d9d8d1] bg-white text-[11px] font-medium text-[#27312e] transition-colors hover:bg-[#f5f4f0] ${
          isRegister ? "h-9 text-xs" : "h-10"
        }`}
      >
        <span aria-hidden="true" className="text-sm font-semibold">
          G
        </span>
        Continue with Google
      </button>

      <p
        className={`text-center text-[10px] text-[#59615d] ${
          isRegister ? "mt-2" : "mt-4"
        }`}
      >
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
