import fs from 'node:fs'
import path from 'node:path'
import { execFileSync } from 'node:child_process'
import { fileURLToPath } from 'node:url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const frontendRoot = path.resolve(__dirname, '..')
const srcDir = path.join(frontendRoot, 'src')

const tsFiles = fs
  .readdirSync(srcDir)
  .filter((name) => name.endsWith('.ts'))
  .sort()

if (tsFiles.length === 0) {
  console.error('ERROR: No TypeScript files found under frontend/src/')
  process.exit(1)
}

let hasLintError = false
for (const file of tsFiles) {
  const fullPath = path.join(srcDir, file)
  const content = fs.readFileSync(fullPath, 'utf8')
  const lines = content.split('\n')
  lines.forEach((line, idx) => {
    if (line.includes('TODO_FAIL_CI')) {
      console.error(`LINT ERROR: ${file}:${idx + 1} contains forbidden marker TODO_FAIL_CI`)
      hasLintError = true
    }
    if (/\bconsole\.log\s*\(/.test(line)) {
      console.error(`LINT ERROR: ${file}:${idx + 1} contains console.log (please remove debug logs)`)
      hasLintError = true
    }
  })
}

if (hasLintError) {
  process.exit(1)
}

console.log(`Frontend static check passed (${tsFiles.length} TypeScript files).`)
console.log('Running Node.js native TypeScript unit tests...')

execFileSync(process.execPath, ['--test', 'src/greeting.test.ts'], {
  cwd: frontendRoot,
  stdio: 'inherit',
})
