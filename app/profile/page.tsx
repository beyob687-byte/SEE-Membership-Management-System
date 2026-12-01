import ProfileDashboard from "@/components/profile/ProfileDashboard";
import { getInitialMemberProfile } from "@/lib/profile";

export default function ProfilePage() {
  // TODO: Gate this page with authentication/authorization and load the
  // signed-in member's profile bundle from Supabase once auth & DB are wired.
  const initialProfile = getInitialMemberProfile();

  return (
    <main className="min-h-[75vh] bg-slate-50/70">
      <ProfileDashboard initialProfile={initialProfile} />
    </main>
  );
}
