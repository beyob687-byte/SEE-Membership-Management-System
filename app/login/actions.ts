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
    const perPage = 1000;

    for (let page = 1; ; page += 1) {
      const { data, error } = await supabase.auth.admin.listUsers({ page, perPage });
      if (error) {
        return { success: false, message: "Could not look up the Supabase account." };
      }

      const user = data.users.find(
        (candidate) => candidate.email?.toLowerCase() === parsed.data.email.toLowerCase()
      );

      if (user) {
        const cookieStore = await cookies();
        cookieStore.set(EMAIL_LOGIN_COOKIE, user.id, {
          httpOnly: true,
          sameSite: "lax",
          secure: process.env.NODE_ENV === "production",
          path: "/",
          maxAge: 60 * 60 * 24,
        });
        return { success: true };
      }

      if (data.users.length < perPage) break;
    }

    return { success: false, message: "No existing Supabase account uses that email." };
  } catch {
    return { success: false, message: "Could not sign in. Please try again." };
  }
}
