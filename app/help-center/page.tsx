import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { Metadata } from "next";
import { HelpCircle, Search, FileText, CreditCard, ShieldCheck, Wrench } from "lucide-react";

export const metadata: Metadata = {
    title: "Help Center | FinancePath",
    description: "Guides and support for your FinancePath journey.",
};

const CATEGORIES = [
    {
        title: "Getting Started",
        icon: FileText,
        links: [
            "How to create your financial plan",
            "Understanding your financial level",
            "Completing your first roadmap step"
        ]
    },
    {
        title: "Subscription & Billing",
        icon: CreditCard,
        links: [
            "Managing your subscription",
            "Updating payment method",
            "Canceling your plan"
        ]
    },
    {
        title: "Security & Privacy",
        icon: ShieldCheck,
        links: [
            "How we protect your data",
            "Data deletion requests"
        ]
    },
    {
        title: "Technical Support",
        icon: Wrench,
        links: [
            "Troubleshooting login issues",
            "Reporting bugs"
        ]
    }
];

export default function HelpCenterPage() {
    return (
        <div className="min-h-screen bg-[#010518] text-white flex flex-col selection:bg-[#E4F222] selection:text-[#010518]">
            <Navbar />
            <main className="flex-1 pt-32 pb-24">
                <div className="max-w-4xl mx-auto px-6">
                    {/* Hero Section */}
                    <div className="text-center mb-16">
                        <div className="inline-flex items-center gap-2 bg-[#E4F222]/10 border border-[#E4F222]/20 px-3 py-1 rounded-full mb-6">
                            <HelpCircle size={14} className="text-[#E4F222]" />
                            <span className="text-[#E4F222] text-xs font-semibold uppercase tracking-wider">Help Center</span>
                        </div>
                        <h1 className="text-4xl md:text-5xl font-bold mb-8 tracking-tight">
                            How Can We <span className="text-[#E4F222]">Help?</span>
                        </h1>

                        <div className="relative max-w-2xl mx-auto">
                            <span className="absolute left-5 top-1/2 -translate-y-1/2 text-[#7882a4]">
                                <Search size={20} />
                            </span>
                            <input
                                type="text"
                                className="w-full bg-white/5 border border-white/10 text-white text-lg pl-14 pr-6 py-5 rounded-full focus:outline-none focus:border-[#E4F222]/50 focus:ring-1 focus:ring-[#E4F222]/50 transition-all placeholder:text-[#7882a4]"
                                placeholder="Search help articles..."
                            />
                        </div>
                    </div>

                    {/* Categories */}
                    <div className="grid md:grid-cols-2 gap-8">
                        {CATEGORIES.map((category, idx) => (
                            <div key={idx} className="glass p-8 group hover:border-[#E4F222]/20 transition-colors">
                                <div className="flex items-center gap-4 mb-6">
                                    <div className="w-12 h-12 bg-white/5 flex items-center justify-center shrink-0 group-hover:bg-[#E4F222]/10 transition-colors">
                                        <category.icon size={24} className="text-[#E4F222]" />
                                    </div>
                                    <h2 className="text-xl font-bold text-white group-hover:text-[#E4F222] transition-colors">{category.title}</h2>
                                </div>
                                <ul className="space-y-4">
                                    {category.links.map((link, linkIdx) => (
                                        <li key={linkIdx}>
                                            <a href="#" className="flex items-center text-[#7882a4] hover:text-white transition-colors gap-3 group/link">
                                                <div className="w-1.5 h-1.5 rounded-full bg-white/10 group-hover/link:bg-[#E4F222] transition-colors" />
                                                {link}
                                            </a>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        ))}
                    </div>

                    <div className="mt-16 text-center border-t border-white/5 pt-16">
                        <p className="text-[#7882a4] mb-4">Still need help? Rest assured, we are here for you.</p>
                        <a href="/contact" className="inline-block text-[#E4F222] font-semibold border border-[#E4F222]/30 px-6 py-3 hover:bg-[#E4F222]/10 transition-colors">
                            Contact Support
                        </a>
                    </div>
                </div>
            </main>
            <Footer />
        </div>
    );
}
