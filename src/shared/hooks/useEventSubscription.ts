"use client";

import { useEffect } from "react";

import { eventBus } from "@/src/platform/event-bus/EventBus";
import type { LabEventMap } from "@/src/shared/types";

export function useEventSubscription<K extends keyof LabEventMap>(
	event: K,
	handler: (payload: LabEventMap[K]) => void,
) {
	useEffect(() => eventBus.subscribe(event, handler), [event, handler]);
}
