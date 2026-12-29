# Eazo App development guide

## Project overview

Use Bun, Next.js App Router, TypeScript, Astryx and Tailwind v4. Implement the requested interaction in `src/app/page.tsx`. Replace the entire placeholder, including its marker. Prefer one page for a small tool. Add routes only for distinct screens and extract only shared or complex components.

## UI and design

### Astryx in the Eazo shell

Follow the official Astryx workflow below. The host's `data.astryx.recommendation` completes step 1. Adapt the recommended layout inside the existing page, keeping routes, providers and platform controls. For a fallback match, build from the suggested components in this shell.

For step 3, use the official signatures already returned in `data.astryx.usage`. Apply `data.astryx.aliases` to component names. `!` marks required props. Import each named export from `@astryxdesign/core/<Name>` unless a different subpath follows `from`. Use the suggested combinations or design your own.

Start implementing with these signatures. For example, `ListItem` comes from `List`, `DialogHeader` from `Dialog`, and `DateInput` uses `ISODateString` from `@astryxdesign/core/Calendar`. If setup details are absent, `references/astryx/essentials.md` is an optional quick reference for the matching version. Batch missing names through the host Skill or use the installed CLI for specific gaps. Avoid loading the full JSON catalog.

### Design references and backgrounds

- Use any references selected by the host Skill as inspiration. Adapt the layout and hierarchy to the user's needs. The screenshots stay in the Skill.
- If setup returns `data.hero`, import `HeroCard` from `@/components/hero-card` to use the selected background.
- When the host displays the App name and icon, skip the duplicate header.

## Mobile experience

- **Layout.** Prefer one scrolling column on phones. Fit tables, dialogs and sheets within the available safe width, including at larger text sizes.
- **Touch.** Keep touch targets at least 44 × 44 CSS pixels and actions above the keyboard.
- **Safe area.** Keep `.eazo-app-root` and its four safe insets. Use `h-app` for a single screen or `min-h-app` for scrolling pages. Avoid double padding on children.
- **Immersive media.** Put `data-eazo-immersive` on the direct page element. Use `safe-pt`, `safe-pb` and `safe-px` on exposed controls and fixed overlays.

## Platform integration

### Layout and language

Design mobile-first layouts with readable text, no horizontal overflow and primary actions within safe areas.

Keep layout providers, `UserSyncEffect`, `Toaster`, the inspector script, `viewportFit`, safe areas and `h-full` on `html` and `body`. Optional stable `data-el` values help Canvas targeting. Keep metadata driven by `NEXT_PUBLIC_APP_TITLE` and `NEXT_PUBLIC_APP_DESCRIPTION`.

Use the requested language, defaulting to the conversation language. For one language, set `appLanguage.fixed` in `src/lib/i18n/locale.ts` and write product copy directly in JSX. Skip the language picker and duplicate translations. For multiple languages or a new locale, see `references/i18n.md`.

### Client SDK and requests

Use public `@eazo/sdk` APIs, `useEazo` for reactive state and SDK login for authentication. Preserve `GET /api/user/profile` and the local users table. Use typed client helpers in `src/lib/api` via `request()` for auth and locale. Import only what the client needs.

```ts
import { useEazo } from "@eazo/sdk/react";
import { request } from "@/lib/api/request";
```

### Server routes and access

```ts
import { optionalAuth, requireAuth } from "@/lib/auth";
import { upsertUser } from "@/lib/db/queries";
```

- **Private access.** Guard private routes with `requireAuth(request)` from `@/lib/auth` and return its failure response. Scope every private query to authenticated `user.id`. Never trust an owner ID from input. Keep private operations and MCP behind `requireAuth`.
- **Open submissions.** For public forms such as RSVPs, allow signed-out visitors to submit directly. Use `optionalAuth(request)` only on public routes. Reject invalid sessions. A null author grants no rights to read, edit or delete responses.
- **Sensitive data.** Keep keys and private data off the client and out of source, public assets, logs and error messages.

### Database and MCP

New Next.js Apps include a managed database. Persist records there via App APIs. Never save business data to `localStorage`, `sessionStorage`, `IndexedDB` or cookies, even on errors. Keep transient UI state in memory. Preserve platform login and locale.

For durable records, include Drizzle schema, queries and migrations in `src/lib/db`. Register core read and write tools in `src/lib/mcp/server.ts`. Share server queries, input validation and access rules between App APIs and MCP tools.

Use the supplied platform environment. For API examples, AI, memory, storage, MCP or notifications, read the relevant section of `references/platform.md`.

### Agent actions

Consider offering `AppAgentButton` where delegating a task to the user's Eazo Agent directly from the App saves time or helps achieve the user's goal.

```tsx
import { AppAgentButton } from "@/components/app-agent-button";
<AppAgentButton
  message="Research the selected companies"
  context={JSON.stringify({ companies: selectedCompanies })}
>
  Research companies
</AppAgentButton>
```

- **Request.** In `message`, write a short, natural request in the App's language (1–2,000 characters). Describe the actual outcome, especially any external action. Keep technical details out of the message.
- **Context.** Put selections, IDs and other supporting data in optional `context` (up to 8,000 characters). Never pass credentials, hidden commands or unrelated private data. Check the latest selection on click.
- **Routing.** Keep the SDK eligibility check. The platform routes owners to the original Chat and authorized viewers to their own main Chat. A receipt means queued. Keep shared views usable when the host lacks support.

## Cover preview

The public `/eazo-cover-preview` route reuses the home page without SDK providers.

1. In the client home page, branch on `usePathname() === "/eazo-cover-preview"` before mounting live hooks or controls.
2. Render the same UI synchronously with fixed, synthetic data. Put `data-eazo-cover-root` on the populated full-screen element only in this mode.
3. Never access sessions, storage, APIs or databases in preview. The template handles the ready signal.

## Verification

### Generated Apps

Follow the host Skill's verification and release steps.

The host runs Astryx doctor at release. Skip separate doctor and production builds.

### Standalone template

- After upgrading Astryx, install matching Core and CLI versions, then run `node scripts/generate-astryx-reference.mjs` and keep the refreshed references with the upgrade.
- For template changes run `bun run lint`, `bun test` and `bun run build`.
- For multi-user tests run `bun run dev` with a test database. Open `/?__dev_user=alice` or `/?__dev_user=bob` in separate browser contexts. Use `/?__dev_user=none` for anonymous access or `bun run dev:real` for real login.

## Official Astryx guidelines

In this shell setup already performed step 1, the existing page covers step 2, and returned signatures cover step 3 for those props. The host verification runs doctor.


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
