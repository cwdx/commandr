import { execFile } from 'node:child_process'
import { createHash } from 'node:crypto'
import { realpath } from 'node:fs/promises'
import { promisify } from 'node:util'
import type { Checkout } from './model.ts'

const run = promisify(execFile)

async function git(cwd: string, ...args: string[]) {
  // A parent Git hook can export GIT_DIR, GIT_INDEX_FILE, etc. Honor only the chosen checkout.
  const env = Object.fromEntries(Object.entries(process.env).filter(([k]) => !k.startsWith('GIT_')))
  try {
    const { stdout } = await run('git', ['--no-optional-locks', '-c', 'core.fsmonitor=false', ...args], {
      cwd, env, encoding: 'utf8', timeout: 3000, maxBuffer: 1024 * 1024,
    })
    // A lossy decode can hide a filename or make two patches hash the same.
    if (stdout.includes('\ufffd')) throw new Error('Git output contains replacement characters')
    return stdout
  } catch (error) {
    const { code, killed } = error as NodeJS.ErrnoException & { killed?: boolean }
    if (code === 'ERR_CHILD_PROCESS_STDIO_MAXBUFFER') throw new Error('Git output exceeded 1 MiB')
    if (error instanceof Error && error.message.startsWith('Git output')) throw error
    if (killed) throw new Error('Git review timed out')
    throw new Error(`Git ${args[0]} failed. Check --repo and your Git installation.`)
  }
}

// Porcelain v2 with -z preserves spaces and embedded newlines. Renames appear as delete + add.
function file(record: string) {
  if (record.startsWith('? ')) return '?? ' + record.slice(2)
  const [kind, xy, ...fields] = record.split(' ')
  const name = fields.slice(kind === 'u' ? 8 : 6).join(' ')
  if (!['1', 'u'].includes(kind) || xy?.length !== 2 || !name) throw new Error('Invalid Git status')
  return xy.replaceAll('.', ' ') + ' ' + name
}

// Only call for explicit, trusted local --repo paths. Never use a terminal's reported cwd.
export async function inspect(root: string): Promise<Checkout> {
  if (!root) throw new Error('Expected a local checkout for --repo')
  root = await realpath((await git(root, 'rev-parse', '--show-toplevel')).replace(/\n$/, ''))
  const diff = ['--no-ext-diff', '--no-textconv', '--no-color', '--no-renames', '--full-index', '--']
  const [status, staged, unstaged] = await Promise.all([
    git(root, 'status', '--porcelain=v2', '--branch', '--no-ahead-behind', '-z', '-uall', '--no-renames'),
    git(root, 'diff', '--cached', ...diff),
    git(root, 'diff', ...diff),
  ])
  const records = status.split('\0')
  const branch = records.find(s => s.startsWith('# branch.head '))?.slice(14)
  if (!branch || !status.startsWith('# branch.oid ')) throw new Error('Missing Git HEAD information')
  const files = records.filter(s => s && !s.startsWith('# ')).map(file)
  const patch = [staged && 'Staged\n' + staged, unstaged && 'Unstaged\n' + unstaged].filter(Boolean).join('\n')
  const hash = createHash('sha256').update(status).update('\0').update(patch).digest('hex')
  return { root, branch, files, patch, hash }
}
