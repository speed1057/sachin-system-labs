# Plugin Guide

## Plugin Contract

Plugins implement the `SystemLabPlugin` contract from `src/shared/types`:

- `id`: unique module identifier
- `name`: navigation/display name
- `route`: route handled by the plugin
- `component`: React component rendered by the shell
- `description`: short module description
- `category`: typically `plugin`
- `tags`: optional metadata for discovery

## Example

See `src/plugins/example-plugin/ExamplePlugin.tsx`.

The example plugin demonstrates:

- self-contained UI
- shell registration
- event bus subscriptions
- publishing platform events without direct coupling to other modules

## Registration Flow

Plugins are loaded through `src/platform/plugin-loader/PluginLoader.ts`.

Steps:

1. Export a plugin object that satisfies `SystemLabPlugin`
2. Import that plugin in the plugin loader
3. Add it to the registry bootstrap list
4. The shell navigation and route loader automatically pick it up

## Recommended Plugin Structure

```text
src/plugins/my-plugin/
  MyPlugin.tsx
```

For larger plugins, split into:

```text
src/plugins/my-plugin/
  MyPlugin.tsx
  components/
  hooks/
  model/
```

## Best Practices

- Keep plugin domain rules independent from the shell
- Prefer shared design-system components for consistent UI
- Use the event bus for communication instead of direct module imports
- Avoid mutating global state outside approved application services
- Use lazy loading for large plugin surfaces

## Event Bus Usage

Plugins can publish events:

- `traffic:increase`
- `system:incident`
- `worker:scale`

Plugins can also subscribe using `useEventSubscription()`.

## Future Extension Ideas

- External plugin manifests
- Plugin capability discovery
- Permissioned plugin APIs
- Sandboxed remote modules
- Versioned plugin contracts
