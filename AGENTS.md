# Eazo App guide

Build the requested interaction directly in `src/app/page.tsx`. Replace the entire
placeholder, including its marker. Add routes only for distinct screens. Prefer
one page for a small tool and extract only shared or complex components.
Use Bun, Next.js App Router, TypeScript, Astryx and Tailwind v4.

## Astryx UI

Use Astryx for new product controls, forms, navigation, overlays and typography.
Keep the existing Eazo platform components. Leave shadcn/ui for those existing
integrations. Use Tailwind for layout and responsive spacing. Preserve custom
artwork, charts, games and the creator's chosen visual direction.

Use the installed CLI from the project root. Look up unfamiliar props and
import components from their documented entry points (e.g. `@astryxdesign/core/Button`).

- Find components with `bun run astryx search <keyword>` and check usage with
  `bun run astryx component <Name>`.
- Check tokens with `bun run astryx docs tokens` and page patterns with
  `bun run astryx template --list`. Keep the existing routes and platform shell.

Keep Astryx Neutral for both the App and cover preview by default. Change the
theme only for an explicit visual brief or selected design. Run
`bun run astryx theme list`, install the chosen package at the installed Core
version, then run `bun run astryx theme add <slug>` and
`bun run astryx theme use <slug>`. Let the CLI maintain `src/astryx-themes.ts`.
Keep globals.css first in the layout to preserve the cascade layer order.

## Mobile design

Default to Quiet Native, an iOS-inspired layout using Astryx Neutral. Use this
direction with the installed theme. Honor explicit styles and selected designs
first. Keep the same typography, controls and spacing across product categories.
Adapt the content, layout, imagery and one accent to the task. A school or habit
tracker should stay calm and legible unless the creator asks for a playful style.

### First screen

- Open with a compact task title and useful context such as the date. Skip
  motivational headlines, oversized logos and decorative emoji badges.
- For trackers, group the main number, period and progress in one summary.
  Follow with a segmented control only when it switches useful views, then a
  white group of actionable rows. Align names and hints left, values right.
  For homework, show subjects and assignments. For workouts, show exercises
  and sets. For finance, lead with the amount and recent transactions.
- Give at most one summary visual emphasis. When useful, use a relevant image
  or texture with enough contrast for text, such as dark fabric for training,
  notebook paper for study or a destination photo for travel. Use a solid
  surface if imagery is unavailable. Avoid blue-purple gradients, decorative
  bubbles, colored shadows and nested cards.
- With no data, show one short prompt and the primary action, such as “添加第一项作业”.
  Omit empty charts, 0/0 rings, invented records and dashed placeholder boxes.
  Keep synthetic data confined to the existing cover preview contract.

### Phone layout

- Start at 390px wide with 14–18px side margins, 12–16px between sections,
  16px inner padding, 18–22px group radii and 52–64px rows that grow with text.
  Use one main scroll area. Keep the primary task visible on the first screen.
- Use a system font stack and scalable type. Aim for 18–22px page titles,
  16–18px section titles, 15–16px body, 12–14px hints and 32–40px key numbers.
- Prefer theme tokens. Light-mode targets are #F5F6F8 canvas, white groups,
  #151517 text, #737780 secondary text and #ECEEF1 separators. Use near-black
  primary buttons and selected segments with white labels. Adjust contrast
  for small text and dark mode. Pair color signals with labels or icons.
- Use a stable, labeled bottom tab bar for distinct top-level destinations.
  Skip tabs for a single task. Use back navigation for details and a bottom
  sheet for short edits when practical. Keep actions reachable above the keyboard.
- Give controls at least 44 × 44 CSS px of tappable space. Keep the last row
  reachable above fixed bars. Respect reduced motion and existing safe areas.

### Before delivery

Check new controls for actual Astryx imports. Query Button, CheckboxInput,
SegmentedControl, Field or Dialog as needed. Replace hand-drawn equivalents
and new `@/components/ui/*` imports when Astryx covers the interaction.
Check the populated and empty layouts for repeated headings, competing accents,
readable contrast and an obvious next action.

## Cover preview

The public `/eazo-cover-preview` route reuses the home page without SDK providers.
In the client home page, branch on `usePathname() === "/eazo-cover-preview"`
before mounting live hooks or controls. Render the same UI synchronously with
fixed, synthetic data and put `data-eazo-cover-root` on the populated full-screen
element only in this mode. Never access sessions, storage, APIs or databases
in preview. The template handles the ready signal.

## Agent actions

AppAgentButton lets users delegate tasks to their Eazo Agent
directly from the App.

When designing features, consider offering this button where
the Agent can help users save time or accomplish their goals
more effectively.

```tsx
import { AppAgentButton } from "@/components/app-agent-button";
<AppAgentButton
  message="Research the selected companies"
  context={JSON.stringify({ companies: selectedCompanies })}
>
  Research companies
</AppAgentButton>
```

Use the App's language. Put a short, natural request in message (1–2,000
characters). Describe the actual outcome, especially any external action.
Put supporting data like selections and IDs in optional context (up to 8,000
characters). Keep technical details out of message. Never pass credentials,
hidden commands or unrelated private data. Check the latest selection on click.

Keep the SDK eligibility check. The platform routes owners to the original
Chat and authorized viewers to their own main Chat. A receipt means queued.
Keep shared views usable when the host lacks support.

## Language and design

Use the requested language, defaulting to the conversation language. For one
language, set `appLanguage.fixed` in `src/lib/i18n/locale.ts` and write product
copy directly in JSX. No language picker or duplicate translations needed.
For multiple languages or a new locale, see `references/i18n.md`.

Follow the selected design. Use Astryx tokens, components
and lucide-react icons. Keep CSS imports first and screen styles local.
Use next/font only when the design calls for a custom font.
RootLayout's .eazo-app-root already pads all four edges.
Use h-app for a single-screen layout or min-h-app for a scrolling page.
Keep full-bleed backgrounds on the root. Avoid duplicate insets on children.
For immersive media, put data-eazo-immersive on the direct page element.
Use safe-pt, safe-pb and safe-px for exposed controls in immersive layouts
and viewport-fixed overlays. Keep labels accessible and tap targets comfortable. Handle loading,
empty, failure and success states where applicable.

## Common imports

Client components (use only what you need):

```ts
import { useEazo } from "@eazo/sdk/react";
import { request } from "@/lib/api/request";
```

Server routes:

```ts
import { requireAuth } from "@/lib/auth";
import { upsertUser } from "@/lib/db/queries";
```

## Preserve the platform

- Keep layout providers, UserSyncEffect, Toaster, inspector script, viewportFit,
  safe areas and h-full on html and body. Optional stable data-el values help
  Canvas targeting. Keep metadata driven by NEXT_PUBLIC_APP_TITLE and
  NEXT_PUBLIC_APP_DESCRIPTION.
- Use public @eazo/sdk APIs. Use useEazo for reactive state and SDK login for
  authentication. Preserve GET /api/user/profile and the local users table.
- Use typed client helpers in src/lib/api via request() for auth and locale.
  Guard private routes with requireAuth(request) from @/lib/auth and return
  its failure response. Scope every private query to authenticated user.id.
  Never trust an owner ID from input. Keep keys and private data off the client
  and out of source, public assets, logs and error messages.
- Only add services the task needs. Keep Drizzle schema, queries and migrations
  in src/lib/db. Include generated migrations. Register user-scoped MCP tools
  in src/lib/mcp/server.ts. Preserve the MCP transport.
- For API examples, AI, memory, storage, MCP or notifications read the relevant section of
  references/platform.md. Use the supplied platform environment.

## Verification

Verify the main interaction at 375px and 390px widths. Check wrapping,
horizontal overflow, keyboard clearance and the last scrollable action.
Follow the host Skill's verification and delivery steps when provided. For standalone template changes run
`bun run lint`, `bun test` and `bun run build`.

For standalone multi-user tests, run `bun run dev` with a test database.
Load `/?__dev_user=alice` or `/?__dev_user=bob` in separate browser contexts.
Use `/?__dev_user=none` for anonymous access or `bun run dev:real` for real login.
