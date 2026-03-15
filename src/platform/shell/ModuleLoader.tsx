"use client";

import { moduleRegistry } from "@/src/platform/module-registry/ModuleRegistry";
import { bootstrapModuleRegistry } from "@/src/platform/plugin-loader/PluginLoader";
import { Card } from "@/src/shared/design-system";

import { PlatformOverview } from "./PlatformOverview";

interface ModuleLoaderProps {
	route: string;
}

export function ModuleLoader({ route }: ModuleLoaderProps) {
	bootstrapModuleRegistry();

	if (route === "/") {
		return <PlatformOverview />;
	}

	const registeredModule = moduleRegistry.getByRoute(route);

	if (!registeredModule) {
		return (
			<Card>
				<h2 className="text-2xl font-semibold">Unknown route</h2>
				<p className="mt-3 text-muted">
					This module is not registered in the shell. Add it to the module
					registry or plugin loader to make it routable.
				</p>
			</Card>
		);
	}

	const Component = registeredModule.component;
	return <Component route={route} />;
}
