"use client";

import { cn } from "@/lib/utils";
import { MoreVertical, ArrowUpRight, ArrowDownRight } from "lucide-react";
import { motion } from "framer-motion";

interface MetricCardProps {
    title: string;
    subtitle: string;
    value: string;
    change: string;
    isPositive: boolean;
    chartPath: string; // SVG Path data
    chartColor: string; // Hex color
    icon: React.ReactNode;
}

export function MetricCard({
    title,
    subtitle,
    value,
    change,
    isPositive,
    chartPath,
    chartColor,
    icon,
}: MetricCardProps) {
    return (
        <motion.div
            whileHover={{ y: -5, scale: 1.02 }}
            transition={{ type: "spring", stiffness: 300, damping: 20 }}
            className="relative overflow-hidden rounded-[2rem] bg-[#09090b] border border-white/5 p-6 h-64 flex flex-col justify-between group cursor-pointer hover:shadow-[0_0_40px_-10px_rgba(99,102,241,0.3)] hover:border-indigo-500/20 transition-all duration-500"
        >
            {/* Glow Effect */}
            <div
                className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-white/5 to-transparent rounded-full blur-2xl -mr-10 -mt-10 pointer-events-none group-hover:from-indigo-500/20 group-hover:w-40 group-hover:h-40 transition-all duration-500"
            />

            {/* Shimmer Effect */}
            <div className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 bg-gradient-to-r from-transparent via-white/5 to-transparent pointer-events-none" />

            {/* Header */}
            <div className="flex justify-between items-start z-10">
                <div className="flex items-center gap-3">
                    <motion.div
                        whileHover={{ rotate: 10 }}
                        className="h-10 w-10 rounded-full bg-[#18181b] border border-white/5 flex items-center justify-center group-hover:shadow-[0_0_15px_-3px_rgba(99,102,241,0.4)] transition-all duration-300"
                    >
                        {icon}
                    </motion.div>
                    <div>
                        <div className="text-xs text-muted-foreground font-medium uppercase tracking-wider">{subtitle}</div>
                        <div className="text-sm font-bold text-white">{title}</div>
                    </div>
                </div>
                <motion.button
                    whileHover={{ scale: 1.1, rotate: 90 }}
                    whileTap={{ scale: 0.9 }}
                    className="text-muted-foreground hover:text-white transition-colors"
                >
                    <MoreVertical className="h-5 w-5" />
                </motion.button>
            </div>

            {/* Main Value */}
            <div className="z-10 mt-4">
                <div className="text-xs text-muted-foreground mb-1">Risk Score</div>
                <motion.div
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="text-3xl font-extrabold tracking-tight text-white"
                >
                    {value}
                </motion.div>
                <motion.div
                    whileHover={{ scale: 1.05 }}
                    className={cn(
                        "inline-flex items-center gap-1 mt-2 px-2 py-1 rounded-full text-xs font-bold w-fit cursor-pointer",
                        isPositive ? "bg-green-500/10 text-green-400 hover:bg-green-500/20" : "bg-red-500/10 text-red-400 hover:bg-red-500/20",
                        "transition-all duration-300"
                    )}
                >
                    {isPositive ? <ArrowUpRight className="h-3 w-3" /> : <ArrowDownRight className="h-3 w-3" />}
                    {change}
                </motion.div>
            </div>

            {/* Chart */}
            <div className="absolute bottom-0 left-0 right-0 h-24 z-0 opacity-50 group-hover:opacity-100 transition-opacity duration-500">
                <svg
                    viewBox="0 0 100 40"
                    className="w-full h-full"
                    preserveAspectRatio="none"
                >
                    <defs>
                        <linearGradient id={`gradient-${title}`} x1="0" y1="0" x2="0" y2="1">
                            <stop offset="0%" stopColor={chartColor} stopOpacity="0.5" />
                            <stop offset="100%" stopColor={chartColor} stopOpacity="0" />
                        </linearGradient>
                    </defs>
                    <motion.path
                        initial={{ pathLength: 0 }}
                        animate={{ pathLength: 1 }}
                        transition={{ duration: 2, ease: "easeInOut" }}
                        d={chartPath}
                        fill={`url(#gradient-${title})`}
                        stroke="none"
                    />
                    <motion.path
                        initial={{ pathLength: 0 }}
                        animate={{ pathLength: 1 }}
                        transition={{ duration: 2, ease: "easeInOut" }}
                        d={chartPath.replace("V 40 H 0 Z", "")}
                        fill="none"
                        stroke={chartColor}
                        strokeWidth="2"
                        vectorEffect="non-scaling-stroke"
                        className="drop-shadow-[0_0_8px_currentColor]"
                    />
                </svg>
            </div>
        </motion.div>
    );
}
