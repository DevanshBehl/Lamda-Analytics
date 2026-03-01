"use client";

import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { ArrowUpRight, ArrowDownRight, MoreHorizontal, Ship, Anchor, Container } from "lucide-react";
import { motion } from "framer-motion";

const supplyChainData = [
    { id: 1, name: "Shanghai Port", symbol: "SHA", region: "Asia Pacific", riskScore: "87.4", change24h: "+5.24", change7d: "-2.1%", throughput: "49.3M TEU", impact: "$2.05B", chartColor: "#ef4444", status: "Critical" },
    { id: 2, name: "Rotterdam Hub", symbol: "RTM", region: "Europe", riskScore: "23.1", change24h: "+0.18", change7d: "+0.2%", throughput: "35.8M TEU", impact: "$1.2B", chartColor: "#22c55e", status: "Stable" },
    { id: 3, name: "Los Angeles Port", symbol: "LAX", region: "North America", riskScore: "45.2", change24h: "+3.90", change7d: "+1.5%", throughput: "21.7M TEU", impact: "$980M", chartColor: "#f59e0b", status: "Elevated" },
    { id: 4, name: "Singapore Terminal", symbol: "SIN", region: "Asia Pacific", riskScore: "18.8", change24h: "-1.44", change7d: "+0.9%", throughput: "62.3M TEU", impact: "$3.1B", chartColor: "#22c55e", status: "Stable" },
    { id: 5, name: "Hamburg Port", symbol: "HAM", region: "Europe", riskScore: "33.5", change24h: "+1.75", change7d: "+1.0%", throughput: "22.4M TEU", impact: "$850M", chartColor: "#f59e0b", status: "Elevated" },
    { id: 6, name: "Jebel Ali Terminal", symbol: "DXB", region: "Middle East", riskScore: "52.2", change24h: "-4.02", change7d: "-2.2%", throughput: "18.7M TEU", impact: "$1.8B", chartColor: "#ef4444", status: "High" },
];

const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: {
            staggerChildren: 0.1
        }
    }
};

const rowVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: { opacity: 1, x: 0 }
};

export function MarketOverview() {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="rounded-[2rem] bg-[#09090b] border border-white/5 p-6 overflow-hidden relative group hover:shadow-[0_0_50px_-20px_rgba(255,255,255,0.12)] hover:border-white/10 transition-all duration-500"
        >
            {/* Shimmer overlay */}
            <div className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-1500 bg-gradient-to-r from-transparent via-white/[0.02] to-transparent pointer-events-none" />

            <div className="flex items-center justify-between mb-6">
                <div>
                    <div className="flex items-center gap-2 mb-1">
                        <motion.div
                            animate={{ scale: [1, 1.2, 1] }}
                            transition={{ repeat: Infinity, duration: 2 }}
                            className="h-2 w-2 rounded-full bg-green-500"
                        />
                        <span className="text-xs text-[#52525b] uppercase font-semibold tracking-wider">Live Monitoring</span>
                    </div>
                    <h3 className="text-xl font-bold text-white">Supply Chain Nodes</h3>
                </div>
                <div className="flex items-center gap-2">
                    {["All Nodes", "Critical", "Stable", "Trends"].map((filter, i) => (
                        <motion.div key={filter} whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                            <Button
                                variant="ghost"
                                size="sm"
                                className={cn(
                                    "rounded-full text-xs h-8 px-4 transition-all duration-300",
                                    i === 0
                                        ? "bg-[#3f3f46] text-white shadow-[0_0_15px_-5px_rgba(255,255,255,0.15)]"
                                        : "text-[#71717a] hover:text-white hover:bg-[#27272a]"
                                )}
                            >
                                {filter}
                            </Button>
                        </motion.div>
                    ))}
                    <motion.div whileHover={{ scale: 1.05 }}>
                        <Button variant="ghost" size="sm" className="text-[#71717a] text-xs hover:text-white ml-2 hover:translate-x-1 transition-all">
                            View all →
                        </Button>
                    </motion.div>
                </div>
            </div>

            <div className="overflow-x-auto">
                <motion.table
                    variants={containerVariants}
                    initial="hidden"
                    animate="visible"
                    className="w-full"
                >
                    <thead>
                        <tr className="text-xs text-[#52525b] border-b border-[#1f1f22]">
                            <th className="text-left py-4 pl-4 font-medium w-12">#</th>
                            <th className="text-left py-4 font-medium">Node</th>
                            <th className="text-right py-4 font-medium">Risk Score</th>
                            <th className="text-right py-4 font-medium">24h Δ</th>
                            <th className="text-right py-4 font-medium">7d Trend</th>
                            <th className="text-right py-4 font-medium">Throughput</th>
                            <th className="text-right py-4 font-medium">Est. Impact</th>
                            <th className="text-right py-4 pr-4 font-medium">Status</th>
                        </tr>
                    </thead>
                    <tbody>
                        {supplyChainData.map((node, i) => (
                            <motion.tr
                                key={node.id}
                                variants={rowVariants}
                                whileHover={{ backgroundColor: "rgba(24,24,27,0.5)", x: 5 }}
                                className="group/row cursor-pointer border-b border-[#1f1f22] last:border-0 transition-all duration-300"
                            >
                                <td className="py-4 pl-4 text-xs text-[#71717a] font-mono">#{i + 1}</td>
                                <td className="py-4">
                                    <div className="flex items-center gap-3">
                                        <motion.div
                                            whileHover={{ scale: 1.1, rotate: 5 }}
                                            className="h-8 w-8 rounded-full bg-[#18181b] flex items-center justify-center text-[10px] font-bold text-white border border-white/5 group-hover/row:shadow-[0_0_10px_-3px_rgba(255,255,255,0.2)] transition-all duration-300"
                                        >
                                            <Ship className="h-4 w-4" />
                                        </motion.div>
                                        <div>
                                            <div className="text-sm font-bold text-white leading-none group-hover/row:text-zinc-100 transition-colors">{node.name}</div>
                                            <div className="text-[10px] text-[#71717a] mt-1">{node.region}</div>
                                        </div>
                                    </div>
                                </td>
                                <td className="py-4 text-right">
                                    <span className={cn(
                                        "text-sm font-mono font-bold",
                                        parseFloat(node.riskScore) > 50 ? "text-red-400" : parseFloat(node.riskScore) > 30 ? "text-amber-400" : "text-green-400"
                                    )}>
                                        {node.riskScore}
                                    </span>
                                </td>
                                <td className="py-4 text-right">
                                    <motion.div
                                        whileHover={{ scale: 1.1 }}
                                        className={cn(
                                            "inline-flex items-center gap-1 text-xs font-bold px-2 py-1 rounded-md transition-all duration-300",
                                            node.change24h.startsWith("+") ? "bg-green-500/10 text-green-400 hover:bg-green-500/20" : "bg-red-500/10 text-red-400 hover:bg-red-500/20"
                                        )}
                                    >
                                        {node.change24h.startsWith("+") ? <ArrowUpRight className="h-3 w-3" /> : <ArrowDownRight className="h-3 w-3" />}
                                        {node.change24h}%
                                    </motion.div>
                                </td>
                                <td className="py-4 text-right text-xs font-mono text-white">{node.change7d}</td>
                                <td className="py-4 text-right text-xs font-medium text-[#a1a1aa]">{node.throughput}</td>
                                <td className="py-4 text-right text-xs font-medium text-white">{node.impact}</td>
                                <td className="py-4 pr-4 text-right">
                                    <motion.span
                                        whileHover={{ scale: 1.05 }}
                                        className={cn(
                                            "inline-flex items-center px-2 py-1 rounded-full text-[10px] font-bold transition-all duration-300",
                                            node.status === "Critical" && "bg-red-500/20 text-red-400 shadow-[0_0_10px_-3px_rgba(239,68,68,0.5)]",
                                            node.status === "High" && "bg-red-500/10 text-red-300",
                                            node.status === "Elevated" && "bg-amber-500/20 text-amber-400",
                                            node.status === "Stable" && "bg-green-500/20 text-green-400"
                                        )}
                                    >
                                        {node.status}
                                    </motion.span>
                                </td>
                            </motion.tr>
                        ))}
                    </tbody>
                </motion.table>
            </div>
        </motion.div>
    );
}
