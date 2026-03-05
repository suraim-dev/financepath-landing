import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { Metadata } from "next";
import { Mail, MessageCircle, Clock, Send } from "lucide-react";

export const metadata: Metadata = {
    title: "Contact Us | FinancePath",
    description: "We're here to help you build your financial plan.",
};

export default function ContactPage() {
    return (
        <div className="min-h-screen bg-[#010518] text-white flex flex-col selection:bg-[#E4F222] selection:text-[#010518]">
            <Navbar />
            <main className="flex-1 pt-32 pb-24">
                <div className="max-w-4xl mx-auto px-6">
                    {/* Hero Section */}
                    <div className="text-center mb-16">
                        <div className="inline-flex items-center gap-2 bg-[#E4F222]/10 border border-[#E4F222]/20 px-3 py-1 rounded-full mb-6">
                            <MessageCircle size={14} className="text-[#E4F222]" />
                            <span className="text-[#E4F222] text-xs font-semibold uppercase tracking-wider">Contact Us</span>
                        </div>
                        <h1 className="text-4xl md:text-5xl font-bold mb-4 tracking-tight">
                            We're Here to <span className="text-[#E4F222]">Help</span>
                        </h1>
                        <p className="text-[#7882a4] flex items-center justify-center gap-2">
                            <Clock size={16} className="text-[#E4F222] " /> Response time: Within 24–48 hours.
                        </p>
                    </div>

                    <div className="grid md:grid-cols-[1fr_2fr] gap-12">
                        {/* Direct Contacts */}
                        <div className="space-y-8">
                            <div>
                                <h2 className="text-xl font-bold mb-4">Direct Contact</h2>
                                <p className="text-[#7882a4] text-sm mb-6">
                                    Need something specific? Reach out to the right department.
                                </p>
                                <div className="space-y-6">
                                    {[
                                        { title: "General Inquiries", email: "support@financepath.com" },
                                        { title: "Business & Partnerships", email: "partners@financepath.com" },
                                    ].map((item, idx) => (
                                        <div key={idx} className="glass p-6 group hover:border-[#E4F222]/30 transition-colors">
                                            <div className="w-10 h-10 bg-white/5 flex items-center justify-center mb-4 group-hover:bg-[#E4F222]/10 transition-colors">
                                                <Mail size={20} className="text-[#E4F222]" />
                                            </div>
                                            <h3 className="text-white font-semibold mb-1">{item.title}</h3>
                                            <a href={`mailto:${item.email}`} className="text-[#7882a4] text-sm hover:text-white transition-colors">{item.email}</a>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>

                        {/* Contact Form */}
                        <div className="glass p-8 md:p-10 border-t-2 border-[#E4F222]/30 bg-gradient-to-b from-[#E4F222]/5 to-transparent">
                            <h2 className="text-2xl font-bold mb-8">Send a Message</h2>
                            <form className="space-y-6">
                                <div className="grid sm:grid-cols-2 gap-6">
                                    <div className="space-y-2">
                                        <label htmlFor="name" className="text-sm font-medium text-[#7882a4]">Full Name</label>
                                        <input
                                            type="text"
                                            id="name"
                                            className="w-full bg-[#0a0f2c] border border-white/5 text-white px-4 py-3 focus:outline-none focus:border-[#E4F222]/50 focus:ring-1 focus:ring-[#E4F222]/50 transition-all placeholder:text-[#7882a4]/50"
                                            placeholder="John Doe"
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <label htmlFor="email" className="text-sm font-medium text-[#7882a4]">Email</label>
                                        <input
                                            type="email"
                                            id="email"
                                            className="w-full bg-[#0a0f2c] border border-white/5 text-white px-4 py-3 focus:outline-none focus:border-[#E4F222]/50 focus:ring-1 focus:ring-[#E4F222]/50 transition-all placeholder:text-[#7882a4]/50"
                                            placeholder="john@example.com"
                                        />
                                    </div>
                                </div>
                                <div className="space-y-2">
                                    <label htmlFor="subject" className="text-sm font-medium text-[#7882a4]">Subject</label>
                                    <input
                                        type="text"
                                        id="subject"
                                        className="w-full bg-[#0a0f2c] border border-white/5 text-white px-4 py-3 focus:outline-none focus:border-[#E4F222]/50 focus:ring-1 focus:ring-[#E4F222]/50 transition-all placeholder:text-[#7882a4]/50"
                                        placeholder="How can we help?"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label htmlFor="message" className="text-sm font-medium text-[#7882a4]">Message</label>
                                    <textarea
                                        id="message"
                                        rows={5}
                                        className="w-full bg-[#0a0f2c] border border-white/5 text-white px-4 py-3 focus:outline-none focus:border-[#E4F222]/50 focus:ring-1 focus:ring-[#E4F222]/50 transition-all resize-y placeholder:text-[#7882a4]/50"
                                        placeholder="Tell us what you need..."
                                    ></textarea>
                                </div>
                                <button
                                    type="button"
                                    className="w-full flex items-center justify-center gap-2 bg-[#E4F222] text-[#010518] font-bold py-4 hover:bg-[#d4e01e] hover:shadow-lime-glow transition-all disabled:opacity-50 mt-4"
                                >
                                    Send Message <Send size={16} />
                                </button>
                            </form>
                        </div>
                    </div>
                </div>
            </main>
            <Footer />
        </div>
    );
}
