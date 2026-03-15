"use client";

import { motion } from "framer-motion";
import type { ButtonHTMLAttributes, PropsWithChildren } from "react";

import { cn } from "@/src/shared/utils/cn";

type ButtonProps = PropsWithChildren<
	ButtonHTMLAttributes<HTMLButtonElement>
> & {
	variant?: "primary" | "secondary" | "ghost" | "alert";
};

const variants = {
	primary: "border-primary/30 bg-primary/15 text-primary hover:bg-primary/20",
	secondary:
		"border-secondary/30 bg-secondary/15 text-secondary hover:bg-secondary/20",
	ghost: "border-white/10 bg-white/5 text-ink hover:bg-white/10",
	alert: "border-alert/30 bg-alert/15 text-alert hover:bg-alert/20",
};

export function Button({
	children,
	className,
	variant = "primary",
	...props
}: ButtonProps) {
	return (
		<motion.div
			whileHover={{ y: -1 }}
			whileTap={{ scale: 0.98 }}
			className="inline-flex">
			<button
				className={cn(
					"inline-flex items-center justify-center rounded-full border px-4 py-2 text-sm font-medium shadow-neon backdrop-blur-sm",
					variants[variant],
					className,
				)}
				{...props}>
				{children}
			</button>
		</motion.div>
	);
}
