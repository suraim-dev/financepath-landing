"use client";

import { useEffect, useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { User, CreditCard, Bell, Shield, Trash2, ChevronRight, Loader2, Camera, Lock } from "lucide-react";
import Link from "next/link";
import { getUserProfile } from "@/lib/data/user";
import { deleteAccount, updateProfile, updatePassword, updateNotificationPreferences } from "@/app/actions/auth";
import Image from "next/image";

const tierBadge: Record<string, { label: string; desc: string; class: string }> = {
    free: { label: "Starter", desc: "Free plan", class: "bg-white/5 border border-white/10 text-[#7882a4]" },
    pro: { label: "Pro", desc: "$12/month", class: "bg-[#E4F222]/10 border border-[#E4F222]/30 text-[#E4F222]" },
    plus: { label: "Plus", desc: "$29/month", class: "bg-purple-500/10 border border-purple-500/30 text-purple-400" },
};

export default function SettingsPage() {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [tierId, setTierId] = useState("free");
    const [saved, setSaved] = useState(false);
    const [loading, setLoading] = useState(true);
    const [isDeleting, setIsDeleting] = useState(false);
    const [showDeleteModal, setShowDeleteModal] = useState(false);

    // Avatar upload states
    const [avatarPreview, setAvatarPreview] = useState<string | null>(null);
    const [avatarFile, setAvatarFile] = useState<File | null>(null);
    const fileInputRef = useRef<HTMLInputElement>(null);

    // Save state
    const [isSaving, setIsSaving] = useState(false);

    // Change password states
    const [showChangePassword, setShowChangePassword] = useState(false);
    const [newPass, setNewPass] = useState("");
    const [confirmPass, setConfirmPass] = useState("");
    const [passError, setPassError] = useState("");
    const [passSuccess, setPassSuccess] = useState(false);
    const [isChangingPass, setIsChangingPass] = useState(false);

    // Notification states
    const [notifications, setNotifications] = useState({
        weeklyProgress: true,
        stepReminders: true,
        financialTips: true,
    });
    const [isSavingNotifications, setIsSavingNotifications] = useState(false);

    useEffect(() => {
        getUserProfile().then(user => {
            setName(user?.user_metadata?.name || user?.profile?.name || "");
            setEmail(user?.email || "");
            setTierId(user?.profile?.subscription_tier || "free");
            setAvatarPreview(user?.user_metadata?.avatar_url || user?.profile?.avatar_url || null);
            setNotifications({
                weeklyProgress: user?.profile?.notify_weekly_progress ?? true,
                stepReminders: user?.profile?.notify_step_reminders ?? true,
                financialTips: user?.profile?.notify_financial_tips ?? true,
            });
            setLoading(false);
        });
    }, []);

    const tier = tierBadge[tierId] || tierBadge["free"];

    const handleSave = async () => {
        setIsSaving(true);
        const formData = new FormData();
        formData.append("name", name);
        formData.append("email", email);
        if (avatarFile) {
            formData.append("avatar", avatarFile);
        }

        await updateProfile(formData);

        setIsSaving(false);
        setSaved(true);
        setTimeout(() => setSaved(false), 2000);
    };

    const handleDeleteClick = () => {
        setShowDeleteModal(true);
    };

    const confirmDelete = async () => {
        setIsDeleting(true);
        await deleteAccount();
    };

    const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            setAvatarFile(file);
            const url = URL.createObjectURL(file);
            setAvatarPreview(url);
        }
    };

    const handleChangePassword = async (e: React.FormEvent) => {
        e.preventDefault();
        setPassError("");
        setPassSuccess(false);

        if (newPass !== confirmPass) {
            setPassError("Passwords do not match");
            return;
        }

        setIsChangingPass(true);
        const formData = new FormData();
        formData.append("password", newPass);

        const result = await updatePassword(formData);
        setIsChangingPass(false);

        if (result.error) {
            setPassError(result.error);
        } else {
            setPassSuccess(true);
            setNewPass("");
            setConfirmPass("");
            setTimeout(() => {
                setShowChangePassword(false);
                setPassSuccess(false);
            }, 2000);
        }
    };

    const toggleNotification = async (key: keyof typeof notifications) => {
        const newPrefs = { ...notifications, [key]: !notifications[key] };
        setNotifications(newPrefs);

        setIsSavingNotifications(true);
        await updateNotificationPreferences(newPrefs);
        setIsSavingNotifications(false);
    };

    if (loading) {
        return (
            <div className="flex items-center justify-center min-h-[50vh]">
                <Loader2 className="animate-spin text-[#E4F222]" size={32} />
            </div>
        );
    }

    return (
        <div className="max-w-2xl mx-auto space-y-6 relative">
            {/* Custom Delete Confirmation Modal */}
            {showDeleteModal && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#010518]/95 p-4">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="glass border border-white/10 p-6 max-w-md w-full shadow-2xl"
                    >
                        <div className="flex items-center gap-3 mb-4">
                            <Trash2 size={24} className="text-red-400" />
                            <h3 className="text-xl font-bold text-white">Delete Account?</h3>
                        </div>
                        <p className="text-[#7882a4] mb-6">
                            Are you absolutely sure you want to permanently delete your account? All of your progress, financial goals, and profile data will be erased. This action cannot be undone.
                        </p>
                        <div className="flex gap-4">
                            <button
                                onClick={() => setShowDeleteModal(false)}
                                disabled={isDeleting}
                                className="flex-1 bg-white/5 hover:bg-white/10 text-white font-medium py-2.5 transition-all text-sm disabled:opacity-50"
                            >
                                Cancel
                            </button>
                            <button
                                onClick={confirmDelete}
                                disabled={isDeleting}
                                className="flex-1 bg-red-500 hover:bg-red-600 text-white font-bold py-2.5 transition-all text-sm flex items-center justify-center gap-2 disabled:opacity-50"
                            >
                                {isDeleting ? <Loader2 className="animate-spin" size={16} /> : null}
                                {isDeleting ? "Deleting..." : "Yes, Delete"}
                            </button>
                        </div>
                    </motion.div>
                </div>
            )}

            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
                <h1 className="text-2xl font-bold text-white mb-1">Settings</h1>
                <p className="text-[#7882a4]">Manage your profile and preferences</p>
            </motion.div>

            {/* Profile Section */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="glass p-6"
            >
                <div className="flex items-center gap-3 mb-6">
                    <User size={18} className="text-[#E4F222]" />
                    <h2 className="text-white font-semibold">Profile</h2>
                </div>

                <div className="mb-8 flex items-center gap-6">
                    <div className="relative w-20 h-20 rounded-full bg-[#1a2040] flex items-center justify-center border border-white/10 overflow-hidden shrink-0">
                        {avatarPreview ? (
                            <Image src={avatarPreview} alt="User Avatar" fill className="object-cover" />
                        ) : (
                            <User size={32} className="text-[#7882a4]" />
                        )}
                    </div>
                    <div>
                        <input
                            type="file"
                            accept="image/*"
                            onChange={handleImageChange}
                            ref={fileInputRef}
                            className="hidden"
                        />
                        <button
                            onClick={() => fileInputRef.current?.click()}
                            className="flex items-center gap-2 text-sm font-medium text-[#E4F222] bg-[#E4F222]/10 hover:bg-[#E4F222]/20 px-4 py-2 border border-[#E4F222]/20 transition-all rounded-sm"
                        >
                            <Camera size={14} /> Upload Picture
                        </button>
                        <p className="text-xs text-[#7882a4] mt-2">JPG, GIF or PNG. Max size 2MB.</p>
                    </div>
                </div>

                <div className="space-y-4">
                    <div>
                        <label htmlFor="settings-name" className="block text-[#7882a4] text-sm mb-2">
                            Full Name
                        </label>
                        <input
                            id="settings-name"
                            type="text"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            className="w-full bg-white/5 border border-white/10 text-white px-4 py-3 text-sm focus:border-[#E4F222]/50 focus:outline-none transition-all"
                        />
                    </div>
                    <div>
                        <label htmlFor="settings-email" className="block text-[#7882a4] text-sm mb-2">
                            Email Address
                        </label>
                        <input
                            id="settings-email"
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className="w-full bg-white/5 border border-white/10 text-white px-4 py-3 text-sm focus:border-[#E4F222]/50 focus:outline-none transition-all"
                        />
                    </div>
                    <button
                        onClick={handleSave}
                        disabled={isSaving}
                        className="bg-[#E4F222] text-[#010518] font-bold px-6 py-2.5 text-sm hover:bg-[#d4e01e] transition-all disabled:opacity-70 flex items-center justify-center gap-2"
                    >
                        {isSaving ? <Loader2 className="animate-spin" size={16} /> : null}
                        {isSaving ? "Saving..." : saved ? "Saved ✓" : "Save Changes"}
                    </button>
                </div>
            </motion.div>

            {/* Subscription Section */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="glass p-6"
            >
                <div className="flex items-center gap-3 mb-6">
                    <CreditCard size={18} className="text-[#E4F222]" />
                    <h2 className="text-white font-semibold">Subscription</h2>
                </div>

                <div className="flex items-center justify-between p-4 bg-white/3 mb-4">
                    <div>
                        <p className="text-white font-semibold">{tier.label} Plan</p>
                        <p className="text-[#7882a4] text-sm">{tier.desc}</p>
                    </div>
                    <span className={`px-3 py-1 text-xs font-bold ${tier.class}`}>
                        {tier.label.toUpperCase()}
                    </span>
                </div>

                <Link
                    href="/pricing"
                    className="flex items-center justify-between p-4 border border-[#E4F222]/20 bg-[#E4F222]/5 hover:bg-[#E4F222]/10 hover:shadow-[0_0_15px_rgba(228,242,34,0.15)] hover:-translate-y-1 transition-all duration-300 group"
                >
                    <div>
                        <p className="text-white font-semibold">Upgrade to Pro</p>
                        <p className="text-[#7882a4] text-sm">Unlock your full roadmap & AI coach</p>
                    </div>
                    <ChevronRight size={18} className="text-[#E4F222]" />
                </Link>
            </motion.div>

            {/* Notifications */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.25 }}
                className="glass p-6"
            >
                <div className="flex items-center gap-3 mb-6">
                    <Bell size={18} className="text-[#E4F222]" />
                    <h2 className="text-white font-semibold">Notifications</h2>
                </div>

                <div className="space-y-4">
                    {[
                        { id: "weeklyProgress", label: "Weekly progress emails", desc: "Get a weekly summary of your progress" },
                        { id: "stepReminders", label: "Step completion reminders", desc: "Reminder when you have incomplete steps" },
                        { id: "financialTips", label: "Financial tips", desc: "Occasional tips and insights from our team" },
                    ].map((item) => {
                        const isEnabled = notifications[item.id as keyof typeof notifications];

                        return (
                            <div key={item.label} className="flex items-center justify-between">
                                <div>
                                    <p className="text-white text-sm font-medium">{item.label}</p>
                                    <p className="text-[#7882a4] text-xs mt-0.5">{item.desc}</p>
                                </div>
                                <button
                                    onClick={() => toggleNotification(item.id as keyof typeof notifications)}
                                    disabled={isSavingNotifications}
                                    className={`w-10 h-5 relative cursor-pointer transition-colors duration-300 disabled:opacity-50 ${isEnabled ? 'bg-[#E4F222]/30' : 'bg-white/10'}`}
                                >
                                    <motion.div
                                        animate={{ x: isEnabled ? 20 : 0 }}
                                        transition={{ type: "spring", stiffness: 500, damping: 30 }}
                                        className={`absolute left-1 top-1 w-3 h-3 ${isEnabled ? 'bg-[#E4F222]' : 'bg-[#7882a4]'}`}
                                    />
                                </button>
                            </div>
                        );
                    })}
                </div>
            </motion.div>

            {/* Security */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="glass p-6"
            >
                <div className="flex items-center gap-3 mb-6">
                    <Shield size={18} className="text-[#E4F222]" />
                    <h2 className="text-white font-semibold">Security</h2>
                </div>
                <button
                    onClick={() => setShowChangePassword(!showChangePassword)}
                    className="text-[#7882a4] text-sm hover:text-white transition-colors flex items-center gap-2"
                >
                    Change Password <ChevronRight size={14} className={`transform transition-transform ${showChangePassword ? 'rotate-90' : ''}`} />
                </button>

                <AnimatePresence>
                    {showChangePassword && (
                        <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            className="overflow-hidden"
                        >
                            <form onSubmit={handleChangePassword} className="space-y-4 pt-6 mt-4 border-t border-white/5">
                                {passError && (
                                    <div className="bg-red-500/10 border border-red-500/30 text-red-500 text-sm px-4 py-3">
                                        {passError}
                                    </div>
                                )}
                                {passSuccess && (
                                    <div className="bg-green-500/10 border border-green-500/30 text-green-500 text-sm px-4 py-3">
                                        Password updated successfully.
                                    </div>
                                )}
                                <div>
                                    <label className="block text-[#7882a4] text-sm mb-2">New Password</label>
                                    <div className="relative">
                                        <Lock size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#7882a4]" />
                                        <input
                                            type="password"
                                            value={newPass}
                                            onChange={(e) => setNewPass(e.target.value)}
                                            required
                                            minLength={8}
                                            className="w-full bg-white/5 border border-white/10 text-white pl-10 pr-4 py-3 text-sm focus:border-[#E4F222]/50 focus:outline-none transition-all"
                                            placeholder="At least 8 characters"
                                        />
                                    </div>
                                </div>
                                <div>
                                    <label className="block text-[#7882a4] text-sm mb-2">Confirm Password</label>
                                    <div className="relative">
                                        <Lock size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#7882a4]" />
                                        <input
                                            type="password"
                                            value={confirmPass}
                                            onChange={(e) => setConfirmPass(e.target.value)}
                                            required
                                            minLength={8}
                                            className="w-full bg-white/5 border border-white/10 text-white pl-10 pr-4 py-3 text-sm focus:border-[#E4F222]/50 focus:outline-none transition-all"
                                            placeholder="At least 8 characters"
                                        />
                                    </div>
                                </div>
                                <button
                                    type="submit"
                                    disabled={isChangingPass}
                                    className="bg-white/10 hover:bg-white/15 text-white font-medium px-6 py-2.5 text-sm transition-all disabled:opacity-50 flex items-center justify-center gap-2"
                                >
                                    {isChangingPass ? <Loader2 className="animate-spin" size={16} /> : null}
                                    {isChangingPass ? "Updating..." : "Update Password"}
                                </button>
                            </form>
                        </motion.div>
                    )}
                </AnimatePresence>
            </motion.div>

            {/* Danger Zone */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.35 }}
                className="glass p-6 border border-red-500/20"
            >
                <div className="flex items-center gap-3 mb-4">
                    <Trash2 size={18} className="text-red-400" />
                    <h2 className="text-white font-semibold">Danger Zone</h2>
                </div>
                <p className="text-[#7882a4] text-sm mb-4">
                    Deleting your account is permanent and cannot be undone.
                </p>
                <button
                    onClick={handleDeleteClick}
                    className="border border-red-500/30 text-red-400 text-sm px-4 py-2 hover:bg-red-500/10 transition-all flex items-center gap-2"
                >
                    Delete Account
                </button>
            </motion.div>
        </div>
    );
}
