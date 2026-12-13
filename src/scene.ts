// A terminal cell carries two square pixels. Nothing here depends on a browser or a timer.
import { createCanvas, createSpring, createTransition, drawCanvas, linear, type Canvas, type Frame } from 'tui'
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

const letters = [
  '0111 0110 10001 10001 0110 10001 1110 1110',
  '1000 1001 11011 11011 1001 11001 1001 1001',
  '1000 1001 10101 10101 1111 10101 1001 1110',
  '1000 1001 10001 10001 1001 10011 1001 1010',
  '0111 0110 10001 10001 1001 10001 1110 1001',
]
export const wordmarkWidth = letters[0].length
export function coast(width:number) { return width>=82 ? wordmarkWidth+7 : 21 }
function wordmark(c:Canvas,x:number,y:number,t:Theme) {
  for (let j=0;j<5;j++) {
    const ink = mix(rgb(t.accent),rgb(t.text),(4-j)*.12)
    for (let i=0;i<letters[j].length;i++) if (letters[j][i]==='1') c.set(x+i,y+j,ink)
  }
}

// Each profile is a hand-drawn ridgeline. Its first and last points sit beyond the viewport.
const distant = [0,0,1,3,4,3,5,4,7,5,4,3,4,2,3,2,1,0,0,1,2,1,3,2,4,3,5,5,3,1]
const near = [0,1,4,6,5,3,4,6,8,7,6,4,3,2,1,2,1,0,0,0,0,0,1,2,2,3,2,4,6,5]
function ridge(points:number[],u:number) {
  const v = Math.max(0,Math.min(points.length-1.01,1+u*(points.length-3)))
  const i = Math.floor(v)
  return points[i]+(points[i+1]-points[i])*(v-i)
}
function landscape(c:Canvas,t:Theme,start:number,shift:number,phase:number) {
  const w = c.width-start, h = c.height, water = Math.round(h*.69)
  const base = rgb(t.bg), light = rgb(t.text), mint = rgb(t.accent)
  const sky = rgb(t.sky), glow = rgb(t.sunset), sea = rgb(t.water)
  const sun = Math.round(w*.615-shift*.23), radius = Math.max(2.05,h*.232)
  const sy = water-Math.round(radius)-.8, sunInk = rgb(t.sun)
  const beacon = Math.round(w*.835-shift*.8)
  const pulse = Math.sin(Math.PI*phase)
  const pale = ((base>>8)&255) > ((light>>8)&255)
  const land = pale ? mix(sky,base,.24) : base
  // Limit the number of shades so a long SSH session keeps a bounded style table.
  for (let x=0;x<w;x++) {
    const at = start+x, u=x/w
    const halo = Math.max(0,1-Math.abs(x-sun)/(w*.48))
    const far = water-Math.round(ridge(distant,(x+shift*.4)/w)*h/18)
    const mid = water-Math.round(ridge(near,(x+shift)/w)*h/21)
    const shore = water+Math.round((u+shift/w-.25)*h*.95)
    for (let y=0;y<h;y++) {
      let ink = base
      if (y<water) {
        const level = (y+1)/water
        ink = mix(base,sky,.26+.74*level)
        ink = mix(ink,glow,Math.round(16*level*level*(.4+.6*halo))/16)
        const dx=x-sun, dy=y-sy
        const disk = Math.min(1,radius+.5-Math.sqrt(dx*dx*.88+dy*dy*1.25))
        if (disk>0) ink=mix(ink,mix(sunInk,glow,Math.max(0,level-.52)*.9),disk)
        if (y>=far) ink = mix(sky,glow,.23)
        if (y>=mid) ink = mix(base,sky,.62)
      } else {
        const depth=y-water
        ink=mix(sea,base,depth/(h-water))
        const glint = (x+depth*5+Math.round(phase*9))%9
        if (Math.abs(x-sun+depth%2)<=radius+depth*.45 && depth%2===0)
          ink=mix(ink,sunInk,glint<7 ? .72-depth*.075 : .22)
        else if (glint<2 && (x+depth*3)%7<3) ink=mix(ink,mint,.27)
      }
      if (y>=shore && u<.415) ink=land
      if (x>=beacon-6 && y>=water+1-Math.min(3,Math.floor((x-beacon+2)/5))) ink=land
      c.set(at,y,ink)
    }
  }
  const stars = [.15,.28,.23,.12,.36,.31,.42,.1,.48,.22,.71,.18,.77,.29,.91,.09]
  for (let i=0;i<stars.length;i+=2) {
    const x=start+Math.round(w*stars[i]), y=Math.floor(water*stars[i+1])
    c.set(x,y,mix(c.get(x,y),light,i%3===0?.35:.2))
  }
  // A brief ray from the headland announces new evidence, then leaves the sky still.
  const lamp=start+beacon, tip=Math.max(1,water-Math.round(h*.47))
  if (phase<1 && w>=32) {
    const reach=Math.round(Math.min(.35*w,38)*Math.min(1,phase*3))
    for (let n=1;n<=reach;n++) {
      const x=lamp-n, point=tip+n*(phase-.55)*.46
      for (let y=Math.floor(point);y<=Math.ceil(point);y++) {
        const alpha=(1-Math.abs(point-y))*pulse*(1-n/(reach+1))
        if (y>=0 && y<water) c.set(x,y,mix(c.get(x,y),sunInk,Math.round(alpha*8)/8))
      }
    }
  }
  if (w>=42 && h>=10) {
    c.rect(lamp-1,tip+2,3,water-tip,land)
    c.rect(lamp-1,tip+2,2,water-tip-1,mix(sky,pale?base:light,.87))
    c.rect(lamp-1,tip+3,2,1,glow)
    c.set(lamp,water-1,base)
    c.rect(lamp-2,tip+1,5,1,base)
    c.rect(lamp-1,tip-1,3,1,land)
    c.set(lamp,tip-2,land)
    c.rect(lamp-1,tip,2,1,sunInk)
    c.set(lamp+1,tip,base)
    c.rect(lamp+2,water-1,5,2,land)
    c.rect(lamp+3,water-2,3,1,land)
    c.set(lamp+3,water-1,sunInk)
  } else if (w>=32) {
    c.rect(lamp-1,tip+1,2,water-tip,land)
    c.rect(lamp-1,tip+2,1,water-tip-2,mix(sky,light,.7))
    c.set(lamp-1,tip,sunInk)
    c.set(lamp-1,tip-1,land)
  }
  // Foreground pines move farther than the ridges.
  const pines = w<42 ? [.18] : [.119,.168,.219,.275,.942,.988]
  for (const u of pines) {
    const x=start+Math.round(u*w-shift*1.12)
    const foot=water+Math.round(u>.8 ? -1 : (u-.25)*h*.95)
    const size = Math.max(3,Math.round(h*(u===.168 || u===.988 ? .48 : .32)))
    for(let y=0;y<size;y++) {
      const r=Math.floor((y+1)*.5)
      c.rect(x-r,foot-size+y,2*r+1,1,land)
    }
    c.set(x,foot,land)
  }
  const fade=Math.min(Math.floor(w*.32),18)
  for(let x=0;x<fade;x++) for(let y=0;y<h;y++)
    c.set(start+x,y,mix(base,c.get(start+x,y),x/fade))
}

export function createScene() {
  const sky = createCanvas('blocks')
  const pan = createSpring(0,{stiffness:90,damping:19,precision:.08})
  const rail = createSpring(0,{stiffness:740,damping:48,precision:.12})
  const flare = createTransition(1,{duration:1080,easing:linear})
  const previous = new Map<string,Entry>()
  const fresh = new Set<string>()
  let size = ''
  return function scene(frame:Frame,d:Desk,all:Entry[],row:Entry|undefined,top:number,pad:number,aim:number) {
    const w = frame.rect.columns
    const still = d.reducedMotion || d.plain
    const dim = w+'/'+top+'/'+frame.rect.rows
    const host = row?.remote ? d.machines.findIndex(m=>m.name===row.host)+1 : 0
    const target = host===0 ? 0 : (host%2===0 ? -1 : 1)*Math.min(w/26,5)
    // Reordering or acknowledging a row alone must never look like a new report.
    function updated(r:Entry) {
      const p = previous.get(r.id)
      return !p || p.online!==r.online || p.mark.report!==r.mark.report ||
        p.mark.tree!==r.mark.tree || p.mark.peers!==r.mark.peers
    }
    const changed = previous.size!==all.length || all.some(updated)
    if (changed) {
      fresh.clear()
      if (previous.size) for (const r of all) if (updated(r)) fresh.add(r.id)
      previous.clear()
      for (const r of all) previous.set(r.id,r)
    }
    if (still || dim!==size || aim<=0 || rail.target<=0) rail.set(aim)
    else rail.to(aim)
    if (still || top<4 || dim!==size) pan.set(target)
    else pan.to(target)
    if (still || top<4) flare.set(1)
    else if (changed) { flare.set(0); flare.to(1) }
    size = dim
    const phase=flare.update(frame), shift=pan.update(frame)
    if (top>=4) {
      sky.resize(w,top)
      const full=w>=82 && top>=5
      landscape(sky,d.theme,coast(w),shift,phase)
      if (full) {
        sky.rect(pad,0,letters[0].length,top*2,rgb(d.theme.bg))
        wordmark(sky,pad,top-5,d.theme)
      }
      drawCanvas(frame,{x:0,y:0,columns:w,rows:top},sky)
    }
    return { cursor:rail.update(frame), pulse:Math.sin(phase*Math.PI), fresh }
  }
}
export type Scene = ReturnType<typeof createScene>
