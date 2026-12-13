export type Ink = `#${string}`
export interface Theme {
  name: string
  bg: Ink; panel: Ink; line: Ink; active: Ink; accent: Ink
  text: Ink; secondary: Ink; muted: Ink; warning: Ink; error: Ink; info: Ink
  sky: Ink; sunset: Ink; water: Ink; sun: Ink
}

export const themes: Theme[] = [
  { name:'tide', bg:'#0a0f15', panel:'#101922', line:'#182632', active:'#133839',
    sky:'#384276', sunset:'#f58b83', water:'#245469', sun:'#ffe6a2',
    accent:'#66e4c2', text:'#edf5fa', secondary:'#a8bece', muted:'#8299ac',
    warning:'#ffca79', error:'#ff8d8a', info:'#98bfff' },
  { name:'ember', bg:'#171312', panel:'#211b1a', line:'#342621', active:'#442c22',
    sky:'#743849', sunset:'#ee7848', water:'#793d34', sun:'#ffec91',
    accent:'#ffac75', text:'#fff4ea', secondary:'#ddc2b1', muted:'#b49e91',
    warning:'#ffdb80', error:'#ff898b', info:'#b9b2ff' },
  { name:'paper', bg:'#faf8f2', panel:'#f0ede5', line:'#e5e2d9', active:'#dde8fe',
    sky:'#6595bb', sunset:'#eab793', water:'#699baf', sun:'#fff4d2',
    accent:'#174bba', text:'#252a30', secondary:'#414d59', muted:'#5d666e',
    warning:'#924700', error:'#ad263a', info:'#07665d' }
]

export function palette(name: string) {
  const theme = themes.find(t => t.name === name)
  if (!theme) throw Error('Unknown theme. Choose ' + themes.map(t => t.name).join(', '))
  return theme
}
