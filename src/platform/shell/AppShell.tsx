"use client";

import { motion } from "framer-motion";
import { useEffect } from "react";

import { useSystemLabStore } from "@/src/core/application/systemLabStore";
import { eventBus } from "@/src/platform/event-bus/EventBus";
import { Navigation } from "@/src/platform/shell/Navigation";
import { ModuleLoader } from "@/src/platform/shell/ModuleLoader";

interface AppShellProps {
	activeRoute: string;
}

export function AppShell({ activeRoute }: AppShellProps) {
	const runTrafficBurst = useSystemLabStore((state) => state.runTrafficBurst);
	const changeWorkers = useSystemLabStore((state) => state.changeWorkers);
	const injectLatency = useSystemLabStore((state) => state.injectLatency);
	const tick = useSystemLabStore((state) => state.tick);

	useEffect(() => {
		const unsubscribeTraffic = eventBus.subscribe(
			"traffic:increase",
			({ amount }) => {
				runTrafficBurst(amount);
			},
		);

		const unsubscribeScale = eventBus.subscribe("worker:scale", ({ delta }) => {
			changeWorkers(delta);
		});

		const unsubscribeIncident = eventBus.subscribe(
			"system:incident",
			({ severity }) => {
				const latencyAmount =
					severity === "high" ? 28 : severity === "medium" ? 18 : 10;
				injectLatency(latencyAmount);
			},
		);

		const timer = window.setInterval(() => {
			tick();
		}, 1400);

		return () => {
			unsubscribeTraffic();
			unsubscribeScale();
			unsubscribeIncident();
			window.clearInterval(timer);
		};
	}, [changeWorkers, injectLatency, runTrafficBurst, tick]);

	return (
		<div className="min-h-screen lg:grid lg:grid-cols-[330px_1fr]">
			<Navigation activeRoute={activeRoute} />
			<motion.main
				key={activeRoute}
				initial={{ opacity: 0, y: 14 }}
				animate={{ opacity: 1, y: 0 }}
				transition={{ duration: 0.32, ease: "easeOut" }}
				className="px-4 py-5 md:px-8 md:py-8">
				<ModuleLoader route={activeRoute} />
			</motion.main>
		</div>
	);
}
