import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import ProfileDashboard from "@/components/profile/ProfileDashboard";
import {
  createMockMemberProfile,
  findMockMemberById,
} from "@/data/mock-members";
import { MOCK_MEMBER_SESSION_COOKIE } from "@/lib/mock-member-session";
import { ROUTES } from "@/lib/routes";

export const instant = false;

export default async function ProfilePage() {
  const memberId = (await cookies()).get(MOCK_MEMBER_SESSION_COOKIE)?.value;
  const member = memberId ? findMockMemberById(memberId) : undefined;
  if (!member) redirect(ROUTES.LOGIN);

  return (
    <main className="min-h-[75vh] bg-slate-50/70">
      <ProfileDashboard initialProfile={createMockMemberProfile(member)} />
    </main>
  );
}
