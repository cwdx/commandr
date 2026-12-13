import assert from 'node:assert/strict'
import test from 'node:test'
import { createTestApp } from 'tui'
import { demo } from '../src/demo.ts'
import { desk } from '../src/model.ts'
import { palette } from '../src/themes.ts'

test('the report leads, with a single selection and no bold type in any palette', () => {
  const app=createTestApp({...demo(),columns:129,rows:35,colors:'truecolor'})
  for (const [columns,rows,name] of [[129,35,'tide'],[88,24,'ember'],[110,31,'paper']] as const) {
    app.resize(columns,rows)
    const selected=app.find('Rotate refresh tokens')!
    const question=app.find('Should a second')!
    const theme=palette(name)
    assert.equal(question.y,selected.y)
    assert.equal(app.cell(question.x,question.y).fg,theme.text)
    assert.equal(app.cell(selected.x,selected.y).bg,theme.active)
    const other=app.find('Restore CI cache')!
    assert.equal(app.cell(other.x,other.y).bg,theme.bg)
    assert.equal(app.find('j/k')!.y,rows-2)
    assert.equal(app.find('src/session.ts'),null)
    assert.equal(app.screen().join('\n').split('Rotate refresh tokens').length,2)
    for(let y=0;y<rows;y++) for(let x=0;x<columns;x++) assert.equal(app.cell(x,y).bold,false)
    app.press('t')
  }
})

test('phone opens on the report with checkout changes, shared work and a tappable diff', () => {
  const app=createTestApp({...demo(),columns:56,rows:37})
  app.press('space')
  app.press('n')
  for (const columns of [56,45,40]) {
    app.resize(columns,37)
    const body=app.screen().join('\n')
    assert.match(body,/Changed since seen +checkout/)
    assert.match(body,/assert\(await verify\(jwt\)\)/)
    assert.match(body,/local\/t8 +Test token reuse +working/)
    assert.match(body,/studio\/t9 +Update sign-in guide +done/)
    assert.doesNotMatch(body,/Restore CI cache|…/)
    assert.equal(app.find('Peek')!.y,35)
  }
  const diff=app.find('2 files')!
  app.click(diff.x,diff.y)
  assert.ok(app.find('Working tree'))
  assert.ok(app.find('src/session.ts'))
  assert.ok(app.find('/work/atlas'))
})

test('short terminals keep the scroll target separate from session navigation', () => {
  const app=createTestApp({...demo(),columns:40,rows:23})
  const down=app.find('↓')!
  assert.match(app.screen()[down.y],/Rotate refresh tokens +↓/)
  app.click(down.x,down.y)
  assert.ok(app.find('Shared checkout'))
  const up=app.find('↑')!
  app.click(up.x,up.y)
  assert.ok(app.find('local/t2'))
  app.resize(88,17)
  app.press('end')
  app.press('t')
  assert.ok(app.find('Site preview'))
  assert.ok(app.find('Theme · ember'))
})

test('the header and phone actions fit at the minimum size and across layout breakpoints', () => {
  const app=createTestApp({...demo(),columns:34,rows:13})
  for (const [columns,rows] of [[34,13],[40,30],[45,37],[82,30],[87,28],[88,25],[129,22],[129,35]]) {
    app.resize(columns,rows)
    const header=app.screen().slice(0,8).join('\n')
    assert.match(header,/3 to review/)
    assert.match(header,/commandr +demo/)
    if (columns<88) assert.match(app.screen()[rows<19?rows-1:rows-2],/↑ +↓ +Seen +Diff +Peek +More/)
    else assert.ok(app.find('3 hosts'))
  }
})

test('the phone picker selects without opening, filters locally and survives resizing',()=>{
  const d=desk('demo')
  const app=createTestApp({...demo(undefined,d),columns:45,rows:37})
  app.press('left')
  assert.ok(app.find('Codex  ·  error'))
  app.press('down')
  app.press('enter')
  assert.equal(d.pane,'brief')
  assert.ok(app.find('vps/t6'))
  app.press('left')
  app.press('tab')
  assert.ok(app.find('2/3'))
  app.resize(110,32)
  assert.equal(d.pane,'brief')
  assert.ok(app.find('vps/t6'))
  assert.equal(d.screen,'')
})

test('search highlights matching cells without losing the selected session or typing into it',()=>{
  const app=createTestApp({...demo(),columns:129,rows:35})
  app.press('/')
  app.type('vps cache')
  const title=app.find('Restore CI cache')!
  const at=app.screen()[title.y].lastIndexOf('vps')
  assert.ok(at>title.x)
  for (const x of [title.x+11,at]) assert.equal(app.cell(x,title.y).fg,palette('tide').accent)
  app.press('enter')
  assert.ok(app.find('vps/t6'))
})
