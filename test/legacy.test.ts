import assert from 'node:assert/strict'
import { mkdtemp, rm, writeFile } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import test from 'node:test'
import { focusLegacy, listLegacy, readLegacy } from '../src/legacy.ts'
import { coreSource, herdrSource } from '../src/sources.ts'

test('Herdr never accepts a name, shell command, option, or Core address as a pane', async () => {
  for (const address of ['', 'review', 'box/t7', '--current', 'w1:p2;id', 'w1:p2\n', 'w1:p2 --takeover']) {
    await assert.rejects(focusLegacy(address), /pane ID/)
    await assert.rejects(readLegacy(address), /pane ID/)
  }
})

test('Herdr 0.9.5 CLI contract over a subprocess', { skip: process.platform === 'win32' }, async t => {
  const dir = await mkdtemp(join(tmpdir(), 'commandr herdr-'))
  const binary = join(dir, 'herdr')
  const previous = process.env.HERDR_BIN_PATH
  t.after(async () => {
    if (previous === undefined) delete process.env.HERDR_BIN_PATH
    else process.env.HERDR_BIN_PATH = previous
    await rm(dir, { recursive: true, force: true })
  })
  process.env.HERDR_BIN_PATH = binary
  const record = {
    workspace_id: 'w1', tab_id: 'w1:t1', pane_id: 'w1:p2', terminal_id: 'term_ab',
    agent: 'codex', agent_status: 'blocked', name: 'review', terminal_title_stripped: 'Diff',
    focused: false, cwd: '/repo', foreground_cwd: '/repo/src', revision: 913, state_change_seq: 7,
  }
  const body = JSON.stringify({ id: 'cli:agent:list', result: { type: 'agent_list', agents: [record] } })
  await writeFile(binary, `#!/bin/sh
case "$*" in
  "agent list") echo '${body}' ;;
  "agent read w1:p2 --source visible --format text") printf 'Confirm?\\n' ;;
  "agent focus w1:p2") echo '{"id":"cli:agent:focus","result":{"type":"ok"}}' ;;
  "agent read w1:p3 --source visible --format text") echo private-detail >&2; exit 1 ;;
  *) exit 2 ;;
esac
`, { mode: 0o700 })
  assert.deepEqual(await listLegacy(), [{
    address: 'w1:p2', identity: 'term_ab', created_ms: 0, state: 'live', name: 'review',
    workspace: 'w1', tab: 'w1:t1',
    title: 'Diff', cwd: '/repo/src', status: { state: 'blocked', app: 'codex' }, turn: 7,
  }])
  assert.equal((await herdrSource.get('w1:p2'))?.identity, 'term_ab')
  assert.equal(await herdrSource.get('w1:p3'), undefined)
  assert.equal(herdrSource.attach, undefined)
  assert.equal(coreSource.focus, undefined)
  assert.equal(await readLegacy('w1:p2'), 'Confirm?\n')
  await focusLegacy('w1:p2')
  await assert.rejects(readLegacy('w1:p3'), { message: 'Herdr agent read failed. Check the Herdr session.' })
  await writeFile(binary, '#!/bin/sh\necho \'{"result":{}}\'\n')
  await assert.rejects(listLegacy(), /Unexpected Herdr/)
  await writeFile(binary, '#!/bin/sh\necho private-detail\n')
  await assert.rejects(listLegacy(), { message: 'Invalid JSON from Herdr agent list' })
})
