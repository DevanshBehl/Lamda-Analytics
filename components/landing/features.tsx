"use client";

import { BentoGrid, BentoGridItem } from "@/components/ui/bento-grid";
import {
    BarChart3,
    Newspaper,
    RefreshCw,
    Landmark,
    Radio,
    TrendingUp,
    CloudSun,
    Network,
    Zap,
    Shield,
} from "lucide-react";
import { cn } from "@/lib/utils";

const agentItems = [
    {
        title: "GSCPI Agent",
        description:
            "Monitors the Global Supply Chain Pressure Index from Federal Reserve data to identify systemic stress.",
        icon: <BarChart3 className="h-5 w-5 text-blue-500" />,
        className: "md:col-span-1",
    },
    {
        title: "News Sentiment",
        description:
            "Real-time analysis of global news feeds using NLP to detect emerging supply chain threats.",
        icon: <Newspaper className="h-5 w-5 text-purple-500" />,
        className: "md:col-span-1",
    },
    {
        title: "Data Normalizer",
        description:
            "Harmonizes heterogeneous data sources into a unified format for consistent analysis.",
        icon: <RefreshCw className="h-5 w-5 text-cyan-500" />,
        className: "md:col-span-1",
    },
    {
        title: "Political Stability",
        description:
            "Tracks geopolitical events, sanctions, and policy changes affecting trade routes.",
        icon: <Landmark className="h-5 w-5 text-amber-500" />,
        className: "md:col-span-1",
    },
    {
        title: "Ground Reporter",
        description:
            "Aggregates on-the-ground intelligence from local sources and port authorities.",
        icon: <Radio className="h-5 w-5 text-green-500" />,
        className: "md:col-span-1",
    },
    {
        title: "Trade & Regulations",
        description:
            "Monitors trade volumes, tariffs, and regulatory changes across jurisdictions.",
        icon: <TrendingUp className="h-5 w-5 text-rose-500" />,
        className: "md:col-span-1",
    },
    {
        title: "Weather Conditions",
        description:
            "Forecasts weather patterns that could impact shipping lanes and port operations.",
        icon: <CloudSun className="h-5 w-5 text-orange-500" />,
        className: "md:col-span-1",
    },
];

const architectureFeatures = [
    {
        title: "Temporal Graph Networks",
        description:
            "Our TGN architecture maintains dynamic node memories that evolve with each data update, capturing temporal dependencies across the supply chain network.",
        icon: <Network className="h-6 w-6 text-primary" />,
        className: "md:col-span-2 md:row-span-2",
        header: (
            <div className="flex h-full min-h-[200px] items-center justify-center rounded-lg bg-gradient-to-br from-primary/20 to-purple-500/20 p-6">
                <div className="relative">
                    {/* Animated network visualization */}
                    <div className="grid grid-cols-4 gap-4">
                        {Array.from({ length: 8 }).map((_, i) => (
                            <div
                                key={i}
                                className={cn(
                                    "h-3 w-3 rounded-full bg-primary/60",
                                    i % 3 === 0 && "animate-pulse"
                                )}
                                style={{ animationDelay: `${i * 0.2}s` }}
                            />
                        ))}
                    </div>
                    <svg className="absolute inset-0 h-full w-full opacity-30">
                        <line
                            x1="10%"
                            y1="20%"
                            x2="40%"
                            y2="50%"
                            stroke="currentColor"
                            strokeWidth="1"
                        />
                        <line
                            x1="40%"
                            y1="50%"
                            x2="90%"
                            y2="30%"
                            stroke="currentColor"
                            strokeWidth="1"
                        />
                        <line
                            x1="40%"
                            y1="50%"
                            x2="60%"
                            y2="80%"
                            stroke="currentColor"
                            strokeWidth="1"
                        />
                    </svg>
                </div>
            </div>
        ),
    },
    {
        title: "30-Minute Memory Updates",
        description:
            "Node memories are refreshed every 30 minutes with the latest data from all 7 agents.",
        icon: <Zap className="h-5 w-5 text-amber-500" />,
        className: "md:col-span-1",
    },
    {
        title: "Enterprise Security",
        description:
            "SOC 2 Type II compliant with end-to-end encryption for all data in transit and at rest.",
        icon: <Shield className="h-5 w-5 text-green-500" />,
        className: "md:col-span-1",
    },
];

function SkeletonHeader() {
    return (
        <div className="flex h-full min-h-[100px] w-full flex-1 rounded-xl bg-gradient-to-br from-neutral-200 to-neutral-100 dark:from-neutral-900 dark:to-neutral-800" />
    );
}

export function Features() {
    return (
        <section id="features" className="py-24">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                {/* Section Header */}
                <div className="max-w-3xl mx-auto text-center mb-16">
                    <h2 className="text-3xl sm:text-4xl font-bold mb-4">
                        7 Specialized AI Agents
                    </h2>
                    <p className="text-lg text-muted-foreground">
                        Each node in your supply chain is continuously monitored by our
                        fleet of AI agents, providing comprehensive risk intelligence.
                    </p>
                </div>

                {/* Agents Grid */}
                <BentoGrid className="mb-24">
                    {agentItems.map((item, i) => (
                        <BentoGridItem
                            key={i}
                            title={item.title}
                            description={item.description}
                            icon={item.icon}
                            className={item.className}
                            header={<SkeletonHeader />}
                        />
                    ))}
                </BentoGrid>

                {/* Architecture Section */}
                <div className="max-w-3xl mx-auto text-center mb-16">
                    <h2 className="text-3xl sm:text-4xl font-bold mb-4">
                        TGN Architecture
                    </h2>
                    <p className="text-lg text-muted-foreground">
                        Our Temporal Graph Network learns from the interconnected nature of
                        global supply chains, where disruptions propagate through
                        neighboring nodes.
                    </p>
                </div>

                <BentoGrid>
                    {architectureFeatures.map((item, i) => (
                        <BentoGridItem
                            key={i}
                            title={item.title}
                            description={item.description}
                            icon={item.icon}
                            className={item.className}
                            header={item.header || <SkeletonHeader />}
                        />
                    ))}
                </BentoGrid>
            </div>
        </section>
    );
}
