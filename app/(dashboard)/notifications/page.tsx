"use client";

import { motion } from "framer-motion";
import { CheckCircle2, ChevronRight, Bell, CalendarClock, CreditCard } from "lucide-react";
import Link from "next/link";
import { useState } from "react";

// Mock notifications (normally from DB)
const initialNotifications = [
    {
        id: "1",
        title: "Welcome to FinancePath!",
        message: "Complete your first roadmap step to unlock your potential. We've set up personalized recommendations in your roadmap to get you started on the right foot.",
        time: "Just now",
        read: false,
        type: "success",
        link: "/roadmap"
    },
    {
        id: "2",
        title: "Unlock Pro level",
        message: "Unlock all roadmap features and premium tools by upgrading your plan. Pro users get access to exclusive financial calculators and unlimited saving goals.",
        time: "2 hours ago",
        read: true,
        type: "upgrade",
        link: "/pricing"
    }
];

export default function NotificationsPage() {
    const [notifications, setNotifications] = useState(initialNotifications);

    const markAllRead = () => {
        setNotifications(notifications.map(n => ({ ...n, read: true })));
    };

    return (
        <div className="space-y-8 max-w-4xl mx-auto pb-12">
            <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex items-center justify-between"
            >
                <div>
                    <h1 className="text-2xl font-bold text-white flex items-center gap-3">
                        <div className="w-10 h-10 bg-[#E4F222]/10 flex items-center justify-center rounded-lg">
                            <Bell className="text-[#E4F222]" size={20} />
                        </div>
                        Notifications
                    </h1>
                    <p className="text-[#7882a4] mt-2">Stay updated with your financial alerts and messages.</p>
                </div>
                <button
                    onClick={markAllRead}
                    className="text-sm bg-white/5 hover:bg-white/10 text-white font-medium px-4 py-2 transition-colors border border-white/5"
                >
                    Mark all as read
                </button>
            </motion.div>

            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="bg-[#0a0f2c] border border-white/10 flex flex-col shadow-2xl"
            >
                <div className="p-4 border-b border-white/10 bg-white/5">
                    <h2 className="text-[#7882a4] text-xs uppercase font-bold tracking-wider">Recent Activity</h2>
                </div>

                {notifications.length === 0 ? (
                    <div className="p-16 text-center">
                        <Bell className="mx-auto text-white/10 mb-4" size={56} />
                        <p className="text-white font-medium text-lg">No notifications yet</p>
                        <p className="text-[#7882a4] mt-2 max-w-sm mx-auto">When you have updates about your account, roadmap, or billing, they'll show up here.</p>
                    </div>
                ) : (
                    <div className="divide-y divide-white/5">
                        {notifications.map((notif) => (
                            <Link
                                key={notif.id}
                                href={notif.link || "#"}
                                className={`p-6 transition-colors flex flex-col sm:flex-row gap-5 hover:bg-white/[0.02] block ${notif.read ? 'opacity-75' : 'bg-[#E4F222]/[0.02]'}`}
                            >
                                <div className="shrink-0 mt-1">
                                    {notif.type === "success" ? (
                                        <div className="w-12 h-12 rounded-full bg-[#E4F222]/10 border border-[#E4F222]/30 flex items-center justify-center shadow-[0_0_15px_rgba(228,242,34,0.1)]">
                                            <CheckCircle2 size={24} className="text-[#E4F222]" />
                                        </div>
                                    ) : (
                                        <div className="w-12 h-12 rounded-full bg-purple-500/10 border border-purple-500/30 flex items-center justify-center shadow-[0_0_15px_rgba(168,85,247,0.1)]">
                                            <CreditCard size={24} className="text-purple-400" />
                                        </div>
                                    )}
                                </div>
                                <div className="flex-1">
                                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3">
                                        <h3 className="text-white font-semibold text-lg flex items-center gap-3">
                                            {notif.title}
                                            {!notif.read && (
                                                <span className="bg-[#E4F222] text-[#010518] text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded-full">New</span>
                                            )}
                                        </h3>
                                        <span className="text-[#7882a4] text-xs flex items-center gap-1.5 shrink-0 bg-[#010518] px-3 py-1.5 rounded-full border border-white/5">
                                            <CalendarClock size={12} /> {notif.time}
                                        </span>
                                    </div>
                                    <p className="text-[#7882a4] text-[15px] leading-relaxed mb-5 max-w-3xl">
                                        {notif.message}
                                    </p>
                                    <div
                                        className="inline-flex items-center gap-2 text-sm text-[#E4F222] hover:text-[#d4e01e] font-medium transition-colors border border-[#E4F222]/20 hover:border-[#E4F222]/50 bg-[#E4F222]/5 px-4 py-2 object-cover"
                                    >
                                        View detail action <ChevronRight size={16} />
                                    </div>
                                </div>
                            </Link>
                        ))}
                    </div>
                )}
            </motion.div>
        </div>
    );
}
