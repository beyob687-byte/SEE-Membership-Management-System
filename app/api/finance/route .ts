import { NextResponse } from "next/server";
import { createClient } from "../../utils/supabase/server";


export async function GET() {
    const supabase = await createClient()
    const { data, error } = await supabase
        .from("payments")
        .select("application(user_id,full_name, membership_types(category,subcategory))")
        .order("id")

    if (error) {
        return NextResponse.json({ error: error.message }, {
            status
                : 500
        })
    }

    return NextResponse.json(data)
}

