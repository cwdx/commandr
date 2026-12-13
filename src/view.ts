import { paint, text, truncate, widthOf, wrap, type Frame } from 'tui'
import { clean, edits, stamp, title, type Desk, type Entry, type Terminal } from './model.ts'

import { coast, tint, wordmarkWidth, type Scene } from './scene.ts'
import { drawOverview, patchLines, type Line } from './patch.ts'
import { actions } from './phone.ts'
import type { Ink } from './themes.ts'

export interface Hits {
  width: number
  map?: {x:number,y:number,w:number,h:number,count:number}
  rows: string[]
  widthHint: number
  buttons: { x:number, y:number, w:number, h:number, key:string }[]
}
function status(r: Entry) {
  if (!r.online) return 'offline'
  if (r.seen) return 'seen'
  if (r.changes.length) return 'changed'
  return r.state === 'blocked' ? r.t.status?.kind || 'blocked' : r.state
}
function location(t: Terminal) { return t.address.includes('/') ? t.address : 'local/' + t.address }
function help(d: Desk) {
  return [
    'j k      Move through sessions or scroll a view',
    '/        Match host, task, name, status or path',
    'Tab      Toggle the unseen review queue',
    'f        Isolate the selected task across hosts',
    'Space    Mark seen locally / reopen',
    ';        Modules and actions',
    't        Cycle through themes',
    '.        Motion / still / compact',
    'b        Toggle phone layout',
    'm        Phone handoff',
    'd        View tracked changes in a trusted repo',
    'PgUp/Dn  Scroll details or output',
    'Enter    Preview the current terminal screen',
    'p        Refresh the screen preview',
    ...(d.mode === 'demo' ? ['n        Inject a change, question or disconnect'] :
      d.mode === 'herdr' ? ['Enter    From preview, focus the Herdr pane'] :
      ['Enter    From preview, attach with hc', 'o        From preview, observe without resizing', 'Ctrl+\\   Detach and return to Commandr']),
    'r        Refresh sources in live mode',
    'Esc      Back / clear search or scope',
    '?        Toggle this guide',
    'q        Quit without stopping any terminals'
  ]
}

export function draw(frame: Frame, d: Desk, list: Entry[], all: Entry[], scene: Scene) {
  const { columns: w, rows: h } = frame.rect
  const {bg,panel,active,accent:mint,text:white,secondary:gray,muted:dim,warning:gold,error:red,info:blue} = d.theme
  function color(r: Entry) {
    return !r.online || r.seen ? dim : r.state === 'blocked' ? gold : r.needs ? red : r.review ? mint : blue
  }
  const hits: Hits = {width:0,rows:[],buttons:[],widthHint:35}
  function block(x: number, y: number, columns: number, rows: number, bg: Ink) {
    if (columns > 0 && rows > 0) paint(frame, { x,y,columns,rows }, { bg })
  }
  function put(x: number, y: number, value: string, fg: Ink = white, bold = false, back: Ink = bg, max = w-x-1) {
    if (y < 0 || y >= h || max <= 0 || x < 0) return
    text(frame, x, y, truncate(clean(value), max, '…'), { fg, bg: back, bold })
  }
  block(0, 0, w, h, bg)
  if (w < 34 || h < 13) {
    put(1, 1, 'Commandr · resize to 34 × 13', mint)
    return hits
  }
  const wide = w >= 88 && !d.phone
  const side = wide ? Math.max(36, Math.min(52, Math.round(w * 0.38))) : w
  const pad = wide && w >= 100 ? 3 : 2
  const index = list.findIndex(r => r.id === d.selected)
  const row = list[index]
  const pending = all.filter(r => r.online && r.review && !r.seen).length
  const offline = d.machines.filter(m => m.state !== 'connected').map(m => m.name)
  const mode = !d.ready ? 'OFFLINE' : d.mode === 'demo' ? 'DEMO' : d.mode === 'herdr' ? 'HERDR' : 'CORE'
  const hosts = d.machines.length + 1
  const scenic = !d.plain && (wide ? h>=25 : h>=30)
  const banner = wide ? Math.min(8, Math.max(4,h-25)) : h>=39 ? 6 : h>=37 ? 5 : 4
  const top = scenic ? banner : h >= 19 ? 3 : 2
  const head = top === 2 ? 0 : top===6 && w<82 ? 2 : 1
  const badge = pending + (w < 42 || (scenic && w>=82 && (all.length>=10 || !d.ready)) ? ' new' : ' to review')
  const label = hosts + (hosts === 1 ? ' host' : ' hosts') + ' · ' + all.length + (all.length === 1 ? ' session' : ' sessions')
  const footHeight = h >= 19 ? 3 : 1
  const footer = h-footHeight
  const notice = d.problem || d.gitError || d.notice || (offline.length ? 'Offline · ' + offline.join(', ') : '')
  const end = footer - (notice ? 1 : 0)
  const tall = h >= 25
  const nav = top + (tall ? 1 : 0)
  const first = nav + (wide || h-top >= 34 ? 2 : 1)
  const stride = wide ? (footer-first >= 17 ? 3 : 2) : 1
  const count = wide ? Math.max(1,Math.floor((footer-first+stride-2)/stride))
    : d.pane === 'brief' ? Math.min(6,Math.max(1,Math.floor((footer-first)/4))) : 0
  const shown = Math.min(count,list.length)
  const start = Math.max(0,Math.min(list.length-count,index-Math.floor(count/2)))
  const hasList = wide || count > 0 || d.typing
  const bottom = wide ? footer : first + shown + (tall ? 1 : 0)
  const aim = hasList && row && shown ? first+(index-start)*stride : 0
  const motion = scene(frame,d,all,row,top,pad,aim)
  const wordmark = scenic && w>=82 && top>=5
  const modeX = wordmark ? pad+wordmarkWidth-mode.length-2 : scenic ? pad+10 : w-pad-mode.length-2
  const modeY = wordmark ? top-2 : head
  const badgeX = scenic ? (w>=82 ? pad+widthOf(label)+3 : pad) : modeX-pad-widthOf(badge)
  const badgeY = scenic ? top-2 : head
  if (!scenic) put(pad,head,'≋ commandr',mint,true)
  if (scenic && !wordmark) put(pad,head,'commandr',mint,true)
  if (wide || (scenic && w>=82)) put(scenic?pad:pad+14,badgeY,label,gray)
  put(badgeX,badgeY,badge,pending ? white : gray,true)
  put(modeX,modeY,' '+mode+' ',d.ready ? (scenic ? mint : bg) : red,true,d.ready ? (scenic ? active : mint) : panel)
  hits.buttons.push({x:badgeX,y:badgeY-1,w:widthOf(badge),h:3,key:'tab'})
  if (scenic) hits.buttons.push({x:coast(w),y:0,w:w-coast(w),h:top,key:'.'})
  hits.width = side
  if (hasList) {
    block(0,top,side,bottom-top,panel)
    const pos = (index+1) + '/' + list.length
    const edge = side-widthOf(pos)-pad
    if (d.typing || d.query || d.scope) {
      const label = d.typing || d.query ? '/ ' + d.query + (d.typing ? '▏' : '') : (d.unseen ? 'Review' : 'Sessions')+' · '+d.scope
      put(pad,nav,label,mint,true,panel,edge-pad-1)
    } else {
      put(pad,nav,'Sessions',d.unseen ? dim : mint,!d.unseen,panel)
      put(pad+11,nav,'Review',d.unseen ? mint : dim,d.unseen,panel)
      hits.buttons.push({x:d.unseen?pad:pad+11,y:nav,w:d.unseen?8:6,h:1,key:'tab'})
    }
    put(edge,nav,pos,dim,false,panel)
  }
  for (let offset = 0; offset < shown; offset++) {
    const i = start + offset
    const r = list[i]
    const y = first+offset*stride
    const selected = i === index
    const base = selected ? active : panel
    const back = motion.pulse>.01 && motion.fresh.has(r.id) ? tint(base,mint,.12*motion.pulse) : base
    hits.rows[y] = r.id
    if (wide) hits.rows[y+1] = r.id
    if (back!==panel) block(0,y,side,wide?2:1,back)
    const type = status(r)
    const host = truncate(r.host,wide?14:8,'…')
    const edge = side-pad-widthOf(host)
    const icon = r.seen ? '✓' : !r.online ? '×' : r.needs ? (r.state === 'blocked' ? '?' : '!') : r.review ? '◆' : r.state === 'working' ? '●' : '○'
    const nameX = pad+2
    put(pad,y,icon,color(r),true,back)
    put(nameX,y,title(r.t),selected ? white : r.seen || !r.online ? dim : white,selected,back,edge-nameX-1)
    put(edge,y,host,selected?mint:dim,false,back)
    if (wide) {
      const infoX = nameX + 11
      const room = side-infoX-pad
      const app = r.t.status?.app || 'terminal'
      const detail = app+' · '+r.project
      put(nameX,y+1,type,color(r),false,back,10)
      put(infoX,y+1,widthOf(detail) <= room ? detail : app,gray,false,back,room)
    }
  }
  if (aim>0) {
    const height = wide?2:1
    const tip = Math.max(first,Math.min(bottom-height,motion.cursor))
    const startY = Math.floor(tip)
    const frac = tip-startY
    block(0,startY,1,height,mint)
    if (frac) {
      block(0,startY,1,1,tint(mint,panel,frac))
      block(0,startY+height,1,1,tint(panel,mint,frac))
    }
  }
  const x = wide ? side+pad : pad
  const y = wide ? nav : hasList ? bottom+1 : top+(scenic?1:0)
  const available = Math.max(0,end-y)
  const overview = !d.plain && d.pane==='patch' && w-x-pad>=66 && (row?.git?.patch.split('\n',available+1).length || 0)>available
  const width = w-x-pad-(overview?12:0)
  hits.widthHint = width
  const lines: Line[] = []
  const add = (s = '', fg:Ink=white, bold=false, balance=false, wash?:Ink) => {
    if (!s) lines.push({value:'',fg,bold})
    else {
      const message = clean(s)
      let parts = wrap(message,width)
      // Balance short prose without introducing extra rows or reflowing terminal output.
      if (balance && parts.length === 2 && widthOf(parts[1]) < width/2) {
        const even = wrap(message,Math.ceil(widthOf(message)/2)+4)
        if (even.length === 2) parts = even
      }
      for (const value of parts) lines.push({value,fg,bold,wash})
    }
  }
  function pair(left:string,right:string,fg:Ink=white,ink:Ink=dim,bold=false) {
    const room = width-widthOf(right)-2
    if (room < 10) { add(left,fg,bold); add(right,ink); return }
    lines.push({value:truncate(clean(left),room,'…'),fg,bold,right,ink})
  }
  function related(t:Terminal, state:string, ink:Ink) {
    const host = location(t)
    const gap = width >= 41 ? Math.max(2,11-widthOf(host)) : 2
    pair(host+' '.repeat(gap)+title(t),state,gray,ink)
  }
  function edit(value:string,sign:string) {
    const ink=sign==='+'?mint:red
    add(value,ink,false,false,tint(bg,ink,.1+(motion.fresh.has(d.selected)?motion.pulse*.07:0)))
  }
  const menu = [['t','Theme · '+d.theme.name],['b',d.phone?'Automatic layout':'Phone layout'],['f','Follow task'],['m','Phone handoff'],
    ['.', d.plain?'Turn on motion':d.reducedMotion?'Compact header':'Reduce motion'],
    d.mode === 'demo' ? ['n','Next event'] : ['r','Refresh'],
    ...d.panels.map(p=>[p.key,p.name]),['?','Keyboard guide'],['q','Quit']]
  if (d.pane === 'menu') {
    add('Modules and actions',mint,true); add()
    for (const [key,label] of menu) {
      add('  '+key+'    '+label,white,true)
      add()
    }
  } else if (d.pane === 'help') {
    add('Keyboard',mint,true); add()
    for (const s of help(d)) add(s)
  } else if (!row) {
    add(d.problem ? 'Waiting for a connection' : d.query ? 'No matches' : d.unseen ? 'Review queue clear' : 'No sessions here',mint,true)
    add()
    add(d.problem || (d.unseen ? 'Tab to show all sessions.' : d.query || d.scope ? 'Esc clears the filter.' :
      d.mode === 'herdr' ? 'Open an agent in Herdr.' : 'Start a terminal with hc run --bg in another shell.'),gray)
  } else {
    const t = row.t
    const where = location(t)
    const app = t.status?.app || t.foreground?.name || 'terminal'
    const flag = !row.online ? 'offline' : t.status?.kind || row.state
    const origin = where+' · '+app
    pair(widthOf(origin)+widthOf(flag)+2 <= width ? origin : where,flag,gray,color(row),true)
    if (wide || h>=38 || (tall && !scenic) || d.pane!=='brief') add()
    if (d.pane === 'brief') {
      add(title(t),white,true)
      add(t.status?.msg || (t.state === 'finished' ? 'Process ended · '+(t.reason || 'exit')+' '+(t.exit_code ?? '') :
        t.reason || 'No status reported by this program.'),gray,false,true)
      if (row.changes.length || row.seen) {
        add()
        if (row.seen) add('Seen locally · no new evidence',dim)
        else pair('Changed since seen',row.changes.join(' + '),mint,dim,true)
        const last = d.recent.get(row.id)
        if (last && row.changes.includes('report') && last.msg && last.msg !== t.status?.msg)
          add('Before  '+truncate(last.msg,Math.max(10,width*2-10),'…'),dim)
        if (last && row.changes.includes('checkout') && row.git) {
          const fresh = edits(row).filter(l=>!last.edits.includes(l)).slice(0,2)
          for (const l of fresh) edit(l,l[0])
        }
      }
      add()
      if (row.git) {
        const files = row.git.files.length+' changed'
        const compact = (!wide || h-top<=24) && widthOf(row.git.branch)+widthOf(files)+13 <= width
        pair(compact ? 'Worktree · '+row.git.branch : 'Worktree',files,mint,dim,true)
        if (!compact) add(row.git.branch,white,true)
        if (wide && h-top>=24) add(row.root,dim)
        for (const file of row.git.files.slice(0,5)) add(file,file.trimStart().startsWith('D') ? red : blue)
        if (row.git.files.length > 5) add('  + '+(row.git.files.length-5)+' more · d for diff',dim)
      } else {
        add('Directory',mint,true)
        add(row.root || 'Directory unavailable',white)
        if (wide) add(row.remote ? 'Remote checkout · Git not inspected' : 'No trusted Git snapshot',dim)
      }
      if (row.peers.length) {
        add()
        add(row.git ? 'Shared checkout' : 'Same directory',gold,true)
        for (const p of row.peers) related(p.t,p.state,blue)
      }
      if (t.labels?.task) {
        const linked = all.filter(p => p.t.labels?.task === t.labels!.task)
        const others = linked.filter(p => p.host !== row.host)
        add()
        pair('Task · '+t.labels.task,linked.length+' session'+(linked.length === 1 ? '' : 's'),mint,dim,true)
        for (const p of others) related(p.t,status(p),color(p))
      }
    } else if (d.pane === 'extension') {
      add(d.panelTitle + (d.inspected === stamp(row) ? '' : ' · outdated'),mint,true)
      add()
      for (const s of d.screen.split('\n')) add(s,gray)
    } else if (d.pane === 'patch') {
      const patch=patchLines(row.git?.patch || '')
      const tally=patch.clipped?'partial diff':'+'+patch.plus+'  −'+patch.minus
      if (row.git) pair('Working tree · '+row.git.branch,tally,mint,white,true)
      else add('No Git evidence',mint,true)
      add()
      if (!row.git) add(row.remote ? 'Remote Git is not read. Run Commandr on that host to inspect a trusted checkout.' :
        'Supply --repo /trusted/checkout to inspect this directory.',gray)
      else {
        for (const file of row.git.files.slice(0,100)) add(file,gray)
        if (row.git.files.length > 100) add('First 100 filenames shown.',gold)
        add()
        if (!row.git.patch) add('No tracked changes.',gray)
        for (const line of patch.rows) {
          const s = line.value
          if (line.sign) edit(s,line.sign)
          else if (s.startsWith('diff --git ')) add(s,white,true)
          else if (s==='Staged' || s==='Unstaged') add(s,gold,true)
          else add(s,s.startsWith('@@') ? blue : gray)
        }
        if (patch.clipped) add('Preview truncated. Review the full diff in Git.',gold)
      }
    } else {
      const stale = d.inspected !== stamp(row) || !row.canOpen
      add(stale ? 'Outdated preview · p to reload' : d.mode === 'demo' ? 'Simulated screen · read only' : 'Screen snapshot · p to refresh',stale?gold:mint,true)
      add()
      for (const s of (d.screen || 'Reading…').split('\n')) add(s,gray)
    }
  }
  d.scroll = Math.min(d.scroll,Math.max(0,lines.length-available))
  for (let i=0; i<available; i++) {
    const a = lines[i+d.scroll]
    if (!a) break
    if (a.wash) block(x-1,y+i,width+2,1,a.wash)
    put(x,y+i,a.value,a.fg,a.bold,a.wash || bg,width)
    if (a.right) put(x+width-widthOf(a.right),y+i,a.right,a.ink,false,bg,widthOf(a.right))
  }
  if (d.pane === 'menu') {
    menu.forEach(([key],i) => {
      const at = y+2+i*2-d.scroll
      if (at >= y && at < end) hits.buttons.push({x,y:at,w:width,h:Math.min(2,end-at),key})
    })
  }
  if (overview) {
    const left=x+width+2
    drawOverview(frame,{x:left,y,columns:10,rows:available},lines,d.scroll,d.theme)
    hits.map={x:left,y,w:10,h:available,count:lines.length}
  } else if (lines.length > available) {
    const down = d.scroll+available < lines.length
    put(w-1,y,down ? '↓' : '↑',mint,true,bg,1)
    hits.buttons.push({x:w-pad,y,w:pad,h:Math.min(3,available),key:down?'pagedown':'pageup'})
  }
  if (notice) put(x,end,notice,d.problem || d.gitError || offline.length ? gold : gray,false,bg,width)
  const footY = footer+Math.floor(footHeight/2)
  const bar = d.theme.line
  block(0,footer,w,footHeight,bar)
  if (!wide) {
    const buttons = actions(d)
    buttons.forEach(([name,key],i) => {
      const left = Math.floor(w*i/buttons.length)
      const length = Math.floor(w*(i+1)/buttons.length)-left
      put(left+Math.floor((length-widthOf(name))/2),footY,name,mint,true,bar,length)
      hits.buttons.push({x:left,y:footer,w:length,h:footHeight,key})
    })
  } else {
    const action = d.mode === 'demo' ? 'n event' : 'r refresh'
    const keys = d.typing ? ['Enter apply','Esc clear'] : d.pane === 'screen' && d.mode !== 'demo'
      ? d.mode === 'core' ? ['Enter attach','o observe','Esc back'] : ['Enter focus pane','Esc back']
      : d.pane !== 'brief' ? ['Esc back','j/k scroll',action]
      : ['j/k move','/ find','Tab review','Space seen','d diff','Enter peek',action,'; modules','t theme','. view']
    let at = pad
    const helpX = w-pad-6
    for (const label of keys) {
      if (at+widthOf(label)+2 > helpX) break
      const key = label.split(' ')[0]
      put(at,footY,key,mint,true,bar)
      put(at+key.length,footY,label.slice(key.length),gray,false,bar)
      if (key!=='j/k') {
        const actionKey=key==='Space'?' ':key==='Enter'?'enter':key==='Tab'?'tab':key==='Esc'?'escape':key
        hits.buttons.push({x:at,y:footer,w:widthOf(label),h:footHeight,key:actionKey})
      }
      at += widthOf(label)+3
    }
    put(helpX,footY,'?',mint,true,bar)
    put(helpX+1,footY,' help',gray,false,bar)
    hits.buttons.push({x:helpX,y:footer,w:6,h:footHeight,key:'?'})
  }
  return hits
}
