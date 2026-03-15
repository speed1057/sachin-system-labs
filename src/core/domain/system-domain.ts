import type { SystemMetrics } from "@/src/shared/types";

export function clampValue(value: number, min: number, max: number) {
	return Math.min(Math.max(value, min), max);
}

export function deriveSystemHealth(
	metrics: Pick<
		SystemMetrics,
		"latency" | "queueSize" | "workerCount" | "requestsPerSecond"
	>,
) {
	const trafficPressure =
		metrics.requestsPerSecond / Math.max(metrics.workerCount * 85, 1);
	const queuePressure = metrics.queueSize / 14;
	const latencyPenalty = metrics.latency / 6;

	return clampValue(
		Math.round(100 - trafficPressure * 12 - queuePressure - latencyPenalty),
		8,
		100,
	);
}

export function deriveSystemStatusLabel(health: number) {
	if (health >= 80) return "Nominal";
	if (health >= 60) return "Watching";
	if (health >= 40) return "Degraded";
	return "Critical";
}
