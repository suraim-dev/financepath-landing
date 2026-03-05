"use server";

import { createClient } from "@/lib/supabase/server";

export async function getUserProfile() {
    const supabase = await createClient();

    // Get the authenticated user
    const { data: { user }, error: authError } = await supabase.auth.getUser();

    if (authError || !user) {
        return null;
    }

    // Fetch the user's profile data
    const { data: profile, error: profileError } = await supabase
        .from('profiles')
        .select('*')
        .eq('id', user.id)
        .single();

    if (profileError) {
        console.error("Error fetching user profile:", profileError);
        return null;
    }

    return {
        ...user,
        profile
    };
}

export async function getRoadmapSteps() {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();

    if (!user) return [];

    const { data: steps, error } = await supabase
        .from('roadmap_steps')
        .select('*')
        .eq('user_id', user.id)
        .order('step_number', { ascending: true });

    if (error) {
        console.error("Error fetching roadmap steps:", error);
        return [];
    }

    return steps;
}

export async function saveAssessmentData(data: {
    monthlyIncome: number;
    totalDebt: number;
    currentSavings: number;
    monthlyExpenses: number;
}) {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();

    if (!user) return null;

    const { error } = await supabase
        .from('profiles')
        .update({
            monthly_income: data.monthlyIncome,
            total_debt: data.totalDebt,
            current_savings: data.currentSavings,
            monthly_expenses: data.monthlyExpenses,
            updated_at: new Date().toISOString(),
        })
        .eq('id', user.id);

    if (error) {
        console.error("Error saving assessment data:", error);
        return null;
    }

    return true;
}
