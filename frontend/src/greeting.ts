// 提示：在 GitHub 网页直接修改下方 DEMO_BANNER 文案（不要留空）并提交 PR，即可仅触发前端 CI！
export const DEMO_BANNER: string = 'gcrelay Frontend Sandbox Ready'

export interface GreetingOptions {
  name: string
  role?: string
}

/**
 * Normalizes a label or route tag into lowercase kebab-case.
 */
export function sanitizeTag(raw: string): string {
  return raw
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9-_]+/g, '-')
    .replace(/^-+|-+$/g, '')
}

/**
 * Formats a concise greeting string for the playground UI demo.
 */
export function formatGreeting(input: string | GreetingOptions): string {
  const opts: GreetingOptions = typeof input === 'string' ? { name: input } : input
  const cleanName = opts.name.trim() || 'Explorer'
  const cleanRole = (opts.role || '').trim()
  if (cleanRole) {
    return `[${DEMO_BANNER}] Welcome, ${cleanName} (${cleanRole})!`
  }
  return `[${DEMO_BANNER}] Welcome, ${cleanName}!`
}
