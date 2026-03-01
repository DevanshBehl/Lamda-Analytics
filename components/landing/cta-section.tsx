"use client";

import { FlipWords } from "@/components/ui/flip-words";
import { HoverBorderGradient } from "@/components/ui/hover-border-gradient";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

export function CTASection() {
    const words = ["Safer", "Predictable", "Optimized", "Protected", "Resilient", "Secure"];

    return (
        <section className="py-32 bg-black relative overflow-hidden">
            {/* Subtle gradient background */}
            <div className="absolute inset-0">
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-white/[0.02] rounded-full blur-3xl" />
            </div>

            <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    className="text-center max-w-4xl mx-auto"
                >
                    {/* Main Text */}
                    <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-8 leading-tight">
                        Use <span className="font-black">LAMDA</span> and predict your supply routes
                    </h2>

                    {/* Text Flip */}
                    <div className="text-2xl sm:text-3xl md:text-4xl mb-12">
                        <span className="text-zinc-400">Make your logistics </span>
                        <FlipWords
                            words={words}
                            duration={2500}
                            className="text-2xl sm:text-3xl md:text-4xl"
                        />
                    </div>

                    {/* CTA Button */}
                    <Link href="/dashboard">
                        <HoverBorderGradient
                            containerClassName="rounded-full mx-auto"
                            className="px-10 py-5 text-lg font-semibold"
                        >
                            <span className="flex items-center gap-2">
                                Get Started Now
                                <ArrowRight className="h-5 w-5" />
                            </span>
                        </HoverBorderGradient>
                    </Link>
                </motion.div>
            </div>
        </section>
    );
}
