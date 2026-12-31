# Local portfolio development

Run these commands from the portfolio checkout.

```sh
npm ci
npm run dev -- --hostname 127.0.0.1
```

Open [the local portfolio](http://127.0.0.1:3000/#rabbit-holes). Each topic has its own `app/rabbit-holes/<slug>/page.tsx` file. The shared topic names and slugs live in `data/rabbit-holes.ts`.

## Components and styles

The portfolio uses Next.js, TypeScript, and Tailwind CSS 4. Global styles and theme tokens live in `app/globals.css`. Site-specific components live in `components/`. The `ui` alias in `components.json` points to `@/components/ui`, so the shadcn CLI and imports resolve reusable primitives to the same folder. `@/lib/utils` provides `cn` for merging classes.

This checkout already includes `components.json`. For another existing Next.js checkout that has TypeScript and Tailwind configured, run `npx shadcn@latest init` from its root. Point `tailwind.css` in the generated configuration at its global stylesheet and set `aliases.ui` to `@/components/ui` to use the same layout. Keep `tailwind.config` empty for a Tailwind CSS 4 project with CSS-based configuration.

The button lives in `components/ui/cyber-button.tsx`. The supplied standalone example lives in `examples/cyber-button/demo.tsx`.
