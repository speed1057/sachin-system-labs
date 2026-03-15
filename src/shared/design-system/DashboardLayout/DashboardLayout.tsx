import type { PropsWithChildren, ReactNode } from "react";

import { cn } from "@/src/shared/utils/cn";

interface DashboardLayoutProps extends PropsWithChildren {
	title: string;
	description: string;
	actions?: ReactNode;
	className?: string;
}

export function DashboardLayout({
	title,
	description,
	actions,
	className,
	children,
}: DashboardLayoutProps) {
	return (
		<div className={cn("space-y-6", className)}>
			<header className="flex flex-col gap-4 rounded-3xl border border-border bg-panel/70 p-6 shadow-neon backdrop-blur-md lg:flex-row lg:items-end lg:justify-between">
				<div className="max-w-3xl">
					<p className="text-xs uppercase tracking-[0.3em] text-primary">
						Engineering Platform
					</p>
					<h1 className="mt-3 text-3xl font-semibold text-ink md:text-4xl">
						{title}
					</h1>
					<p className="mt-3 text-base text-muted">{description}</p>
				</div>
				{actions ? <div className="flex flex-wrap gap-3">{actions}</div> : null}
			</header>
			{children}
		</div>
	);
}
