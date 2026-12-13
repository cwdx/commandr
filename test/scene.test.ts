import assert from 'node:assert/strict'
import test from 'node:test'
import { createTestApp } from 'tui'
import { demo } from '../src/demo.ts'
import { desk } from '../src/model.ts'
import { patchLines } from '../src/patch.ts'

function setup(still=false) {
  const d = desk('demo')
  d.reducedMotion=still
  const app = createTestApp({...demo(undefined,d), columns:129, rows:35, colors:'truecolor'})
  const sky = () => JSON.stringify(Array.from({length:5},(_,y)=>
    Array.from({length:54},(_,x)=>app.cell(x+75,y))))
  const idle = () => {
    for (let i=0; i<100 && app.frame.animating; i++) app.advance(16)
    assert.equal(app.frame.animating,false)
    const at = app.frame.generation
    app.advance(5000)
    assert.equal(app.frame.generation,at)
  }
  return {d,app,sky,idle}
}

test('real canvas, transition and spring react to evidence and host changes, then stop',()=>{
  const {app,d,sky,idle}=setup()
  assert.match(app.screen().slice(0,5).join(''),/[⠀-⣿]/)
  assert.equal(app.frame.animating,false)
  for (let y=0;y<5;y++) for(let x=0;x<129;x++) assert.equal(app.cell(x,y).bg,d.theme.bg)
  idle()
  const rest=sky()
  app.press('j')
  assert.ok(app.find('vps/t6'))
  assert.equal(app.frame.animating,true)
  app.advance(60)
  assert.notEqual(sky(),rest)
  idle()
  const at=app.find('Restore CI cache')!
  assert.equal(app.cell(at.x,at.y).bg,d.theme.active)
  app.press('k')
  idle()
  assert.equal(sky(),rest)
  app.press('space')
  app.advance(110)
  assert.equal(sky(),rest,'a local mark is not a new report')
  idle()
  app.press('n')
  app.advance(480)
  assert.notEqual(sky(),rest)
  const edit=app.find('assert(await verify(jwt))')!
  assert.notEqual(app.cell(edit.x,edit.y).bg,d.theme.bg)
  assert.notEqual(app.cell(7,app.find('Test token reuse')!.y).bg,d.theme.bg)
  assert.equal(app.cell(7,app.find('Restore CI cache')!.y).bg,d.theme.bg)
  idle()
  assert.equal(sky(),rest)
})

test('reduced motion and compact mode never request another frame or delay input',()=>{
  const {app,d}=setup(true)
  for (const key of ['j','k','space','n','d','.']) {
    app.press(key)
    assert.equal(app.frame.animating,false)
  }
  assert.equal(d.plain,true)
  assert.equal(d.pane,'patch')
  assert.ok(app.find('Working tree'))
  assert.doesNotMatch(app.screen().join(''),/[▀█⠀-⣿]/)
  app.press('.')
  assert.equal(d.reducedMotion,false)
  app.press('escape')
  app.press('j')
  app.press('.')
  assert.equal(d.reducedMotion,true)
  assert.equal(app.frame.animating,false)
})

test('long diff minimap jumps to the requested region and disappears in narrow terminals',()=>{
  const {app,d}=setup(true)
  d.checkouts[0].patch='Unstaged\ndiff --git a/test b/test\n@@ -1 +1,190 @@\n'+
    Array.from({length:190},(_,i)=>'+line '+i).join('\n')
  app.press('d')
  assert.ok(app.find('Working tree'))
  assert.ok(app.find('+190'))
  assert.equal(app.cell(120,21).text,'▀')
  app.click(120,31)
  assert.ok(d.scroll>140)
  assert.ok(app.find('+line 189'))
  app.click(120,6)
  assert.equal(d.scroll,0)
  app.resize(42,30)
  assert.doesNotMatch(app.screen().slice(4).join('\n'),/▀/)
})

test('count the actual changed lines in unified hunks, including +++ and --- content',()=>{
  const r=patchLines('diff --git a/file b/file\n--- a/file\n+++ b/file\n@@ -1 +1 @@\n---real\n+++real\n+next\ndiff --cc file\n@@@ -2 +-3 @@@\n+++ignored')
  assert.deepEqual([r.plus,r.minus,r.clipped],[2,1,false])
  assert.equal(patchLines('x'.repeat(64001)).clipped,true)
})
