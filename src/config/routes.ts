export const ROUTES = {
	home: "/",
	systemMonitor: "/system-monitor",
	architecturePlayground: "/architecture-playground",
	incidentSimulator: "/incident-simulator",
	aiChat: "/ai-chat",
	projects: "/projects",
	examplePlugin: "/plugins/example-plugin",
} as const;

export const CORE_MODULE_ROUTES = [
	ROUTES.systemMonitor,
	ROUTES.architecturePlayground,
	ROUTES.incidentSimulator,
	ROUTES.aiChat,
	ROUTES.projects,
] as const;
