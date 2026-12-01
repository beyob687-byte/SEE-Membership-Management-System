"use server";

import { redirect } from "next/navigation";
import { createClient } from "@/app/utils/supabase/server";
import { ROUTES } from "@/lib/routes";

export async function signOut() {
  const supabase = await createClient();
  const { error } = await supabase.auth.signOut();
  if (error) throw new Error("Sign out failed.");
  redirect(ROUTES.LOGIN);
}
