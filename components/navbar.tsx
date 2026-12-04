"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import {
  ChevronDown,
  LogOut,
  Menu,
  Moon,
  Sun,
  UserRound,
  X,
} from "lucide-react";
import { useAuth } from "@/components/auth-provider";
import {
  AlertDialog,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { requestAddBookFormReset } from "@/lib/add-book-form-events";

const links = [
  { label: "Home", href: "/" },
  { label: "All Books", href: "/books" },
  { label: "Add Book", href: "/add-book" },
  { label: "My Books", href: "/my-books" },
  { label: "My Borrows", href: "/my-borrows" },
];

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const { user, isPending, signOut } = useAuth();
  const [profileMenuOpen, setProfileMenuOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [logoutDialogOpen, setLogoutDialogOpen] = useState(false);
  const [isSigningOut, setIsSigningOut] = useState(false);
  const [authError, setAuthError] = useState("");
  const visibleLinks = user ? links : links.slice(0, 2);

  useEffect(() => {
    const savedTheme = window.localStorage.getItem("booknook-theme");
    document.documentElement.classList.toggle("dark", savedTheme === "dark");
  }, []);

  function toggleTheme() {
    const enableDarkMode =
      !document.documentElement.classList.contains("dark");
    document.documentElement.classList.toggle("dark", enableDarkMode);
    window.localStorage.setItem(
      "booknook-theme",
      enableDarkMode ? "dark" : "light",
    );
  }

  function handleNavigationClick(href: string) {
    setMobileMenuOpen(false);
    if (href === "/add-book") requestAddBookFormReset();
  }

  async function handleSignOut() {
    setAuthError("");
    setIsSigningOut(true);
    setMobileMenuOpen(false);

    try {
      await signOut();
      setProfileMenuOpen(false);
      setLogoutDialogOpen(false);
      router.push("/");
    } catch (error) {
      setAuthError(
        error instanceof Error ? error.message : "Could not log out.",
      );
    } finally {
      setIsSigningOut(false);
    }
  }

  return (
    <header className="z-10 border-b border-[#e7e4dc] bg-white">
      <div className="mx-auto flex h-14 w-full max-w-360 items-center justify-between px-3 sm:px-5">
        <Link
          href="/"
          className="flex shrink-0 items-center gap-2 text-sm font-bold tracking-tight text-[#111c1a]"
          aria-label="BookNook home"
        >
          <Image
            src="/assets/navbar.png"
            alt="BookNook"
            width={2172}
            height={724}
            priority
            className="h-10 w-29 object-contain dark:brightness-0 dark:invert"
          />
        </Link>

        <nav aria-label="Main navigation" className="hidden items-center gap-5 sm:flex">
          {visibleLinks.map(({ label, href }) => {
            const active = pathname === href;

            return (
              <Link
                key={label}
                href={href}
                onClick={() => handleNavigationClick(href)}
                aria-current={active ? "page" : undefined}
                className={`border-b pb-1 text-[11px] font-medium transition-colors ${
                  active
                    ? "border-[#064b3c] text-[#064b3c]"
                    : "border-transparent text-[#29302d] hover:border-[#9baea6] hover:text-[#064b3c]"
                }`}
              >
                {label}
              </Link>
            );
          })}
        </nav>

        <div className="flex shrink-0 items-center gap-2">
          <button
            type="button"
            aria-label="Toggle night mode"
            title="Toggle night mode"
            onClick={toggleTheme}
            className="flex size-8 items-center justify-center rounded-md border border-[#d9d8d1] text-[#27312e] transition-colors hover:bg-[#f5f4f0]"
          >
            <Moon className="size-3.5 dark:hidden" />
            <Sun className="hidden size-3.5 dark:block" />
          </button>
          {isPending ? (
            <span
              aria-label="Checking your session"
              className="h-8 w-33 animate-pulse rounded-md bg-[#f1efe9]"
            />
          ) : user ? (
            <div className="relative">
              <button
                type="button"
                aria-expanded={profileMenuOpen}
                aria-haspopup="menu"
                onClick={() => setProfileMenuOpen((open) => !open)}
                className="flex h-9 items-center gap-2 rounded-full border border-[#d9d8d1] bg-[#faf9f6] px-2 text-[10px] font-medium text-[#27312e] transition-colors hover:bg-[#f1efe9]"
              >
                <span className="relative flex size-6 items-center justify-center overflow-hidden rounded-full bg-[#e6d9c5] text-[#72553a]">
                  {user.image ? (
                    <Image
                      src={user.image}
                      alt=""
                      fill
                      unoptimized
                      className="object-cover"
                    />
                  ) : (
                    <UserRound className="size-4" />
                  )}
                </span>
                <span className="max-w-24 truncate">{user.name}</span>
                <ChevronDown className="size-3" />
              </button>
              {profileMenuOpen && (
                <div
                  role="menu"
                  className="absolute top-full right-0 z-50 mt-2 w-56 overflow-hidden rounded-lg border border-[#d9d8d1] bg-white shadow-lg"
                >
                  <div className="border-b border-[#e7e4dc] px-4 py-3">
                    <p className="text-sm font-semibold text-[#27312e]">
                      {user.name}
                    </p>
                    <p className="mt-0.5 truncate text-xs text-[#59615d]">
                      {user.email}
                    </p>
                  </div>
                  {authError && (
                    <p
                      role="alert"
                      className="px-4 py-2 text-xs text-red-700"
                    >
                      {authError}
                    </p>
                  )}
                  <Link
                    href="/profile"
                    role="menuitem"
                    onClick={() => setProfileMenuOpen(false)}
                    className="flex items-center gap-2 px-4 py-2.5 text-sm text-[#27312e] transition-colors hover:bg-[#f7f5f0]"
                  >
                    <UserRound className="size-4" />
                    My Profile
                  </Link>
                  <button
                    type="button"
                    role="menuitem"
                    onClick={() => {
                      setAuthError("");
                      setProfileMenuOpen(false);
                      setLogoutDialogOpen(true);
                    }}
                    className="flex w-full items-center gap-2 px-4 py-2.5 text-left text-sm text-[#c62828] transition-colors hover:bg-[#fdf3f2]"
                  >
                    <LogOut className="size-4" />
                    Logout
                  </button>
                </div>
              )}
            </div>
          ) : (
            <>
              <Link
                href="/login"
                aria-current={pathname === "/login" ? "page" : undefined}
                className="hidden h-8 items-center rounded-md border border-[#d9d8d1] bg-white px-3 text-[10px] font-medium text-[#27312e] transition-colors hover:bg-[#f5f4f0] sm:inline-flex"
              >
                Login
              </Link>
              <Link
                href="/register"
                aria-current={pathname === "/register" ? "page" : undefined}
                className="hidden h-8 items-center rounded-md bg-[#064b3c] px-3 text-[10px] font-semibold text-white transition-colors hover:bg-[#043b30] sm:inline-flex"
              >
                Register
              </Link>
            </>
          )}
          <button
            type="button"
            aria-label={
              mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"
            }
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation"
            onClick={() => setMobileMenuOpen((open) => !open)}
            className="flex size-8 items-center justify-center rounded-md border border-[#d9d8d1] text-[#27312e] transition-colors hover:bg-[#f5f4f0] sm:hidden"
          >
            {mobileMenuOpen ? (
              <X className="size-4" />
            ) : (
              <Menu className="size-4" />
            )}
          </button>
        </div>
      </div>

      <nav
        id="mobile-navigation"
        aria-label="Mobile navigation"
        className={`${mobileMenuOpen ? "block" : "hidden"} border-t border-[#e7e4dc] bg-white px-3 py-3 sm:hidden`}
      >
        <div className="mx-auto flex w-full max-w-360 flex-col gap-1">
          {visibleLinks.map(({ label, href }) => {
            const active = pathname === href;

            return (
              <Link
                key={label}
                href={href}
                onClick={() => handleNavigationClick(href)}
                aria-current={active ? "page" : undefined}
                className={`flex min-h-10 items-center rounded-md px-3 text-sm font-medium transition-colors ${
                  active
                    ? "bg-[#f1f5f2] text-[#064b3c]"
                    : "text-[#29302d] hover:bg-[#f5f4f0] hover:text-[#064b3c]"
                }`}
              >
                {label}
              </Link>
            );
          })}
          {!user && !isPending && (
            <div className="mt-2 grid grid-cols-2 gap-2 border-t border-[#e7e4dc] pt-3">
              <Link
                href="/login"
                onClick={() => setMobileMenuOpen(false)}
                aria-current={pathname === "/login" ? "page" : undefined}
                className="flex h-10 items-center justify-center rounded-md border border-[#d9d8d1] text-sm font-medium text-[#27312e]"
              >
                Login
              </Link>
              <Link
                href="/register"
                onClick={() => setMobileMenuOpen(false)}
                aria-current={pathname === "/register" ? "page" : undefined}
                className="flex h-10 items-center justify-center rounded-md bg-[#064b3c] text-sm font-semibold text-white"
              >
                Register
              </Link>
            </div>
          )}
        </div>
      </nav>

      <AlertDialog
        open={logoutDialogOpen}
        onOpenChange={(open) => {
          if (!isSigningOut) setLogoutDialogOpen(open);
        }}
      >
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Log out of BookNook?</AlertDialogTitle>
            <AlertDialogDescription>
              Are you sure you want to log out? You can sign back in anytime.
            </AlertDialogDescription>
          </AlertDialogHeader>
          {authError && (
            <p role="alert" className="text-sm text-red-700">
              {authError}
            </p>
          )}
          <AlertDialogFooter>
            <AlertDialogCancel disabled={isSigningOut}>
              Stay logged in
            </AlertDialogCancel>
            <button
              type="button"
              onClick={handleSignOut}
              disabled={isSigningOut}
              className="inline-flex h-9 items-center justify-center rounded-md bg-[#064b3c] px-4 text-sm font-medium text-white transition-colors hover:bg-[#043b30] disabled:pointer-events-none disabled:opacity-50"
            >
              {isSigningOut ? "Logging out..." : "Log out"}
            </button>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </header>
  );
}
