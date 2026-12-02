import { cookies } from "next/headers";
import { findMockUserById } from "@/data/mock-members";
import { MOCK_USER_SESSION_COOKIE } from "@/lib/mock-user-session";
import HeaderClient from "./HeaderClient";

export default async function Header() {
  const userId = (await cookies()).get(MOCK_USER_SESSION_COOKIE)?.value;
  const user = userId ? findMockUserById(userId) : undefined;
  return <HeaderClient role={user?.role ?? null} />;
}
