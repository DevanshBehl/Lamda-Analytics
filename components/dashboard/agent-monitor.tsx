"use client";

import { useState, useEffect } from "react";
import { cn } from "@/lib/utils";
import { agents, getStatusColor } from "@/lib/data";
import { ChevronRight, ChevronLeft, RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { motion, AnimatePresence } from "framer-motion";

export function AgentMonitor() {
    const [isOpen, setIsOpen] = useState(true);
    const [agentsList, setAgentsList] = useState(agents);

    // Simulate live updates
    useEffect(() => {
        const interval = setInterval(() => {
            setAgentsList((prev) =>
                prev.map((agent) => ({
                    ...agent,
                    status: Math.random() > 0.8 ? "processing" : "online",
                    lastUpdate: "Just now",
                }))
            );
        }, 5000);
        return () => clearInterval(interval);
    }, []);

    return (
        <div
            className={cn(
                "fixed right-0 top-16 bottom-0 z-30 transition-all duration-300 border-l border-border bg-card/80 backdrop-blur-xl flex flex-col",
                isOpen ? "w-80" : "w-12"
            )}
        >
            {/* Header */}
            <div className="h-14 flex items-center justify-between px-4 border-b border-border/50 bg-secondary/20">
                {isOpen && (
                    <div className="flex items-center gap-2">
                        <span className="text-sm font-semibold">Agent Monitor</span>
                        <Badge variant="outline" className="text-[10px] h-5 px-1.5">
                            Live
                        </Badge>
                    </div>
                )}
                <Button
                    variant="ghost"
                    size="icon"
                    className="h-8 w-8 ml-auto"
                    onClick={() => setIsOpen(!isOpen)}
                >
                    {isOpen ? (
                        <ChevronRight className="h-4 w-4" />
                    ) : (
                        <ChevronLeft className="h-4 w-4" />
                    )}
                </Button>
            </div>

            {/* Content */}
            <div className="flex-1 overflow-y-auto custom-scrollbar">
                {isOpen ? (
                    <div className="p-4 space-y-3">
                        <AnimatePresence>
                            {agentsList.map((agent) => (
                                <motion.div
                                    key={agent.id}
                                    layout
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    className="group"
                                >
                                    <Card className="p-3 border-border/50 bg-secondary/10 hover:bg-secondary/30 transition-colors">
                                        <div className="flex items-start justify-between mb-2">
                                            <div className="flex items-center gap-2">
                                                <div
                                                    className={cn(
                                                        "h-2 w-2 rounded-full",
                                                        getStatusColor(agent.status),
                                                        agent.status === "processing" && "animate-pulse"
                                                    )}
                                                />
                                                <span className="text-sm font-medium">
                                                    {agent.shortName}
                                                </span>
                                            </div>
                                            <span className="text-[10px] text-muted-foreground">
                                                {agent.lastUpdate}
                                            </span>
                                        </div>
                                        <p className="text-xs text-muted-foreground mb-3 line-clamp-1">
                                            {agent.description}
                                        </p>
                                        {/* Tiny visualizer */}
                                        <div className="flex items-end gap-1 h-6 mt-1">
                                            {Array.from({ length: 12 }).map((_, i) => (
                                                <div
                                                    key={i}
                                                    className="w-1 bg-primary/20 rounded-t-sm transition-all duration-500"
                                                    style={{
                                                        height: `${Math.random() * 100}%`,
                                                        backgroundColor:
                                                            Math.random() > 0.7
                                                                ? "var(--primary)"
                                                                : undefined,
                                                    }}
                                                />
                                            ))}
                                        </div>
                                    </Card>
                                </motion.div>
                            ))}
                        </AnimatePresence>
                    </div>
                ) : (
                    <div className="flex flex-col items-center gap-4 py-4">
                        {agentsList.map((agent) => (
                            <div
                                key={agent.id}
                                className={cn(
                                    "h-2 w-2 rounded-full",
                                    getStatusColor(agent.status)
                                )}
                                title={agent.name}
                            />
                        ))}
                    </div>
                )}
            </div>

            {/* Footer */}
            {isOpen && (
                <div className="p-4 border-t border-border/50 bg-secondary/10">
                    <div className="flex items-center justify-between text-xs text-muted-foreground">
                        <span className="flex items-center gap-1">
                            <RefreshCw className="h-3 w-3 animate-spin" />
                            Syncing...
                        </span>
                        <span>TGN v2.4.1</span>
                    </div>
                </div>
            )}
        </div>
    );
}
