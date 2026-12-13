import { createCanvas, createSpring, createTransition, drawCanvas, linear, type Canvas, type Frame, type Rect } from 'tui'
import type { Desk, Entry } from './model.ts'
import type { Ink, Theme } from './themes.ts'

function rgb(c:Ink) { return parseInt(c.slice(1),16) }
function mix(a:number,b:number,t:number) {
  const s = 1-t
  return (Math.round((a>>16)*s+(b>>16)*t)<<16) |
    (Math.round(((a>>8)&255)*s+((b>>8)&255)*t)<<8) |
    Math.round((a&255)*s+(b&255)*t)
}
export function tint(a:Ink,b:Ink,t:number): Ink {
  return ('#'+mix(rgb(a),rgb(b),Math.round(t*32)/32).toString(16).padStart(6,'0')) as Ink
}

// Two dots across and four down per cell. Each host has a different resting profile.
// New evidence travels across it once. All inks are quantized to bound tui's style cache.
function tide(frame:Frame, area:Rect, c:Canvas, theme:Theme, shift:number, phase:number) {
  c.resize(area.columns,area.rows)
  const base=rgb(theme.bg)
  const pulse=phase<1 ? Math.sin(Math.PI*phase) : 0
  for (let strand=0; strand<3; strand++) {
    let last=0
    const ink=rgb(strand===0 ? theme.sky : strand===1 ? theme.sunset : theme.water)
    for (let x=0;x<c.width;x++) {
      const u=x/(c.width-1), a=strand/2
      const v=u+shift*.055
      const envelope=Math.sin(u*Math.PI)
      const wave=Math.sin(v*9.3-3+a*1.8)*.68 + Math.sin(v*13.6+2.35-a*.7)*.32
      const distance=(u-phase)*9
      const crest=pulse*Math.exp(-distance*distance)
      const y=Math.round((.53 + envelope*(.41*wave + (a-.5)*.24 - crest*.07))*(c.height-1))
      const shade=Math.round(envelope*(.44+.36*a)*16)/16
      const color=mix(mix(base,ink,shade),rgb(theme.sun),Math.round(crest*envelope*9)/12)
      if (x) c.line(x-1,last,x,y,color)
      last=y
    }
  }
  drawCanvas(frame,area,c)
  // Braille canvases leave paper at the terminal default. Keep the theme behind the dots.
  for (let y=area.y; y<area.y+area.rows; y++) for (let x=area.x; x<area.x+area.columns; x++) {
    const i=y*frame.cells.columns+x
    if (frame.cells.chars[i]>=0x2800 && frame.cells.chars[i]<=0x28ff)
      frame.cells.styles[i]=frame.styles.colors(frame.styles.foregrounds[frame.cells.styles[i]],base)
  }
}

export function createScene() {
  const lines=createCanvas('braille')
  const pan=createSpring(0,{stiffness:130,damping:22,precision:.01})
  const rail=createSpring(0,{stiffness:680,damping:50,precision:.08})
  const ripple=createTransition(1,{duration:850,easing:linear})
  const previous=new Map<string,Entry>()
  const fresh=new Set<string>()
  let size=''
  return function scene(frame:Frame,d:Desk,all:Entry[],row:Entry|undefined,area:Rect,aim:number) {
    const still=d.reducedMotion || d.plain
    const dim=frame.rect.columns+'/'+frame.rect.rows+'/'+area.rows
    const host=row?.remote ? d.machines.findIndex(m=>m.name===row.host)+1 : 0
    const target=host ? (host%2===0?-1:1)*(1+host%5*.15) : 0
    function updated(r:Entry) {
      const p=previous.get(r.id)
      return !p || p.online!==r.online || p.mark.report!==r.mark.report ||
        p.mark.tree!==r.mark.tree || p.mark.peers!==r.mark.peers
    }
    if (previous.size!==all.length || all.some(updated)) {
      fresh.clear()
      if (previous.size) for (const r of all) if (updated(r)) fresh.add(r.id)
      previous.clear()
      for (const r of all) previous.set(r.id,r)
      if (fresh.size) { ripple.set(0); ripple.to(1) }
    }
    if (still || dim!==size || aim<=0 || rail.target<=0) rail.set(aim)
    else rail.to(aim)
    if (still || !area.rows || dim!==size) pan.set(target)
    else pan.to(target)
    if (still || (!area.rows && !aim)) ripple.set(1)
    size=dim
    const phase=ripple.update(frame), shift=pan.update(frame)
    if (area.rows) tide(frame,area,lines,d.theme,shift,phase)
    return {cursor:rail.update(frame),pulse:phase<1?Math.sin(phase*Math.PI):0,fresh}
  }
}
export type Scene = ReturnType<typeof createScene>
