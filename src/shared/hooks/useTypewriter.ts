"use client";

import { useEffect, useState } from "react";

export function useTypewriter(text: string, delay = 18) {
	const [visibleText, setVisibleText] = useState("");

	useEffect(() => {
		setVisibleText("");

		let cursor = 0;
		const timer = window.setInterval(() => {
			cursor += 1;
			setVisibleText(text.slice(0, cursor));

			if (cursor >= text.length) {
				window.clearInterval(timer);
			}
		}, delay);

		return () => window.clearInterval(timer);
	}, [delay, text]);

	return visibleText;
}
