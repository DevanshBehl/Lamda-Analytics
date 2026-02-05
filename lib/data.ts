// Mock data for Lamda Analytics
// Supply Chain Risk Management platform with TGN and 7 AI Agents

export interface Agent {
    id: string;
    name: string;
    shortName: string;
    description: string;
    status: "online" | "processing" | "error" | "idle";
    lastUpdate: string;
    icon: string;
}

export interface CityNode {
    id: string;
    name: string;
    country: string;
    coordinates: { lat: number; lng: number };
    riskScore: number;
    agentScores: {
        gscpi: number;
        newsSentiment: number;
        normalizer: number;
        politicalStability: number;
        reporter: number;
        tradeVolume: number;
        weather: number;
    };
    lastUpdate: string;
}

export interface Route {
    id: string;
    name: string;
    startCity: string;
    endCity: string;
    nodes: string[];
    safetyScore: number;
    estimatedTime: string;
    riskFactors: string[];
}

export const agents: Agent[] = [
    {
        id: "gscpi",
        name: "Global Supply Chain Pressure Index",
        shortName: "GSCPI",
        description: "Monitors global supply chain pressure using Fed data",
        status: "online",
        lastUpdate: "2 min ago",
        icon: "BarChart3",
    },
    {
        id: "news-sentiment",
        name: "News Sentiment Analyzer",
        shortName: "News",
        description: "Real-time news analysis and sentiment scoring",
        status: "processing",
        lastUpdate: "30 sec ago",
        icon: "Newspaper",
    },
    {
        id: "normalizer",
        name: "Data Normalizer",
        shortName: "Norm",
        description: "Harmonizes data from multiple sources",
        status: "online",
        lastUpdate: "1 min ago",
        icon: "RefreshCw",
    },
    {
        id: "political-stability",
        name: "Political Stability Monitor",
        shortName: "Political",
        description: "Tracks political risk and stability indices",
        status: "online",
        lastUpdate: "5 min ago",
        icon: "Landmark",
    },
    {
        id: "reporter",
        name: "Ground Reporter",
        shortName: "Reporter",
        description: "Aggregates local ground reports and intelligence",
        status: "idle",
        lastUpdate: "10 min ago",
        icon: "Radio",
    },
    {
        id: "trade-volume",
        name: "Trade & Regulations",
        shortName: "Trade",
        description: "Monitors trade volumes and regulatory changes",
        status: "online",
        lastUpdate: "3 min ago",
        icon: "TrendingUp",
    },
    {
        id: "weather",
        name: "Weather Conditions",
        shortName: "Weather",
        description: "Tracks weather patterns affecting logistics",
        status: "online",
        lastUpdate: "1 min ago",
        icon: "CloudSun",
    },
];

export const cityNodes: CityNode[] = [
    {
        id: "shanghai",
        name: "Shanghai",
        country: "China",
        coordinates: { lat: 31.2304, lng: 121.4737 },
        riskScore: 35,
        agentScores: {
            gscpi: 42,
            newsSentiment: 38,
            normalizer: 95,
            politicalStability: 28,
            reporter: 45,
            tradeVolume: 22,
            weather: 30,
        },
        lastUpdate: "2 min ago",
    },
    {
        id: "singapore",
        name: "Singapore",
        country: "Singapore",
        coordinates: { lat: 1.3521, lng: 103.8198 },
        riskScore: 18,
        agentScores: {
            gscpi: 15,
            newsSentiment: 12,
            normalizer: 98,
            politicalStability: 8,
            reporter: 20,
            tradeVolume: 18,
            weather: 25,
        },
        lastUpdate: "1 min ago",
    },
    {
        id: "rotterdam",
        name: "Rotterdam",
        country: "Netherlands",
        coordinates: { lat: 51.9244, lng: 4.4777 },
        riskScore: 22,
        agentScores: {
            gscpi: 28,
            newsSentiment: 18,
            normalizer: 96,
            politicalStability: 12,
            reporter: 25,
            tradeVolume: 20,
            weather: 35,
        },
        lastUpdate: "3 min ago",
    },
    {
        id: "los-angeles",
        name: "Los Angeles",
        country: "USA",
        coordinates: { lat: 34.0522, lng: -118.2437 },
        riskScore: 45,
        agentScores: {
            gscpi: 55,
            newsSentiment: 42,
            normalizer: 94,
            politicalStability: 35,
            reporter: 48,
            tradeVolume: 38,
            weather: 28,
        },
        lastUpdate: "2 min ago",
    },
    {
        id: "dubai",
        name: "Dubai",
        country: "UAE",
        coordinates: { lat: 25.2048, lng: 55.2708 },
        riskScore: 28,
        agentScores: {
            gscpi: 32,
            newsSentiment: 25,
            normalizer: 97,
            politicalStability: 22,
            reporter: 30,
            tradeVolume: 28,
            weather: 42,
        },
        lastUpdate: "1 min ago",
    },
    {
        id: "mumbai",
        name: "Mumbai",
        country: "India",
        coordinates: { lat: 19.076, lng: 72.8777 },
        riskScore: 52,
        agentScores: {
            gscpi: 48,
            newsSentiment: 55,
            normalizer: 92,
            politicalStability: 45,
            reporter: 58,
            tradeVolume: 42,
            weather: 62,
        },
        lastUpdate: "4 min ago",
    },
    {
        id: "tokyo",
        name: "Tokyo",
        country: "Japan",
        coordinates: { lat: 35.6762, lng: 139.6503 },
        riskScore: 25,
        agentScores: {
            gscpi: 30,
            newsSentiment: 22,
            normalizer: 98,
            politicalStability: 15,
            reporter: 28,
            tradeVolume: 25,
            weather: 32,
        },
        lastUpdate: "2 min ago",
    },
    {
        id: "hamburg",
        name: "Hamburg",
        country: "Germany",
        coordinates: { lat: 53.5511, lng: 9.9937 },
        riskScore: 20,
        agentScores: {
            gscpi: 22,
            newsSentiment: 18,
            normalizer: 97,
            politicalStability: 10,
            reporter: 22,
            tradeVolume: 18,
            weather: 30,
        },
        lastUpdate: "3 min ago",
    },
];

export const routes: Route[] = [
    {
        id: "route-1",
        name: "Asia-Pacific Express",
        startCity: "Shanghai",
        endCity: "Los Angeles",
        nodes: ["shanghai", "tokyo", "los-angeles"],
        safetyScore: 72,
        estimatedTime: "14-16 days",
        riskFactors: ["Port congestion at LA", "Moderate GSCPI pressure"],
    },
    {
        id: "route-2",
        name: "Trans-Suez Route",
        startCity: "Shanghai",
        endCity: "Rotterdam",
        nodes: ["shanghai", "singapore", "dubai", "rotterdam"],
        safetyScore: 85,
        estimatedTime: "28-32 days",
        riskFactors: ["Weather in Indian Ocean during monsoon"],
    },
    {
        id: "route-3",
        name: "Europe-Asia Direct",
        startCity: "Hamburg",
        endCity: "Tokyo",
        nodes: ["hamburg", "rotterdam", "dubai", "singapore", "tokyo"],
        safetyScore: 78,
        estimatedTime: "35-40 days",
        riskFactors: ["Multiple transshipment points"],
    },
];

export const dashboardStats = {
    aiJobsRunning: 847,
    aiJobsChange: 12.5,
    systemHealth: 98.7,
    systemHealthChange: 0.3,
    activeDeployments: 24,
    deploymentsChange: -2,
    monitoredNodes: cityNodes.length,
    nodesChange: 1,
};

export const recentActivity = [
    {
        id: 1,
        type: "alert",
        message: "High risk detected on Mumbai-Singapore route",
        timestamp: "5 min ago",
        severity: "critical",
    },
    {
        id: 2,
        type: "update",
        message: "GSCPI Agent completed data refresh",
        timestamp: "12 min ago",
        severity: "info",
    },
    {
        id: 3,
        type: "success",
        message: "Route optimization completed for Asia-Pacific",
        timestamp: "25 min ago",
        severity: "success",
    },
    {
        id: 4,
        type: "warning",
        message: "Weather conditions changing in Rotterdam",
        timestamp: "32 min ago",
        severity: "warning",
    },
];

// Utility function to get risk color based on score
export function getRiskColor(score: number): string {
    if (score < 30) return "text-green-500";
    if (score < 70) return "text-amber-500";
    return "text-red-500";
}

export function getRiskBgColor(score: number): string {
    if (score < 30) return "bg-green-500";
    if (score < 70) return "bg-amber-500";
    return "bg-red-500";
}

export function getRiskLabel(score: number): string {
    if (score < 30) return "Safe";
    if (score < 70) return "Caution";
    return "Critical";
}

export function getStatusColor(status: Agent["status"]): string {
    switch (status) {
        case "online":
            return "bg-green-500";
        case "processing":
            return "bg-blue-500";
        case "error":
            return "bg-red-500";
        case "idle":
            return "bg-zinc-500";
        default:
            return "bg-zinc-500";
    }
}
