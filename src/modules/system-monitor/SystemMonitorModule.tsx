"use client";

import { Activity, Gauge, ShieldCheck, Waves, Zap } from "lucide-react";
import { useCallback, useState } from "react";

import { eventBus } from "@/src/platform/event-bus/EventBus";
import {
	DashboardLayout,
	Button,
	MetricPanel,
	Panel,
	Card,
} from "@/src/shared/design-system";
import { useEventSubscription } from "@/src/shared/hooks/useEventSubscription";
import { useSystemLabStore } from "@/src/core/application/systemLabStore";
import type { ModuleRenderProps } from "@/src/shared/types";

interface EventLogEntry {
	id: string;
	label: string;
	tone: "primary" | "secondary" | "alert";
}

export function SystemMonitorModule({ route }: ModuleRenderProps) {
	const metrics = useSystemLabStore((state) => state.metrics);
	const alerts = useSystemLabStore((state) => state.alerts);
	const statusLabel = useSystemLabStore((state) => state.statusLabel);
	const reset = useSystemLabStore((state) => state.reset);
	const [eventLog, setEventLog] = useState<EventLogEntry[]>([
		{
			id: `${route}-boot`,
			label: "System monitor attached to platform event bus.",
			tone: "secondary",
		},
	]);

	const pushLog = useCallback((entry: EventLogEntry) => {
		setEventLog((current) => [entry, ...current].slice(0, 6));
	}, []);

	useEventSubscription(
		"traffic:increase",
		useCallback(
			({ amount, source }) => {
				pushLog({
					id: `${source}-${amount}-${Date.now()}`,
					label: `${source} published a traffic burst of +${amount} RPS.`,
					tone: "primary",
				});
			},
			[pushLog],
		),
	);

	useEventSubscription(
		"system:incident",
		useCallback(
			({ severity, message, source }) => {
				pushLog({
					id: `${source}-${severity}-${Date.now()}`,
					label: `${source} raised a ${severity} incident: ${message}`,
					tone: "alert",
				});
			},
			[pushLog],
		),
	);

	useEventSubscription(
		"worker:scale",
		useCallback(
			({ delta, source }) => {
				pushLog({
					id: `${source}-${delta}-${Date.now()}`,
					label: `${source} requested worker scaling by ${delta > 0 ? "+" : ""}${delta}.`,
					tone: "secondary",
				});
			},
			[pushLog],
		),
	);

	return (
		<DashboardLayout
			title="System Monitor"
			description="Observe a live distributed system model with event-driven updates, queue processing, worker scaling, and latency pressure."
			actions={
				<>
					<Button
						onClick={() =>
							eventBus.publish("traffic:increase", {
								amount: 180,
								source: "system-monitor",
							})
						}>
						Simulate Traffic
					</Button>
					<Button
						variant="secondary"
						onClick={() =>
							eventBus.publish("worker:scale", {
								delta: 2,
								source: "system-monitor",
							})
						}>
						Scale Workers
					</Button>
					<Button
						variant="alert"
						onClick={() =>
							eventBus.publish("system:incident", {
								severity: "medium",
								message: "Synthetic latency spike injected by operator.",
								source: "system-monitor",
							})
						}>
						Inject Latency
					</Button>
					<Button variant="ghost" onClick={reset}>
						Reset System
					</Button>
				</>
			}>
			<div className="grid gap-4 xl:grid-cols-5">
				<MetricPanel
					label="Requests / sec"
					value={metrics.requestsPerSecond}
					hint="Current ingress pressure across the platform edge."
				/>
				<MetricPanel
					label="Workers"
					value={metrics.workerCount}
					hint="Consumers draining queues and processing work."
				/>
				<MetricPanel
					label="Queue"
					value={metrics.queueSize}
					hint="Buffered work waiting for available workers."
				/>
				<MetricPanel
					label="Latency"
					value={metrics.latency}
					suffix=" ms"
					hint="Calculated end-to-end response time."
				/>
				<MetricPanel
					label="Health"
					value={metrics.systemHealth}
					suffix="%"
					hint="Derived from traffic, latency, and queue pressure."
				/>
			</div>

			<div className="grid gap-4 lg:grid-cols-[1.2fr_0.8fr]">
				<Panel>
					<div className="flex items-center gap-3">
						<div className="rounded-2xl border border-secondary/20 bg-secondary/10 p-3 text-secondary">
							<ShieldCheck size={20} />
						</div>
						<div>
							<p className="text-xs uppercase tracking-[0.26em] text-muted">
								Operational posture
							</p>
							<h2 className="text-2xl font-semibold text-ink">{statusLabel}</h2>
						</div>
					</div>

					<div className="mt-6 grid gap-3 md:grid-cols-2">
						{alerts.map((alert) => (
							<Card
								key={alert.id}
								className="border-white/8 bg-background/20 p-4">
								<p className="text-xs uppercase tracking-[0.2em] text-muted">
									{alert.severity}
								</p>
								<p className="mt-2 text-sm text-ink">{alert.message}</p>
							</Card>
						))}
					</div>
				</Panel>

				<Panel>
					<div className="flex items-center gap-3">
						<div className="rounded-2xl border border-primary/20 bg-primary/10 p-3 text-primary">
							<Activity size={20} />
						</div>
						<div>
							<p className="text-xs uppercase tracking-[0.26em] text-muted">
								Event stream
							</p>
							<h2 className="text-2xl font-semibold text-ink">
								Live bus activity
							</h2>
						</div>
					</div>
					<div className="mt-5 space-y-3">
						{eventLog.map((entry) => (
							<div
								key={entry.id}
								className={`rounded-2xl border px-4 py-3 text-sm ${
									entry.tone === "alert"
										? "border-alert/20 bg-alert/10 text-alert"
										: entry.tone === "primary"
											? "border-primary/20 bg-primary/10 text-primary"
											: "border-secondary/20 bg-secondary/10 text-secondary"
								}`}>
								{entry.label}
							</div>
						))}
					</div>
				</Panel>
			</div>

			<div className="grid gap-4 md:grid-cols-3">
				{[
					{
						icon: Waves,
						title: "Traffic Model",
						body: "Bursts increase ingress rate, which expands the queue if worker throughput lags behind.",
					},
					{
						icon: Gauge,
						title: "Latency Model",
						body: "Latency is recalculated from per-worker load, queue depth, and any injected fault penalties.",
					},
					{
						icon: Zap,
						title: "Scaling Behavior",
						body: "Worker count changes affect throughput immediately, demonstrating the value of elastic processing pools.",
					},
				].map((item) => {
					const Icon = item.icon;
					return (
						<Card key={item.title}>
							<div className="rounded-2xl border border-white/8 bg-white/5 p-3 text-primary w-fit">
								<Icon size={18} />
							</div>
							<h3 className="mt-4 text-lg font-semibold">{item.title}</h3>
							<p className="mt-2 text-sm text-muted">{item.body}</p>
						</Card>
					);
				})}
			</div>
		</DashboardLayout>
	);
}
