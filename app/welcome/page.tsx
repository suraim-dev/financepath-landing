"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { useRouter } from "next/navigation";
import { TrendingUp, Loader2 } from "lucide-react";
import { getUserProfile } from "@/lib/data/user";

export default function WelcomePage() {
    const router = useRouter();
    const [name, setName] = useState("there");
    const [isNewUser, setIsNewUser] = useState(true);

    useEffect(() => {
        // Fetch real username
        const fetchUser = async () => {
            const user = await getUserProfile();
            if (user?.user_metadata?.name || user?.profile?.name) {
                // Get the first name and capitalize
                const fullName = user.user_metadata?.name || user.profile?.name;
                const firstName = fullName.split(" ")[0];
                const capitalizedName = firstName.charAt(0).toUpperCase() + firstName.slice(1).toLowerCase();
                setName(capitalizedName);
            }
        };

        fetchUser();

        // Determine user type
        const params = new URLSearchParams(window.location.search);
        const type = params.get("type");
        const isNew = type === "signup";
        setIsNewUser(isNew);

        // Redirect appropriately
        const timer = setTimeout(() => {
            if (isNew) {
                router.push("/assessment");
            } else {
                router.push("/dashboard");
            }
        }, 3500);

        return () => clearTimeout(timer);
    }, [router]);

    return (
        <div className="min-h-screen bg-[#010518] flex flex-col items-center justify-center p-6 text-center">
            <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                className="w-16 h-16 bg-[#E4F222] flex items-center justify-center mb-8 mx-auto"
            >
                <TrendingUp size={32} className="text-[#010518]" />
            </motion.div>

            <motion.h1
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.4, duration: 0.8 }}
                className="text-4xl md:text-5xl font-bold text-white mb-4"
            >
                {isNewUser ? `Welcome, ${name}.` : `Welcome back, ${name}.`}
            </motion.h1>

            <motion.p
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.6, duration: 0.8 }}
                className="text-lg text-[#7882a4] mb-12 max-w-md mx-auto"
            >
                {isNewUser
                    ? "We're redirecting you to your roadmap assessment to personalize your financial journey..."
                    : "We're gently redirecting you back safely to your personal dashboard..."}
            </motion.p>

            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1, duration: 1 }}
            >
                <Loader2 className="animate-spin text-[#E4F222] mx-auto" size={32} />
            </motion.div>
        </div>
    );
}
