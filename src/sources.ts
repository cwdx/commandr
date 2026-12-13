import * as core from './core.ts'
import { focusLegacy, listLegacy, readLegacy } from './legacy.ts'
import type { Machine, Terminal } from './model.ts'

export interface Source {
  id: 'core' | 'herdr'
  interval: number
  watch?: (update: (rows: Terminal[]) => void, down: (msg: string) => void) => () => void
  list?: () => Promise<Terminal[]>
  machines?: () => Promise<Machine[]>
  get: (id: string) => Promise<Terminal | undefined>
  read: (id: string) => Promise<string>
  focus?: (id: string) => Promise<void>
  attach?: (id: string, observe: boolean) => number | null
}

export const coreSource: Source = {
  id: 'core', interval: 5000,
  watch: core.follow, machines: core.machines,
  get: core.get, read: core.read, attach: core.attach,
}

export const herdrSource: Source = {
  id: 'herdr', interval: 2500,
  list: listLegacy,
  get: async id => (await listLegacy()).find(t => t.address === id),
  read: readLegacy, focus: focusLegacy,
}
