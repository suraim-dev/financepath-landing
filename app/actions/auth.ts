"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

export async function login(formData: FormData) {
    const supabase = await createClient();

    const data = {
        email: formData.get("email") as string,
        password: formData.get("password") as string,
    };

    const { error } = await supabase.auth.signInWithPassword(data);

    if (error) {
        return { error: error.message };
    }

    revalidatePath("/", "layout");
    redirect("/welcome?type=login");
}

export async function signup(formData: FormData) {
    const supabase = await createClient();

    const data = {
        email: formData.get("email") as string,
        password: formData.get("password") as string,
        options: {
            data: {
                name: formData.get("name") as string,
            },
        },
    };

    const { error } = await supabase.auth.signUp(data);

    if (error) {
        return { error: error.message };
    }

    revalidatePath("/", "layout");
    redirect("/welcome?type=signup");
}

export async function signout() {
    const supabase = await createClient();
    await supabase.auth.signOut();
    revalidatePath("/", "layout");
    redirect("/login");
}

export async function deleteAccount() {
    const supabase = await createClient();

    // Call the postgres function to delete the user
    const { error } = await supabase.rpc('delete_user');

    if (error) {
        return { error: error.message };
    }

    // Sign out to clear session cookies
    await supabase.auth.signOut();

    // Redirect with revalidation
    revalidatePath("/", "layout");
    redirect("/login");
}

export async function updateProfile(formData: FormData) {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();

    if (!user) return { error: "Not logged in" };

    const name = formData.get("name") as string;
    const email = formData.get("email") as string;
    const avatar = formData.get("avatar") as File | null;

    let avatar_url = undefined;

    // Handle avatar upload if provided
    if (avatar && avatar.size > 0 && avatar.name) {
        const fileExt = avatar.name.split('.').pop();
        const filePath = `${user.id}-${Math.random()}.${fileExt}`;
        const arrayBuffer = await avatar.arrayBuffer();
        const buffer = Buffer.from(arrayBuffer);

        const { error: uploadError, data } = await supabase.storage
            .from('avatars')
            .upload(filePath, buffer, { upsert: true, contentType: avatar.type });

        if (uploadError) {
            console.error("Avatar upload error:", uploadError);
            return { error: "Failed to upload avatar" };
        }

        const { data: { publicUrl } } = supabase.storage.from('avatars').getPublicUrl(filePath);
        avatar_url = publicUrl;
    }

    // Update Auth User Information (email, meta)
    const { error: authError } = await supabase.auth.updateUser({
        email,
        data: { name, ...(avatar_url && { avatar_url }) }
    });

    if (authError) return { error: authError.message };

    // Update Profiles Table
    const updateData: any = { name };
    if (avatar_url) updateData.avatar_url = avatar_url;

    const { error: defaultProfileError } = await supabase
        .from('profiles')
        .update(updateData)
        .eq('id', user.id);

    if (defaultProfileError) return { error: defaultProfileError.message };

    revalidatePath("/", "layout");
    return { success: true };
}

export async function updatePassword(formData: FormData) {
    const supabase = await createClient();
    const password = formData.get("password") as string;

    if (!password || password.length < 8) {
        return { error: "Password must be at least 8 characters" };
    }

    const { error } = await supabase.auth.updateUser({
        password: password
    });

    if (error) {
        return { error: error.message };
    }

    return { success: true };
}

export async function updateNotificationPreferences(preferences: {
    weeklyProgress: boolean;
    stepReminders: boolean;
    financialTips: boolean;
}) {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();

    if (!user) return { error: "Not logged in" };

    const { error } = await supabase
        .from('profiles')
        .update({
            notify_weekly_progress: preferences.weeklyProgress,
            notify_step_reminders: preferences.stepReminders,
            notify_financial_tips: preferences.financialTips
        })
        .eq('id', user.id);

    if (error) {
        console.error("Error updating notification preferences:", error);
        return { error: error.message };
    }

    revalidatePath("/settings");
    return { success: true };
}
