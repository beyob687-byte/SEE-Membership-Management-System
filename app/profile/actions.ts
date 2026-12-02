"use server";

import { redirect } from "next/navigation";
import { cookies } from "next/headers";
import { MOCK_MEMBER_SESSION_COOKIE } from "@/lib/mock-member-session";
import { ROUTES } from "@/lib/routes";

export async function signOut() {
  const cookieStore = await cookies();
  cookieStore.delete(MOCK_MEMBER_SESSION_COOKIE);
  redirect(ROUTES.LOGIN);
}
