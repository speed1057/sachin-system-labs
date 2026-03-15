export const APP_NAME = "Sachin System Lab";
export const APP_TAGLINE =
	"Interactive simulations for distributed systems, reliability patterns, and architecture trade-offs.";

export const NAV_SECTIONS = {
	featured: "Featured Modules",
	extensibility: "Extensibility",
} as const;

export const NODE_LIBRARY = [
	"Load Balancer",
	"API Gateway",
	"Redis",
	"RabbitMQ",
	"Kafka",
	"Workers",
	"Database",
] as const;

export const INCIDENT_ACTIONS = [
	"scaleWorkers",
	"addCache",
	"splitQueue",
	"restartService",
] as const;
