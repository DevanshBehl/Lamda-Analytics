"use client";

import { TextRevealCard } from "@/components/ui/text-reveal-card";
import { motion } from "framer-motion";

export function RevealSection() {
    return (
        <section className="py-24 bg-black relative">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                    className="text-center mb-12"
                >
                    <p className="text-zinc-500 text-lg">Discover the difference</p>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2, duration: 0.5 }}
                >
                    <div className="flex justify-center">
                        <TextRevealCard
                            text="You know the shipment routes"
                            revealText="We predict their vulnerabilities"
                        />
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
