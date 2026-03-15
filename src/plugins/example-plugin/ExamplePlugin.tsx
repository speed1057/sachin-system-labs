"use client";

import { PlugZap } from "lucide-react";
import { useCallback, useState } from "react";

import { ROUTES } from "@/src/config/routes";
import { eventBus } from "@/src/platform/event-bus/EventBus";
import {
	Button,
	Card,
	DashboardLayout,
	Panel,
} from "@/src/shared/design-system";
import { useEventSubscription } from "@/src/shared/hooks/useEventSubscription";
import type { ModuleRenderProps, SystemLabPlugin } from "@/src/shared/types";

export function ExamplePluginModule({ route }: ModuleRenderProps) {
	const [events, setEvents] = useState<string[]>([
		"Plugin initialized. Waiting for traffic, worker, or incident events.",
	]);

	const appendEvent = useCallback((message: string) => {
		setEvents((current) => [message, ...current].slice(0, 8));
	}, []);

	useEventSubscription(
		"traffic:increase",
		useCallback(
			({ amount, source }) =>
				appendEvent(`Observed traffic burst +${amount} from ${source}.`),
			[appendEvent],
		),
	);
	useEventSubscription(
		"worker:scale",
		useCallback(
			({ delta, source }) =>
				appendEvent(
					`Observed worker scaling ${delta > 0 ? "+" : ""}${delta} from ${source}.`,
				),
			[appendEvent],
		),
	);
	useEventSubscription(
		"system:incident",
		useCallback(
			({ severity, source }) =>
				appendEvent(`Observed ${severity} incident from ${source}.`),
			[appendEvent],
		),
	);

	return (
		<div data-module-route={route}>
			<DashboardLayout
				title="Example Plugin"
				description="A reference plugin that registers with the shell and participates in the event bus without coupling to core modules."
				actions={
					<>
						<Button
							onClick={() =>
								eventBus.publish("traffic:increase", {
									amount: 120,
									source: "example-plugin",
								})
							}>
							Publish Traffic Event
						</Button>
						<Button
							variant="secondary"
							onClick={() =>
								eventBus.publish("worker:scale", {
									delta: 1,
									source: "example-plugin",
								})
							}>
							Publish Scale Event
						</Button>
					</>
				}>
				<div className="grid gap-4 lg:grid-cols-[0.9fr_1.1fr]">
					<Card>
						<div className="rounded-2xl border border-secondary/20 bg-secondary/10 p-3 text-secondary w-fit">
							<PlugZap size={18} />
						</div>
						<h2 className="mt-4 text-2xl font-semibold text-ink">
							Plugin contract
						</h2>
						<p className="mt-3 text-sm text-muted">
							Plugins expose route metadata, a renderable component, and
							optional tags. The shell treats them as first-class modules
							through the same registry used for core experiences.
						</p>
					</Card>

					<Panel>
						<p className="text-xs uppercase tracking-[0.24em] text-primary">
							Observed platform events
						</p>
						<div className="mt-4 space-y-3">
							{events.map((event) => (
								<div
									key={event}
									className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-muted">
									{event}
								</div>
							))}
						</div>
					</Panel>
				</div>
			</DashboardLayout>
		</div>
	);
}

export const examplePlugin: SystemLabPlugin = {
	id: "example-plugin",
	name: "Example Plugin",
	route: ROUTES.examplePlugin,
	component: ExamplePluginModule,
	description:
		"Reference plugin showing how isolated extensions register with the shell and react to system events.",
	category: "plugin",
	tags: ["plugin", "extension"],
};
