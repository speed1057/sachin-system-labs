import type { LabEventMap } from "@/src/shared/types";

type EventKey = keyof LabEventMap;
type EventHandler<K extends EventKey> = (payload: LabEventMap[K]) => void;

export class EventBus {
	private listeners = new Map<EventKey, Set<EventHandler<EventKey>>>();

	subscribe<K extends EventKey>(event: K, handler: EventHandler<K>) {
		const handlers =
			this.listeners.get(event) ?? new Set<EventHandler<EventKey>>();
		handlers.add(handler as EventHandler<EventKey>);
		this.listeners.set(event, handlers);

		return () => {
			handlers.delete(handler as EventHandler<EventKey>);
			if (handlers.size === 0) {
				this.listeners.delete(event);
			}
		};
	}

	publish<K extends EventKey>(event: K, payload: LabEventMap[K]) {
		this.listeners.get(event)?.forEach((handler) => {
			handler(payload as never);
		});
	}
}

export const eventBus = new EventBus();
