# Sachin System Lab

Interactive engineering platform for exploring distributed systems through simulations, architecture diagrams, incident response workflows, and plugin-based modules.

## What this is

Sachin System Lab is intentionally architected as a modular platform rather than a portfolio site. The repository demonstrates:

- Clean Architecture principles
- lightweight DDD boundaries
- module isolation and shell composition
- plugin registration and lazy loading
- event-driven communication
- reusable design system primitives
- interactive distributed systems simulations

## Tech stack

- Next.js (App Router)
- React
- TypeScript
- Tailwind CSS
- Framer Motion
- React Flow
- Zustand

## Platform modules

- **System Monitor** — real-time metrics, queue pressure, and worker scaling
- **Architecture Playground** — visual drag-and-drop system design builder
- **Incident Simulator** — response playbook testing for operational failure scenarios
- **AI Sachin Chat** — mocked architect persona for system design explanations
- **Project Architecture Visualizer** — interactive architecture diagram exploration
- **Example Plugin** — extension reference using the shared module contract

## Project structure

```text
app/
	[...slug]/page.tsx
	globals.css
	layout.tsx
	page.tsx

src/
	config/
	core/
		application/
		domain/
		simulation-engine/
	modules/
		ai-chat/
		architecture-playground/
		incident-simulator/
		projects/
		system-monitor/
	platform/
		event-bus/
		module-registry/
		plugin-loader/
		shell/
	plugins/
		example-plugin/
	shared/
		design-system/
		hooks/
		types/
		utils/
```

## Getting started

### Install dependencies

```bash
npm install
```

### Run the development server

```bash
npm run dev
```

### Build for production

```bash
npm run build
```

## Architecture docs

- `ARCHITECTURE.md` — layered architecture, shell composition, and event flow
- `PLUGIN_GUIDE.md` — plugin contract and extension workflow

## Design notes

- Domain logic stays framework-independent in `src/core/domain`
- Simulation logic is reusable across features in `src/core/simulation-engine`
- Shell concerns stay in `src/platform`
- Feature modules communicate through a typed event bus instead of direct imports
- Shared UI primitives live in `src/shared/design-system`

## Future directions

- remote plugin manifests
- persisted simulation sessions
- real AI backend for Sachin Chat
- richer topology scoring in the architecture playground
- trace/replay tooling for incident scenarios
