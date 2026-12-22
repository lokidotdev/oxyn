# Oxyn

Animated React loaders for AI agent states, including thinking, reading, searching, and processing.

[Browse the loaders and playground](https://oxyn.space).

## Use a loader

In an existing React project configured for shadcn, add Dot Globe:

```bash
npx shadcn@latest add https://oxyn.space/r/dot-globe.json
```

Import `DotGlobe` from the file added to your project's configured components directory. For example, if the component is in `@/components/dot-globe`:

```tsx
import { DotGlobe } from "@/components/dot-globe";

export function AgentLoader({ searching }: { searching: boolean }) {
  return (
    <DotGlobe
      animation={searching ? "search" : "read"}
      color="currentColor"
      label={searching ? "Searching" : "Reading"}
    />
  );
}
```

You can also copy the component source directly from its [playground](https://oxyn.space/components/dot-globe).

## Run the site locally

This repository contains the catalog, component pages and playground. Loader source is in `src/registry/`.

```bash
pnpm install
pnpm dev
```

## License

oxyn is released under the [MIT License](LICENSE). You can use, copy, modify and ship the loaders in personal and commercial projects; keep the copyright notice with the source.
