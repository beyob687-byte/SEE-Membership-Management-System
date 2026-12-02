import { cookies } from "next/headers";
import { EMAIL_LOGIN_COOKIE } from "@/lib/email-login";
import HeaderClient from "./HeaderClient";

export default async function Header() {
  const isAuthenticated = (await cookies()).has(EMAIL_LOGIN_COOKIE);
  return <HeaderClient isAuthenticated={isAuthenticated} />;
}
