"use server";

import { cookies } from "next/headers";
import { loginSchema } from "@/lib/login-schema";
import { EMAIL_LOGIN_COOKIE } from "@/lib/email-login";
import { createAdminClient } from "@/lib/supabase/admin";

type EmailLoginResult = { success: true } | { success: false; message: string };

export async function loginByEmail(email: string): Promise<EmailLoginResult> {
  const parsed = loginSchema.safeParse({ email });
  if (!parsed.success) {
    return { success: false, message: "Enter a valid email address." };
  }

  try {
    const supabase = createAdminClient();
    const { data: application, error } = await supabase
      .from("applications")
      .select("user_id")
      .eq("email", parsed.data.email)
      .order("created_at", { ascending: false })
      .limit(1)
      .maybeSingle();

    if (error) {
      return { success: false, message: "Could not look up the profile." };
    }

    if (!application?.user_id) {
      return { success: false, message: "No profile is linked to that email." };
    }

    const cookieStore = await cookies();
    cookieStore.set(EMAIL_LOGIN_COOKIE, application.user_id, {
      httpOnly: true,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
      path: "/",
      maxAge: 60 * 60 * 24,
    });
    return { success: true };
  } catch {
    return { success: false, message: "Could not sign in. Please try again." };
  }
}
