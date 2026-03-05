import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { Metadata } from "next";

export const metadata: Metadata = {
    title: "Cookie Policy | FinancePath",
    description: "Understand how FinancePath uses cookies to improve website functionality and your experience.",
};

export default function CookiePolicyPage() {
    return (
        <div className="min-h-screen bg-[#010518] text-white flex flex-col selection:bg-[#E4F222] selection:text-[#010518]">
            <Navbar />
            <main className="flex-1 pt-32 pb-24">
                <div className="max-w-3xl mx-auto px-6">
                    <div className="mb-12">
                        <h1 className="text-4xl font-bold mb-4 tracking-tight">
                            Cookie Policy
                        </h1>
                        <p className="text-[#7882a4]">Effective Date: January 1, 2026</p>
                    </div>

                    <div className="glass p-8 md:p-12 prose prose-invert max-w-none text-[#7882a4] space-y-8">
                        <section>
                            <h2 className="text-2xl font-bold text-white mb-4">What Are Cookies?</h2>
                            <p>
                                Cookies are small files stored on your device designed to hold a modest amount of data specific to a particular client and website, to improve website functionality and user experience.
                            </p>
                        </section>

                        <section>
                            <h2 className="text-2xl font-bold text-white mb-4">Types We Use</h2>
                            <ul className="space-y-4">
                                <li>
                                    <strong className="text-white block">1. Essential Cookies</strong>
                                    Mandatory for the application to run correctly. We use these for authentication, session management, and remembering basic user state variables.
                                </li>
                                <li>
                                    <strong className="text-white block">2. Analytics Cookies</strong>
                                    Used to understand how our users engage with the website (e.g., usage insights, tracking the most popular features) so that we can improve our platform continuously.
                                </li>
                                <li>
                                    <strong className="text-white block">3. Performance Cookies</strong>
                                    We use these to deliver an optimized experience, speeding up page load times or storing minor preferences locally.
                                </li>
                                <li>
                                    <strong className="text-white block">4. Marketing Cookies (if applicable)</strong>
                                    Used to track visitors across websites to display relevant and engaging advertisements. FinancePath currently limits these tracking cookies to the absolute minimum necessary.
                                </li>
                            </ul>
                        </section>

                        <section>
                            <h2 className="text-2xl font-bold text-white mb-4">Managing Cookies</h2>
                            <p>
                                You can manage cookies directly through your browser settings. Most modern browsers allow you to block or delete cookies entirely. Note that disabling "Essential Cookies" may prevent the FinancePath application from functioning securely.
                            </p>
                        </section>
                    </div>
                </div>
            </main>
            <Footer />
        </div>
    );
}
