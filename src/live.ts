import { runApp } from 'tui'
import { stripVTControlCharacters } from 'node:util'
import type { Source } from './sources.ts'
import { entries, pick, report, stamp, type Desk, type Entry, type Checkout } from './model.ts'
import { interfaceFor } from './ui.ts'
import { checkpoints } from './marks.ts'

const message = (e: unknown) => e instanceof Error ? e.message : 'Request failed'

// Check the logical target, not its position in the queue. This is not an atomic lease.
export async function validate(source: Source, d: Desk, row: Entry) {
  const id = row.t.address
  if (row.remote) {
    const current = (await source.machines!()).find(m => m.name === row.host)
    if (!current || current.state !== 'connected' || current.id !== d.machines.find(m => m.name === row.host)?.id)
      throw Error('Host changed or disconnected.')
  }
  const now = await source.get(id)
  const selected = entries(d).find(p => p.id === d.selected)
  if (!now || !selected?.canOpen || stamp(selected) !== stamp(row) || report(now) !== report(row.t))
    throw Error('Target changed. Refresh the preview with p.')
}

export async function live(d: Desk, source: Source, worktrees: (() => Promise<Checkout>)[]) {
  const save = checkpoints(d)
  for (;;) {
    d.ready = false
    d.busy = false
    d.problem = 'Connecting…'
    pick(d,d.selected)
    let target: { address:string, observe:boolean } | undefined
    let stopped = false, polling = false, generation = 0
    const app = runApp(interfaceFor(d,{
      save, quit: () => app.stop(), refresh: () => void poll(),
      read: row => void request(row,false,false),
      open: (row,observe) => void request(row,true,observe)
    }))
    async function request(row: Entry, open: boolean, observe: boolean) {
      if (d.busy || stopped) return
      const ticket = generation
      d.busy = true
      d.notice = 'Checking ' + row.t.address + '…'
      try {
        const address = row.t.address
        await validate(source,d,row)
        if (stopped || ticket !== generation) throw Error('Connection changed. Peek again.')
        if (open) {
          if (source.focus) {
            await source.focus(address)
            pick(d,row.id)
            d.notice = 'Focused ' + address
          } else {
            if (!source.attach) throw Error('No attach provider.')
            target = { address, observe }
            app.stop()
          }
        } else {
          const screen = await source.read(address)
          await validate(source,d,row)
          if (ticket !== generation) throw Error('Connection changed. Peek again.')
          d.screen = stripVTControlCharacters(screen).replaceAll('\r','').trimEnd().slice(-16000) || '(empty screen)'
          d.notice = ''
        }
      } catch (e) {
        d.inspected = ''
        d.screen = message(e)
        d.notice = message(e)
      } finally {
        d.busy = false
        if (!stopped && !target) app.redraw()
      }
    }
    async function poll() {
      if (polling || stopped) return
      polling = true
      const git = Promise.all(worktrees.map(load => load())).then(trees => {
        if (stopped) return
        d.checkouts = trees.sort((a,b) => b.root.length-a.root.length)
        d.gitError = ''
      }).catch(e => {
        if (!stopped) { d.checkouts = []; d.gitError = message(e) }
      })
      try {
        if (source.list) {
          const next = await source.list()
          if (stopped) return
          d.terminals = next
          d.ready = true
          d.problem = ''
        } else if (source.machines) {
          const next = await source.machines()
          if (!stopped) d.machines = next
        }
      } catch (e) {
        if (stopped) return
        if (source.list) disconnect(message(e))
        else {
          d.machines = d.machines.map(m => ({...m,state:'unknown'}))
          d.notice = 'Could not verify remote hosts.'
        }
      }
      await git
      polling = false
      if (!stopped) app.redraw()
    }
    function disconnect(reason: string) {
      generation++
      d.ready = false
      d.problem = reason
      d.inspected = ''
      app.redraw()
    }
    const stopEvents = source.watch?.(rows => {
      d.terminals = rows
      d.problem = ''
      d.ready = true
      app.redraw()
    },disconnect)
    void poll()
    const timer = setInterval(poll, source.interval)
    const code = await app.done()
    stopped = true
    clearInterval(timer)
    stopEvents?.()
    if (!target) return code
    const status = source.attach!(target.address,target.observe)
    d.notice = status === 0 ? 'Detached from ' + target.address : 'Attach ended. Check the session.'
  }
}
