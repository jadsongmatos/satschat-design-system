# @satschat/design-system

Standalone design system extracted from SatsChat Messenger — Art-Deco "Vault" aesthetic with gold + sapphire accents on ink-dark surfaces.

## Installation

```bash
pnpm add @satschat/design-system
# or
npm install @satschat/design-system
```

## Usage

### Import components

```tsx
import { Button, Input, Dialog } from '@satschat/design-system'
```

### Import styles

In your root CSS file:

```css
@import '@satschat/design-system/styles.css'
```

### Dark mode

The design system uses **explicit `.dark` class** scoped to surface containers (not on `<html>`). Apply it locally to chat/login/profile containers:

```tsx
<div className="dark">
  <Button variant="primary">Send</Button>
</div>
```

## Components

| Component | Variants |
|-----------|----------|
| Button | primary, secondary, danger, outline |
| Input | text, email, password, number, url + showToggle |
| Textarea | auto-resize |
| Label | basic |
| RadioGroup | options array |
| Slider | radix slider |
| Dialog | radix dialog |
| Combobox | base-ui combobox |

## Design Tokens

- **Colors**: Gold (`#c8aa6e`) + Sapphire (`#0ac8ff`) on Ink-dark surfaces
- **Typography**: Space Grotesk (UI), Cinzel (display), Cormorant Garamond/Spectral (body), JetBrains Mono (code)
- **Animations**: `animate-hex-sheen`, `animate-hex-pulse`, `animate-check-pop`, `animate-type-dot`

## Development

```bash
pnpm install
pnpm storybook      # Start Storybook dev server (port 6006)
pnpm build-storybook # Build static Storybook
pnpm test           # Run unit tests (Vitest)
pnpm lint           # ESLint
```

## Tech Stack

- React 19
- Tailwind CSS 4.0 (`@theme` tokens)
- shadcn/ui (new-york style)
- Radix UI primitives
- @base-ui/react
- Storybook 10
- Vitest

## License

MIT
