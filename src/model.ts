import { themes } from './themes.ts'
export interface Panel {
  key: string
  name: string
  input: string
  render: (data: string, columns: number) => Promise<string>
}

// The view needs a fraction of Terminal. Never persist argv, output, or patches.
export interface Terminal {
  address: string
  created_ms: number
  cwd: string
  state: 'live' | 'finished'
  status?: { state: string, app?: string, title?: string, msg?: string, kind?: string | null } | null
  name?: string | null
  title?: string | null
  workspace?: string
  tab?: string
  identity?: string
  pid?: number | null
  reason?: string | null
  exit_code?: number | null
  turn?: number
  status_ms?: number | null
  labels?: Record<string, string>
  foreground?: { cwd?: string, name?: string } | null
}
export interface Checkout { root: string, branch: string, hash: string, files: string[], patch: string }
export interface Machine { name: string, id: string, state: string }
export interface Mark { report: string, tree: string, peers: string }
export type Mode = 'demo' | 'core' | 'herdr'

export function clean(s: string) {
  return s.replace(/[\x00-\x1f\x7f-\x9f\u202a-\u202e\u2066-\u2069]/g, ' ')
}
export function host(t: Terminal) {
  return t.address.includes('/') ? t.address.split('/')[0] : 'local'
}
export function pathOf(t: Terminal) { return t.foreground?.cwd || t.cwd }
export function title(t: Terminal) {
  return t.status?.title || t.name || t.title || t.address
}
export function stateOf(t: Terminal) {
  if (t.state === 'finished') return t.exit_code === 0 ? 'finished' : 'failed'
  if (t.reason) return 'recovering'
  return t.status?.state || 'unknown'
}
export function identity(t: Terminal) {
  return JSON.stringify([t.address, t.created_ms, t.identity, t.pid])
}
// The same question after a new turn counts. Progress, screen noise and size do not.
export function report(t: Terminal) {
  return JSON.stringify([identity(t), stateOf(t), t.turn, t.status_ms, t.status?.kind,
    t.status?.msg, title(t), t.status?.app, t.exit_code, pathOf(t), t.labels?.task])
}
export class Desk {
  mode: Mode
  ready: boolean
  theme = themes[0]
  phone = false
  reducedMotion = false
  plain = false
  panels: Panel[] = []
  panelTitle = ''
  session = ''
  terminals: Terminal[] = []
  checkouts: Checkout[] = []
  machines: Machine[] = []
  // The last few comparisons live in RAM. Only digests go to disk.
  recent = new Map<string, { msg:string, edits:string[] }>()
  marks = new Map<string, Mark>()
  hash = (s: string) => s
  problem = ''
  gitError = ''
  notice = ''
  selected = ''
  query = ''
  typing = false
  unseen = false
  pane: 'brief' | 'sessions' | 'patch' | 'screen' | 'help' | 'extension' | 'menu' = 'brief'
  scroll = 0
  screen = ''
  inspected = ''
  busy = false
  scope = ''
  constructor(mode: Mode) {
    this.mode = mode
    this.ready = mode === 'demo'
  }
}
export const desk = (mode: Mode) => new Desk(mode)

export function entries(d: Desk) {
  const rows = d.terminals.map(t => {
    const remote = t.address.includes('/')
    const machine = remote ? d.machines.find(m => m.name === host(t)) : undefined
    const path = pathOf(t)
    // Scope a checkout to the machine. Only explicitly trusted local paths get Git data.
    const git = remote ? undefined : d.checkouts.find(g => path === g.root || path.startsWith(g.root + '/'))
    const root = git?.root || path
    const id = d.hash(JSON.stringify([machine?.id, t.address, t.created_ms, t.identity]))
    const state = stateOf(t)
    const online = d.ready && (!remote || machine?.state === 'connected')
    const canOpen = online && t.state === 'live' && !t.reason
    const project = t.labels?.task || root.split('/').pop() || 'shell'
    return { t, id, state, online, canOpen, root, project, git, remote, host: host(t) }
  })
  const groups = new Map<string, typeof rows>()
  for (const r of rows) {
    if (!r.canOpen || !r.root) continue
    const key = JSON.stringify([r.remote, r.host, r.root])
    if (!groups.has(key)) groups.set(key, [])
    groups.get(key)!.push(r)
  }
  return rows.map(r => {
    const peers = (groups.get(JSON.stringify([r.remote, r.host, r.root])) || []).filter(p => p !== r)
    const mark: Mark = {
      report: d.hash(report(r.t)), tree: r.git?.hash || '',
      peers: d.hash(JSON.stringify(peers.map(p => p.id).sort()))
    }
    const prior = d.marks.get(r.id)
    const changes: string[] = []
    if (prior) {
      if (prior.report !== mark.report) changes.push('report')
      if (prior.tree !== mark.tree) changes.push('checkout')
      if (prior.peers !== mark.peers) changes.push('neighbors')
    }
    const seen = !!prior && !changes.length
    const needs = ['blocked','error','failed','recovering'].includes(r.state)
    const review = needs || changes.length > 0 || ['done','finished'].includes(r.state)
    const rank = !r.online ? 6 : seen ? 5 : needs ? 0 : changes.length ? 1 : review ? 2 : r.state === 'working' ? 3 : 4
    return { ...r, peers, changes, mark, seen, needs, review, rank }
  }).sort((a,b) => a.rank - b.rank ||
    (a.t.status_ms ?? a.t.created_ms) - (b.t.status_ms ?? b.t.created_ms) ||
    a.t.address.localeCompare(b.t.address))
}
export type Entry = ReturnType<typeof entries>[number]
export function visible(d: Desk, rows = entries(d)) {
  const words = d.query.toLowerCase().trim().split(/\s+/)
  return rows.filter(r => {
    if (d.unseen && (r.seen || !r.review || !r.online)) return false
    if (d.scope && d.scope !== r.t.labels?.task) return false
    const content = [r.t.address, r.host, r.project, r.state, r.t.name, r.t.status?.app,
      r.t.status?.msg, title(r.t), r.root, r.git?.branch].join(' ').toLowerCase()
    return words.every(w => content.includes(w))
  })
}
export function edits(r: Entry) {
  return (r.git?.patch || '').slice(0,64000).split('\n')
    .filter(l => (l[0] === '+' || l[0] === '-') && !l.startsWith('+++ ') && !l.startsWith('--- '))
    .slice(0,200)
}
export function markSeen(d: Desk, r: Entry) {
  if (r.seen) {
    d.marks.delete(r.id)
    d.recent.delete(r.id)
    return
  }
  d.marks.delete(r.id)
  d.marks.set(r.id, r.mark)
  d.recent.set(r.id,{msg:(r.t.status?.msg || '').slice(0,500),edits:edits(r)})
  if (d.recent.size>20) d.recent.delete([...d.recent.keys()][0])
}
export function stamp(r: Entry) { return JSON.stringify([r.id, r.mark]) }
export function pick(d: Desk, id: string) {
  d.selected = id
  d.scroll = 0
  d.pane = 'brief'
  d.inspected = ''
  d.screen = ''
}
