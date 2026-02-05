"use client";

import { routes, getRiskColor, getRiskLabel } from "@/lib/data";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArrowRight, Clock, AlertTriangle } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { Button } from "@/components/ui/button";

export function RouteRecommendations() {
    const [minimized, setMinimized] = useState(false);

    return (
        <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className={`absolute bottom-6 left-1/2 -translate-x-1/2 z-20 w-full max-w-2xl px-4 transition-all duration-300 ${minimized ? "translate-y-[calc(100%-3rem)]" : ""}`}
        >
            <Card className="glass border-border/50 shadow-2xl overflow-hidden">
                <div
                    className="p-3 border-b border-border/50 flex items-center justify-between cursor-pointer bg-secondary/30"
                    onClick={() => setMinimized(!minimized)}
                >
                    <div className="flex items-center gap-2">
                        <span className="h-2 w-2 rounded-full bg-green-500 animate-pulse" />
                        <span className="text-sm font-semibold">
                            Top Route Recommendations
                        </span>
                    </div>
                    <span className="text-xs text-muted-foreground mr-2">
                        {minimized ? "Click to expand" : "Click to minimize"}
                    </span>
                </div>

                <div className="p-4 grid gap-3 max-h-64 overflow-y-auto">
                    {routes.map((route, i) => (
                        <div
                            key={route.id}
                            className="group p-3 rounded-lg border border-border/50 bg-secondary/10 hover:bg-secondary/30 transition-colors cursor-pointer"
                        >
                            <div className="flex items-center justify-between mb-2">
                                <div className="flex items-center gap-2 text-sm font-medium">
                                    <span>{route.startCity}</span>
                                    <ArrowRight className="h-3 w-3 text-muted-foreground" />
                                    <span>{route.endCity}</span>
                                </div>
                                <Badge
                                    variant="outline"
                                    className={`${getRiskColor(100 - route.safetyScore)} border-current bg-transparent`}
                                >
                                    Score: {route.safetyScore}/100
                                </Badge>
                            </div>

                            <div className="flex items-center gap-4 text-xs text-muted-foreground">
                                <div className="flex items-center gap-1">
                                    <Clock className="h-3 w-3" />
                                    {route.estimatedTime}
                                </div>
                                {route.riskFactors.length > 0 && (
                                    <div className="flex items-center gap-1 text-amber-500">
                                        <AlertTriangle className="h-3 w-3" />
                                        {route.riskFactors[0]}
                                    </div>
                                )}
                            </div>
                        </div>
                    ))}
                </div>
            </Card>
        </motion.div>
    );
}
