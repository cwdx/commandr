import { createHash, randomUUID } from 'node:crypto'
import { mkdirSync, readFileSync, renameSync, writeFileSync } from 'node:fs'
import { homedir } from 'node:os'
import { join } from 'node:path'
import type { Desk } from './model.ts'

export function checkpoints(d: Desk) {
  d.hash = text => createHash('sha256').update(text).digest('hex')
  const { XDG_STATE_HOME, HC_SESSION, HC_SOCKET, HERDR_SOCKET_PATH } = process.env
  const dir = join(XDG_STATE_HOME || join(homedir(), '.local/state'), 'commandr')
  const scope = d.mode === 'core' ? [HC_SESSION, HC_SOCKET] : [HERDR_SOCKET_PATH]
  const path = join(dir, d.mode + '-' + d.hash(JSON.stringify(scope)).slice(0,16) + '.json')
  try {
    d.marks = new Map(JSON.parse(readFileSync(path,'utf8')))
  } catch (e) {
    if ((e as NodeJS.ErrnoException).code !== 'ENOENT') d.notice = 'Could not load previous marks.'
  }
  return () => {
    try {
      mkdirSync(dir, { recursive:true, mode:0o700 })
      const temp = path + '.' + randomUUID()
      writeFileSync(temp, JSON.stringify([...d.marks].slice(-1000)), {mode:0o600,flag:'wx'})
      renameSync(temp,path)
    } catch { d.notice = 'Mark held in memory only. State directory is not writable.' }
  }
}
