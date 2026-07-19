## Using this design system

Five self-contained form primitives — `Button`, `Dialog`, `Input`, `RadioGroup`, `Slider` — from SatsChat's messenger app. No provider, no theme context, no wrapper needed: mount any component directly, it renders correctly standalone.

**Styling idiom: hardcoded Tailwind utility classes, not design tokens.** None of the five components read a CSS custom property (`var(--*)`) — colors, radii, and spacing are Tailwind utility classes baked directly into each component's `className` string (e.g. `bg-blue-600 hover:bg-blue-700 rounded-lg px-4 py-2`). There is no token package and no `cfg.tokensPkg` to swap. The one extension point every component exposes is an optional `className` prop, appended after the component's own classes — use it to add spacing/layout utilities from the outside; overriding color/shape requires editing the component's own classes, not passing tokens.

**Color vocabulary actually used:**
- Primary action: `blue-600` / `blue-700` (hover) / `blue-500` (focus ring)
- Destructive action: `red-600` / `red-700` / `red-500`
- Secondary/neutral: `gray-200` / `gray-300`, text `gray-900`
- Borders: `gray-300` (light), `gray-600` (dark)

**Dark mode is `prefers-color-scheme`-driven, not class-driven.** Every component ships `dark:` variants (e.g. `dark:bg-gray-700`, `dark:border-gray-600`), but the app declares no `@custom-variant dark` and no `darkMode` config — Tailwind v4's default applies, so dark styling activates on the OS/browser color-scheme media query. Adding a `dark` class to a wrapper does **not** toggle it in this bundle; only the environment's actual color-scheme preference does.

**Where the truth lives:** `styles.css` (`@import 'tailwindcss'` + a remote Google Fonts `@import` for Space Grotesk/JetBrains Mono — informational, not used by these 5 components) and each component's own `.prompt.md` for its exact prop shape. The compiled utility classes these components reference already ship in `_ds_bundle.css` — no separate Tailwind build step is needed to use them.

**Building with them:**
```jsx
<div className="flex flex-col gap-4">
  <Input label="Email Address" id="email" placeholder="you@example.com" />
  <Button variant="primary" size="medium">Continue</Button>
</div>
```
`Dialog` composes similarly — pass `footer={<Button>…</Button>}` for action rows (see `Dialog.prompt.md`'s "With Footer" / "Form" examples).
