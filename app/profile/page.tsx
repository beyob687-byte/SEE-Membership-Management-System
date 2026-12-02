import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import ProfileDashboard from "@/components/profile/ProfileDashboard";
import {
  createMockMemberProfile,
  findMockMemberById,
} from "@/data/mock-members";
import { MOCK_USER_SESSION_COOKIE } from "@/lib/mock-user-session";
import { ROUTES } from "@/lib/routes";

export const instant = false;

export default async function ProfilePage() {
  const userId = (await cookies()).get(MOCK_USER_SESSION_COOKIE)?.value;
  const member = userId ? findMockMemberById(userId) : undefined;
  if (!member) redirect(ROUTES.LOGIN);

  return (
    <main className="min-h-[75vh] bg-slate-50/70">
      <ProfileDashboard initialProfile={createMockMemberProfile(member)} />
    </main>
  );
}
