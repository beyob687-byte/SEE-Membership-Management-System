import { NextResponse } from "next/server";
import { createClient } from "../../utils/supabase/server";


export async function GET() {
    const supabase = await createClient()
    const { data, error } = await supabase
        .from("applications")
        .select("full_name , email, phone, details, membership_types(category,subcategory, title), payments(status,paid_at,expires_at,certificates(*))")
        .order("full_name")

    if (error) {
        return NextResponse.json({ error: error.message }, {
            status
                : 500
        })
    }

    return NextResponse.json(data)
}