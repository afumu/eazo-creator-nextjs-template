# Eazo App guide

Build the requested interaction directly in `src/app/page.tsx`. Replace the entire
placeholder, including its marker. Add routes only for distinct screens. Prefer
one page for a small tool and extract only shared or complex components.
Use Bun, Next.js App Router, TypeScript, Astryx and Tailwind v4.

## Mobile-first

Use the official Astryx workflow below in the existing Eazo shell. The host's
`data.astryx.recommendation` completes step 1. Adapt the recommended layout
inside the existing page, preserving routes, providers and platform controls.
For a fallback match, build from the suggested components in this shell.
Look up props together, e.g. `bunx astryx component Button Dialog TextInput`.

### Visual design

- Follow the user's visual direction and brand. Design around the audience,
  content and main interaction. Examples can inform an original composition.
- For everyday tools, trackers and shared lists, default to neutral backgrounds
  and surfaces. Use `<Card>` (default) or `<Card variant="muted">` for summaries
  and forms. Avoid large decorative color fills such as `variant="orange"`.
- Keep primary and secondary actions monochrome. Establish hierarchy with
  typography, spacing and contrast. Reserve color for meaningful states,
  feedback, data highlights and small accents. Choose UI colors independently
  of the App icon.
- Photography, illustration, motion or expressive themes can suit stories,
  portfolios and gifts. Use Astryx primitives, props and theme tokens across
  light and dark modes.
- When the host shows the App name and icon, avoid repeating them as a header.
- If setup supplies `data.hero`, `HeroCard` from `@/components/hero-card` is
  optional. Use it for a single focal point if the image helps. Keep the same
  choice in the cover preview. Lists and forms often work well on plain surfaces.

### Layout and touch

- Prefer one scrolling column on phones. Fit tables, dialogs and sheets within
  the available safe width, including at larger text sizes.
- Keep touch targets at least 44 × 44 CSS pixels and actions above the keyboard.
- Keep `.eazo-app-root` and its four safe insets. Use `h-app` for a single screen
  or `min-h-app` for scrolling pages. Avoid double padding on children.
- For immersive media, put `data-eazo-immersive` on the direct page element.
  Use `safe-pt`, `safe-pb` and `safe-px` on exposed controls and fixed overlays.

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

## Language

Use the requested language, defaulting to the conversation language. For one
language, set `appLanguage.fixed` in `src/lib/i18n/locale.ts` and write product
copy directly in JSX. No language picker or duplicate translations needed.
For multiple languages or a new locale, see `references/i18n.md`.

## Common imports

Client components (use only what you need):

```ts
import { useEazo } from "@eazo/sdk/react";
import { request } from "@/lib/api/request";
```

Server routes:

```ts
import { optionalAuth, requireAuth } from "@/lib/auth";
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
- For open submissions (e.g. RSVPs), let signed-out visitors submit directly.
  Use optionalAuth(request) only on public routes. Reject invalid sessions.
  A null author grants no rights to read, edit or delete responses. Keep private
  operations and MCP behind requireAuth.
- New Next.js Apps include a managed database. Persist records there via App APIs.
  Never save business data to localStorage, sessionStorage, IndexedDB or cookies,
  including on errors. Keep transient UI state in memory. Preserve platform login and locale.
- For durable records, include Drizzle schema, queries and migrations in src/lib/db.
  Register the core read and write tools in src/lib/mcp/server.ts. Reuse the same
  server queries, input validation and access rules for App APIs and MCP tools.
- For API examples, AI, memory, storage, MCP or notifications read the relevant section of
  references/platform.md. Use the supplied platform environment.

## Verification

For generated Apps follow the host Skill's verification and release steps.
Start with one phone width (390px). Check wrapping, horizontal overflow, keyboard
clearance and the last scrollable action. Expand to 375px if layout is uncertain.
The host runs Astryx doctor during verification and reuses a passing result
for unchanged source at release. Skip separate doctor and production builds.

For standalone template changes, run `bun run lint`, `bun test` and `bun run build`.

For standalone multi-user tests, run `bun run dev` with a test database.
Load `/?__dev_user=alice` or `/?__dev_user=bob` in separate browser contexts.
Use `/?__dev_user=none` for anonymous access or `bun run dev:real` for real login.

<!-- ASTRYX:START -->
Astryx v0.7.36 · 180 components
CLI: run every command as `bunx astryx <cmd>` (shown below as `astryx ...`).

SETUP (once, in app entry e.g. main.tsx) — without these, components render unstyled:
  import "@astryxdesign/core/reset.css";
  import "@astryxdesign/core/astryx.css";
  reset.css makes the page follow the OS light/dark setting. Existing app whose own colors don't follow it (no light-dark() or prefers-color-scheme): add :where(html:not([data-theme])) { color-scheme: light } after the imports, plus .dark { color-scheme: dark } if it puts .dark on <html>. A <Theme> doesn't change the app's own colors.

WORKFLOW — start every page from a template, never from scratch:
1. `astryx build "<idea>"` — names the template to scaffold from and the parts it lacks.
2. `astryx template <name> <path>` — scaffold it; keep its frame, gap and padding; replace the content.
3. `astryx component <Name>` to read props before using one; `astryx template <Block>` prints a block example to read for a part it lacks. Astryx names differ from other libraries: buttons, badges, tokens and tabs take their text in `label` (Text, Heading and Link take children), booleans start with `is` or `has` (`isOpen`, `isDisabled`), and every input takes `value` and `onChange`.
Changing an existing page? Keep it: skip step 2 and add components inside its sections; read a block example when it helps.
Before you deliver a build, run `astryx doctor --built <dir>`; don't deliver it if it fails.
When asked to share a page as one file, run `astryx experimental export <page.tsx>`: the file opens anywhere and its controls work; `--reverse` gets the source back.

RULES:
- No <div> — components handle all layout and spacing.
- Read `astryx docs layout` before changing a template's frame.
- Dense data = rows (Table, List/Item), not Card-wrapped lists. Badge = counts only.
- Style with component props first, then Tailwind utilities backed by tokens. No raw hex/px.
- Palettes and custom colors go through the theme, never :root overrides; so does a denser or roomier app, never gap and padding changes page by page. A change to one kind of part (the sidebar, its selected item, the gaps in a form) is a theme change too, not props on one page. Run `astryx theme add <slug>` to import; in code, extend an imported theme to customize it; `theme eject <slug>` only forks source. See `astryx docs theme`.
- SELF-CHECK: re-read the file; replace any style={{…}}, raw <div>/<span>, imported .css/@apply, or hardcoded/arbitrary value (bg-[#fff], p-[13px]) with the component or a token-backed utility.

`astryx help` lists every command. Key ones beyond the workflow:
  search "<query>"   find any component / hook / doc / template
  discover <words>   integrations you could add
  docs <topic>       getting-started, principles, tokens, theme … (`astryx docs` lists all)
  docs cli           commands and API reference
  docs authoring     build an integration package, and every field it holds
  upgrade --from <old version> --apply   run after a dependency bump
To remove this block, run `astryx init --remove-agents`, which removes it from the agent files at the project root and in the folder you run it in; from any other file it leaves, delete everything from ASTRYX:START to ASTRYX:END.
<!-- ASTRYX:END -->
