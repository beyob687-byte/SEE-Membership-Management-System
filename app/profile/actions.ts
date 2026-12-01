"use server";

import { redirect } from "next/navigation";
import { cookies } from "next/headers";
import { EMAIL_LOGIN_COOKIE } from "@/lib/email-login";
import { ROUTES } from "@/lib/routes";

export async function signOut() {
  const cookieStore = await cookies();
  cookieStore.delete(EMAIL_LOGIN_COOKIE);
  redirect(ROUTES.LOGIN);
}
