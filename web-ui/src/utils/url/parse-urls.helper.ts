/**
 * Разбивает многострочный текст на список непустых URL.
 */
export function parseUrls(value: string): string[] {
  return value
    .split('\n')
    .map((line) => line.trim())
    .filter(Boolean)
}
