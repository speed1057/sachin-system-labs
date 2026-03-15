import {
	clampValue,
	deriveSystemHealth,
} from "@/src/core/domain/system-domain";
import type { SystemMetrics } from "@/src/shared/types";

const INITIAL_STATE: SystemMetrics = {
	requestsPerSecond: 420,
	workerCount: 8,
	queueSize: 22,
	latency: 38,
	systemHealth: 92,
	latencyPenalty: 0,
};

export function calculateLatency(state: SystemMetrics) {
	const trafficPerWorker =
		state.requestsPerSecond / Math.max(state.workerCount, 1);
	const queuePenalty = state.queueSize * 0.18;
	const baselineLatency =
		14 + trafficPerWorker * 0.34 + queuePenalty + state.latencyPenalty;

	return Math.round(clampValue(baselineLatency, 12, 1200));
}

function reconcileMetrics(state: SystemMetrics): SystemMetrics {
	const latency = calculateLatency(state);
	const systemHealth = deriveSystemHealth({
		latency,
		queueSize: state.queueSize,
		workerCount: state.workerCount,
		requestsPerSecond: state.requestsPerSecond,
	});

	return {
		...state,
		latency,
		systemHealth,
	};
}

export function resetSystem(): SystemMetrics {
	return { ...INITIAL_STATE };
}

export function simulateTraffic(
	state: SystemMetrics,
	amount = 160,
): SystemMetrics {
	const requestsPerSecond = clampValue(
		state.requestsPerSecond + amount,
		120,
		5200,
	);
	const queueGrowth = Math.round(amount / Math.max(state.workerCount * 1.5, 1));

	return reconcileMetrics({
		...state,
		requestsPerSecond,
		queueSize: clampValue(state.queueSize + queueGrowth, 0, 4000),
	});
}

export function processQueue(state: SystemMetrics): SystemMetrics {
	const throughput = state.workerCount * 20;
	const queueSize = clampValue(state.queueSize - throughput, 0, 4000);
	const requestsPerSecond = clampValue(
		Math.round(state.requestsPerSecond * 0.94),
		80,
		5200,
	);

	return reconcileMetrics({
		...state,
		queueSize,
		requestsPerSecond,
		latencyPenalty: clampValue(state.latencyPenalty - 3, 0, 500),
	});
}

export function scaleWorkers(
	state: SystemMetrics,
	delta: number,
): SystemMetrics {
	return reconcileMetrics({
		...state,
		workerCount: clampValue(state.workerCount + delta, 1, 60),
	});
}

export function injectLatencyPenalty(
	state: SystemMetrics,
	amount: number,
): SystemMetrics {
	return reconcileMetrics({
		...state,
		latencyPenalty: clampValue(state.latencyPenalty + amount, 0, 500),
	});
}
