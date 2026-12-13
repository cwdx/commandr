import { align, drawMatches, inset, split, paint, text, truncate, widthOf, wrap, type Frame } from 'tui'
import { clean, edits, stamp, title, type Desk, type Entry, type Terminal } from './model.ts'

import { tint, type Scene } from './scene.ts'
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
    'Left     Open sessions on a phone',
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
  const { columns:w, rows:h } = frame.rect
  const {bg,active,accent:mint,text:white,secondary:gray,muted:dim,warning:gold,error:red} = d.theme
  function color(r:Entry) {
    return !r.online || r.seen ? dim : r.state==='blocked' ? gold : r.needs ? red : r.review ? mint : dim
  }
  const hits: Hits = {width:0,rows:[],buttons:[],widthHint:35}
  function block(x:number,y:number,columns:number,rows:number,bg:Ink) {
    if (columns>0 && rows>0) paint(frame,{x,y,columns,rows},{bg})
  }
  function put(x:number,y:number,value:string,fg:Ink=gray,back:Ink=bg,max=w-x-1) {
    if (y>=0 && y<h && max>0 && x>=0) text(frame,x,y,truncate(clean(value),max,'…'),{fg,bg:back})
  }
  block(0,0,w,h,bg)
  if (w<34 || h<13) {
    put(1,1,'Commandr · resize to 34 × 13',mint)
    return hits
  }
  const wide = w>=88 && !d.phone
  const picker = !wide && (d.pane==='sessions' || d.typing)
  const roomy = h>=30 && !d.plain
  const pad = wide ? w>=112 ? 4 : 3 : w>=44 ? 3 : 2
  const gap = wide ? Math.min(12,Math.floor(w*.075)) : 0
  const footHeight=h>=19 ? 3 : 1
  const banner=roomy ? 6 : h>=21 && !d.plain ? 4 : 2
  const [head,body,foot]=split(frame.rect,'rows',[banner,-1,footHeight])
  const [rail,page]=split(inset(body,[0,pad]),'columns',[wide ? Math.max(32,Math.min(46,Math.floor(w*.33))) : 0,-1],gap)
  const side=wide ? rail.x+rail.columns : w-pad
  const index=list.findIndex(r=>r.id===d.selected)
  const row=list[index]
  const pending=all.filter(r=>r.online && r.review && !r.seen).length
  const offline=d.machines.filter(m=>m.state!=='connected').map(m=>m.name)
  const notice=d.problem || d.gitError || d.notice || (offline.length ? 'Offline · '+offline.join(', ') : '')
  const end=foot.y-(notice ? 1 : 0)
  const mode=!d.ready ? 'offline' : d.mode
  const brandY= Math.floor((banner-1)/2)
  const hosts=d.machines.length+1
  const tag=mode+(wide ? '  ·  '+hosts+(hosts===1?' host':' hosts') : '')
  put(pad,brandY,'≋',mint)
  put(pad+3,brandY,'commandr',white)
  put(pad+14,brandY,tag,d.ready?dim:red)
  const crest=align(head,{
    width:Math.min(w-pad*2-16-tag.length,Math.floor(w*(wide ? .365 : .42)),68),
    height:wide ? banner-1 : Math.min(3,banner-1),horizontal:'end'
  })
  crest.y=Math.floor((banner-crest.rows)/2)
  crest.x-=pad
  if (d.plain || h<21 || crest.columns<14) crest.rows=0
  if (crest.rows) hits.buttons.push({x:crest.x,y:crest.y,w:crest.columns,h:crest.rows,key:'.'})

  const nav=body.y
  const first=nav+(roomy?3:2)
  const space=foot.y-first-(wide?0:1)
  const stride=space>=18?3:space>=11?2:1
  const count=wide || picker ? Math.max(1,Math.ceil((space-(picker && stride===3?1:0))/stride)) : 0
  const shown=Math.min(count,list.length)
  const start=Math.max(0,Math.min(list.length-count,index-Math.floor(count/2)))
  const aim=row && shown ? first+(index-start)*stride : 0
  const motion=scene(frame,d,all,row,crest,aim)
  const pos=(index+1)+'/'+list.length
  const filtered=d.typing || d.query || d.scope
  const badge=d.unseen?'All sessions':pending+' to review'
  const navRight=side-widthOf(badge)
  hits.width=side+1
  if (wide || picker || d.pane==='brief') {
    if (filtered) {
      const label=d.typing || d.query ? '/ '+d.query+(d.typing?'▏':'') : 'Task  /  '+d.scope
      put(pad,nav,label,mint,bg,side-pad-pos.length-2)
      put(side-pos.length,nav,pos,dim)
      if (!d.typing) hits.buttons.push({x:pad,y:nav,w:side-pad,h:1,key:'escape'})
    } else {
      const label=d.unseen?'Review':'Sessions'
      const suffix=!wide && !picker?'  ›':''
      put(pad,nav,label,gray)
      const n=wide && shown===list.length ? String(list.length) : pos
      const room=navRight-pad-label.length-3
      if (room>=n.length) put(pad+label.length+2,nav,n+(room>=n.length+suffix.length?suffix:''),dim)
      put(navRight,nav,badge,pending?mint:dim)
      hits.buttons.push({x:navRight-1,y:nav-1,w:side-navRight+2,h:3,key:'tab'})
      if (!wide) hits.buttons.push({x:0,y:nav-1,w:navRight-1,h:3,key:picker?'escape':'left'})
    }
  }
  const terms=d.query.toLowerCase().trim().split(/\s+/)
  function highlight(x:number,y:number,value:string,fg:Ink,back:Ink,max:number) {
    const label=truncate(clean(value),max,'…')
    const query=d.query && terms.find(word=>label.toLowerCase().includes(word))
    if (query) drawMatches(frame,x,y,label,query,{fg,bg:back},frame.rect,{fg:mint,bg:back})
    else put(x,y,label,fg,back,max)
  }
  let clipped=false
  for (let offset=0;offset<shown;offset++) {
    const i=start+offset, r=list[i]
    const at=first+offset*stride
    const selected=i===index
    // Move only the wash. Text and hit areas follow the selected identity immediately.
    const fresh=motion.fresh.has(r.id)?motion.pulse:0
    const above=stride===3 && !picker ? 1 : 0
    const below=Math.min(foot.y-at-1,stride-1-above)
    function wash(y:number) {
      const distance=Math.abs(y-motion.cursor-(picker && stride===3 ? .5 : 0))
      const focus=stride===3 ? Math.min(1,(picker?1.5:2)-distance) : 1-Math.abs(at-motion.cursor)/stride
      const base=tint(bg,active,Math.max(0,focus))
      return fresh ? tint(base,mint,.09*fresh) : base
    }
    for(let yy=at-above;yy<=at+below;yy++) {
      if (yy>=end && !wide) break
      hits.rows[yy]=r.id
      const fill=wash(yy)
      if (fill!==bg) block(pad-2,yy,side-pad+4,1,fill)
    }
    const back=wash(at)
    const host=truncate(r.host,Math.min(12,Math.floor((side-pad)/4)),'…')
    const edge=side-widthOf(host)
    const icon=!r.online?'×':r.seen?'·':r.needs?(r.state==='blocked'?'?':'!'):
      r.changes.length?'•':r.review?'✓':r.state==='working'?'·':'○'
    const nameX=pad+3
    if (selected) clipped=widthOf(title(r.t))>edge-nameX-1
    put(pad,at,icon,color(r),back)
    highlight(nameX,at,title(r.t),selected?white:r.seen || !r.online?dim:gray,back,edge-nameX-1)
    highlight(edge,at,host,dim,back,widthOf(host))
    if (d.plain && selected) put(pad-2,at,'›',mint,back)
    if (picker && stride===3 && at+1<end) {
      const meta=(r.t.status?.app || r.t.foreground?.name || 'terminal')+'  ·  '+status(r)
      highlight(nameX,at+1,meta,dim,wash(at+1),side-nameX)
    }
  }

  const x=page.x
  const y=wide || (!picker && d.pane!=='brief') ? nav : first
  const available=picker && shown ? 0 : Math.max(0,end-y)
  const overview=!d.plain && d.pane==='patch' && page.columns>=66 && (row?.git?.patch.split('\n',available+1).length || 0)>available
  const width=page.columns-(overview?12:0)
  hits.widthHint=width
  const lines: Line[] = []
  const add = (s = '', fg:Ink=gray, balance=false, wash?:Ink) => {
    if (!s) lines.push({value:'',fg})
    else {
      const message = clean(s)
      let parts = wrap(message,width)
      // Balance short prose without introducing extra rows or reflowing terminal output.
      if (balance && parts.length>1 && parts.length<=4 && widthOf(parts[parts.length-1])<width/2) {
        const ideal=Math.ceil(widthOf(message)/parts.length)
        for (let measure=ideal;measure<Math.min(width,ideal+10);measure++) {
          const even=wrap(message,measure)
          if (even.length===parts.length) { parts=even; break }
        }
      }
      for (const value of parts) lines.push({value,fg,wash})
    }
  }
  function pair(left:string,right:string,fg:Ink=white,ink:Ink=dim) {
    const room = width-widthOf(right)-2
    if (room < 10) { add(left,fg); add(right,ink); return }
    lines.push({value:truncate(clean(left),room,'…'),fg,right,ink})
  }
  function related(t:Terminal, state:string) {
    const host = location(t)
    const room=width-widthOf(host)-widthOf(state)-widthOf(title(t))-2
    if (room<1) { pair(host,state,dim); add(title(t),gray); return }
    const gap=Math.min(room,Math.max(2,11-widthOf(host)))
    pair(host+' '.repeat(gap)+title(t),state,gray,dim)
  }
  function edit(value:string,sign:string) {
    const ink=sign==='+'?mint:red
    add(value,ink,false,tint(bg,ink,.1+(motion.fresh.has(d.selected)?motion.pulse*.07:0)))
  }
  const menu = [['t','Theme · '+d.theme.name],['b',d.phone?'Automatic layout':'Phone layout'],['f','Follow task'],['m','Phone handoff'],
    ['.', d.plain?'Turn on motion':d.reducedMotion?'Compact header':'Reduce motion'],
    d.mode === 'demo' ? ['n','Next event'] : ['r','Refresh'],
    ...d.panels.map(p=>[p.key,p.name]),['?','Keyboard guide'],['q','Quit']]
  if (d.pane === 'menu') {
    add('Modules and actions',mint); add()
    for (const [key,label] of menu) {
      add('  '+key+'    '+label,white)
      add()
    }
  } else if (d.pane === 'help') {
    add('Keyboard',mint); add()
    for (const s of help(d)) add(s)
  } else if (!row) {
    add(d.problem ? 'Waiting for a connection' : d.query ? 'No matches' : d.unseen ? 'Review queue clear' : 'No sessions here',mint)
    add()
    add(d.problem || (d.unseen ? 'Tab to show all sessions.' : d.query || d.scope ? 'Esc clears the filter.' :
      d.mode === 'herdr' ? 'Open an agent in Herdr.' : 'Start a terminal with hc run --bg in another shell.'),gray)
  } else if (!picker) {
    const t = row.t
    const where = location(t)
    const app = t.status?.app || t.foreground?.name || 'terminal'
    const flag = !row.online ? 'offline' : t.status?.kind || row.state
    const origin=where+'  ·  '+app
    if (d.pane==='brief' && (!wide || clipped)) {
      add(title(t),gray)
    }
    pair(widthOf(origin)+widthOf(flag)+2<=width ? origin : where,flag,dim,color(row))
    add()
    if (d.pane==='brief') {
      if (roomy) add()
      add(t.status?.msg || (t.state === 'finished' ? 'Process ended · '+(t.reason || 'exit')+' '+(t.exit_code ?? '') :
        t.reason || 'No status reported by this program.'),white,true)
      if (row.changes.length || row.seen) {
        add()
        if (row.seen) add('Seen locally',dim)
        else pair('Changed since seen',row.changes.join(' + '),mint)
        const last=d.recent.get(row.id)
        if (last && row.changes.includes('report') && last.msg && last.msg!==t.status?.msg)
          add('Before  '+truncate(last.msg,Math.max(10,width*2-10),'…'),dim)
        if (last && row.changes.includes('checkout') && row.git) {
          const fresh=edits(row).filter(l=>!last.edits.includes(l)).slice(0,2)
          for (const l of fresh) edit(l,l[0])
        }
      }
      add()
      if (roomy) add()
      if (row.git) {
        const count=row.git.files.length
        const files=count===0?'clean':count+(count===1?' file':' files')+'  ›'
        add('Worktree',dim)
        pair(row.git.branch,files,gray)
        lines[lines.length-1].key='d'
      } else {
        add('Directory',dim)
        add(row.root || 'Directory unavailable',gray)
      }
      if (row.peers.length) {
        add()
        if (roomy) add()
        add(row.git?'Shared checkout':'Same directory',dim)
        for (const p of row.peers) related(p.t,p.state)
      }
      if (t.labels?.task) {
        const others=all.filter(p=>p.host!==row.host && p.t.labels?.task===t.labels!.task)
        if (others.length) {
          add()
          if (roomy) add()
          add('Task  /  '+t.labels.task,dim)
          for (const p of others) related(p.t,status(p))
        }
      }
    } else if (d.pane === 'extension') {
      add(d.panelTitle + (d.inspected === stamp(row) ? '' : ' · outdated'),mint)
      add()
      for (const s of d.screen.split('\n')) add(s,gray)
    } else if (d.pane === 'patch') {
      const patch=patchLines(row.git?.patch || '')
      const tally=patch.clipped?'partial diff':'+'+patch.plus+'  −'+patch.minus
      if (row.git) {
        pair('Working tree · '+row.git.branch,tally,mint,gray)
        add(row.root,dim)
      }
      else add('No Git evidence',mint)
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
          else if (s.startsWith('diff --git ')) add(s,gray)
          else if (s==='Staged' || s==='Unstaged') add(s,dim)
          else add(s,s.startsWith('@@') ? dim : gray)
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
    if (a.key) hits.buttons.push({x,y:y+i-1,w:width,h:2,key:a.key})
    if (a.wash) block(x-1,y+i,width+2,1,a.wash)
    put(x,y+i,a.value,a.fg,a.wash || bg,width)
    if (a.right) put(x+width-widthOf(a.right),y+i,a.right,a.ink,bg,widthOf(a.right))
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
    put(w-1,y,down ? '↓' : '↑',mint,bg,1)
    hits.buttons.push({x:w-pad,y,w:pad,h:Math.min(3,available),key:down?'pagedown':'pageup'})
  }
  if (notice) put(x,end,notice,d.problem || d.gitError || offline.length ? gold : gray,bg,width)
  const footY=foot.y+Math.floor(footHeight/2)
  if (!wide) {
    const buttons=actions(d,!!row?.seen)
    const slots=split(foot,'columns',buttons.map(([label])=>({min:label.length+1,grow:1})))
    buttons.forEach(([name,key],i)=>{
      const slot=slots[i]
      put(slot.x+Math.max(0,Math.floor((slot.columns-widthOf(name))/2)),footY,name,key==='p'?mint:gray,bg,slot.columns)
      hits.buttons.push({x:slot.x,y:foot.y,w:slot.columns,h:footHeight,key})
    })
  } else {
    const keys=d.typing ? ['Enter apply','Esc clear'] : d.pane==='screen' && d.mode!=='demo'
      ? d.mode==='core' ? ['Enter attach','o observe','Esc back'] : ['Enter focus','Esc back']
      : d.pane!=='brief' ? ['Esc back','j/k scroll']
      : ['j/k move','/ find',row?.seen?'Space reopen':'Space seen','d diff','Enter peek']
    let at=pad
    const helpX=w-pad-6
    for (const label of keys) {
      if (at+widthOf(label)+2>helpX) break
      const key=label.split(' ')[0]
      put(at,footY,key,gray)
      put(at+key.length,footY,label.slice(key.length),dim)
      if (key!=='j/k') {
        const actionKey=key==='Space'?' ':key==='Enter'?'enter':key==='Esc'?'escape':key
        hits.buttons.push({x:at,y:foot.y,w:widthOf(label),h:footHeight,key:actionKey})
      }
      at+=widthOf(label)+4
    }
    put(helpX,footY,'?',gray)
    put(helpX+1,footY,' help',dim)
    hits.buttons.push({x:helpX,y:foot.y,w:6,h:footHeight,key:'?'})
  }
  return hits
}
