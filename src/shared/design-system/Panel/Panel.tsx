import type { HTMLAttributes, PropsWithChildren } from "react";

import { cn } from "@/src/shared/utils/cn";

export function Panel({
	children,
	className,
	...props
}: PropsWithChildren<HTMLAttributes<HTMLDivElement>>) {
	return (
		<section
			className={cn(
				"rounded-3xl border border-white/8 bg-panelAlt/90 p-5 shadow-[inset_0_1px_0_rgba(255,255,255,0.04)]",
				className,
			)}
			{...props}>
			{children}
		</section>
	);
}
