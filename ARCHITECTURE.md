# Sachin System Lab Architecture

## Overview

Sachin System Lab is designed as a modular interactive engineering platform rather than a single monolithic UI. The application uses a shell-based composition model where the platform frame, navigation, registry, plugin loader, and event bus are independent from feature modules.

## Architectural Layers

### Presentation Layer

Located primarily in `app/`, `src/platform/shell`, and `src/shared/design-system`.

Responsibilities:

- Route handling with Next.js App Router
- Shell composition and navigation
- Visual design system and layout primitives
- Animation and interactivity with Framer Motion
- Module rendering via the registry

### Application Layer

Located in `src/core/application`.

Responsibilities:

- Coordinating UI-driven actions with domain logic
- Managing runtime state with Zustand
- Translating events into simulation actions
- Deriving alert lists and operational snapshots

### Domain Layer

Located in `src/core/domain`.

Responsibilities:

- Pure, framework-independent system rules
- Health calculations
- Value clamping and status derivation
- No React, no browser APIs, no external UI dependencies

### Infrastructure Layer

Distributed across `src/platform`, `app`, and project config files.

Responsibilities:

- Dynamic imports and lazy module loading
- Next.js runtime integration
- Plugin registration
- Event transport
- Styling/runtime configuration

## Core Platform Components

### App Shell

`src/platform/shell/AppShell.tsx`

The shell owns:

- persistent layout
- navigation
- the global event bridge
- the simulation tick loop
- animated page transitions

### Module Registry

`src/platform/module-registry/ModuleRegistry.ts`

The registry stores route-to-module mappings and treats both core modules and plugins as first-class citizens.

### Plugin Loader

`src/platform/plugin-loader/PluginLoader.ts`

The plugin loader bootstraps the registry with:

- lazily loaded core modules
- external plugin modules
- metadata for navigation and route resolution

### Event Bus

`src/platform/event-bus/EventBus.ts`

A lightweight typed pub/sub system used for cross-module communication.

Example events:

- `traffic:increase`
- `system:incident`
- `worker:scale`

## Simulation Engine

`src/core/simulation-engine/index.ts`

The simulation engine is reusable and framework-independent. Its functions are pure and deterministic:

- `simulateTraffic()`
- `processQueue()`
- `calculateLatency()`
- `scaleWorkers()`
- `resetSystem()`

An additional helper, `injectLatencyPenalty()`, supports incident simulation without polluting domain logic.

## Module Isolation Strategy

Each feature lives in its own module directory under `src/modules` and owns its presentation logic. Modules depend on:

- the shared design system
- the typed event bus
- application services/state when needed

Modules do **not** reach into each other directly. Communication happens through events and shared contracts.

## Micro-frontend Inspired Separation

This is not a true micro-frontend runtime, but it borrows the discipline:

- route-based feature isolation
- lazy-loaded module boundaries
- registry-driven composition
- plugin-friendly extension points
- minimal cross-feature coupling

## Design System

The reusable design system in `src/shared/design-system` provides:

- `Button`
- `Card`
- `Panel`
- `DashboardLayout`
- `MetricPanel`
- `AnimatedCounter`

This ensures a consistent look while allowing modules to stay independent.

## Data / Event Flow

1. A module publishes an event.
2. The shell-level event bridge receives it.
3. Zustand application state applies the relevant simulation change.
4. Updated metrics and alerts propagate to any subscribed modules.
5. Modules render updated UI independently.

## Extensibility

To add a new feature:

1. Create a module or plugin component.
2. Define its metadata using the `SystemLabPlugin` interface.
3. Register it through the plugin loader.
4. Optionally subscribe/publish to the event bus.

This preserves architectural consistency as the platform grows.
