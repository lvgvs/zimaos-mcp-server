import type { ScopeChallengeHandler } from "@modelcontextprotocol/server";
import { READ_SCOPE } from "./oauth.js";

export const MUTATION_SCOPES: Readonly<Record<string, string>> = Object.freeze({
  start_app: "mcp:app:control",
  stop_app: "mcp:app:control",
  restart_app: "mcp:app:control",
  edit_app_compose: "mcp:app:edit",
  install_app_from_compose: "mcp:app:install",
  install_app_from_store: "mcp:app:install",
  uninstall_app: "mcp:app:uninstall",
  restart_device: "mcp:system:control",
});

/** SDK evaluates this before invocation in modern and legacy HTTP. Never grant deployment flags. */
export function mutationAuthorization(
  name: string,
  oauth: boolean | undefined,
): { scopeChallenge?: ScopeChallengeHandler } {
  if (!oauth) return {};
  const scope = MUTATION_SCOPES[name];
  if (!scope) throw new Error("Missing mutation scope policy");
  return {
    scopeChallenge: ({ authInfo }) => {
      const scopes: [string, string] = [READ_SCOPE, scope];
      if (!scopes.every((required) => authInfo?.scopes.includes(required))) {
        return { scopes, errorDescription: "Additional authorization is required." };
      }
      return undefined;
    },
  };
}
