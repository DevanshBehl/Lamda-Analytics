"use client";

import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { ArrowUpRight, ArrowDownRight, MoreHorizontal } from "lucide-react";

const marketData = [
    { id: 1, name: "Shanghai Port", symbol: "SHA", price: "92.4", change24h: "+5.24", change7d: "-2.1%", volume: "49.3M TEU", marketCap: "$2.05B", chartColor: "#ef4444" }, // High risk (Red)
    { id: 2, name: "Rotterdam", symbol: "RTM", price: "12.1", change24h: "+0.18", change7d: "+0.2%", volume: "35.8M TEU", marketCap: "$1.2B", chartColor: "#22c55e" }, // Low risk (Green)
    { id: 3, name: "Los Angeles", symbol: "LAX", price: "45.2", change24h: "+3.90", change7d: "+1.5%", volume: "21.7M TEU", marketCap: "$980M", chartColor: "#f59e0b" }, // Medium (Amber)
    { id: 4, name: "Singapore", symbol: "SIN", price: "24.8", change24h: "-1.44", change7d: "+0.9%", volume: "62.3M TEU", marketCap: "$3.1B", chartColor: "#22c55e" },
    { id: 5, name: "Hamburg", symbol: "HAM", price: "33.5", change24h: "+1.75", change7d: "+1.0%", volume: "22.4M TEU", marketCap: "$850M", chartColor: "#f59e0b" },
    { id: 6, name: "Dubai Jebel", symbol: "DXB", price: "18.2", change24h: "-4.02", change7d: "-2.2%", volume: "18.7M TEU", marketCap: "$1.8B", chartColor: "#22c55e" },
];

export function MarketOverview() {
    return (
        <div className="rounded-[2rem] bg-[#09090b] border border-white/5 p-6 overflow-hidden">
            <div className="flex items-center justify-between mb-6">
                <div>
                    <div className="flex items-center gap-2 mb-1">
                        <div className="h-2 w-2 rounded-full bg-green-500 animate-pulse"></div>
                        <span className="text-xs text-[#52525b] uppercase font-semibold tracking-wider">Live Updates</span>
                    </div>
                    <h3 className="text-xl font-bold text-white">Node Status Overview</h3>
                </div>
                <div className="flex items-center gap-2">
                    {["All", "Critical", "Safe", "Trends"].map((filter, i) => (
                        <Button
                            key={filter}
                            variant="ghost"
                            size="sm"
                            className={cn(
                                "rounded-full text-xs h-8 px-4",
                                i === 0 ? "bg-[#3f3f46] text-white" : "text-[#71717a] hover:text-white"
                            )}
                        >
                            {filter}
                        </Button>
                    ))}
                    <Button variant="ghost" size="sm" className="text-[#71717a] text-xs hover:text-white ml-2">
                        See all &gt;
                    </Button>
                </div>
            </div>

            <div className="overflow-x-auto">
                <table className="w-full">
                    <thead>
                        <tr className="text-xs text-[#52525b] border-b border-[#1f1f22]">
                            <th className="text-left py-4 pl-4 font-medium w-12">No</th>
                            <th className="text-left py-4 font-medium">Node Name</th>
                            <th className="text-right py-4 font-medium">Risk Score</th>
                            <th className="text-right py-4 font-medium">24h Change</th>
                            <th className="text-right py-4 font-medium">7d Trend</th>
                            <th className="text-right py-4 font-medium">Volume</th>
                            <th className="text-right py-4 font-medium">Est. Impact</th>
                            <th className="text-right py-4 pr-4 font-medium">Trend</th>
                        </tr>
                    </thead>
                    <tbody>
                        {marketData.map((node, i) => (
                            <tr key={node.id} className="group hover:bg-[#18181b]/50 transition-colors border-b border-[#1f1f22] last:border-0">
                                <td className="py-4 pl-4 text-xs text-[#71717a] font-mono">#{i + 1}</td>
                                <td className="py-4">
                                    <div className="flex items-center gap-3">
                                        <div className="h-8 w-8 rounded-full bg-[#18181b] flex items-center justify-center text-[10px] font-bold text-white border border-white/5">
                                            {node.symbol[0]}
                                        </div>
                                        <div>
                                            <div className="text-sm font-bold text-white leading-none">{node.name}</div>
                                            <div className="text-[10px] text-[#71717a] mt-1">{node.symbol} / USDT</div>
                                        </div>
                                    </div>
                                </td>
                                <td className="py-4 text-right text-sm font-mono text-white">{node.price}</td>
                                <td className="py-4 text-right">
                                    <div className={cn(
                                        "inline-flex items-center gap-1 text-xs font-bold px-2 py-1 rounded-md",
                                        node.change24h.startsWith("+") ? "bg-green-500/10 text-green-400" : "bg-red-500/10 text-red-400"
                                    )}>
                                        {node.change24h}%
                                    </div>
                                </td>
                                <td className="py-4 text-right text-xs font-mono text-white">{node.change7d}</td>
                                <td className="py-4 text-right text-xs font-medium text-[#a1a1aa]">{node.marketCap}</td>
                                <td className="py-4 text-right text-xs font-medium text-white">{node.volume}</td>
                                <td className="py-4 pr-4 text-right">
                                    <div className="h-8 w-24 ml-auto opacity-50">
                                        {/* Simulated Sparkline SVG */}
                                        <svg viewBox="0 0 100 30" width="100%" height="100%" preserveAspectRatio="none">
                                            <path
                                                d={`M0,15 Q10,${Math.random() * 20} 20,15 T40,15 T60,${node.change24h.startsWith("+") ? 5 : 25} T80,15 T100,15`}
                                                fill="none"
                                                stroke={node.chartColor}
                                                strokeWidth="2"
                                                vectorEffect="non-scaling-stroke"
                                            />
                                        </svg>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
