import test from 'node:test'
import assert from 'node:assert/strict'
import { existsSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { createTestApp } from 'tui'
import { desk, entries, type Panel } from '../src/model.ts'
import { demo } from '../src/demo.ts'
import { loadPlugin } from '../src/extension.ts'
import { route } from '../src/phone.ts'
import { palette } from '../src/themes.ts'

test('phone taps select and preview without typing, with an explicit path back', () => {
  const d=desk('demo')
  d.phone = true
  const a=createTestApp({...demo(undefined,d),columns:96,rows:30})
  const tap=(s:string) => {
    const point = a.find(s)!
    assert.ok(point,s)
    a.click(point.x,point.y)
  }
  tap('Sessions')
  tap('Restore CI cache')
  tap('Peek')
  assert.match(a.screen().join('\n'), /cache.spec.ts/)
  tap('Back')
  tap('3 to review')
  assert.equal(d.unseen,true)
  const before = a.cell(0,0).bg
  a.press('t')
  assert.notEqual(a.cell(0,0).bg,before)
  a.press('t')
  assert.equal(a.cell(0,0).bg,palette('paper').bg)
  a.press('m')
  assert.match(a.screen().join('\n'),/hc attach vps\/t6/)
})

test('Moshi links require a legacy tab and encode IDs, never invent a Core URL', () => {
  const d=desk('herdr')
  d.terminals=[{address:'w1:p4',workspace:'w1',tab:'w1:t1',state:'live',created_ms:0,cwd:'/work'}]
  const row=entries(d)[0]
  assert.match(route(row,'herdr','team 1'),/moshi:\/\/herdr\?session=team%201&workspace=w1&tab=w1%3At1&pane=w1%3Ap4/)
  assert.doesNotMatch(route(row,'core','team 1'),/moshi:\/\//)
})

test('an explicit plugin adds a theme or a bounded text view, not a shell string', async t => {
  const root=mkdtempSync(join(tmpdir(),'commandr-mod-'))
  t.after(()=>rmSync(root,{recursive:true,force:true}))
  const spec=join(root,'plugin.json')
  const panels:Panel[]=[]
  loadPlugin('plugins/orchid/plugin.json',panels)
  assert.equal(palette('orchid').accent,'#cfadff')
  const command = [process.execPath,'-e','process.stdin.on("data", b=>console.log(process.env.COMMANDR_COLS, b.toString()))']
  const write=(key:string)=>writeFileSync(spec,JSON.stringify({name:'test',key,input:'session',command}))
  write('q')
  assert.throws(()=>loadPlugin(spec,panels))
  write('x')
  loadPlugin(spec,panels)
  assert.throws(()=>loadPlugin(spec,panels))
  assert.equal(await panels[0].render('text; echo ignored',38),'38 text; echo ignored')
})

test('Rust panel receives a real diff payload', {skip:!existsSync('plugins/churn/churn')}, async () => {
  const d=desk('demo')
  loadPlugin('plugins/churn/plugin.json',d.panels)
  const app=createTestApp({...demo(undefined,d),columns:44,rows:28})
  app.press('x')
  for(let i=0;i<50 && d.screen==='Loading…';i++) await new Promise(ok=>setTimeout(ok,20))
  app.settle()
  assert.match(app.screen().join('\n'),/2 files +\+3 -1/)
  assert.doesNotMatch(app.screen().join('\n'),/revoke\(/)
})
