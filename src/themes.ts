export type Ink = `#${string}`
export interface Theme {
  name: string
  bg: Ink; panel: Ink; line: Ink; active: Ink; accent: Ink
  text: Ink; secondary: Ink; muted: Ink; warning: Ink; error: Ink; info: Ink
  sky: Ink; sunset: Ink; water: Ink; sun: Ink
}

export const themes: Theme[] = [
  { name:'tide', bg:'#101216', panel:'#15181d', line:'#22272e', active:'#1c2528',
    sky:'#7582ac', sunset:'#9c8ba1', water:'#81bdb0', sun:'#d4e7df',
    accent:'#9fcabc', text:'#e3e6e7', secondary:'#b1b8c0', muted:'#828c99',
    warning:'#d3b589', error:'#d39795', info:'#a3b3cc' },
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
