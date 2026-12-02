import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import {
  createMockMemberProfile,
  findMockMemberById,
} from "@/data/mock-members";
import { MOCK_USER_SESSION_COOKIE } from "@/lib/mock-user-session";

export async function GET() {
  const memberId = (await cookies()).get(MOCK_USER_SESSION_COOKIE)?.value;
  const member = memberId ? findMockMemberById(memberId) : undefined;
  if (!member) {
    return NextResponse.json(
      { error: "Unauthorized" },
      { status: 401, headers: { "Cache-Control": "private, no-store" } }
    );
  }

  return NextResponse.json(createMockMemberProfile(member), {
    headers: { "Cache-Control": "private, no-store" },
  });
}
