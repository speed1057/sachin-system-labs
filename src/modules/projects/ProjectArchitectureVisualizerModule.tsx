"use client";

import { useMemo, useState } from "react";
import ReactFlow, {
	Background,
	Controls,
	type Edge,
	type Node,
	ReactFlowProvider,
} from "reactflow";

import { Card, DashboardLayout, Panel } from "@/src/shared/design-system";
import type { ModuleRenderProps } from "@/src/shared/types";

interface ProjectNodeData {
	label: string;
	detail: string;
}

const projectNodes: Node<ProjectNodeData>[] = [
	{
		id: "clients",
		position: { x: 20, y: 180 },
		data: {
			label: "Clients",
			detail: "Web and mobile clients generating publish and consume requests.",
		},
		type: "default",
	},
	{
		id: "gateway",
		position: { x: 240, y: 180 },
		data: {
			label: "API Gateway",
			detail:
				"Applies auth, routing, and request shaping before work enters the platform.",
		},
		type: "default",
	},
	{
		id: "queue",
		position: { x: 470, y: 180 },
		data: {
			label: "RabbitMQ",
			detail:
				"Buffers work, isolates spikes, and enables asynchronous processing.",
		},
		type: "default",
	},
	{
		id: "workers",
		position: { x: 710, y: 80 },
		data: {
			label: "Workers",
			detail:
				"Executes message fan-out, notifications, and downstream orchestration.",
		},
		type: "default",
	},
	{
		id: "database",
		position: { x: 710, y: 280 },
		data: {
			label: "Database",
			detail:
				"Stores conversation state, delivery metadata, and audit records.",
		},
		type: "default",
	},
];

const projectEdges: Edge[] = [
	{ id: "e1", source: "clients", target: "gateway", animated: true },
	{ id: "e2", source: "gateway", target: "queue", animated: true },
	{ id: "e3", source: "queue", target: "workers", animated: true },
	{ id: "e4", source: "workers", target: "database", animated: true },
];

function ArchitectureCanvas() {
	const [selectedNodeId, setSelectedNodeId] = useState<string>("gateway");
	const selectedNode = useMemo(
		() =>
			projectNodes.find((node) => node.id === selectedNodeId) ??
			projectNodes[1],
		[selectedNodeId],
	);

	return (
		<DashboardLayout
			title="Project Architecture Visualizer"
			description="Inspect a sample messaging platform architecture and click through individual nodes to understand system responsibilities.">
			<div className="grid gap-4 xl:grid-cols-[1fr_340px]">
				<Panel className="min-h-[620px] p-2">
					<ReactFlow
						nodes={projectNodes}
						edges={projectEdges}
						fitView
						onNodeClick={(_, node) => setSelectedNodeId(node.id)}>
						<Controls />
						<Background gap={24} size={1} color="rgba(255,255,255,0.08)" />
					</ReactFlow>
				</Panel>

				<div className="space-y-4">
					<Card>
						<p className="text-xs uppercase tracking-[0.24em] text-primary">
							Selected node
						</p>
						<h2 className="mt-3 text-2xl font-semibold text-ink">
							{selectedNode.data.label}
						</h2>
						<p className="mt-3 text-sm text-muted">
							{selectedNode.data.detail}
						</p>
					</Card>

					<Card>
						<p className="text-xs uppercase tracking-[0.24em] text-secondary">
							Project story
						</p>
						<p className="mt-3 text-sm text-muted">
							This reference design models a connect messaging platform: clients
							submit work through an API gateway, messages are queued for
							resilience, workers process asynchronously, and the database
							persists durable state.
						</p>
					</Card>
				</div>
			</div>
		</DashboardLayout>
	);
}

export function ProjectArchitectureVisualizerModule({
	route,
}: ModuleRenderProps) {
	return (
		<div data-module-route={route}>
			<ReactFlowProvider>
				<ArchitectureCanvas />
			</ReactFlowProvider>
		</div>
	);
}
