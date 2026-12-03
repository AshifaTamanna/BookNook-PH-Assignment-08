"use client";

import Image from "next/image";
import Link from "next/link";
import {
  useEffect,
  useRef,
  useState,
  type ChangeEvent,
  type FormEvent,
} from "react";
import {
  BookOpen,
  Check,
  Mail,
  MapPin,
  Pencil,
  Phone,
  Upload,
  UserRound,
} from "lucide-react";
import { useAuth, type BookNookUser } from "@/components/auth-provider";
import { Spinner } from "@/components/ui/spinner";
import { authClient } from "@/lib/auth-client";
import {
  encodeImageFile,
  uploadProfileImage,
} from "@/lib/books";
import { notify } from "@/lib/notifications";

const maxProfileImageSize = 5 * 1024 * 1024;
const allowedProfileImageTypes = ["image/png", "image/jpeg", "image/webp"];

export default function ProfileContent() {
  const { user } = useAuth();

  return (
    <section className="mx-auto w-full max-w-[720px]">
      <header className="mb-5">
        <h1 className="text-2xl font-bold tracking-tight text-[#101917]">
          My Profile
        </h1>
        <p className="mt-1 text-sm text-[#59615d]">
          Manage your BookNook account details.
        </p>
      </header>

      {user ? (
        <ProfileEditor key={user.email} user={user} />
      ) : (
        <div className="rounded-xl border border-[#d9d8d1] bg-white p-6">
          <p className="text-sm text-[#59615d]">
            Log in to view your account profile.
          </p>
          <Link
            href="/login"
            className="mt-4 inline-flex h-9 items-center rounded-md bg-[#064b3c] px-3 text-sm font-semibold text-white transition-colors hover:bg-[#043b30]"
          >
            Log In
          </Link>
        </div>
      )}
    </section>
  );
}

function ProfileEditor({ user }: { user: BookNookUser }) {
  const [name, setName] = useState(user.name);
  const [phoneNumber, setPhoneNumber] = useState(user.phoneNumber ?? "");
  const [address, setAddress] = useState(user.address ?? "");
  const [profileImage, setProfileImage] = useState(user.image ?? null);
  const [imagePreview, setImagePreview] = useState(user.image ?? null);
  const [selectedImage, setSelectedImage] = useState<File | null>(null);
  const [imageError, setImageError] = useState("");
  const [isSaving, setIsSaving] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const imageInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!imagePreview?.startsWith("blob:")) return;
    return () => URL.revokeObjectURL(imagePreview);
  }, [imagePreview]);

  function handleImageChange(event: ChangeEvent<HTMLInputElement>) {
    const file = event.currentTarget.files?.[0] ?? null;
    if (!file) return;

    if (!allowedProfileImageTypes.includes(file.type)) {
      const message = "Choose a PNG, JPG, or WebP profile picture.";
      setImageError(message);
      setSelectedImage(null);
      setImagePreview(profileImage);
      event.currentTarget.value = "";
      notify(message, "error");
      return;
    }

    if (file.size > maxProfileImageSize) {
      const message = "The profile picture must be 5 MB or smaller.";
      setImageError(message);
      setSelectedImage(null);
      setImagePreview(profileImage);
      event.currentTarget.value = "";
      notify(message, "error");
      return;
    }

    setImageError("");
    setSelectedImage(file);
    setImagePreview(URL.createObjectURL(file));
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const updatedName = name.trim();
    const updatedPhoneNumber = phoneNumber.trim();
    const updatedAddress = address.trim();
    if (!updatedName) {
      notify("Name cannot be empty.", "error");
      return;
    }

    setIsSaving(true);
    try {
      let updatedImage = profileImage;
      if (selectedImage) {
        const imageData = await encodeImageFile(selectedImage);
        const uploaded = await uploadProfileImage(
          imageData,
          selectedImage.type,
        );
        updatedImage = uploaded.image;
      }

      const { error } = await authClient.updateUser({
        name: updatedName,
        phoneNumber: updatedPhoneNumber,
        address: updatedAddress,
        image: updatedImage,
      });
      if (error) {
        notify(error.message ?? "Could not update your profile.", "error");
        return;
      }

      setName(updatedName);
      setPhoneNumber(updatedPhoneNumber);
      setAddress(updatedAddress);
      setProfileImage(updatedImage);
      setImagePreview(updatedImage);
      setSelectedImage(null);
      if (imageInputRef.current) imageInputRef.current.value = "";
      setIsEditing(false);
      notify("Profile updated successfully.", "success");
    } catch (error) {
      notify(
        error instanceof Error ? error.message : "Could not update your profile.",
        "error",
      );
    } finally {
      setIsSaving(false);
    }
  }

  function cancelEditing() {
    setName(user.name);
    setPhoneNumber(user.phoneNumber ?? "");
    setAddress(user.address ?? "");
    setProfileImage(user.image ?? null);
    setImagePreview(user.image ?? null);
    setSelectedImage(null);
    setImageError("");
    if (imageInputRef.current) imageInputRef.current.value = "";
    setIsEditing(false);
  }

  return (
    <div className="rounded-xl border border-[#d9d8d1] bg-white p-6 shadow-sm sm:p-8">
      {isEditing ? (
        <form onSubmit={handleSubmit} className="space-y-5">
        <div className="flex items-center gap-4">
          <div className="relative flex size-20 shrink-0 items-center justify-center overflow-hidden rounded-full bg-[#e8f3e3] text-[#064b3c]">
            {imagePreview ? (
              <Image
                src={imagePreview}
                alt="Profile picture preview"
                fill
                unoptimized
                className="object-cover"
              />
            ) : (
              <UserRound className="size-9" />
            )}
          </div>
          <div>
            <label
              htmlFor="profile-picture"
              className="inline-flex h-9 cursor-pointer items-center gap-2 rounded-md border border-[#d9d8d1] px-3 text-sm font-medium text-[#27312e] transition-colors hover:bg-[#f5f4f0]"
            >
              <Upload className="size-4" />
              {imagePreview ? "Change picture" : "Upload picture"}
            </label>
            <input
              ref={imageInputRef}
              id="profile-picture"
              type="file"
              accept="image/png,image/jpeg,image/webp"
              onChange={handleImageChange}
              className="sr-only"
            />
            <p className="mt-1 text-xs text-[#59615d]">
              PNG, JPG, or WebP; up to 5 MB.
            </p>
            {imageError && (
              <p role="alert" className="mt-1 text-xs text-red-700">
                {imageError}
              </p>
            )}
          </div>
        </div>

        <div>
          <label
            htmlFor="profile-name"
            className="mb-1 block text-xs font-medium text-[#27312e]"
          >
            Name
          </label>
          <input
            id="profile-name"
            value={name}
            onChange={(event) => setName(event.target.value)}
            maxLength={100}
            required
            autoComplete="name"
            className="h-10 w-full rounded-md border border-[#d9d8d1] bg-white px-3 text-sm outline-none focus:border-[#064b3c]"
          />
        </div>

        <div>
          <label
            htmlFor="profile-email"
            className="mb-1 block text-xs font-medium text-[#27312e]"
          >
            Email
          </label>
          <div className="flex h-10 items-center gap-2 rounded-md border border-[#d9d8d1] bg-[#f7f5f0] px-3 text-sm text-[#59615d]">
            <Mail className="size-4 shrink-0" />
            <input
              id="profile-email"
              value={user.email}
              readOnly
              className="min-w-0 flex-1 bg-transparent outline-none"
            />
          </div>
        </div>

        <div>
          <label
            htmlFor="profile-phone"
            className="mb-1 block text-xs font-medium text-[#27312e]"
          >
            Phone number
          </label>
          <div className="flex h-10 items-center gap-2 rounded-md border border-[#d9d8d1] bg-white px-3 focus-within:border-[#064b3c]">
            <Phone className="size-4 shrink-0 text-[#59615d]" />
            <input
              id="profile-phone"
              type="tel"
              value={phoneNumber}
              onChange={(event) => setPhoneNumber(event.target.value)}
              maxLength={32}
              autoComplete="tel"
              className="min-w-0 flex-1 bg-transparent text-sm outline-none"
            />
          </div>
        </div>

        <div>
          <label
            htmlFor="profile-address"
            className="mb-1 block text-xs font-medium text-[#27312e]"
          >
            Address
          </label>
          <div className="flex items-start gap-2 rounded-md border border-[#d9d8d1] bg-white px-3 py-2 focus-within:border-[#064b3c]">
            <MapPin className="mt-1 size-4 shrink-0 text-[#59615d]" />
            <textarea
              id="profile-address"
              value={address}
              onChange={(event) => setAddress(event.target.value)}
              maxLength={500}
              rows={3}
              autoComplete="street-address"
              className="min-w-0 flex-1 resize-y bg-transparent text-sm outline-none"
            />
          </div>
        </div>

        <div className="flex justify-between border-t border-[#e7e4dc] pt-4">
          <button
            type="button"
            onClick={cancelEditing}
            disabled={isSaving}
            className="inline-flex h-10 items-center rounded-md border border-[#d9d8d1] px-4 text-sm font-medium text-[#27312e] transition-colors hover:bg-[#f5f4f0] disabled:opacity-60"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={isSaving}
            className="inline-flex h-10 items-center gap-2 rounded-md bg-[#064b3c] px-4 text-sm font-semibold text-white transition-colors hover:bg-[#043b30] disabled:opacity-60"
          >
            {isSaving ? <Spinner /> : <Check className="size-4" />}
            {isSaving ? "Saving profile..." : "Save profile"}
          </button>
        </div>
        </form>
      ) : (
        <div className="flex flex-col gap-5 sm:flex-row sm:items-start">
          <div className="relative flex size-20 shrink-0 items-center justify-center overflow-hidden rounded-full bg-[#e8f3e3] text-[#064b3c]">
            {profileImage ? (
              <Image
                src={profileImage}
                alt="Profile picture"
                fill
                unoptimized
                className="object-cover"
              />
            ) : (
              <UserRound className="size-9" />
            )}
          </div>
          <div className="min-w-0 flex-1">
            <h2 className="text-lg font-semibold text-[#101917]">{name}</h2>
            <p className="mt-1 flex items-center gap-2 text-sm text-[#59615d]">
              <Mail className="size-4 shrink-0" />
              <span className="break-all">{user.email}</span>
            </p>
            <p className="mt-2 flex items-center gap-2 text-sm text-[#59615d]">
              <Phone className="size-4 shrink-0" />
              <span>{phoneNumber || "No phone number added"}</span>
            </p>
            <p className="mt-2 flex items-start gap-2 text-sm text-[#59615d]">
              <MapPin className="mt-0.5 size-4 shrink-0" />
              <span className="whitespace-pre-wrap">
                {address || "No address added"}
              </span>
            </p>
            <button
              type="button"
              onClick={() => setIsEditing(true)}
              className="mt-5 inline-flex h-9 items-center gap-2 rounded-md bg-[#064b3c] px-4 text-sm font-semibold text-white transition-colors hover:bg-[#043b30]"
            >
              <Pencil className="size-4" />
              Edit Profile
            </button>
          </div>
        </div>
      )}

      <div className="mt-5 flex flex-wrap gap-3 border-t border-[#e7e4dc] pt-5">
        <Link
          href="/my-books"
          className="inline-flex h-9 items-center gap-2 rounded-md border border-[#d9d8d1] px-3 text-sm font-medium text-[#27312e] transition-colors hover:bg-[#f5f4f0]"
        >
          <BookOpen className="size-4" />
          My Books
        </Link>
        <Link
          href="/my-borrows"
          className="inline-flex h-9 items-center rounded-md bg-[#064b3c] px-3 text-sm font-semibold text-white transition-colors hover:bg-[#043b30]"
        >
          My Borrows
        </Link>
      </div>
    </div>
  );
}
