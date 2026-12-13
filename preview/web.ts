// Commandr's TUI owns the animation and the image. The browser presents its cells.
import { createTestApp, rowText } from 'tui'
import { demo } from '../src/demo.ts'
import { desk } from '../src/model.ts'

const viewport = document.querySelector<HTMLElement>('#viewport')!
const screen = document.querySelector<HTMLElement>('#screen')!
const pixels = document.querySelector<HTMLCanvasElement>('#pixels')!
const ctx = pixels.getContext('2d')!
const reduced = matchMedia('(prefers-reduced-motion: reduce)')
let state = desk('demo')
state.reducedMotion = reduced.matches
let app = createTestApp({ ...demo(undefined,state), columns: 118, rows: 32, colors: 'truecolor' })
const previous: string[] = []
let cellWidth = 0
let pending = 0

// Use the same dot locations as drawCanvas. A bitmap font can't be assumed on phones.
const dots = [1,8,2,16,4,32,64,128]
function plot(code:number, x:number, y:number, w:number, h:number, fg:string, bg:string) {
  // Use one pixel grid for all backgrounds and graphics. Mixed spans never leave hairlines.
  ctx.fillStyle = code === 0x2588 ? fg : bg
  ctx.fillRect(x,y,w,h)
  if (!((code >= 0x2800 && code < 0x2900) || (code >= 0x2580 && code < 0x2590) || code === 0x2500 || code === 0x2502)) return false
  ctx.fillStyle = fg
  if (code >= 0x2800) {
    ctx.beginPath()
    for (let i=0; i<8; i++) {
      if (!(code & dots[i])) continue
      const u = x + ((i & 1) + .5)*w/2, v = y + ((i >> 1) + .5)*h/4
      ctx.moveTo(u,v)
      ctx.arc(u,v,Math.min(w/2,h/4)*.36,0,Math.PI*2)
    }
    ctx.fill()
  } else if (code === 0x2500) ctx.fillRect(x,y+Math.floor(h/2),w,Math.max(1,Math.round(devicePixelRatio)))
  else if (code === 0x2502) ctx.fillRect(x+Math.floor(w/2),y,Math.max(1,Math.round(devicePixelRatio)),h)
  else if (code === 0x2580) ctx.fillRect(x,y,w,Math.round(h/2))
  else if (code < 0x2588) ctx.fillRect(x,y+h,w,Math.round(h*(0x2588-code)/8)-h)
  else if (code > 0x2588) ctx.fillRect(x,y,Math.round(w*(0x2590-code)/8),h)
  return true
}

function paint() {
  app.settle()
  const {cells, cursor, rect:{columns,rows}} = app.frame
  for (let y=0; y<rows; y++) {
    // A canvas can have hundreds of colors. Only update rows whose text or styles changed.
    const key = rowText(cells,y) + '\0' + cells.styles.subarray(y*columns,(y+1)*columns).join(',') +
      '/' + (cursor?.y === y ? cursor.x : -1)
    if (previous[y] === key) continue
    previous[y] = key
    const top = Math.round(y*pixels.height/rows)
    const h = Math.round((y+1)*pixels.height/rows)-top
    const row = document.createElement('div')
    let prev = '', span: HTMLElement | undefined, start = 0, run = ''
    for (let x=0; x<columns; x++) {
      const c = app.cell(x,y)
      const inverse = c.inverse !== (x === cursor?.x && y === cursor.y)
      const ink = c.fg === 'default' ? state.theme.text : String(c.fg)
      const paper = c.bg === 'default' ? state.theme.bg : String(c.bg)
      const fg = inverse ? paper : ink, bg = inverse ? ink : paper
      const px = Math.round(x*pixels.width/columns)
      const pixel = plot(c.text.charCodeAt(0),px,top,Math.round((x+1)*pixels.width/columns)-px,h,fg,bg)
      const style = pixel ? 'color:transparent;overflow:hidden;' :
        `color:${fg};` +
        (c.bold ? 'font-weight:bold;' : '') + (c.italic ? 'font-style:italic;' : '') +
        (c.underline ? 'text-decoration:underline;' : '') + (c.dim ? 'opacity:.7;' : '')
      if (!span || prev !== style) {
        const left = Math.round(x*cellWidth)
        if (span) {
          span.style.width = left-start+'px'
          span.textContent = run
        }
        span = document.createElement('span')
        span.style.cssText = prev = style
        span.style.left = left+'px'
        start = left
        run = ''
        row.append(span)
      }
      run += c.text
    }
    if (span) {
      span.style.right = '0'
      span.textContent = run
    }
    if (screen.children[y]) screen.children[y].replaceWith(row)
    else screen.append(row)
  }
  viewport.style.background = state.theme.bg
  // Follow tui's on-demand frame requests. Idle sessions have no animation timer.
  if (app.frame.animating && !pending) {
    let last = performance.now()
    function tick() {
      const now = performance.now()
      app.advance(Math.min(64,now-last))
      last = now
      paint()
      pending = app.frame.animating ? requestAnimationFrame(tick) : 0
    }
    pending = requestAnimationFrame(tick)
  }
}

reduced.onchange = () => {
  state.reducedMotion = reduced.matches
  app.frame.redraw()
  paint()
}

function resize() {
  const css = getComputedStyle(viewport)
  const w = viewport.clientWidth - 2 * parseFloat(css.paddingLeft)
  const h = viewport.clientHeight - 2 * parseFloat(css.paddingTop)
  const ruler = document.createElement('span')
  ruler.style.width = '100ch'
  screen.append(ruler)
  cellWidth = ruler.getBoundingClientRect().width / 100
  ruler.remove()
  const columns = Math.max(40, Math.floor(w / cellWidth))
  const rowHeight = Math.round(parseFloat(getComputedStyle(screen).fontSize) * 1.34)
  screen.style.lineHeight = rowHeight + 'px'
  const rows = Math.max(23, Math.floor(h / rowHeight))
  const width = Math.round(columns * cellWidth), height = rows * rowHeight
  screen.style.width = pixels.style.width = width + 'px'
  pixels.style.height = height + 'px'
  pixels.width = Math.round(width * devicePixelRatio)
  pixels.height = Math.round(height * devicePixelRatio)
  previous.length = 0
  screen.replaceChildren()
  app.resize(columns, rows)
  paint()
}

const buttons = Array.from(document.querySelectorAll<HTMLButtonElement>('[data-key]'))
function press(key: string) {
  if (key === '+') app.type(key)
  else app.press(key)
  paint()
  const b = buttons.find(b => b.dataset.key === (key === 'j' ? 'down' : key === 'k' ? 'up' : key))
  if (b) {
    b.classList.add('pressed')
    setTimeout(() => b.classList.remove('pressed'), 115)
  }
}

// Offline-only walkthrough. A real keystroke or tap always takes over immediately.
const play = document.querySelector<HTMLButtonElement>('#play')!
const guide = document.querySelector<HTMLElement>('#guide')!
const hint = guide.innerHTML
const tour:[string,number,string][] = [
  ['j',950,'Follow the selection to the VPS.'],
  ['j',1000,'The guide is ready on studio.'],
  ['home',1150,'Return to the question in the local checkout.'],
  ['space',1500,'Mark this report seen. The terminal receives no input.'],
  ['n',1500,'A new test changed the checkout. Both sessions light up.'],
  ['d',2300,'Inspect the lines added since the last commit.'],
  ['escape',2400,'Return to the same session.'],
]
let next = 0
function stopTour() {
  if (!next) return
  clearTimeout(next)
  next=0
  play.textContent='Play demo'
  delete play.dataset.playing
  guide.innerHTML=hint
}
play.onclick = () => {
  play.blur()
  if (next) { stopTour(); return }
  const motion=state.reducedMotion, plain=state.plain, theme=state.theme
  state=desk('demo')
  Object.assign(state,{reducedMotion:motion,plain,theme})
  app=createTestApp({...demo(undefined,state),...app.frame.rect,colors:'truecolor'})
  resize()
  play.textContent='Stop demo'
  play.dataset.playing=''
  guide.textContent='Three connected hosts, six simulated sessions.'
  let i=0
  function step() {
    if (i===tour.length) { stopTour(); return }
    const [key,,label]=tour[i++]
    guide.textContent=label
    press(key)
    next=window.setTimeout(step,tour[i]?.[1] ?? 1400)
  }
  next=window.setTimeout(step,tour[0][1])
}

for (const button of buttons) {
  button.onclick = event => {
    stopTour()
    press(button.dataset.key!)
    if (event.detail) button.blur()
  }
}
document.querySelector<HTMLButtonElement>('#reset')!.onclick = () => location.reload()
screen.onclick = event => {
  stopTour()
  const box = screen.getBoundingClientRect()
  const { columns, rows } = app.frame.rect
  app.click(Math.floor((event.clientX - box.x) * columns / box.width),
    Math.floor((event.clientY - box.y) * rows / box.height))
  paint()
}

const special: Record<string, string> = {
  ArrowUp: 'up', ArrowDown: 'down', ArrowLeft: 'left', ArrowRight: 'right',
  Enter: 'enter', Escape: 'escape', Tab: 'tab', ' ': 'space', Backspace: 'backspace',
  Delete: 'delete', Home: 'home', End: 'end', PageUp: 'pageup', PageDown: 'pagedown',
}
window.addEventListener('keydown', event => {
  if (event.metaKey || event.altKey || event.ctrlKey || event.isComposing) return
  if (event.key === 'Tab' && event.shiftKey) return
  if (event.target instanceof HTMLButtonElement && ['Tab', 'Enter', ' '].includes(event.key)) return
  const key = special[event.key] ?? (event.key.length === 1 ? event.key : '')
  if (!key) return
  event.preventDefault()
  stopTour()
  press(key)
})
new ResizeObserver(resize).observe(viewport)
resize()
