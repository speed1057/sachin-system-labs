import type { ComponentType } from "react";

export type LabEventMap = {
	"traffic:increase": { amount: number; source: string };
	"system:incident": {
		severity: "low" | "medium" | "high";
		message: string;
		source: string;
	};
	"worker:scale": { delta: number; source: string };
};

export interface SystemMetrics {
	requestsPerSecond: number;
	workerCount: number;
	queueSize: number;
	latency: number;
	systemHealth: number;
	latencyPenalty: number;
}

export interface PlaygroundResult {
	latency: number;
	cost: number;
	failureRisk: number;
}

export interface RecoveryResult {
	status: "Recovered" | "Stabilized" | "Escalated";
	summary: string;
	confidence: number;
}

export interface ModuleRenderProps {
	route: string;
}

export interface SystemLabPlugin {
	id: string;
	name: string;
	route: string;
	component: ComponentType<ModuleRenderProps>;
	description: string;
	category?: "core" | "plugin";
	tags?: string[];
}
