"use client";

import { animate, motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";

interface AnimatedCounterProps {
	value: number;
	suffix?: string;
	precision?: number;
}

export function AnimatedCounter({
	value,
	suffix = "",
	precision = 0,
}: AnimatedCounterProps) {
	const [displayValue, setDisplayValue] = useState(() =>
		value.toFixed(precision),
	);
	const previousValueRef = useRef(value);

	useEffect(() => {
		const controls = animate(previousValueRef.current, value, {
			duration: 0.5,
			ease: "easeOut",
			onUpdate: (latest) => {
				setDisplayValue(latest.toFixed(precision));
			},
		});

		previousValueRef.current = value;

		return () => controls.stop();
	}, [precision, value]);

	return (
		<motion.span>
			{displayValue}
			{suffix}
		</motion.span>
	);
}
