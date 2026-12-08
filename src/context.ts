/**
 * Context size of a session after a step, from the step's token usage: everything the model read plus what it wrote.
 * This is the same sum the host shows as the session's context. Returns `undefined` for usage it cannot read.
 */
export function contextTokens(usage: unknown): number | undefined {
  if (typeof usage !== "object" || usage === null) return undefined;
  const { input, output, reasoning, cache } = usage as Record<string, unknown>;
  if (typeof cache !== "object" || cache === null) return undefined;
  const { read, write } = cache as Record<string, unknown>;
  const parts = [input, output, reasoning, read, write];
  if (!parts.every((part): part is number => typeof part === "number" && Number.isFinite(part))) return undefined;
  return parts.reduce((sum, part) => sum + part, 0);
}
