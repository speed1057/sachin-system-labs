"use client";

import { motion } from "framer-motion";

import { AnimatedCounter } from "@/src/shared/design-system/AnimatedCounter/AnimatedCounter";
import { Card } from "@/src/shared/design-system/Card/Card";

interface MetricPanelProps {
	label: string;
	value: number;
	suffix?: string;
	hint: string;
}

export function MetricPanel({ label, value, suffix, hint }: MetricPanelProps) {
	return (
		<Card className="overflow-hidden">
			<div className="flex items-start justify-between gap-4">
				<div>
					<p className="text-xs uppercase tracking-[0.24em] text-muted">
						{label}
					</p>
					<motion.p
						key={value}
						initial={{ opacity: 0.45, scale: 0.98 }}
						animate={{ opacity: 1, scale: 1 }}
						className="mt-3 font-mono text-3xl font-semibold text-ink">
						<AnimatedCounter value={value} suffix={suffix} />
					</motion.p>
				</div>
				<div className="h-10 w-10 rounded-full bg-primary/10 blur-xl" />
			</div>
			<p className="mt-3 text-sm text-muted">{hint}</p>
		</Card>
	);
}
