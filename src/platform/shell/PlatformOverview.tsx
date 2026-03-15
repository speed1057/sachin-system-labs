"use client";

import type { Route } from "next";
import Link from "next/link";
import {
	Activity,
	ArrowRight,
	Blocks,
	Cable,
	MessageSquareMore,
	ShieldAlert,
} from "lucide-react";

import { APP_NAME, APP_TAGLINE } from "@/src/config/constants";
import { bootstrapModuleRegistry } from "@/src/platform/plugin-loader/PluginLoader";
import { Card, DashboardLayout } from "@/src/shared/design-system";

const iconMap = {
	"System Monitor": Activity,
	"Architecture Playground": Blocks,
	"Incident Simulator": ShieldAlert,
	"AI Sachin Chat": MessageSquareMore,
	"Project Architecture Visualizer": Cable,
} as const;

export function PlatformOverview() {
	const modules = bootstrapModuleRegistry().getAll();

	return (
		<DashboardLayout
			title={APP_NAME}
			description={`${APP_TAGLINE} Explore module isolation, event-driven interactions, and plugin-based extensibility through a modern interactive shell.`}>
			<div className="grid gap-4 lg:grid-cols-[1.6fr_1fr]">
				<Card className="relative overflow-hidden">
					<div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/80 to-transparent" />
					<p className="text-xs uppercase tracking-[0.24em] text-secondary">
						Platform Intent
					</p>
					<h2 className="mt-3 text-2xl font-semibold">
						Architect-level repository structure, not a brochure site.
					</h2>
					<p className="mt-3 max-w-2xl text-muted">
						The shell composes independently isolated modules, routes events
						through a typed bus, and registers both core experiences and
						optional plugins through the same module registry.
					</p>
					<div className="mt-6 grid gap-3 sm:grid-cols-3">
						{[
							"Clean Architecture",
							"Event-driven module communication",
							"Plugin-ready extensibility",
						].map((item) => (
							<div
								key={item}
								className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-muted">
								{item}
							</div>
						))}
					</div>
				</Card>
				<Card>
					<p className="text-xs uppercase tracking-[0.24em] text-primary">
						Runtime characteristics
					</p>
					<div className="mt-4 space-y-4 text-sm text-muted">
						<p>
							• Dynamic imports keep the shell lean and load modules on demand.
						</p>
						<p>
							• Pure simulation logic lives in the core domain and application
							layers.
						</p>
						<p>
							• Shared UI primitives make modules feel cohesive without coupling
							business logic.
						</p>
					</div>
				</Card>
			</div>

			<div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
				{modules.map((module) => {
					const Icon = iconMap[module.name as keyof typeof iconMap] ?? Blocks;

					return (
						<Link key={module.id} href={module.route as Route}>
							<Card className="group h-full border-white/10 hover:border-primary/30 hover:bg-panel">
								<div className="flex items-start justify-between gap-4">
									<div className="rounded-2xl border border-primary/20 bg-primary/10 p-3 text-primary">
										<Icon size={20} />
									</div>
									<span className="rounded-full border border-white/10 px-2 py-1 text-[10px] uppercase tracking-[0.22em] text-muted">
										{module.category ?? "module"}
									</span>
								</div>
								<h3 className="mt-4 text-xl font-semibold text-ink">
									{module.name}
								</h3>
								<p className="mt-3 text-sm text-muted">{module.description}</p>
								<div className="mt-5 flex items-center gap-2 text-sm text-primary">
									Launch module{" "}
									<ArrowRight
										size={16}
										className="transition-transform group-hover:translate-x-1"
									/>
								</div>
							</Card>
						</Link>
					);
				})}
			</div>
		</DashboardLayout>
	);
}
