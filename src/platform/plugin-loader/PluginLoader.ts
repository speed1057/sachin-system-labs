import dynamic from "next/dynamic";

import { ROUTES } from "@/src/config/routes";
import { moduleRegistry } from "@/src/platform/module-registry/ModuleRegistry";
import { examplePlugin } from "@/src/plugins/example-plugin/ExamplePlugin";
import type { SystemLabPlugin } from "@/src/shared/types";

const systemMonitorComponent = dynamic(() =>
	import("@/src/modules/system-monitor/SystemMonitorModule").then((module) => ({
		default: module.SystemMonitorModule,
	})),
);

const architecturePlaygroundComponent = dynamic(() =>
	import("@/src/modules/architecture-playground/ArchitecturePlaygroundModule").then(
		(module) => ({
			default: module.ArchitecturePlaygroundModule,
		}),
	),
);

const incidentSimulatorComponent = dynamic(() =>
	import("@/src/modules/incident-simulator/IncidentSimulatorModule").then(
		(module) => ({
			default: module.IncidentSimulatorModule,
		}),
	),
);

const aiChatComponent = dynamic(() =>
	import("@/src/modules/ai-chat/AISachinChatModule").then((module) => ({
		default: module.AISachinChatModule,
	})),
);

const projectVisualizerComponent = dynamic(() =>
	import("@/src/modules/projects/ProjectArchitectureVisualizerModule").then(
		(module) => ({
			default: module.ProjectArchitectureVisualizerModule,
		}),
	),
);

const coreModules: SystemLabPlugin[] = [
	{
		id: "system-monitor",
		name: "System Monitor",
		route: ROUTES.systemMonitor,
		component: systemMonitorComponent,
		description:
			"Observe live system metrics, traffic bursts, queue pressure, and worker scaling in real time.",
		category: "core",
		tags: ["observability", "reliability"],
	},
	{
		id: "architecture-playground",
		name: "Architecture Playground",
		route: ROUTES.architecturePlayground,
		component: architecturePlaygroundComponent,
		description:
			"Compose distributed systems visually, connect services, and estimate latency, cost, and failure risk.",
		category: "core",
		tags: ["react-flow", "system-design"],
	},
	{
		id: "incident-simulator",
		name: "Incident Simulator",
		route: ROUTES.incidentSimulator,
		component: incidentSimulatorComponent,
		description:
			"Respond to queue, worker, and latency incidents using recovery actions inspired by production playbooks.",
		category: "core",
		tags: ["incident-response", "operations"],
	},
	{
		id: "ai-chat",
		name: "AI Sachin Chat",
		route: ROUTES.aiChat,
		component: aiChatComponent,
		description:
			"Chat with a mock distributed systems architect persona that explains trade-offs and failure modes.",
		category: "core",
		tags: ["ai", "education"],
	},
	{
		id: "project-visualizer",
		name: "Project Architecture Visualizer",
		route: ROUTES.projects,
		component: projectVisualizerComponent,
		description:
			"Inspect interactive architecture diagrams for sample projects and drill into system nodes.",
		category: "core",
		tags: ["diagrams", "architecture"],
	},
];

let isBootstrapped = false;

export function bootstrapModuleRegistry() {
	if (!isBootstrapped) {
		moduleRegistry.registerMany([...coreModules, examplePlugin]);
		isBootstrapped = true;
	}

	return moduleRegistry;
}
