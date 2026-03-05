"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import {
    LayoutDashboard,
    ClipboardList,
    Map,
    TrendingUp,
    Settings,
} from "lucide-react";
import { cn } from "@/lib/utils";

const navItems = [
    { label: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
    { label: "Assessment", href: "/assessment", icon: ClipboardList },
    { label: "My Roadmap", href: "/roadmap", icon: Map },
    { label: "Settings", href: "/settings", icon: Settings },
];

export function Sidebar() {
    const pathname = usePathname();

    return (
        <aside
            className="fixed left-0 top-0 h-full w-64 flex flex-col z-40 border-r transition-colors duration-300"
            style={{
                backgroundColor: '#0a0f2c',
                borderColor: 'rgba(255,255,255,0.05)',
            }}
        >
            {/* Logo */}
            <div className="px-6 py-6 border-b" style={{ borderColor: 'rgba(255,255,255,0.05)' }}>
                <Link href="/" className="flex items-center gap-2">
                    <div className="w-8 h-8 bg-[#E4F222] flex items-center justify-center">
                        <TrendingUp size={18} className="text-[#010518]" />
                    </div>
                    <span className="font-bold text-lg text-[#ffffff]">
                        Finance<span className="text-[#E4F222]">Path</span>
                    </span>
                </Link>
            </div>

            {/* Nav */}
            <nav className="flex-1 px-3 py-6 space-y-1">
                {navItems.map((item) => {
                    const isActive = pathname === item.href;
                    return (
                        <Link
                            key={item.href}
                            href={item.href}
                            className={cn(
                                "flex items-center gap-3 px-3 py-3 text-sm font-medium transition-all group relative",
                                isActive
                                    ? "bg-[#E4F222]/10 text-[#E4F222]"
                                    : "text-[#7882a5] hover:text-[#ffffff] hover:bg-[#ffffff]/5"
                            )}
                        >
                            {isActive && (
                                <motion.div
                                    layoutId="sidebar-active"
                                    className="absolute left-0 top-0 bottom-0 w-0.5 bg-[#E4F222]"
                                />
                            )}
                            <item.icon size={18} />
                            {item.label}
                        </Link>
                    );
                })}
            </nav>

            {/* Bottom: Upgrade CTA */}
            <div className="px-4 pb-6">
                <div className="bg-[#E4F222]/[0.04] backdrop-blur-md border border-[#E4F222]/10 p-4 text-center">
                    <p className="text-[#ffffff] text-sm font-semibold mb-1">Upgrade to Pro</p>
                    <p className="text-[#7882a5] text-xs mb-3">Unlock your full roadmap</p>
                    <Link
                        href="/pricing"
                        className="block bg-[#E4F222] text-[#010518] text-xs font-bold py-2 hover:bg-[#d4e01e] transition-all"
                    >
                        View Plans
                    </Link>
                </div>
            </div>
        </aside>
    );
}
