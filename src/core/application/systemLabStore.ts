"use client";

import { create } from "zustand";

import {
	injectLatencyPenalty,
	processQueue,
	resetSystem,
	scaleWorkers,
	simulateTraffic,
} from "@/src/core/simulation-engine";
import { deriveSystemStatusLabel } from "@/src/core/domain/system-domain";
import type { SystemMetrics } from "@/src/shared/types";

interface SystemAlert {
	id: string;
	message: string;
	severity: "info" | "warning" | "critical";
}

interface SystemLabState {
	metrics: SystemMetrics;
	alerts: SystemAlert[];
	statusLabel: string;
	tick: () => void;
	runTrafficBurst: (amount?: number) => void;
	changeWorkers: (delta: number) => void;
	injectLatency: (amount?: number) => void;
	reset: () => void;
}

function deriveAlerts(metrics: SystemMetrics): SystemAlert[] {
	const alerts: SystemAlert[] = [];

	if (metrics.queueSize > 180) {
		alerts.push({
			id: "queue-backlog",
			message: "Queue backlog is increasing faster than workers can drain it.",
			severity: "warning",
		});
	}

	if (metrics.latency > 220) {
		alerts.push({
			id: "latency-rise",
			message: "Latency is rising into an SLO-threatening band.",
			severity: "critical",
		});
	}

	if (metrics.requestsPerSecond / Math.max(metrics.workerCount, 1) > 120) {
		alerts.push({
			id: "worker-cpu",
			message: "Worker saturation is high; CPU pressure is likely climbing.",
			severity: "warning",
		});
	}

	if (alerts.length === 0) {
		alerts.push({
			id: "stable",
			message:
				"System behavior is stable across traffic, queue, and worker pressure.",
			severity: "info",
		});
	}

	return alerts;
}

function snapshotFromMetrics(metrics: SystemMetrics) {
	return {
		metrics,
		alerts: deriveAlerts(metrics),
		statusLabel: deriveSystemStatusLabel(metrics.systemHealth),
	};
}

export const useSystemLabStore = create<SystemLabState>((set) => ({
	...snapshotFromMetrics(resetSystem()),
	tick: () =>
		set((state) => {
			const metrics = processQueue(state.metrics);
			return snapshotFromMetrics(metrics);
		}),
	runTrafficBurst: (amount = 160) =>
		set((state) => {
			const metrics = simulateTraffic(state.metrics, amount);
			return snapshotFromMetrics(metrics);
		}),
	changeWorkers: (delta) =>
		set((state) => {
			const metrics = scaleWorkers(state.metrics, delta);
			return snapshotFromMetrics(metrics);
		}),
	injectLatency: (amount = 18) =>
		set((state) => {
			const metrics = injectLatencyPenalty(state.metrics, amount);
			return snapshotFromMetrics(metrics);
		}),
	reset: () => set(() => snapshotFromMetrics(resetSystem())),
}));
