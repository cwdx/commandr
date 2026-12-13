import { drawShader, widthOf, type Frame, type Rect } from 'tui'
import { tint } from './scene.ts'
import type { Ink, Theme } from './themes.ts'

export interface Line {value:string, fg:Ink, bold:boolean, right?:string, ink?:Ink, wash?:Ink}

// Read ordinary unified hunks, never count header paths or combined conflict records.
export function patchLines(patch:string) {
  let hunk=false, plus=0, minus=0
  const rows = patch.slice(0,64000).split('\n').map(value=>{
    if (value.startsWith('diff ')) hunk=false
    if (value.startsWith('@@ ')) hunk=true
    const sign=hunk && (value[0]==='+' || value[0]==='-') ? value[0] : ''
    if (sign==='+') plus++
    if (sign==='-') minus++
    return {value,sign}
  })
  return {rows,plus,minus,clipped:patch.length>64000}
}

// Two samples per terminal row. A selected range shows the part of the patch in view.
export function drawOverview(frame:Frame,rect:Rect,lines:Line[],offset:number,t:Theme) {
  const n=rect.rows*2
  const lengths=new Array<number>(n).fill(0)
  const colors=new Array<number>(n).fill(0)
  for(let i=0;i<lines.length;i++) {
    const bin=Math.floor(i*n/lines.length)
    const line=lines[i]
    const length=widthOf(line.value)
    const edit=line.fg===t.accent || line.fg===t.error
    if (!length || (length<=lengths[bin] && !edit)) continue
    lengths[bin]=length
    colors[bin]=parseInt(tint(t.bg,line.fg,edit?.78:.37).slice(1),16)
  }
  const panel=parseInt(t.panel.slice(1),16), bar=parseInt(t.line.slice(1),16)
  drawShader(frame,rect,(x,y)=>{
    const index=Math.floor(y*lines.length/n)
    return x>0 && x<=Math.ceil(lengths[y]*(rect.columns-2)/58) ? colors[y] :
      index>=offset && index<offset+rect.rows ? bar : panel
  })
}
