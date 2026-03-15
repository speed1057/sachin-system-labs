"use client";

import type { Route } from "next";
import Link from "next/link";
import { Cpu, PlugZap } from "lucide-react";

import { APP_NAME } from "@/src/config/constants";
import { bootstrapModuleRegistry } from "@/src/platform/plugin-loader/PluginLoader";
import { cn } from "@/src/shared/utils/cn";

interface NavigationProps {
	activeRoute: string;
}

export function Navigation({ activeRoute }: NavigationProps) {
	const modules = bootstrapModuleRegistry().getAll();

	return (
		<aside className="sticky top-0 h-screen border-r border-white/8 bg-panel/80 px-5 py-6 backdrop-blur-xl">
			<Link href="/" className="flex items-center gap-3">
				<div className="rounded-2xl border border-primary/20 bg-primary/10 p-3 text-primary shadow-neon">
					<Cpu size={20} />
				</div>
				<div>
					<p className="text-xs uppercase tracking-[0.28em] text-muted">
						System Lab
					</p>
					<h1 className="text-lg font-semibold text-ink">{APP_NAME}</h1>
				</div>
			</Link>

			<nav className="mt-10 space-y-2">
				{modules.map((module) => {
					const isActive = activeRoute === module.route;
					const isPlugin = module.category === "plugin";

					return (
						<Link
							key={module.id}
							href={module.route as Route}
							className={cn(
								"block rounded-2xl border px-4 py-3 transition-all",
								isActive
									? "border-primary/30 bg-primary/10 text-primary shadow-neon"
									: "border-white/6 bg-transparent text-muted hover:border-white/12 hover:bg-white/5 hover:text-ink",
							)}>
							<div className="flex items-center justify-between gap-3">
								<div>
									<p className="font-medium">{module.name}</p>
									<p className="mt-1 text-xs text-muted">
										{module.description}
									</p>
								</div>
								{isPlugin ? (
									<span className="inline-flex items-center gap-1 rounded-full border border-secondary/20 bg-secondary/10 px-2 py-1 text-[10px] uppercase tracking-[0.22em] text-secondary">
										<PlugZap size={12} /> Plugin
									</span>
								) : null}
							</div>
						</Link>
					);
				})}
			</nav>
		</aside>
	);
}
