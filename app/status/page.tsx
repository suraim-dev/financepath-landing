import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { Metadata } from "next";
import { Activity, LayoutDashboard, Database, Lock, CreditCard, Mail } from "lucide-react";

export const metadata: Metadata = {
    title: "System Status | FinancePath",
    description: "Live system operational status for FinancePath.",
};

const SERVICES = [
    { name: "Dashboard", icon: LayoutDashboard, status: "Operational" },
    { name: "API", icon: Database, status: "Operational" },
    { name: "Authentication", icon: Lock, status: "Operational" },
    { name: "Payments", icon: CreditCard, status: "Operational" },
];

export default function StatusPage() {
    return (
        <div className="min-h-screen bg-[#010518] text-white flex flex-col selection:bg-[#E4F222] selection:text-[#010518]">
            <Navbar />
            <main className="flex-1 pt-32 pb-24">
                <div className="max-w-3xl mx-auto px-6">
                    {/* Header */}
                    <div className="mb-12">
                        <div className="inline-flex items-center gap-2 bg-[#E4F222]/10 border border-[#E4F222]/20 px-3 py-1 rounded-full mb-6">
                            <Activity size={14} className="text-[#E4F222]" />
                            <span className="text-[#E4F222] text-xs font-semibold uppercase tracking-wider">System Status</span>
                        </div>
                    </div>

                    {/* Overall Status Banner */}
                    <div className="glass p-8 border-l-4 border-l-green-500 mb-12 bg-green-500/5">
                        <div className="flex items-center justify-between">
                            <h1 className="text-2xl md:text-3xl font-bold flex items-center gap-3">
                                All Systems Operational
                                <span className="relative flex h-3 w-3">
                                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                                    <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500"></span>
                                </span>
                            </h1>
                        </div>
                    </div>

                    {/* Services */}
                    <div className="glass mb-16 divide-y divide-white/5">
                        <div className="p-6 pb-4">
                            <h2 className="text-lg font-bold text-white uppercase tracking-wider text-sm">Services</h2>
                        </div>
                        {SERVICES.map((s, idx) => (
                            <div key={idx} className="p-6 flex items-center justify-between">
                                <div className="flex items-center gap-4">
                                    <div className="w-10 h-10 bg-white/5 flex items-center justify-center shrink-0">
                                        <s.icon size={18} className="text-[#7882a4]" />
                                    </div>
                                    <span className="font-medium text-lg">{s.name}</span>
                                </div>
                                <div className="text-green-400 font-semibold text-sm">
                                    {s.status}
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Subscribe */}
                    <div className="glass-lime p-8 md:p-10 border-t-2 border-[#E4F222]/30 bg-gradient-to-b from-[#E4F222]/5 to-transparent flex flex-col items-center">
                        <div className="w-12 h-12 bg-white/5 flex items-center justify-center mb-6">
                            <Mail size={24} className="text-[#E4F222]" />
                        </div>
                        <h3 className="text-2xl font-bold mb-3 text-center">Subscribe to Updates</h3>
                        <p className="text-[#7882a4] mb-8 text-center max-w-sm">
                            Get email notifications whenever FinancePath creates, updates or resolves an incident.
                        </p>
                        <form className="w-full max-w-md flex flex-col sm:flex-row gap-3">
                            <input
                                type="email"
                                className="flex-1 bg-[#0a0f2c] border border-white/10 text-white px-5 py-3 focus:outline-none focus:border-[#E4F222]/50 transition-all placeholder:text-[#7882a4]"
                                placeholder="Enter your email"
                                required
                            />
                            <button
                                type="button"
                                className="bg-[#E4F222] text-[#010518] px-6 py-3 font-bold hover:bg-[#d4e01e] hover:shadow-lime-glow transition-all"
                            >
                                Subscribe
                            </button>
                        </form>
                    </div>
                </div>
            </main>
            <Footer />
        </div>
    );
}
