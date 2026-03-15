import type { Config } from "tailwindcss";

const config: Config = {
	content: ["./app/**/*.{js,ts,jsx,tsx,mdx}", "./src/**/*.{js,ts,jsx,tsx,mdx}"],
	theme: {
		extend: {
			colors: {
				background: "#0b0f14",
				panel: "#101822",
				panelAlt: "#0f1724",
				primary: "#00d4ff",
				secondary: "#6effa7",
				alert: "#ff5f5f",
				ink: "#ecf8ff",
				muted: "#91a4b7",
				border: "rgba(0, 212, 255, 0.18)",
			},
			boxShadow: {
				neon: "0 0 0 1px rgba(0,212,255,0.18), 0 0 24px rgba(0,212,255,0.18)",
				pulse: "0 0 24px rgba(110,255,167,0.18)",
				alert: "0 0 24px rgba(255,95,95,0.2)",
			},
			backgroundImage: {
				grid: "radial-gradient(circle at top, rgba(0,212,255,0.16), transparent 28%), linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)",
			},
			backgroundSize: {
				grid: "auto, 30px 30px, 30px 30px",
			},
			borderRadius: {
				xl2: "1.25rem",
			},
			keyframes: {
				glow: {
					"0%, 100%": {
						boxShadow:
							"0 0 0 1px rgba(0,212,255,0.18), 0 0 18px rgba(0,212,255,0.12)",
					},
					"50%": {
						boxShadow:
							"0 0 0 1px rgba(110,255,167,0.2), 0 0 26px rgba(110,255,167,0.2)",
					},
				},
			},
			animation: {
				glow: "glow 3.2s ease-in-out infinite",
			},
		},
	},
	plugins: [],
};

export default config;
