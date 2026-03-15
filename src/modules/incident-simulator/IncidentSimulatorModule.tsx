"use client";

import { ShieldAlert, Siren, Split, SquareStack } from "lucide-react";
import { useMemo, useState } from "react";

import { INCIDENT_ACTIONS } from "@/src/config/constants";
import { useSystemLabStore } from "@/src/core/application/systemLabStore";
import { eventBus } from "@/src/platform/event-bus/EventBus";
import {
	Button,
	Card,
	DashboardLayout,
	Panel,
} from "@/src/shared/design-system";
import type { ModuleRenderProps, RecoveryResult } from "@/src/shared/types";

const actionCopy: Record<
	(typeof INCIDENT_ACTIONS)[number],
	{ title: string; detail: string }
> = {
	scaleWorkers: {
		title: "Scale Workers",
		detail: "Adds more consumers to drain the backlog and recover throughput.",
	},
	addCache: {
		title: "Add Cache",
		detail:
			"Reduces read pressure and cuts hot-path latency for common requests.",
	},
	splitQueue: {
		title: "Split Queue",
		detail:
			"Partitions workload to isolate heavy consumers and reduce head-of-line blocking.",
	},
	restartService: {
		title: "Restart Service",
		detail:
			"Useful for stuck consumers, but risky if stateful work is in-flight.",
	},
};

function resolveIncident(
	action: (typeof INCIDENT_ACTIONS)[number],
	queueSize: number,
	latency: number,
): RecoveryResult {
	const pressureScore = queueSize * 0.24 + latency * 0.36;

	if (action === "scaleWorkers") {
		return {
			status: pressureScore > 90 ? "Recovered" : "Stabilized",
			summary:
				"Extra workers absorbed queue pressure and improved end-to-end throughput.",
			confidence: Math.min(96, Math.round(62 + pressureScore * 0.22)),
		};
	}

	if (action === "addCache") {
		return {
			status: latency > 180 ? "Recovered" : "Stabilized",
			summary:
				"Caching trimmed repeated reads and lowered p95 latency on the busiest routes.",
			confidence: Math.min(92, Math.round(58 + latency * 0.14)),
		};
	}

	if (action === "splitQueue") {
		return {
			status: queueSize > 160 ? "Recovered" : "Stabilized",
			summary:
				"Queue partitioning isolated noisy workloads and reduced consumer starvation.",
			confidence: Math.min(94, Math.round(56 + queueSize * 0.18)),
		};
	}

	return {
		status: pressureScore > 110 ? "Escalated" : "Stabilized",
		summary:
			"Restart cleared a transient issue, but without systemic mitigation the incident may recur.",
		confidence: Math.min(88, Math.round(40 + pressureScore * 0.12)),
	};
}

export function IncidentSimulatorModule({ route }: ModuleRenderProps) {
	const alerts = useSystemLabStore((state) => state.alerts);
	const metrics = useSystemLabStore((state) => state.metrics);
	const [selectedAction, setSelectedAction] = useState<
		(typeof INCIDENT_ACTIONS)[number] | null
	>(null);
	const [result, setResult] = useState<RecoveryResult | null>(null);

	const alertFeed = useMemo(
		() =>
			[
				"Queue backlog increasing",
				"Worker CPU high",
				"Latency rising",
				...alerts.map((alert) => alert.message),
			].slice(0, 5),
		[alerts],
	);

	const handleAction = (action: (typeof INCIDENT_ACTIONS)[number]) => {
		setSelectedAction(action);

		if (action === "scaleWorkers") {
			eventBus.publish("worker:scale", {
				delta: 3,
				source: "incident-simulator",
			});
		}

		if (action === "addCache") {
			eventBus.publish("system:incident", {
				severity: "low",
				message: "Caching tier enabled to soften database load.",
				source: "incident-simulator",
			});
		}

		if (action === "splitQueue") {
			eventBus.publish("worker:scale", {
				delta: 1,
				source: "incident-simulator",
			});
		}

		if (action === "restartService") {
			eventBus.publish("system:incident", {
				severity: "medium",
				message:
					"Consumer restart introduced temporary churn across the service tier.",
				source: "incident-simulator",
			});
		}

		setResult(resolveIncident(action, metrics.queueSize, metrics.latency));
	};

	return (
		<div data-module-route={route}>
			<DashboardLayout
				title="Incident Simulator"
				description="Practice incident response on top of the same shared system model used by the monitoring experience.">
				<div className="grid gap-4 xl:grid-cols-[0.9fr_1.1fr]">
					<Panel>
						<div className="flex items-center gap-3">
							<div className="rounded-2xl border border-alert/20 bg-alert/10 p-3 text-alert">
								<Siren size={20} />
							</div>
							<div>
								<p className="text-xs uppercase tracking-[0.26em] text-muted">
									Active alerts
								</p>
								<h2 className="text-2xl font-semibold">Incident feed</h2>
							</div>
						</div>
						<div className="mt-5 space-y-3">
							{alertFeed.map((alert) => (
								<div
									key={alert}
									className="rounded-2xl border border-alert/15 bg-alert/10 px-4 py-3 text-sm text-alert">
									{alert}
								</div>
							))}
						</div>
					</Panel>

					<Panel>
						<div className="flex items-center gap-3">
							<div className="rounded-2xl border border-primary/20 bg-primary/10 p-3 text-primary">
								<ShieldAlert size={20} />
							</div>
							<div>
								<p className="text-xs uppercase tracking-[0.26em] text-muted">
									Response actions
								</p>
								<h2 className="text-2xl font-semibold">Recovery playbook</h2>
							</div>
						</div>
						<div className="mt-5 grid gap-3 md:grid-cols-2">
							{INCIDENT_ACTIONS.map((action) => (
								<Card key={action} className="border-white/10 bg-white/5">
									<h3 className="text-lg font-semibold text-ink">
										{actionCopy[action].title}
									</h3>
									<p className="mt-2 text-sm text-muted">
										{actionCopy[action].detail}
									</p>
									<Button
										className="mt-4"
										variant={selectedAction === action ? "secondary" : "ghost"}
										onClick={() => handleAction(action)}>
										Run action
									</Button>
								</Card>
							))}
						</div>
					</Panel>
				</div>

				<div className="grid gap-4 lg:grid-cols-[1fr_0.9fr]">
					<Card>
						<p className="text-xs uppercase tracking-[0.24em] text-secondary">
							Environment state
						</p>
						<div className="mt-5 grid gap-3 sm:grid-cols-3 text-sm text-muted">
							<div className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3">
								<p>Queue size</p>
								<p className="mt-2 font-mono text-xl text-ink">
									{metrics.queueSize}
								</p>
							</div>
							<div className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3">
								<p>Latency</p>
								<p className="mt-2 font-mono text-xl text-ink">
									{metrics.latency} ms
								</p>
							</div>
							<div className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3">
								<p>Workers</p>
								<p className="mt-2 font-mono text-xl text-ink">
									{metrics.workerCount}
								</p>
							</div>
						</div>
					</Card>

					<Card>
						<div className="flex items-center gap-3">
							<div className="rounded-2xl border border-secondary/20 bg-secondary/10 p-3 text-secondary">
								{selectedAction === "splitQueue" ? (
									<Split size={20} />
								) : selectedAction === "restartService" ? (
									<SquareStack size={20} />
								) : (
									<ShieldAlert size={20} />
								)}
							</div>
							<div>
								<p className="text-xs uppercase tracking-[0.24em] text-muted">
									Recovery result
								</p>
								<h2 className="text-2xl font-semibold text-ink">
									{result?.status ?? "Awaiting action"}
								</h2>
							</div>
						</div>
						<p className="mt-4 text-sm text-muted">
							{result?.summary ??
								"Choose an incident response to evaluate how the simulated platform reacts under pressure."}
						</p>
						<p className="mt-4 text-sm text-ink">
							Confidence:{" "}
							<span className="font-mono">{result?.confidence ?? 0}%</span>
						</p>
					</Card>
				</div>
			</DashboardLayout>
		</div>
	);
}
