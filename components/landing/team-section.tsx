"use client";

import { AnimatedTooltip } from "@/components/ui/animated-tooltip";
import { motion } from "framer-motion";

const founders = [
    {
        id: 1,
        name: "Devansh Behl",
        designation: "Co-Founder",
        image: "https://ui-avatars.com/api/?name=Devansh+Behl&background=18181b&color=fff&size=128",
    },
    {
        id: 2,
        name: "Lay Gupta",
        designation: "Co-Founder",
        image: "https://ui-avatars.com/api/?name=Lay+Gupta&background=18181b&color=fff&size=128",
    },
    {
        id: 3,
        name: "Mayan Sharma",
        designation: "Co-Founder",
        image: "https://ui-avatars.com/api/?name=Mayan+Sharma&background=18181b&color=fff&size=128",
    },
    {
        id: 4,
        name: "Aditya Takuli",
        designation: "Co-Founder",
        image: "https://ui-avatars.com/api/?name=Aditya+Takuli&background=18181b&color=fff&size=128",
    },
];

export function TeamSection() {
    return (
        <section className="py-24 bg-black relative">
            {/* Background */}
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-zinc-900/50 via-black to-black" />

            <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                    className="text-center mb-16"
                >
                    <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4">
                        Founding Team
                    </h2>
                    <p className="text-lg text-zinc-400 max-w-xl mx-auto">
                        The minds behind LAMDA Analytics, building the future of supply chain intelligence.
                    </p>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2, duration: 0.5 }}
                    className="flex justify-center"
                >
                    <AnimatedTooltip items={founders} />
                </motion.div>

                <motion.p
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.4, duration: 0.5 }}
                    className="text-center text-zinc-500 mt-12 text-sm"
                >
                    Hover over avatars to see team members
                </motion.p>
            </div>
        </section>
    );
}
