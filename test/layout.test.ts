import assert from 'node:assert/strict'
import test from 'node:test'
import { createTestApp } from 'tui'
import { demo } from '../src/demo.ts'
import { palette } from '../src/themes.ts'

test('desktop selection and metadata stay aligned across terminal sizes and palettes', () => {
  const app = createTestApp({...demo(),columns:129,rows:28,colors:'truecolor'})
  for (const [columns,rows,name] of [[129,28,'tide'],[88,24,'ember'],[110,31,'paper']] as const) {
    app.resize(columns,rows)
    const selected = app.find('Rotate refresh tokens')!
    const theme = palette(name)
    assert.equal(app.cell(0,selected.y).bg,theme.accent)
    assert.equal(app.cell(0,selected.y+1).bg,theme.accent)
    assert.equal(app.cell(1,selected.y+1).bg,theme.active)
    assert.equal(app.find('Claude Code · auth')!.x,app.find('Codex · build')!.x)
    assert.equal(app.find('j/k')!.y,rows-2)
    assert.doesNotMatch(app.screen().join('\n'),/[─│▌]/)
    app.press('t')
  }
})

test('compact view fits a checkout update, peers and remote task without a clipped line', () => {
  const app = createTestApp({...demo(),columns:56,rows:37})
  app.press('space')
  app.press('n')
  for (const [columns,rows] of [[56,37],[45,37],[56,36]]) {
    app.resize(columns,rows)
    const body = app.screen().join('\n')
    assert.match(body,/Changed since seen +checkout/)
    assert.match(body,/assert\(await verify\(jwt\)\)/)
    assert.match(body,/local\/t8 +Test token reuse +working/)
    assert.match(body,/studio\/t9 +Update sign-in guide +done/)
    assert.doesNotMatch(body,/[↓…]/)
    assert.equal(app.find('Queue')!.y,rows-2)
  }
  const diff = app.find('Diff')!
  app.click(diff.x,diff.y+1)
  assert.ok(app.find('Working tree'))
})

test('short terminals keep the scroll target separate from the status and session list', () => {
  const app = createTestApp({...demo(),columns:40,rows:23})
  const down = app.find('↓')!
  assert.match(app.screen()[down.y],/question +↓/)
  app.click(down.x,down.y)
  assert.ok(app.find('Shared checkout'))
  const up = app.find('↑')!
  app.click(up.x,up.y)
  assert.ok(app.find('local/t2'))
  app.resize(88,17)
  app.press('end')
  app.press('t')
  assert.ok(app.find('Site preview'))
  assert.match(app.screen().join('\n'),/terminal · website +Theme · ember/)
})

test('Commandr header keeps the review count and provider legible on small screens', () => {
  const app = createTestApp({...demo(),columns:34,rows:13})
  for (const [columns,rows] of [[34,13],[40,30],[45,37],[82,30],[88,25],[129,22],[129,35]]) {
    app.resize(columns,rows)
    const header = app.screen().slice(0,8).join('\n')
    assert.match(header,columns < 42 ? /3 new/ : /3 to review/)
    assert.match(header,/ DEMO/)
    if (columns===129 && rows===35) {
      assert.ok(app.find('3 hosts · 6 sessions'))
      assert.equal(app.find('DEMO')!.y,app.find('3 to review')!.y)
    } else {
      assert.match(header,/commandr/)
    }
  }
})
