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
            whileHover={{ y: -5 }}
            className="relative overflow-hidden rounded-[2rem] bg-[#09090b] border border-white/5 p-6 h-64 flex flex-col justify-between group"
        >
            {/* Glow Effect */}
            <div
                className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-white/5 to-transparent rounded-full blur-2xl -mr-10 -mt-10 pointer-events-none group-hover:from-white/10 transition-colors"
            />

            {/* Header */}
            <div className="flex justify-between items-start z-10">
                <div className="flex items-center gap-3">
                    <div className="h-10 w-10 rounded-full bg-[#18181b] border border-white/5 flex items-center justify-center">
                        {icon}
                    </div>
                    <div>
                        <div className="text-xs text-muted-foreground font-medium uppercase tracking-wider">{subtitle}</div>
                        <div className="text-sm font-bold text-white">{title}</div>
                    </div>
                </div>
                <button className="text-muted-foreground hover:text-white transition-colors">
                    <MoreVertical className="h-5 w-5" />
                </button>
            </div>

            {/* Main Value */}
            <div className="z-10 mt-4">
                <div className="text-xs text-muted-foreground mb-1">Current Score</div>
                <div className="text-3xl font-extrabold tracking-tight text-white">{value}</div>
                <div className={cn(
                    "inline-flex items-center gap-1 mt-2 px-2 py-1 rounded-full text-xs font-bold w-fit",
                    isPositive ? "bg-green-500/10 text-green-400" : "bg-red-500/10 text-red-400"
                )}>
                    {isPositive ? <ArrowUpRight className="h-3 w-3" /> : <ArrowDownRight className="h-3 w-3" />}
                    {change}
                </div>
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
                    <path
                        d={chartPath}
                        fill={`url(#gradient-${title})`}
                        stroke="none"
                    />
                    <path
                        d={chartPath.replace("V 40 H 0 Z", "")} // Simplified line extraction (assuming path closes at bottom)
                        fill="none"
                        stroke={chartColor}
                        strokeWidth="2"
                        vectorEffect="non-scaling-stroke"
                    />
                </svg>
            </div>
        </motion.div>
    );
}
