import type { AppOptions, Key } from 'tui'
import { entries, markSeen, pick, stamp, visible, type Desk, type Entry } from './model.ts'
import { draw, type Hits } from './view.ts'
import { route } from './phone.ts'
import { createScene } from './scene.ts'
import { themes } from './themes.ts'

export interface Effects {
  read: (row: Entry) => void
  open?: (row: Entry, observe: boolean) => void
  save?: () => void
  quit?: () => void
  advance?: () => void
  refresh?: () => void
}

export function interfaceFor(d: Desk, fx: Effects): AppOptions {
  const scene = createScene()
  let hits: Hits = {width:0,rows:[], buttons:[], widthHint:35}
  function keys(k: Key, frame: import('tui').Frame) {
    if (k.ctrl || k.alt || k.name === 'paste') return false
    const m = k.mouse
    const tap = m && m.action === 'press' && m.button === 'left' ?
      hits.buttons.find(b => m.y >= b.y && m.y < b.y+b.h && m.x >= b.x && m.x < b.x+b.w)?.key : undefined
    const key = tap || (k.name === 'char' ? k.text : k.name)
    if (d.busy) { if (key === 'q') fx.quit?.(); return true }
    d.notice = ''
    const map = hits.map
    if (map && m && m.action==='press' && m.button==='left' &&
      m.x>=map.x && m.x<map.x+map.w && m.y>=map.y && m.y<map.y+map.h) {
      d.scroll=Math.max(0,Math.floor((m.y-map.y)*map.count/Math.max(1,map.h-1)-map.h/2))
      return true
    }
    const picker = d.pane === 'sessions'
    const items = visible(d)
    const i = items.findIndex(r => r.id === d.selected)
    const r = items[i]
    const plugin = d.panels.find(p=>p.key === key)
    if (d.typing) {
      if (key === 'escape') { d.typing = false; d.query = '' }
      else if (key === 'enter') d.typing = false
      else if (key === 'backspace') d.query = [...d.query].slice(0,-1).join('')
      else if (k.name === 'char' && d.query.length < 100) d.query += k.text
      pick(d, visible(d)[0]?.id || '')
    } else if (key === 'escape') {
      if (d.pane !== 'brief') pick(d, d.selected)
      else if (d.query) d.query = ''
      else if (d.scope) d.scope = ''
      else d.unseen = false
    } else if (key === 'left' && (d.phone || frame.rect.columns<88) && d.pane==='brief') {
      d.pane = 'sessions'
      d.scroll = 0
    } else if (picker && (key==='enter' || key==='right')) pick(d,d.selected)
    else if (key === 'q') fx.quit?.()
    else if (key === '.') {
      d.plain = d.reducedMotion && !d.plain
      d.reducedMotion = d.plain || !d.reducedMotion
      d.notice = d.plain ? 'Compact' : d.reducedMotion ? 'Still' : 'Motion on'
      if (d.pane === 'menu') pick(d,d.selected)
    }
    else if (key === 't') {
      d.theme = themes[(themes.indexOf(d.theme)+1)%themes.length]
      d.notice = 'Theme · ' + d.theme.name
    } else if (key === 'b') {
      d.phone = !d.phone
      pick(d, d.selected)
      d.notice = d.phone ? 'Phone layout' : 'Automatic layout'
    } else if (key === 'y' && d.mode === 'herdr' && d.pane === 'extension' && d.panelTitle === 'Phone handoff' && r) {
      const link = d.screen.split('\n').find(s=>s.startsWith('moshi://herdr?'))
      if (link && stamp(r) === d.inspected && r.canOpen) {
        frame.copy(link)
        d.notice = 'Copy requested from terminal.'
      } else d.notice = 'Refresh the handoff first.'
    } else if (key === ';') {
      d.pane = d.pane === 'menu' ? 'brief' : 'menu'
      d.scroll = 0
    } else if (key === 'm' && r) {
      d.pane = 'extension'
      d.scroll = 0
      d.panelTitle = 'Phone handoff'
      d.inspected = stamp(r)
      d.screen = route(r,d.mode,d.session)
    } else if (plugin && r && (tap || k.alone)) {
      d.pane = 'extension'
      d.scroll = 0
      d.inspected = stamp(r)
      d.panelTitle = plugin.name
      d.screen = 'Loading…'
      const token = d.inspected
      const show = (s:string) => {
        if (d.pane !== 'extension' || d.inspected !== token || d.panelTitle !== plugin.name) return
        d.screen = s
        frame.redraw()
      }
      const data = plugin.input === 'patch' ? r.git?.patch :
        JSON.stringify({address:r.t.address,host:r.host,task:r.t.labels?.task,state:r.state,online:r.online,changes:r.changes})
      if (data === undefined) show('Select a session inside a trusted --repo checkout.')
      else plugin.render(data,hits.widthHint).then(show, e=>show(e instanceof Error ? e.message : 'Plugin failed'))
    } else if (key === '?') { d.pane = d.pane === 'help' ? 'brief' : 'help'; d.scroll = 0 }
    else if (key === 'n' && fx.advance) fx.advance()
    else if (key === 'r') fx.refresh?.()
    else if (key === 'mouse' && k.mouse?.action === 'press' && k.mouse.button === 'left' && hits.rows[k.mouse.y] && k.mouse.x < hits.width) {
      pick(d, hits.rows[k.mouse.y])
    } else if (key === '/') {
      d.typing = true
      d.query = ''
      pick(d, d.selected)
    } else if (key === 'tab') {
      d.unseen = !d.unseen
      const next = visible(d)
      pick(d, next.find(item => item.id === d.selected)?.id || next[0]?.id || '')
      if (picker) d.pane = 'sessions'
    } else if (key === 'f') {
      d.scope = d.scope ? '' : r?.t.labels?.task || ''
      if (!d.scope && !r?.t.labels?.task) d.notice = 'No task label on this session.'
      pick(d, d.selected)
    } else if (['j','k','down','up','pageup','pagedown','home','end'].includes(key) || k.mouse?.action.startsWith('scroll')) {
      const delta = key === 'home' ? -1e6 : key === 'end' ? 1e6 : key === 'pageup' ? -8 : key === 'pagedown' ? 8 :
        (key === 'k' || key === 'up' || k.mouse?.action === 'scroll-up') ? -1 : 1
      if (!picker && (d.pane !== 'brief' || key.startsWith('page'))) d.scroll = Math.max(0, d.scroll + delta)
      else if (items.length) {
        pick(d, items[Math.min(items.length-1, Math.max(0,i+delta))].id)
        if (picker) d.pane = 'sessions'
      }
    } else if (d.pane === 'help') return true
    else if (key === 'd' && r) {
      d.pane = d.pane === 'patch' ? 'brief' : 'patch'
      d.scroll = 0
    } else if (key === ' ' && r && r.online) {
      if (!tap && !k.alone) return true
      markSeen(d,r)
      d.notice = r.seen ? 'Reopened locally.' : 'Marked seen. No input sent.'
      fx.save?.()
      pick(d, d.unseen ? visible(d)[Math.min(i, visible(d).length - 1)]?.id || '' : r.id)
    } else if ((key === 'enter' || key === 'o' || key === 'p') && r) {
      if (!tap && !k.alone) return true
      if (!r.canOpen) { d.notice = 'Unavailable. No active connection to this program.'; return true }
      if (key !== 'p' && d.pane === 'screen' && d.inspected === stamp(r) && fx.open) {
        fx.open(r, key === 'o')
      } else {
        d.pane = 'screen'
        d.inspected = stamp(r)
        d.scroll = 0
        d.screen = ''
        fx.read(r)
      }
    } else return false
    return true
  }
  return { mouse: { motion: false }, keys, view(frame) {
    if (d.pane==='sessions' && !d.phone && frame.rect.columns>=88) d.pane='brief'
    const all = entries(d)
    const list = visible(d, all)
    if (!list.some(r => r.id === d.selected)) {
      const missing = !!d.selected
      pick(d, list[0]?.id || '')
      if (missing) d.notice = 'Selection left this view. Check the new target.'
    }
    hits = draw(frame, d, list, all, scene)
  } }
}
