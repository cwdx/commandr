// Opt-in, uses the installed official CLI and a fresh session. No existing terminal is targeted.
import { mkdtempSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { randomBytes } from 'node:crypto'
import { execFileSync } from 'node:child_process'
import { setTimeout as sleep } from 'node:timers/promises'
import { follow, get, read, machines } from '../src/core.ts'

const dir = mkdtempSync(join(tmpdir(),'commandr-'))
const env = process.env
env.HC_SESSION = 'commandr' + randomBytes(4).toString('hex')
env.XDG_CONFIG_HOME = env.XDG_STATE_HOME = dir
env.XDG_RUNTIME_DIR = dir
delete env.HC_SOCKET
delete env.HC_TERMINAL_ID
delete env.HC_TERMINAL_SOCKET
function cli(...args: string[]) {
  return execFileSync(env.COMMANDR_HC || 'hc',args,{encoding:'utf8', timeout:22000, stdio:'pipe'})
}
let stop = () => {}
let started = false
try {
  if (!/^hc 0\.1\./.test(cli('--version'))) throw Error('Expected Herdr Core 0.1.x')
  cli('server','start')
  started = true
  let id = '', problem = ''
  stop = follow(rows => { id = rows.find(t => t.name === 'commandrcheck')?.address || '' }, reason => { problem = reason })
  cli('run','--bg','--no-parent','--no-notify','--name','commandrcheck','--',process.execPath,
      '-e','console.log("commandr-ready");setTimeout(()=>{},20000)')
  for (let i=0; !id && !problem && i<80; i++) await sleep(100)
  if (!id || problem) throw Error(problem || 'No terminal snapshot')
  const t = await get(id)
  await machines()
  if (t.name !== 'commandrcheck') throw Error('Identity did not match')
  let text = ''
  for (let i=0; !text.includes('commandr-ready') && i<15; i++) { await sleep(120); text = await read(id) }
  if (!text.includes('commandr-ready')) throw Error('No expected output')
  console.log('PASS · Core event stream, machine list, terminal identity and screen')
} finally {
  stop()
  if (started) cli('server','stop')
  rmSync(dir,{recursive:true,force:true})
}
