/** Source ids cited inline as [@id] or [@a,b] in a piece of rich text. */
export function citedIds(text: string): Set<string> {
  return new Set([...text.matchAll(/\[@([^\]]+)\]/g)].flatMap((m) => m[1].split(',').map((id) => id.trim())));
}
