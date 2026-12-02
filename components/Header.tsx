import { cookies } from "next/headers";
import { findMockMemberById } from "@/data/mock-members";
import { MOCK_MEMBER_SESSION_COOKIE } from "@/lib/mock-member-session";
import HeaderClient from "./HeaderClient";

export default async function Header() {
  const memberId = (await cookies()).get(MOCK_MEMBER_SESSION_COOKIE)?.value;
  const isAuthenticated = Boolean(
    memberId && findMockMemberById(memberId)
  );
  return <HeaderClient isAuthenticated={isAuthenticated} />;
}
