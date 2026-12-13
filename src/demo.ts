import { desk, type Terminal } from './model.ts'
import { interfaceFor } from './ui.ts'

export function demo(quit?: () => void, d = desk('demo')) {
  const root = '/work/atlas'
  function job(address: string, name: string, task: string, cwd: string, app: string,
               state: string, title: string, msg: string): Terminal {
    return { address, name, cwd, labels: { task }, state: 'live', turn: 1, created_ms: 100,
      status: { state, title, msg, app } }
  }
  const auth = job('t2', 'token', 'auth', root, 'Claude Code', 'blocked', 'Rotate refresh tokens',
    'Should a second refresh invalidate the entire session, or only the reused token?')
  auth.status!.kind = 'question'
  const build = job('vps/t6', 'cache', 'build', '/srv/forge', 'Codex', 'error', 'Restore CI cache',
    'Two integration tests failed after restoring the dependency cache.')
  const docs = job('studio/t9', 'manual', 'auth', '/src/atlas', 'Pi', 'done', 'Update sign-in guide',
    'The revised guide covers token expiry. Ready for review.')
  const test = job('t8', 'replay', 'auth', root + '/tests', 'Codex', 'working', 'Test token reuse',
    'Replaying two requests against the same session.')
  const web = job('vps/t3', 'search', 'search', '/srv/meridian', 'Grok', 'working', 'Index the catalog',
    'Checking the new prefix index against the previous query plan.')
  const shell = job('studio/t5', 'shell', 'website', '/src/site', 'zsh', 'unknown', 'Site preview', '')
  shell.status = null
  shell.name = 'Site preview'
  d.terminals = [auth, build, docs, test, web, shell]
  d.machines = ['studio','vps'].map(name => ({ name, id: name, state: 'connected' }))
  const tree = { root, branch: 'fix/token-reuse', hash: 'one', files: [' M src/session.ts',' M tests/replay.ts'],
    patch: 'Unstaged\ndiff --git a/src/session.ts b/src/session.ts\n@@ -42,2 +42,3 @@ async function refresh(token) {\n-  return issue(token.user)\n+  await revoke(token.id)\n+  return issue(token.user)\n }\n\ndiff --git a/tests/replay.ts b/tests/replay.ts\n@@ -8,1 +8,2 @@\n   const jwt = await refresh(first)\n+  await expect(refresh(first)).rejects.toThrow()' }
  d.checkouts = [tree]
  const originalPatch = tree.patch
  let step = 0
  function advance() {
    const event = step++ % 5
    if (event === 0) {
      tree.hash = tree.hash === 'one' ? 'two' : 'one'
      tree.patch = tree.hash === 'one' ? originalPatch : originalPatch.replace('+8,2', '+8,3') + '\n+  assert(await verify(jwt))'
      d.notice = 'Tests changed · d for diff'
    } else if (event === 1) {
      auth.turn!++
      auth.status!.msg = 'The new token stays valid. Should concurrent requests share the same result?'
      d.notice = 'A new question arrived on local/t2.'
    } else if (event === 2) {
      d.machines[1].state = 'unreachable'
      d.notice = 'vps disconnected. Its last reports are stale.'
    } else if (event === 3) {
      d.machines[1].state = 'connected'
      build.status!.state = 'done'
      build.status!.msg = 'Both tests pass with a clean cache.'
      d.notice = 'vps reconnected. The retry passed.'
    } else {
      test.status!.state = test.status!.state === 'working' ? 'done' : 'working'
      test.status!.msg = test.status!.state === 'done' ? 'All 18 replay checks passed.' : 'Running the replay suite again.'
      d.notice = 'Test status changed. Press n to continue.'
    }
  }
  return interfaceFor(d, {
    advance, quit,
    read: r => {
      d.screen = r.t === auth
        ? '$ pnpm test replay\n PASS   tests/replay.ts   18 tests\n\nClaude Code\n' + auth.status!.msg + '\n\n› Waiting for your answer'
        : r.t === build && build.status!.state === 'error'
          ? '$ pnpm test:integration\n FAIL  tests/cache.spec.ts\n Expected hash to equal the manifest\n 2 failed   43 passed'
          : (r.t.status?.app || 'shell') + '\n' + (r.t.status?.msg || '$ pnpm dev\nReady on localhost')
    }
  })
}
