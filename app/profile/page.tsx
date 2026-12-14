import type { Metadata } from "next";
import ProfileDashboard from "@/components/profile/ProfileDashboard";

export const metadata: Metadata = {
  title: "Member Profile | Social Enterprise Ethiopia",
  description:
    "Manage your Social Enterprise Ethiopia membership applications, payments, and digital certificate.",
};

export default function ProfilePage() {
  return (
    <main className="min-h-[75vh] bg-slate-50/70">
      <ProfileDashboard />
    </main>
  );
}
