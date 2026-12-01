import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { createAdminClient } from "@/lib/supabase/admin";
import { EMAIL_LOGIN_COOKIE } from "@/lib/email-login";


export async function GET() {
    const userId = (await cookies()).get(EMAIL_LOGIN_COOKIE)?.value;
    if (!userId) {
        return NextResponse.json(
            { error: "Unauthorized" },
            { status: 401, headers: { "Cache-Control": "private, no-store" } }
        );
    }

    const supabase = createAdminClient();
    const { data: { user }, error: authError } = await supabase.auth.admin.getUserById(userId);
    if (authError || !user) {
        return NextResponse.json(
            { error: "Unauthorized" },
            { status: 401, headers: { "Cache-Control": "private, no-store" } }
        );
    }

    const { data, error } = await supabase
        .from("applications")
        .select("id, status, full_name, email, phone, details, membership_types(category, subcategory, title), payments(id, amount, currency, status, method, reference, paid_at, expires_at, certificates(id, certificate_number, status, issued_at))")
        .eq("user_id", user.id)
        .order("created_at", { ascending: false });

    if (error) {
        return NextResponse.json(
            { error: "Profile data could not be loaded." },
            { status: 500, headers: { "Cache-Control": "private, no-store" } }
        );
    }

    return NextResponse.json(data, {
        headers: { "Cache-Control": "private, no-store" },
    });
}
