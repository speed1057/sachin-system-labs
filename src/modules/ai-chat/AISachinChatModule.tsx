"use client";

import { Bot, Sparkles, User } from "lucide-react";
import { useMemo, useState } from "react";

import {
	Button,
	Card,
	DashboardLayout,
	Panel,
} from "@/src/shared/design-system";
import { useTypewriter } from "@/src/shared/hooks/useTypewriter";
import type { ModuleRenderProps } from "@/src/shared/types";
interface Message {
	id: string;
	role: "user" | "assistant";
	content: string;
}

const mockedPrompts = [
	"Why do queues improve resilience?",
	"Explain event-driven architecture in simple terms.",
	"When should I add a cache to a distributed system?",
];

function generateResponse(message: string) {
	const normalized = message.toLowerCase();

	if (normalized.includes("queue")) {
		return "Queues decouple producers from consumers, absorb bursts, and prevent synchronized failure. They trade immediacy for resilience—and that is often a very smart bargain.";
	}

	if (normalized.includes("cache")) {
		return "Add caching when repeated reads dominate your hot path, but design invalidation before celebrating. A fast stale answer can still be architecturally embarrassing.";
	}

	if (normalized.includes("event")) {
		return "Event-driven systems shine when you need loose coupling, replayability, and asynchronous scaling. The key is governing event contracts so flexibility does not turn into distributed confusion.";
	}

	return "Think in flows, bottlenecks, and failure domains. A strong system design is less about the boxes you draw and more about how the system behaves when one of those boxes has a terrible day.";
}

function TypingPreview({ text }: { text: string }) {
	const visible = useTypewriter(text, 16);

	return (
		<div className="flex justify-start">
			<div className="max-w-2xl rounded-3xl border border-primary/20 bg-primary/10 px-4 py-3 text-sm text-primary shadow-neon">
				{visible}
			</div>
		</div>
	);
}

export function AISachinChatModule({ route }: ModuleRenderProps) {
	const [messages, setMessages] = useState<Message[]>([
		{
			id: "assistant-welcome",
			role: "assistant",
			content:
				"I am Sachin, your distributed systems architect. Ask about queues, workers, caches, failure modes, or architecture trade-offs.",
		},
	]);
	const [draft, setDraft] = useState("");
	const [pendingResponse, setPendingResponse] = useState<string | null>(null);

	const canSend = draft.trim().length > 0;
	const quickPromptCards = useMemo(() => mockedPrompts, []);

	const sendMessage = (content: string) => {
		if (!content.trim()) return;

		const userMessage: Message = {
			id: `user-${Date.now()}`,
			role: "user",
			content,
		};

		const response = generateResponse(content);

		setMessages((current) => [...current, userMessage]);
		setDraft("");
		setPendingResponse(response);

		window.setTimeout(() => {
			setMessages((current) => [
				...current,
				{
					id: `assistant-${Date.now()}`,
					role: "assistant",
					content: response,
				},
			]);
			setPendingResponse(null);
		}, 900);
	};

	return (
		<div data-module-route={route}>
			<DashboardLayout
				title="AI Sachin Chat"
				description="A mock architect assistant that explains distributed systems concepts in conversational form, with an emphasis on clarity and trade-offs."
				actions={
					<Button
						onClick={() =>
							sendMessage("Explain why worker autoscaling matters.")
						}>
						Ask for guidance
					</Button>
				}>
				<div className="grid gap-4 lg:grid-cols-[1fr_320px]">
					<Panel className="flex min-h-[640px] flex-col">
						<div className="flex items-center gap-3 border-b border-white/8 pb-4">
							<div className="rounded-2xl border border-primary/20 bg-primary/10 p-3 text-primary">
								<Bot size={20} />
							</div>
							<div>
								<p className="text-xs uppercase tracking-[0.24em] text-muted">
									Conversation
								</p>
								<h2 className="text-2xl font-semibold text-ink">
									Sachin is online
								</h2>
							</div>
						</div>

						<div className="mt-5 flex-1 space-y-4 overflow-y-auto pr-2">
							{messages.map((message) => (
								<div
									key={message.id}
									className={`flex ${message.role === "user" ? "justify-end" : "justify-start"}`}>
									<div
										className={`max-w-2xl rounded-3xl border px-4 py-3 text-sm ${
											message.role === "user"
												? "border-secondary/20 bg-secondary/10 text-secondary"
												: "border-primary/20 bg-primary/10 text-primary"
										}`}>
										<div className="mb-2 flex items-center gap-2 text-[11px] uppercase tracking-[0.2em] opacity-80">
											{message.role === "user" ? (
												<User size={14} />
											) : (
												<Sparkles size={14} />
											)}
											{message.role}
										</div>
										{message.content}
									</div>
								</div>
							))}

							{pendingResponse ? (
								<TypingPreview text={pendingResponse} />
							) : null}
						</div>

						<div className="mt-5 flex gap-3 border-t border-white/8 pt-4">
							<input
								value={draft}
								onChange={(event) => setDraft(event.target.value)}
								onKeyDown={(event) => {
									if (event.key === "Enter") {
										sendMessage(draft);
									}
								}}
								placeholder="Ask about scaling, queues, failures, or system design..."
								className="flex-1 rounded-full border border-white/10 bg-white/5 px-4 py-3 text-sm text-ink outline-none placeholder:text-muted focus:border-primary/30 focus:ring-2 focus:ring-primary/20"
							/>
							<Button onClick={() => sendMessage(draft)} disabled={!canSend}>
								Send
							</Button>
						</div>
					</Panel>

					<div className="space-y-4">
						<Card>
							<p className="text-xs uppercase tracking-[0.24em] text-secondary">
								Quick prompts
							</p>
							<div className="mt-4 grid gap-3">
								{quickPromptCards.map((prompt) => (
									<button
										key={prompt}
										onClick={() => sendMessage(prompt)}
										className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-left text-sm text-muted hover:border-primary/20 hover:bg-primary/10 hover:text-ink">
										{prompt}
									</button>
								))}
							</div>
						</Card>
						<Card>
							<p className="text-xs uppercase tracking-[0.24em] text-muted">
								Persona
							</p>
							<p className="mt-3 text-sm text-muted">
								“You are Sachin, a distributed systems architect explaining
								system design.” Responses are mocked today, but the module
								boundary is ready for a future real AI backend.
							</p>
						</Card>
					</div>
				</div>
			</DashboardLayout>
		</div>
	);
}
