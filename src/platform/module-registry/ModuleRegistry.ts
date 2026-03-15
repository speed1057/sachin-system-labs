import type { SystemLabPlugin } from "@/src/shared/types";

export class ModuleRegistry {
	private modules = new Map<string, SystemLabPlugin>();

	register(module: SystemLabPlugin) {
		this.modules.set(module.route, module);
		return this;
	}

	registerMany(modules: SystemLabPlugin[]) {
		modules.forEach((module) => this.register(module));
		return this;
	}

	getByRoute(route: string) {
		return this.modules.get(route);
	}

	getAll() {
		return Array.from(this.modules.values()).sort((left, right) =>
			left.name.localeCompare(right.name),
		);
	}
}

export const moduleRegistry = new ModuleRegistry();
