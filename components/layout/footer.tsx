import Link from "next/link";
import { TrendingUp } from "lucide-react";

const footerLinks = {
    Product: [
        { label: "Features", href: "/#features" },
        { label: "Pricing", href: "/pricing" },
        { label: "How It Works", href: "/#how-it-works" },
    ],
    Company: [
        { label: "About", href: "/about" },
        { label: "Blog", href: "/blog" },
        { label: "Careers", href: "/careers" },
    ],
    Legal: [
        { label: "Privacy Policy", href: "/privacy-policy" },
        { label: "Terms of Service", href: "/terms-of-service" },
        { label: "Cookie Policy", href: "/cookie-policy" },
    ],
    Support: [
        { label: "Help Center", href: "/help-center" },
        { label: "Contact", href: "/contact" },
        { label: "Status", href: "/status" },
    ],
};

export function Footer() {
    return (
        <footer className="bg-[#0a0f2c] pt-16 pb-8">
            <div className="max-w-full px-6">
                {/* Top */}
                <div className="flex flex-col md:flex-row flex-wrap justify-between gap-12 mb-16">
                    {/* Brand — offset slightly to the right to match navbar */}
                    <div className="max-w-xs pl-12 lg:pl-24">
                        <Link href="/" className="flex items-center gap-2 mb-4">
                            <div className="w-8 h-8 bg-[#E4F222] flex items-center justify-center">
                                <TrendingUp size={18} className="text-[#010518]" />
                            </div>
                            <span className="font-bold text-white text-lg">
                                Finance<span className="text-[#E4F222]">Path</span>
                            </span>
                        </Link>
                        <p className="text-[#7882a4] text-sm leading-relaxed">
                            Your step-by-step financial plan. Built for beginners. Designed for confidence.
                        </p>
                    </div>

                    <div className="flex-1 flex flex-wrap justify-evenly gap-12 px-12">
                        {Object.entries(footerLinks).map(([category, links], index) => {
                            const isLast = index === Object.entries(footerLinks).length - 1;
                            return (
                                <div key={category} className={isLast ? "pr-12 lg:pr-24 md:text-right" : ""}>
                                    <h4 className="text-white font-semibold text-sm mb-4">{category}</h4>
                                    <ul className="space-y-3">
                                        {links.map((link) => (
                                            <li key={link.label}>
                                                <Link
                                                    href={link.href}
                                                    className="text-[#7882a4] text-sm hover:text-white transition-colors"
                                                >
                                                    {link.label}
                                                </Link>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            );
                        })}
                    </div>
                </div>

                {/* Bottom — centered copyright only */}
                <div className="pt-8 text-center">
                    <p className="text-[#7882a4] text-sm">
                        © 2026 FinancePath. All rights reserved.
                    </p>
                </div>
            </div>
        </footer>
    );
}
