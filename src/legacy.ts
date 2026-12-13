import { execFile } from 'node:child_process'
import { promisify } from 'node:util'
import type { Terminal } from './model.ts'

const run = promisify(execFile)

// Keep the inherited session/socket. Never resolve a target by display name or focus.
function pane(id: unknown): string {
  if (typeof id !== 'string' || !/^w[1-9]\d{0,19}:p[1-9]\d{0,19}$/.test(id))
    throw new Error('Expected a Herdr pane ID such as w1:p2')
  return id
}

async function agent(...args: string[]): Promise<string> {
  try {
    const { stdout } = await run(process.env.HERDR_BIN_PATH || 'herdr', ['agent', ...args], {
      encoding: 'utf8', timeout: 3000, maxBuffer: 1024 * 1024,
    })
    return stdout
  } catch (error) {
    const { code, killed } = error as NodeJS.ErrnoException & { killed?: boolean }
    if (code === 'ENOENT') throw new Error('Herdr executable missing. Check PATH or HERDR_BIN_PATH.')
    if (code === 'ERR_CHILD_PROCESS_STDIO_MAXBUFFER') throw new Error('Herdr output exceeded 1 MiB')
    throw new Error(`Herdr agent ${args[0]} ${killed ? 'timed out' : 'failed'}. Check the Herdr session.`)
  }
}

const field = (value: unknown) => typeof value === 'string' && value ? value : undefined

export async function listLegacy(): Promise<Terminal[]> {
  const output = await agent('list')
  let result
  try { result = JSON.parse(output)?.result }
  catch { throw new Error('Invalid JSON from Herdr agent list') }
  if (result?.type !== 'agent_list' || !Array.isArray(result.agents))
    throw new Error('Unexpected Herdr agent list')
  return result.agents.map((a: Record<string, unknown>): Terminal => {
    const identity = field(a.terminal_id)
    if (!identity) throw new Error('Missing Herdr terminal ID')
    return {
      address: pane(a.pane_id), identity, created_ms: 0, state: 'live',
      workspace: field(a.workspace_id), tab: field(a.tab_id),
      name: field(a.name),
      title: field(a.title) ?? field(a.terminal_title_stripped) ?? field(a.terminal_title),
      cwd: field(a.foreground_cwd) ?? field(a.cwd) ?? '',
      status: { state: field(a.agent_status) ?? 'unknown', app: field(a.display_agent) ?? field(a.agent) },
      // A screen revision changes with every repaint. Only state transitions should re-open work.
      turn: typeof a.state_change_seq === 'number' ? a.state_change_seq : 0,
    }
  })
}

export async function readLegacy(address: string): Promise<string> {
  // Unlike list, the read CLI unwraps result.read.text and prints plain text.
  return agent('read', pane(address), '--source', 'visible', '--format', 'text')
}

export async function focusLegacy(address: string): Promise<void> {
  await agent('focus', pane(address))
}
