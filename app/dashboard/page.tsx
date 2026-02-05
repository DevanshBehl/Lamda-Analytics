"use client";

import { DashboardHeader } from "@/components/dashboard/header";
import { LiveUpdates } from "@/components/dashboard/live-updates";
import { MarketOverview } from "@/components/dashboard/market-overview";
import { RightPanel } from "@/components/dashboard/right-panel";

export default function DashboardPage() {
    return (
        <div className="flex min-h-screen bg-black">
            {/* Center Content Area */}
            <div className="flex-1 p-8 mr-80 max-w-[1600px]">
                <DashboardHeader />
                <LiveUpdates />
                <MarketOverview />
            </div>

            {/* Right Fixed Panel */}
            <RightPanel />
        </div>
    );
}
