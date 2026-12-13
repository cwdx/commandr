import { execFile } from 'node:child_process'
import { readFileSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { stripVTControlCharacters } from 'node:util'
import { themes, type Theme } from './themes.ts'
import type { Panel } from './model.ts'

// Only explicit user paths. No cwd discovery, no shell strings, no background plugin lifecycle.
export function loadPlugin(file: string, panels: Panel[]) {
  const spec = JSON.parse(readFileSync(file,'utf8'))
  if (!/^[a-z][a-z0-9-]{0,19}$/.test(spec?.name || '')) throw Error('Invalid plugin name')
  if (spec.theme) {
    const theme: Theme = {...themes[0],...spec.theme, name:spec.name}
    if (themes.some(t => t.name === theme.name) || Object.entries(theme).some(([k,v]) =>
      k !== 'name' && (!(k in themes[0]) || !/^#[0-9a-f]{6}$/i.test(v)))) throw Error('Bad or duplicate palette')
    themes.push(theme)
    return
  }
  const name: string = spec.name
  const key: string = spec.key
  const argv: string[] = spec.command
  const input: string = spec.input
  if (typeof key !== 'string' || !/^[aceghilsuvwxz]$/.test(key) || panels.some(p=>p.key===key) ||
      !['session','patch'].includes(input) || !Array.isArray(argv) || !argv[0] ||
      !argv.every(v => typeof v === 'string')) throw Error('Invalid command, input or duplicate/reserved shortcut in '+file)
  panels.push({ key, name, input, async render(data,columns) {
    return new Promise<string>((ok,fail) => {
      const child = execFile(argv[0],argv.slice(1),{
        cwd:dirname(resolve(file)), env:{PATH:process.env.PATH,COMMANDR_COLS:String(columns)},
        timeout:2500,maxBuffer:65536,encoding:'utf8'
      },(error,out) => {
        if (error) fail(Error(name+' failed or timed out. Check the plugin build.'))
        else ok(stripVTControlCharacters(out).trimEnd() || '(no output)')
      })
      child.stdin?.on('error',()=>fail(Error('Plugin closed its input.')))
      child.stdin?.end(data)
    })
  } })
}
