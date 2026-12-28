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

Neutral is already active for both the App and cover preview. Keep it unless
another official theme better fits the brief. Run `bun run astryx theme list`,
install the selected theme package at the exact installed Core version, then run
`bun run astryx theme add <slug>` and `bun run astryx theme use <slug>`.
Let the CLI maintain `src/astryx-themes.ts`. Keep globals.css first in the layout
so the cascade layer order precedes theme styles.

## Mobile design

Default to an iOS-style experience with Astryx Neutral. Follow an explicit
creator preference or a selected design first. Otherwise infer the direction
from the main task without asking the creator to pick a style. For mixed-use
Apps, choose one direction and keep it consistent across screens and the cover.
These are layout guidelines. Only use installed Astryx themes in code.

| Main task | Direction and theme | First screen |
| --- | --- | --- |
| Everyday tools, reminders, schedules or unclear brief | iOS · Neutral | Large title, grouped rows on a subtle gray canvas, one clear action and a restrained blue accent. |
| Fitness, workouts and health tracking | Fitness · Neutral or Gothic | Lead with today's activity and a prominent start or log action. For strength training, show the previous set beside weight and reps. |
| Notes, reading and focused work | Minimal · Stone or Neutral | Prioritize readable text, whitespace, fine separators and a short list of recent items. |
| Travel, food and discovery | Lifestyle · Stone or Butter | Lead with relevant photography, useful captions and an obvious way to explore or save. |
| Learning, challenges and playful habits | Playful · Butter or Y2K | Show the next achievable step, expressive artwork and brief feedback on completion. |
| Spending, budgets and analytics | Finance · Neutral | Highlight the key amount and period, align numeric columns and group recent transactions by date. |

### Phone layout

- Design around a 390px viewport and adapt to narrower and wider screens.
  Start with 16–20px side margins, aligned content edges and one main scroll area.
  Keep the primary task visible on the first screen. Avoid desktop sidebars,
  dense dashboard grids, nested cards and decorative status bars.
- Prefer the system font stack, a clear title hierarchy and readable body text
  around 17px. Let long labels wrap and support larger text. Use theme tokens
  for surfaces and contrast. Pair color signals with labels or icons.
- Use a stable, labeled bottom tab bar for distinct top-level destinations.
  Skip tabs for a single task. Use back navigation for details and a bottom
  sheet for short edits when practical. Keep actions reachable above the keyboard.
- Give controls at least 44 × 44 CSS px of tappable space. Keep the last row
  reachable above fixed bars. Respect reduced motion and existing safe areas.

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
