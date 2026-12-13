import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { mkdirSync, mkdtempSync, realpathSync, rmSync, symlinkSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import test, { type TestContext } from 'node:test'
import { inspect } from '../src/git.ts'

function repo(t: TestContext) {
  const dir = realpathSync(mkdtempSync(join(tmpdir(), 'commandr review-')))
  t.after(() => rmSync(dir, { recursive: true, force: true }))
  const root = join(dir, 'work')
  mkdirSync(root)
  const git = (...args: string[]) => execFileSync('git', args, {
    cwd: root, env: { PATH: process.env.PATH, HOME: dir, GIT_CONFIG_NOSYSTEM: '1' }, stdio: 'pipe'
  })
  git('init', '-b', 'main')
  git('config', 'user.name', 'Local test')
  git('config', 'user.email', 'local@example.invalid')
  const write = (name: string, data: string) => writeFileSync(join(root, name), data)
  return { dir, root, git, write }
}

test('review from a symlinked subdirectory separates index and working tree on an unborn branch', async t => {
  const { dir, root, git, write } = repo(t)
  mkdirSync(join(root, 'src'))
  const link = join(dir, 'link')
  symlinkSync(join(root, 'src'), link, 'dir')
  write('src/a file', 'indexed\n')
  git('add', '.')
  write('src/a file', 'edited\n')
  write('src/private\nname', 'no-peeking')
  const a = await inspect(link)
  assert.equal(a.root, root)
  assert.equal(a.branch, 'main')
  assert.deepEqual(a.files, ['AM src/a file', '?? src/private\nname'])
  assert.match(a.patch, /^Staged\n.*\+indexed\n\nUnstaged\n.*-indexed\n\+edited\n$/s)
  assert.doesNotMatch(a.patch, /no-peeking/)
  assert.match(a.hash, /^[0-9a-f]{64}$/)
  write('src/private\nname', 'other')
  assert.equal((await inspect(root)).hash, a.hash)
  write('src/a file', 'another edit\n')
  const b = await inspect(root)
  assert.notEqual(b.hash, a.hash)
  write('second', 'other')
  assert.notEqual((await inspect(root)).hash, b.hash)
})

test('clean HEAD changes and detached linked worktrees are distinguishable', async t => {
  const { dir, root, git } = repo(t)
  git('commit', '--allow-empty', '-m', 'initial')
  const a = await inspect(root)
  assert.equal(a.patch, '')
  assert.deepEqual(a.files, [])
  git('commit', '--allow-empty', '-m', 'next')
  assert.notEqual((await inspect(root)).hash, a.hash)
  const linked = join(dir, 'linked')
  git('worktree', 'add', '--detach', linked)
  const b = await inspect(linked)
  assert.equal(b.root, linked)
  assert.equal(b.branch, '(detached)')
})

test('external diff and textconv drivers are disabled and large diffs fail closed', async t => {
  const { root, git, write } = repo(t)
  write('.gitattributes', 'file diff=custom\n')
  git('config', 'diff.custom.command', 'false')
  git('config', 'diff.custom.textconv', 'false')
  write('file', 'base\n')
  git('add', '.')
  git('commit', '-m', 'base')
  write('file', 'changed\n')
  const a = await inspect(root)
  assert.match(a.patch, /\+changed/)
  assert.deepEqual(a.files, [' M file'])
  git('add', 'file')
  const b = await inspect(root)
  assert.deepEqual(b.files, ['M  file'])
  assert.notEqual(a.hash, b.hash)
  write('file', 'x'.repeat(1024 * 1024))
  await assert.rejects(inspect(root), /exceeded 1 MiB/)
})

test('invalid checkout is never interpreted as clean', async t => {
  const { dir } = repo(t)
  await assert.rejects(inspect(dir), /--repo/)
  await assert.rejects(inspect(''), /--repo/)
})
