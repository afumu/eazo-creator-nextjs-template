import { requireAuth as sdkRequireAuth, type AuthResult } from "@eazo/sdk/server";
import { getDevUser } from "./dev";

export function requireAuth(request: Parameters<typeof sdkRequireAuth>[0]): AuthResult {
  const user = getDevUser(request.headers.get("x-eazo-session"));
  return user ? { ok: true, user } : sdkRequireAuth(request);
}

/** For public routes only. Reject invalid credentials even when sign-in is optional. */
export function optionalAuth(
  request: Parameters<typeof sdkRequireAuth>[0],
): AuthResult | { ok: true; user: null } {
  if (request.headers.get("x-eazo-session") === null) return { ok: true, user: null };
  return requireAuth(request);
}

export type { User, AuthResult } from "@eazo/sdk/server";
