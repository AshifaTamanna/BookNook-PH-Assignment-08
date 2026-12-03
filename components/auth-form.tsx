"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  BookOpen,
  Eye,
  EyeOff,
  Image as ImageIcon,
  LockKeyhole,
  Mail,
  UserRound,
} from "lucide-react";
import { FcGoogle } from "react-icons/fc";
import { authClient } from "@/lib/auth-client";
import { getAuthValidationMessage } from "@/lib/auth-validation";

type AuthFormProps = {
  mode: "login" | "register";
};

export default function AuthForm({ mode }: AuthFormProps) {
  const isRegister = mode === "register";
  const router = useRouter();
  const fieldHeight = isRegister ? "h-9" : "h-10";
  const [message, setMessage] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const email = formData.get("email");
    const name = formData.get("name");
    const password = formData.get("password");
    const photoUrl = formData.get("photoUrl");
    const trimmedName = typeof name === "string" ? name.trim() : "";
    const trimmedEmail = typeof email === "string" ? email.trim() : "";
    const passwordValue = typeof password === "string" ? password : "";
    const photoUrlValue =
      typeof photoUrl === "string" && photoUrl.trim()
        ? photoUrl.trim()
        : undefined;
    const validationMessage = getAuthValidationMessage(mode, {
      name: trimmedName,
      email: trimmedEmail,
      password: passwordValue,
      photoUrl: photoUrlValue,
    });

    if (validationMessage) {
      setMessage(validationMessage);
      return;
    }

    setMessage("");
    setIsSubmitting(true);

    try {
      const result = isRegister
        ? await authClient.signUp.email({
            name: trimmedName,
            email: trimmedEmail,
            password: passwordValue,
            image: photoUrlValue,
          })
        : await authClient.signIn.email({
            email: trimmedEmail,
            password: passwordValue,
          });

      if (result.error) {
        setMessage(
          result.error.message ?? "Authentication failed. Please try again.",
        );
        return;
      }

      router.replace("/");
      router.refresh();
    } catch (error) {
      setMessage(
        error instanceof Error
          ? error.message
          : "Authentication failed. Please try again.",
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  async function handleGoogleSignIn() {
    setMessage("");
    setIsSubmitting(true);

    try {
      const { error } = await authClient.signIn.social({
        provider: "google",
        callbackURL: "/",
      });

      if (error) {
        setMessage(error.message ?? "Google sign-in failed. Please try again.");
      }
    } catch (error) {
      setMessage(
        error instanceof Error
          ? error.message
          : "Google sign-in failed. Please try again.",
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <section className="w-full max-w-[440px] p-5 sm:px-8 sm:py-7">
      <header className={`text-center ${isRegister ? "mb-4" : "mb-5"}`}>
        <BookOpen
          aria-hidden="true"
          className="mx-auto mb-2 size-10 text-[#064b3c]"
          strokeWidth={1.7}
        />
        <h1 className="text-3xl font-bold tracking-tight text-[#101917]">
          {isRegister ? (
            <>
              <span className="text-[#064b3c]">Join</span> BookNook
            </>
          ) : (
            <>
              <span className="text-[#064b3c]">Welcome</span> back
            </>
          )}
        </h1>
        <p className="mt-1 text-xs text-[#59615d]">
          {isRegister
            ? "Create a reader account to share and borrow books."
            : "Log in to borrow books and manage your shelf."}
        </p>
      </header>

      <form
        onSubmit={handleSubmit}
        noValidate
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
                aria-required="true"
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
              isRegister ? "text-xs" : "text-sm"
            }`}
          >
            Email {isRegister && <span className="text-red-600">*</span>}
          </label>
          <div className="relative">
            <Mail
              aria-hidden="true"
              className="absolute top-1/2 left-3 size-4 -translate-y-1/2 text-[#59615d]"
            />
            <input
              id="auth-email"
              name="email"
              type="text"
              inputMode="email"
              autoComplete="email"
              aria-required="true"
              placeholder={
                isRegister ? "Enter your email address" : "you@example.com"
              }
              className={`${fieldHeight} w-full rounded-md border border-[#d9d8d1] bg-white pl-10 pr-3 text-xs text-[#27312e] outline-none placeholder:text-[#8b918e] focus:border-[#064b3c] focus:ring-1 focus:ring-[#064b3c]/20`}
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
                type="text"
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
                isRegister ? "text-xs" : "text-sm"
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
                className="text-xs font-medium text-[#064b3c] hover:underline"
              >
                Forgot Password?
              </button>
            )}
          </div>
          <div className="relative">
            <LockKeyhole
              aria-hidden="true"
              className="absolute top-1/2 left-3 size-4 -translate-y-1/2 text-[#59615d]"
            />
            <input
              id="auth-password"
              name="password"
              type={showPassword ? "text" : "password"}
              autoComplete={isRegister ? "new-password" : "current-password"}
              aria-required="true"
              placeholder={
                isRegister ? "Create a strong password" : "Enter your password"
              }
              className={`${fieldHeight} w-full rounded-md border border-[#d9d8d1] bg-white pl-10 pr-10 text-xs text-[#27312e] outline-none placeholder:text-[#8b918e] focus:border-[#064b3c] focus:ring-1 focus:ring-[#064b3c]/20`}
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
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className={`flex w-full items-center justify-center rounded-md bg-[#064b3c] text-xs font-semibold text-white transition-colors hover:bg-[#043b30] ${
            isRegister ? "h-9" : "h-10"
          }`}
        >
          {isSubmitting
            ? isRegister
              ? "Creating account..."
              : "Logging in..."
            : isRegister
              ? "Register"
              : "Log In"}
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
        onClick={handleGoogleSignIn}
        disabled={isSubmitting}
        className={`flex w-full items-center justify-center gap-2 rounded-md border border-[#d9d8d1] bg-white text-xs font-medium text-[#27312e] transition-colors hover:bg-[#f5f4f0] ${
          isRegister ? "h-9" : "h-10"
        }`}
      >
        <FcGoogle aria-hidden="true" className="size-5" />
        {isSubmitting ? "Connecting to Google..." : "Continue with Google"}
      </button>

      <p
        className="mt-4 text-center text-xs text-[#59615d]"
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
