import { NextResponse } from "next/server";
import { createClient } from "../../utils/supabase/server";


export async function GET() {
    const supabase = await createClient();
    const { data: { user }, error: authError } = await supabase.auth.getUser();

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
