"use client";

import { MetricCard } from "@/components/dashboard/metric-card";
import { ShieldCheck, Activity, BrainCircuit, Ship, Truck, Warehouse } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ChevronDown } from "lucide-react";
import { motion } from "framer-motion";

export function LiveUpdates() {
    return (
        <div className="mb-8">
            {/* Header */}
            <div className="flex items-end justify-between mb-6">
                <div>
                    <div className="flex items-center gap-2 mb-1">
                        <span className="relative flex h-2 w-2">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                            <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
                        </span>
                        <span className="text-xs text-[#52525b] font-medium">Real-time • Last sync: 30s ago</span>
                    </div>
                    <h2 className="text-3xl font-bold text-white tracking-tight">
                        Risk <span className="text-gradient bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">Intelligence</span>
                    </h2>
                </div>

                <div className="flex gap-2">
                    <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                        <Button variant="outline" size="sm" className="h-8 border-[#27272a] bg-transparent text-[#a1a1aa] hover:text-white text-xs hover:border-indigo-500/50 hover:shadow-[0_0_15px_-5px_rgba(99,102,241,0.4)] transition-all duration-300">
                            All Regions <ChevronDown className="ml-2 h-3 w-3" />
                        </Button>
                    </motion.div>
                    <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                        <Button variant="outline" size="sm" className="h-8 border-[#27272a] bg-transparent text-[#a1a1aa] hover:text-white text-xs hover:border-indigo-500/50 hover:shadow-[0_0_15px_-5px_rgba(99,102,241,0.4)] transition-all duration-300">
                            Critical Routes <ChevronDown className="ml-2 h-3 w-3" />
                        </Button>
                    </motion.div>
                    <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                        <Button variant="outline" size="sm" className="h-8 border-[#27272a] bg-transparent text-[#a1a1aa] hover:text-white text-xs hover:border-indigo-500/50 hover:shadow-[0_0_15px_-5px_rgba(99,102,241,0.4)] transition-all duration-300">
                            24H <ChevronDown className="ml-2 h-3 w-3" />
                        </Button>
                    </motion.div>
                </div>
            </div>

            {/* Cards Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <MetricCard
                    title="Global Risk Index"
                    subtitle="GSCPI Analysis"
                    value="23.4"
                    change="+1.09%"
                    isPositive={true}
                    chartPath="M 0 30 Q 10 25 20 30 T 40 20 T 60 10 T 80 20 T 100 5 V 40 H 0 Z"
                    chartColor="#22c55e"
                    icon={<ShieldCheck className="h-5 w-5 text-green-500" />}
                />
                <MetricCard
                    title="Suez Canal"
                    subtitle="Route Status"
                    value="67.8"
                    change="-12.5%"
                    isPositive={false}
                    chartPath="M 0 10 Q 20 20 40 25 T 60 30 T 80 35 T 100 38 V 40 H 0 Z"
                    chartColor="#ef4444"
                    icon={<Ship className="h-5 w-5 text-red-400" />}
                />
                <MetricCard
                    title="Agent Efficiency"
                    subtitle="7 Agents Active"
                    value="94.2%"
                    change="+2.10%"
                    isPositive={true}
                    chartPath="M 0 30 Q 20 20 40 20 T 60 10 T 80 15 T 100 5 V 40 H 0 Z"
                    chartColor="#22c55e"
                    icon={<BrainCircuit className="h-5 w-5 text-indigo-400" />}
                />
            </div>
        </div>
    );
}
