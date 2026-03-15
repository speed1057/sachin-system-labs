"use client";

import { useCallback, useMemo, useState } from "react";
import ReactFlow, {
	addEdge,
	Background,
	Controls,
	type Connection,
	MiniMap,
	type Edge,
	type Node,
	type OnConnect,
	ReactFlowProvider,
	useEdgesState,
	useNodesState,
} from "reactflow";

import { NODE_LIBRARY } from "@/src/config/constants";
import {
	Button,
	Card,
	DashboardLayout,
	Panel,
} from "@/src/shared/design-system";
import type { ModuleRenderProps, PlaygroundResult } from "@/src/shared/types";

interface PlaygroundNodeData {
	label: string;
	kind: (typeof NODE_LIBRARY)[number];
}

const initialNodes: Node<PlaygroundNodeData>[] = [
	{
		id: "gateway",
		position: { x: 100, y: 80 },
		data: { label: "API Gateway", kind: "API Gateway" },
		type: "default",
	},
	{
		id: "queue",
		position: { x: 360, y: 190 },
		data: { label: "RabbitMQ", kind: "RabbitMQ" },
		type: "default",
	},
	{
		id: "workers",
		position: { x: 620, y: 90 },
		data: { label: "Workers", kind: "Workers" },
		type: "default",
	},
];

const initialEdges: Edge[] = [
	{ id: "e-gateway-queue", source: "gateway", target: "queue", animated: true },
	{ id: "e-queue-workers", source: "queue", target: "workers", animated: true },
];

const nodeCostMap: Record<(typeof NODE_LIBRARY)[number], number> = {
	"Load Balancer": 12,
	"API Gateway": 18,
	Redis: 10,
	RabbitMQ: 14,
	Kafka: 16,
	Workers: 20,
	Database: 24,
};

function evaluateTopology(
	nodes: Node<PlaygroundNodeData>[],
	edges: Edge[],
): PlaygroundResult {
	const kinds = nodes.map((node) => node.data.kind);
	const baseLatency = 24 + nodes.length * 8 + edges.length * 5;
	const latencyReduction =
		(kinds.includes("Redis") ? 12 : 0) +
		(kinds.includes("Load Balancer") ? 4 : 0);
	const cost = kinds.reduce((sum, kind) => sum + nodeCostMap[kind], 40);

	let failureRisk = 42 + nodes.length * 3 - edges.length * 2;
	if (!kinds.includes("Load Balancer")) failureRisk += 12;
	if (!kinds.includes("Database")) failureRisk += 8;
	if (kinds.includes("Kafka") || kinds.includes("RabbitMQ")) failureRisk -= 7;
	if (kinds.includes("Redis")) failureRisk -= 5;

	return {
		latency: Math.max(18, baseLatency - latencyReduction),
		cost,
		failureRisk: Math.min(Math.max(failureRisk, 14), 96),
	};
}

function PlaygroundCanvas() {
	const [nodes, setNodes, onNodesChange] = useNodesState(initialNodes);
	const [edges, setEdges, onEdgesChange] = useEdgesState(initialEdges);
	const [result, setResult] = useState<PlaygroundResult>(() =>
		evaluateTopology(initialNodes, initialEdges),
	);

	const onConnect = useCallback<OnConnect>(
		(connection: Connection) => {
			setEdges((current) =>
				addEdge({ ...connection, animated: true }, current),
			);
		},
		[setEdges],
	);

	const addNode = useCallback(
		(kind: (typeof NODE_LIBRARY)[number]) => {
			setNodes((current) => [
				...current,
				{
					id: `${kind}-${current.length + 1}`,
					position: {
						x: 110 + (current.length % 3) * 220,
						y: 120 + (current.length % 4) * 110,
					},
					data: {
						label: kind,
						kind,
					},
					type: "default",
				},
			]);
		},
		[setNodes],
	);

	const summary = useMemo(() => evaluateTopology(nodes, edges), [edges, nodes]);

	return (
		<DashboardLayout
			title="Architecture Playground"
			description="Compose a distributed system interactively, connect services, and estimate architecture trade-offs before you commit to a design."
			actions={
				<>
					<Button onClick={() => setResult(summary)}>Run Simulation</Button>
					<Button
						variant="ghost"
						onClick={() => {
							setNodes(initialNodes);
							setEdges(initialEdges);
							setResult(evaluateTopology(initialNodes, initialEdges));
						}}>
						Reset Canvas
					</Button>
				</>
			}>
			<div className="grid gap-4 xl:grid-cols-[280px_1fr_320px]">
				<Panel>
					<p className="text-xs uppercase tracking-[0.26em] text-primary">
						Node library
					</p>
					<div className="mt-4 grid gap-3">
						{NODE_LIBRARY.map((node) => (
							<Button
								key={node}
								variant="ghost"
								className="justify-start"
								onClick={() => addNode(node)}>
								{node}
							</Button>
						))}
					</div>
				</Panel>

				<Panel className="min-h-[640px] p-2">
					<ReactFlow
						nodes={nodes}
						edges={edges}
						onNodesChange={onNodesChange}
						onEdgesChange={onEdgesChange}
						onConnect={onConnect}
						fitView>
						<MiniMap zoomable pannable />
						<Controls />
						<Background gap={24} size={1} color="rgba(255,255,255,0.08)" />
					</ReactFlow>
				</Panel>

				<div className="space-y-4">
					<Card>
						<p className="text-xs uppercase tracking-[0.24em] text-secondary">
							Simulation output
						</p>
						<div className="mt-5 space-y-3 text-sm text-muted">
							<div className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/5 px-4 py-3">
								<span>Latency</span>
								<span className="font-mono text-ink">{result.latency} ms</span>
							</div>
							<div className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/5 px-4 py-3">
								<span>Cost</span>
								<span className="font-mono text-ink">${result.cost}/hr</span>
							</div>
							<div className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/5 px-4 py-3">
								<span>Failure risk</span>
								<span className="font-mono text-ink">
									{result.failureRisk}%
								</span>
							</div>
						</div>
					</Card>

					<Card>
						<p className="text-xs uppercase tracking-[0.24em] text-muted">
							Topology heuristics
						</p>
						<ul className="mt-4 space-y-3 text-sm text-muted">
							<li>
								• Cache and load balancer nodes lower latency and reduce blast
								radius.
							</li>
							<li>
								• Event-driven queues reduce failure risk by decoupling
								services.
							</li>
							<li>
								• More nodes improve resilience patterns but increase operating
								cost.
							</li>
						</ul>
					</Card>
				</div>
			</div>
		</DashboardLayout>
	);
}

export function ArchitecturePlaygroundModule({ route }: ModuleRenderProps) {
	return (
		<div data-module-route={route}>
			<ReactFlowProvider>
				<PlaygroundCanvas />
			</ReactFlowProvider>
		</div>
	);
}
