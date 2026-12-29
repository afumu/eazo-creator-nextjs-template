# Next.js quickstart for generated Apps

Use only the sections your feature needs. Paths start at the App root. The items example shows private records. Adapt its names and design to the request.

## Page and session

Replace the placeholder in `src/app/page.tsx`. Keep the installed layout, Astryx provider, SDK, safe areas and profile sync. Use the setup component signatures and aliases. Write a single language directly in JSX using the configured locale. For calendar records, use the same user-local day in the page, API and MCP.

```tsx
"use client";
import { usePathname } from "next/navigation";
import { auth } from "@eazo/sdk";
import { useEazo } from "@eazo/sdk/react";
import { Button } from "@astryxdesign/core/Button";

export default function Page() {
  if (usePathname() === "/eazo-cover-preview") {
    return <div data-eazo-cover-root>Sample items</div>;
  }
  return <Live />;
}

function Live() {
  const signedIn = useEazo(s => s.auth.authenticated);
  return signedIn ? <>My items</> : <Button label="Sign in" onClick={() => void auth.login()} />;
}
```

Replace both example views with your UI. Use fixed synthetic data in the cover branch without live hooks, storage or network. For public submissions keep the form available when signed out. Use `AppAgentButton` from `@/components/app-agent-button` for optional delegation.

## Client requests

In `src/lib/api/items.ts`, use the session and locale aware fetch wrapper. Handle failures in the UI and keep unsaved input for retry.

```ts
import { request } from "@/lib/api/request";

export async function addItem(title: string) {
  const res = await request("/api/items", {
    method: "POST", headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ title }),
  });
  if (!res.ok) throw new Error("Save failed");
  return (await res.json()).item as { id: number; title: string };
}
```

For GET use `request("/api/items")`. For PATCH or DELETE use an item route with a validated ID and enforce ownership there. Never accept the caller's user ID from the body.

## Shared server code

In `src/lib/db/schema/items.ts` define your table. Append exports to the schema and query directories' respective `index.ts` files. Keep the existing users exports.

```ts
import { pgTable, serial, text, varchar } from "drizzle-orm/pg-core";
import { users } from "./users";

export const items = pgTable("items", {
  id: serial("id").primaryKey(),
  userId: varchar("user_id", { length: 128 }).notNull().references(() => users.id),
  title: text("title").notNull(),
});
```

In `src/lib/db/queries/items.ts` share validation and scoped queries across API and tools. Ensure the user exists before writes, even when MCP runs before profile sync. Insert only if absent to preserve existing profile fields.

```ts
import { eq } from "drizzle-orm";
import { z } from "zod";
import { db } from "@/lib/db/client";
import { users } from "@/lib/db/schema/users";
import { items } from "@/lib/db/schema/items";

export const input = z.object({ title: z.string().trim().min(1).max(120) });
export function listItems(userId: string) {
  return db.select().from(items).where(eq(items.userId, userId));
}
export async function createItem(userId: string, value: unknown) {
  const { title } = input.parse(value);
  await db.insert(users).values({ id: userId }).onConflictDoNothing({ target: users.id });
  const [item] = await db.insert(items).values({ userId, title }).returning();
  return item;
}
```

Generate a migration from the App root with `python3 <skill>/scripts/database/generate_migration.py --name initial_items`. Review SQL and follow the Skill database guide before `bun run db:migrate`.

## Routes and access

In `src/app/api/items/route.ts` return the auth failure directly. Apply the same guard to reads, then call `listItems(auth.user.id)`.

```ts
import type { NextRequest } from "next/server";
import { requireAuth } from "@/lib/auth";
import { input, createItem } from "@/lib/db/queries/items";

export async function POST(req: NextRequest) {
  const auth = requireAuth(req);
  if (!auth.ok) return auth.response;
  const data = input.safeParse(await req.json().catch(() => null));
  if (!data.success) return Response.json({ error: "Invalid title" }, { status: 400 });
  return Response.json({ item: await createItem(auth.user.id, data.data) }, { status: 201 });
}
```

- Shared records require membership checks. For management verify the organizer's role or ownership on the server.
- Open forms use `optionalAuth(req)` from `@/lib/auth` with the same failure guard. Use a nullable author column and `auth.user?.id ?? null`. Check the target accepts submissions and enforce limits. Only upsert signed-in authors. Anonymous submission grants no read, edit or delete rights.
- Keep `GET /api/user/profile`. When full profile data is available use `upsertUser({ id, email, name, avatarUrl })` from `@/lib/db/queries`.

## MCP

Create one file per action, e.g. `src/lib/mcp/tools/list-items.ts`. In `src/lib/mcp/server.ts`, import each registration and call it inside `buildMcpServer` before returning the server, e.g. `registerListItems(server, userId)`. Keep the authenticated transport at `/api/mcp`.

```ts
import type { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { listItems } from "@/lib/db/queries/items";

export function registerListItems(server: McpServer, userId: string) {
  server.registerTool("list_items", {
    description: "List my items", annotations: { readOnlyHint: true },
  }, async () => ({
    content: [{ type: "text", text: JSON.stringify(await listItems(userId)) }],
  }));
}
```

For a companion write tool use `inputSchema: input.shape` and call `createItem(userId, args)` in its handler. Use domain names and the Skill's MCP conventions. Never take an identity from tool arguments.
