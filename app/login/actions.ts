"use server";

import { cookies } from "next/headers";
import { loginSchema } from "@/lib/login-schema";
import {
  MOCK_USER_SESSION_COOKIE,
  type MockUserRole,
} from "@/lib/mock-user-session";
import { authenticateMockUser } from "@/data/mock-members";

type MockLoginResult =
  | { success: true; role: MockUserRole }
  | { success: false; message: string };

export async function loginWithMockCredentials(
  identifier: string,
  password: string
): Promise<MockLoginResult> {
  const parsed = loginSchema.safeParse({ identifier, password });
  if (!parsed.success) {
    return {
      success: false,
      message: parsed.error.issues[0]?.message ?? "Enter your login details.",
    };
  }

  const user = authenticateMockUser(
    parsed.data.identifier,
    parsed.data.password
  );
  if (!user) {
    return {
      success: false,
      message: "That email/account ID and password do not match a demo account.",
    };
  }

  const cookieStore = await cookies();
  cookieStore.set(MOCK_USER_SESSION_COOKIE, user.id, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 60 * 24,
  });
  return { success: true, role: user.role };
}
