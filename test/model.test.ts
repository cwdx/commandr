import test from 'node:test'
import assert from 'node:assert/strict'
import { createTestApp } from 'tui'
import { createAgent } from 'tui/agent'
import { demo } from '../src/demo.ts'
import { desk, entries, visible, type Terminal } from '../src/model.ts'
import { interfaceFor } from '../src/ui.ts'

const job = (address = 't1'): Terminal => ({address, state:'live', cwd:'/app', created_ms:1,
  status:{state:'blocked',title:'Question',msg:'First?',app:'agent'}})

test('same question stays seen until evidence changes, then the reason is explicit', () => {
  const d = desk('demo')
  const t = job()
  d.terminals = [t]
  d.checkouts = [{root:'/app', branch:'main', files:[], hash:'1', patch:''}]
  const r = entries(d)[0]
  d.marks.set(r.id,r.mark)
  d.unseen = true
  t.title = 'noisy terminal'
  assert.equal(visible(d).length,0)
  t.status!.msg = 'Second?'
  assert.deepEqual(visible(d)[0].changes,['report'])
  t.status!.msg = 'First?'
  d.checkouts[0].hash = '2'
  assert.deepEqual(visible(d)[0].changes,['checkout'])
  d.terminals.push({...job('t2'),cwd:'/app/sub'})
  assert.deepEqual(entries(d).find(p=>p.id===r.id)?.changes,['checkout','neighbors'])
  t.created_ms++
  assert.equal(entries(d).find(p=>p.t===t)?.seen,false)
})

test('same paths on different hosts never share Git or peers, even if a machine is named local', () => {
  const d = desk('demo')
  d.terminals = [job(),job('local/t1'),{...job('t3'),cwd:'/apple'}]
  d.machines = [{name:'local',id:'remote',state:'connected'}]
  d.checkouts = [{root:'/app', branch:'main', files:[], hash:'1', patch:''}]
  const rows = entries(d)
  assert.equal(rows.filter(p=>p.git).length,1)
  assert.ok(rows.every(r=>!r.peers.length))
  d.machines[0].state='unreachable'
  assert.equal(entries(d).find(r=>r.remote)?.canOpen,false)
})

test('an unreported program is unknown, an unavailable one cannot open', () => {
  const d = desk('demo')
  d.terminals=[{...job(),status:null}]
  assert.equal(entries(d)[0].state,'unknown')
  d.terminals[0].reason = 'spawn_pending'
  assert.equal(entries(d)[0].canOpen,false)
  d.terminals[0].reason = null
  d.ready = false
  assert.equal(entries(d)[0].canOpen,false)
})

test('same UI works in narrow and wide views, selection follows identity through changes', () => {
  const app = createTestApp({...demo(), columns:112,rows:30})
  const screen = () => app.screen().join('\n')
  assert.match(screen(),/Shared checkout/)
  app.press('space')
  assert.match(screen(),/Seen locally/)
  app.press('n')
  assert.match(screen(),/Changed since seen +checkout/)
  app.press('d')
  assert.match(screen(),/verify\(jwt\)/)
  app.press('escape')
  app.press('f')
  assert.match(screen(),/1\/3/)
  app.press('escape')
  app.press('/')
  app.type('vps cache')
  app.press('enter')
  assert.match(screen(),/1\/1/)
  app.resize(40,23)
  assert.match(screen(),/vps\/t6/)
  app.press('n')
  app.press('n')
  app.press('enter')
  assert.match(screen(),/Unavailable/)
  app.press('n')
  app.press('enter')
  assert.match(screen(),/Both tests pass/)
  app.resize(28,8)
  assert.match(screen(),/resize/)
})

test('input needs an inspected current target and cannot be triggered by a paste', () => {
  const d = desk('demo')
  d.terminals = [job()]
  const opens: boolean[] = []
  const app = createTestApp({...interfaceFor(d,{
    read: () => { d.screen = 'Review' }, open: (_r, observe) => opens.push(observe)
  }), columns:110,rows:25})
  app.input('\x1b[200~\r\ro\x1b[201~')
  assert.equal(d.pane,'brief')
  app.press('enter')
  d.terminals[0].turn = 2
  app.press('enter')
  assert.deepEqual(opens,[])
  app.press('o')
  assert.deepEqual(opens,[true])
  d.ready = false
  app.press('enter')
  assert.deepEqual(opens,[true])
})

test('tui/agent on the offline demo can navigate, with no power to mark, peek or attach', () => {
  const app = createTestApp({...demo(),columns:112,rows:30})
  const agent = createAgent(app,{allow: a => a.action === 'press' && a.args.length === 1 && ['j','k'].includes(a.args[0])})
  const press = (key:string) => agent.act({steps:[{ref:'',action:'press',args:[key]}]})
  assert.equal(press('j').ok,true)
  assert.match(agent.snapshot().screen.join('\n'),/vps\/t6/)
  for (const key of ['space','enter','o','n']) assert.equal(press(key).ok,false)
})
