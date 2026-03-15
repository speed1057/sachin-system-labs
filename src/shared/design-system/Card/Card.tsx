"use client";

import { motion } from "framer-motion";
import type { HTMLAttributes, PropsWithChildren } from "react";

import { cn } from "@/src/shared/utils/cn";

export function Card({
	children,
	className,
	...props
}: PropsWithChildren<HTMLAttributes<HTMLDivElement>>) {
	return (
		<motion.div
			layout
			initial={{ opacity: 0, y: 10 }}
			animate={{ opacity: 1, y: 0 }}>
			<div
				className={cn(
					"rounded-3xl border border-border bg-panel/85 p-5 shadow-neon backdrop-blur-md",
					className,
				)}
				{...props}>
				{children}
			</div>
		</motion.div>
	);
}
