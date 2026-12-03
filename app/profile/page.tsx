import type { Metadata } from "next";
import ProfileContent from "@/components/profile-content";

export const metadata: Metadata = {
  title: "My Profile | BookNook",
  description: "View your BookNook account profile.",
};

export default function ProfilePage() {
  return <ProfileContent />;
}
