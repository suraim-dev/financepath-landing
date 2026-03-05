import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

export async function GET() {
    try {
        const supabase = await createClient();

        const { data: { user }, error: authError } = await supabase.auth.getUser();
        if (authError || !user) {
            return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
        }

        const { data: steps, error } = await supabase
            .from("roadmap_steps")
            .select("*")
            .eq("user_id", user.id)
            .order("step_number", { ascending: true });

        if (error) {
            return NextResponse.json({ error: "Failed to fetch steps" }, { status: 500 });
        }

        return NextResponse.json({ steps: steps || [] });
    } catch (err) {
        return NextResponse.json({ error: "Internal server error" }, { status: 500 });
    }
}
