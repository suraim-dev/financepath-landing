import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { generateRoadmapStepsGemini } from "@/lib/gemini";

export async function POST(req: NextRequest) {
    try {
        const supabase = await createClient();

        // 1. Authenticate user
        const { data: { user }, error: authError } = await supabase.auth.getUser();
        if (authError || !user) {
            return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
        }

        // 2. Parse request body
        const body = await req.json();
        const { monthlyIncome, totalDebt, currentSavings, monthlyExpenses, riskPreference, country } = body;

        if (!monthlyIncome || riskPreference === undefined || !country) {
            return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
        }

        // 3. Fetch user's subscription tier
        const { data: profile } = await supabase
            .from("profiles")
            .select("subscription_tier")
            .eq("id", user.id)
            .single();

        const subscriptionTier = profile?.subscription_tier || "free";

        // 4. Save assessment data to profiles
        await supabase.from("profiles").update({
            monthly_income: Number(monthlyIncome),
            total_debt: Number(totalDebt),
            current_savings: Number(currentSavings),
            monthly_expenses: Number(monthlyExpenses),
            updated_at: new Date().toISOString(),
        }).eq("id", user.id);

        // 5. Generate roadmap steps with Gemini
        let steps = [];

        if (!process.env.GEMINI_API_KEY) {
            return NextResponse.json({ error: "GEMINI_API_KEY is not configured. Add it to .env.local." }, { status: 500 });
        }
        steps = await generateRoadmapStepsGemini({
            monthlyIncome: Number(monthlyIncome),
            totalDebt: Number(totalDebt),
            currentSavings: Number(currentSavings),
            monthlyExpenses: Number(monthlyExpenses),
            riskPreference,
            country,
            subscriptionTier,
        });

        // 7. Delete existing roadmap steps for this user (if regenerating)
        await supabase.from("roadmap_steps").delete().eq("user_id", user.id);

        // 8. Insert new AI-generated steps
        const stepsWithUserId = steps.map(step => ({
            ...step,
            user_id: user.id,
        }));

        const { error: insertError } = await supabase
            .from("roadmap_steps")
            .insert(stepsWithUserId);

        if (insertError) {
            console.error("Error inserting roadmap steps:", insertError);
            return NextResponse.json({ error: "Failed to save roadmap steps" }, { status: 500 });
        }

        return NextResponse.json({ success: true, stepCount: steps.length });
    } catch (err: any) {
        console.error("Roadmap generation error:", err);
        return NextResponse.json(
            { error: err?.message || "Internal server error" },
            { status: 500 }
        );
    }
}
