import { execFile, spawn, spawnSync } from 'node:child_process'
import { promisify } from 'node:util'
import type { Machine, Terminal } from './model.ts'

const exec = promisify(execFile)
const hc = () => process.env.COMMANDR_HC || 'hc'
function address(s: string) {
  if (!/^(?:[a-zA-Z0-9_][a-zA-Z0-9_.-]*\/)?t[a-z0-9]+$/.test(s)) throw Error('Invalid Core address')
  return s
}

function terminal(t: Terminal) {
  if (!t || typeof t.address !== 'string' || typeof t.cwd !== 'string' ||
      !Number.isSafeInteger(t.created_ms) || !['live','finished'].includes(t.state) ||
      [t.name, t.title, t.identity, t.foreground?.cwd, t.foreground?.name, t.labels?.task,
       t.status?.app, t.status?.state, t.status?.title, t.status?.kind, t.status?.msg, t.reason]
        .some(s => s != null && typeof s !== 'string')) throw Error('Unexpected Core terminal')
  address(t.address)
  return t
}
async function json(...args: string[]) {
  try {
    const { stdout } = await exec(hc(), [...args, '--json'], {
      timeout: 4500, maxBuffer: 2**20, encoding: 'utf8'
    })
    return JSON.parse(stdout)
  } catch { throw Error('hc ' + args[0] + ' failed. Check the connection and retry.') }
}
export async function machines(): Promise<Machine[]> {
  const result = await json('machine','ls')
  if (!Array.isArray(result?.machines) || result.machines.some((m: Machine) =>
    !m || [m.name, m.id, m.state].some(v => typeof v !== 'string'))) throw Error('Unexpected machine list')
  return result.machines
}
export async function get(id: string) { return terminal(await json('get',address(id))) }
export async function read(id: string): Promise<string> {
  const result = await json('read',address(id),'--lines','0')
  if (typeof result?.text !== 'string') throw Error('Unexpected screen response')
  return result.text
}
// Called only after runApp has released the TTY. The official client owns all terminal I/O.
export function attach(id: string, observe: boolean) {
  return spawnSync(hc(), ['attach', ...(observe ? ['--observe'] : []), address(id)], { stdio:'inherit' }).status
}

// One generation per child. Do not merge a reconnect into a previous sequence space.
export function subscription() {
  let seq = -1
  const rows = new Map<string, Terminal>()
  return function receive(line: string): Terminal[] | undefined {
    const msg = JSON.parse(line)
    const p = msg.method ? msg.params : msg
    if (!Number.isSafeInteger(p?.seq) || p.seq < 0) throw Error('Invalid event cursor')
    if ((seq < 0 && !msg.method) || (seq >= 0 && msg.method === 'missed')) {
      if (!Array.isArray(p.terminals) || p.seq < seq) throw Error('Invalid snapshot')
      rows.clear()
      for (const t of p.terminals) rows.set(terminal(t).address,t)
      seq = p.seq
      return [...rows.values()]
    }
    if (seq < 0) throw Error('Expected initial snapshot')
    if (msg.method === 'heartbeat' && p.seq === seq) return
    if (p.seq <= seq) return
    if (msg.method !== 'event' || p.seq !== seq+1) throw Error('Event gap')
    seq = p.seq
    const id = p.terminal, data = p.data
    if (p.type === 'doc' || p.type === 'size' || p.type === 'keep') return
    if (p.type === 'removed') rows.delete(id)
    else if (p.type === 'created' || p.type === 'restarted') {
      if (terminal(data).address !== id) throw Error('Address mismatch')
      rows.set(id,data)
    } else {
      const old = rows.get(id)
      if (!old) throw Error('Missing terminal')
      let change: Partial<Terminal>
      switch (p.type) {
        case 'status': change = { status:data.status, status_ms:data.status_ms === undefined ? old.status_ms : data.status_ms }; break
        case 'turn': change = { turn:data.turn }; break
        case 'labels': change = { labels:data.labels }; break
        case 'title': change = { title:data.title }; break
        case 'foreground': change = { foreground:data }; break
        case 'lost': change = { reason:data.reason || 'lost', pid:null, foreground:null }; break
        case 'finished': change = { state:'finished', reason:data.reason, exit_code:data.exit_code, foreground:null, status:null }; break
        default: return
      }
      rows.set(id,terminal({...old,...change}))
    }
    return [...rows.values()]
  }
}

export function follow(update: (rows: Terminal[]) => void, down: (msg:string) => void) {
  let stopped = false, backoff = 500
  let timer: NodeJS.Timeout
  let cancel = () => {}
  function start() {
    const receive = subscription()
    const child = spawn(hc(), ['events','--json'], {stdio:['ignore','pipe','ignore']})
    let closed = false
    function finish(reason: string) {
      if (closed) return
      closed = true
      clearTimeout(timer)
      child.kill()
      if (stopped) return
      down(reason)
      timer = setTimeout(start,backoff)
      backoff = Math.min(backoff * 2,15000)
    }
    cancel = () => finish('')
    const deadline = () => setTimeout(() => finish('Core heartbeat expired. Reconnecting…'),35000)
    timer = deadline()
    let input = ''
    child.stdout.setEncoding('utf8').on('data', (chunk: string) => {
      if (closed) return
      input += chunk
      if (input.length > 8*1024*1024) return finish('Core snapshot exceeds 8 MiB.')
      let lf
      while ((lf = input.indexOf('\n')) !== -1) {
        try {
          const rows = receive(input.slice(0,lf))
          input = input.slice(lf+1)
          clearTimeout(timer)
          timer = deadline()
          if (rows) { backoff = 500; update(rows) }
        } catch { return finish('Core stream out of sync. Getting a new snapshot…') }
      }
    })
    child.on('error', () => finish('Could not start hc. Install Herdr Core or set COMMANDR_HC.'))
    child.on('close', () => finish('Core disconnected. Retrying…'))
  }
  start()
  return () => { stopped = true; clearTimeout(timer); cancel() }
}
