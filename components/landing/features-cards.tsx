"use client";

import { CardSpotlight } from "@/components/ui/card-spotlight";
import { Brain, Shield, Globe, Zap, BarChart3, Network } from "lucide-react";
import { motion } from "framer-motion";

const features = [
    {
        title: "Temporal Graph Networks",
        description: "Advanced AI architecture that learns from historical patterns to predict future supply chain disruptions.",
        icon: Network,
    },
    {
        title: "7 Specialized Agents",
        description: "Dedicated AI agents monitoring ports, routes, weather, geopolitics, and market conditions 24/7.",
        icon: Brain,
    },
    {
        title: "Global Coverage",
        description: "Real-time monitoring of 145+ critical nodes across major shipping routes worldwide.",
        icon: Globe,
    },
    {
        title: "Risk Intelligence",
        description: "Comprehensive risk scoring with actionable insights to protect your supply chain.",
        icon: Shield,
    },
    {
        title: "Predictive Analytics",
        description: "30-minute update cycles with forecasts up to 72 hours ahead of potential disruptions.",
        icon: BarChart3,
    },
    {
        title: "Instant Alerts",
        description: "Real-time notifications when risks are detected on your critical routes.",
        icon: Zap,
    },
];

const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: {
            staggerChildren: 0.1,
        },
    },
};

const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
        opacity: 1,
        y: 0,
        transition: {
            duration: 0.5,
        },
    },
};

export function FeaturesCards() {
    return (
        <section className="py-24 bg-black relative">
            {/* Background Pattern */}
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#0a0a0a_1px,transparent_1px),linear-gradient(to_bottom,#0a0a0a_1px,transparent_1px)] bg-[size:4rem_4rem] opacity-50" />

            <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                {/* Section Header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                    className="text-center mb-16"
                >
                    <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4">
                        Powered by Advanced AI
                    </h2>
                    <p className="text-lg text-zinc-400 max-w-2xl mx-auto">
                        Our platform combines cutting-edge machine learning with real-time data
                        to deliver unparalleled supply chain visibility.
                    </p>
                </motion.div>

                {/* Cards Grid */}
                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
                >
                    {features.map((feature, index) => (
                        <motion.div key={feature.title} variants={itemVariants}>
                            <CardSpotlight className="h-full">
                                <div className="flex flex-col h-full">
                                    <div className="h-12 w-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center mb-4">
                                        <feature.icon className="h-6 w-6 text-white" />
                                    </div>
                                    <h3 className="text-xl font-semibold text-white mb-2">
                                        {feature.title}
                                    </h3>
                                    <p className="text-zinc-400 flex-1">
                                        {feature.description}
                                    </p>
                                </div>
                            </CardSpotlight>
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
}
