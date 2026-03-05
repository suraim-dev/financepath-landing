"use client";

import { Bell, User, LogOut, CheckCircle2, ChevronRight, Check } from "lucide-react";
import { signout } from "@/app/actions/auth";
import { getUserProfile } from "@/lib/data/user";
import { useEffect, useState, useRef } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";

const tierBadge: Record<string, { label: string; badgeClass: string }> = {
    free: { label: "Starter", badgeClass: "border text-xs font-semibold px-2.5 py-1" },
    pro: { label: "Pro", badgeClass: "bg-[#E4F222]/10 border border-[#E4F222]/30 text-[#E4F222] text-xs font-semibold px-2.5 py-1" },
    plus: { label: "Plus", badgeClass: "bg-purple-500/10 border border-purple-500/30 text-purple-400 text-xs font-semibold px-2.5 py-1" },
};

export function TopBar({ title }: { title?: string }) {
    const [tier, setTier] = useState<string>("free");
    const [avatarUrl, setAvatarUrl] = useState<string | null>(null);
    const [showNotifications, setShowNotifications] = useState(false);
    const [hasUnread, setHasUnread] = useState(true);
    const menuRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        getUserProfile().then(user => {
            if (user?.profile?.subscription_tier) {
                setTier(user.profile.subscription_tier);
            }
            if (user?.user_metadata?.avatar_url || user?.profile?.avatar_url) {
                setAvatarUrl(user.user_metadata?.avatar_url || user.profile?.avatar_url);
            }
        });

        // Close dropdown when clicking outside
        const handleClickOutside = (event: MouseEvent) => {
            if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
                setShowNotifications(false);
            }
        };

        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    const toggleNotifications = () => {
        setShowNotifications(!showNotifications);
        setHasUnread(false);
    };

    const badge = tierBadge[tier] || tierBadge["free"];

    return (
        <header
            className="h-16 border-b flex items-center justify-between px-6 transition-colors duration-300"
            style={{
                backgroundColor: 'var(--dash-bg)',
                borderColor: 'var(--dash-border)',
            }}
        >
            {/* Page title */}
            {title && (
                <h1 className="font-semibold text-lg" style={{ color: 'var(--dash-text)' }}>{title}</h1>
            )}

            {/* Right actions */}
            <div className="flex items-center gap-3 ml-auto">

                {/* Notifications */}
                <div className="relative" ref={menuRef}>
                    <button
                        onClick={toggleNotifications}
                        aria-label="Notifications"
                        className="w-9 h-9 flex items-center justify-center hover:bg-black/5 transition-all relative rounded-md"
                        style={{ color: 'var(--dash-text-muted)' }}
                    >
                        <Bell size={18} />
                        {hasUnread && (
                            <span className="absolute top-2 right-2 w-1.5 h-1.5 bg-[#E4F222] rounded-full"></span>
                        )}
                    </button>

                    <AnimatePresence>
                        {showNotifications && (
                            <motion.div
                                initial={{ opacity: 0, y: 10, scale: 0.95 }}
                                animate={{ opacity: 1, y: 0, scale: 1 }}
                                exit={{ opacity: 0, y: 10, scale: 0.95 }}
                                transition={{ duration: 0.15 }}
                                className="absolute right-0 top-12 w-80 border shadow-2xl z-50 overflow-hidden transition-colors duration-300"
                                style={{
                                    backgroundColor: 'var(--dash-bg-secondary)',
                                    borderColor: 'var(--dash-border)',
                                }}
                            >
                                <div className="p-4 border-b flex items-center justify-between"
                                    style={{ borderColor: 'var(--dash-border)', backgroundColor: 'var(--dash-muted-bg)' }}>
                                    <h3 className="font-semibold" style={{ color: 'var(--dash-text)' }}>Notifications</h3>
                                    <button className="text-xs text-[#E4F222] hover:underline flex items-center gap-1">
                                        <Check size={12} /> Mark all read
                                    </button>
                                </div>
                                <div className="max-h-[300px] overflow-y-auto">
                                    <Link href="/notifications" onClick={() => setShowNotifications(false)}
                                        className="p-4 border-b hover:bg-black/5 transition-colors cursor-pointer block"
                                        style={{ borderColor: 'var(--dash-border)' }}>
                                        <div className="flex gap-3">
                                            <div className="w-8 h-8 rounded-full bg-[#E4F222]/20 flex items-center justify-center shrink-0">
                                                <CheckCircle2 size={16} className="text-[#E4F222]" />
                                            </div>
                                            <div>
                                                <p className="text-sm font-medium mb-1" style={{ color: 'var(--dash-text)' }}>Welcome to FinancePath!</p>
                                                <p className="text-xs" style={{ color: 'var(--dash-text-muted)' }}>Complete your first roadmap step to unlock your potential.</p>
                                                <p className="text-[10px] mt-2" style={{ color: 'var(--dash-text-muted)' }}>Just now</p>
                                            </div>
                                        </div>
                                    </Link>
                                    {tier === "free" && (
                                        <Link href="/notifications" onClick={() => setShowNotifications(false)}
                                            className="p-4 hover:bg-black/5 transition-colors cursor-pointer flex gap-3 block">
                                            <div className="w-8 h-8 rounded-full bg-purple-500/20 flex items-center justify-center shrink-0">
                                                <ChevronRight size={16} className="text-purple-400" />
                                            </div>
                                            <div>
                                                <p className="text-sm font-medium mb-1" style={{ color: 'var(--dash-text)' }}>Unlock Pro level</p>
                                                <p className="text-xs" style={{ color: 'var(--dash-text-muted)' }}>Unlock all roadmap features and premium tools.</p>
                                                <p className="text-[10px] mt-2" style={{ color: 'var(--dash-text-muted)' }}>2 hours ago</p>
                                            </div>
                                        </Link>
                                    )}
                                </div>
                                <div className="p-3 border-t text-center" style={{ borderColor: 'var(--dash-border)', backgroundColor: 'var(--dash-muted-bg)' }}>
                                    <Link href="/notifications" onClick={() => setShowNotifications(false)}
                                        className="text-[#E4F222] hover:underline text-sm font-medium">
                                        View all notifications
                                    </Link>
                                </div>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>

                {/* Subscription badge */}
                <span
                    className={badge.badgeClass}
                    style={{ color: 'var(--dash-text-muted)', borderColor: 'var(--dash-border)' }}
                >
                    {badge.label}
                </span>

                {/* Avatar */}
                <Link href="/settings" title="Profile Settings">
                    <div className="w-8 h-8 flex items-center justify-center hover:bg-black/10 transition-colors rounded-sm cursor-pointer overflow-hidden relative shrink-0"
                        style={{ backgroundColor: 'var(--dash-muted-bg)' }}>
                        {avatarUrl ? (
                            <Image src={avatarUrl} alt="User Avatar" fill className="object-cover" />
                        ) : (
                            <User size={16} style={{ color: 'var(--dash-text-muted)' }} />
                        )}
                    </div>
                </Link>

                {/* Logout Button */}
                <form action={signout}>
                    <button
                        type="submit"
                        aria-label="Sign out"
                        className="w-9 h-9 flex items-center justify-center hover:text-red-400 hover:bg-red-500/10 transition-colors rounded-md"
                        style={{ color: 'var(--dash-text-muted)' }}
                    >
                        <LogOut size={18} />
                    </button>
                </form>
            </div>
        </header>
    );
}
