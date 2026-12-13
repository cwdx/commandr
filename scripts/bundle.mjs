// Ship one offline Node entry. The browser demo uses the same UI without the live adapters.
import { build } from 'esbuild'
import { readFile, chmod } from 'node:fs/promises'
const license = await readFile('node_modules/tui/LICENSE','utf8')
await build({
  entryPoints: ['src/main.ts'], outfile: 'commandr.mjs', bundle: true, platform: 'node',
  format: 'esm', target: 'node24', banner: {js:'#!/usr/bin/env node'},
  footer: {js:'/* Includes Vercel Labs tui 0.5.0, Apache License 2.0\n'+license+'\n*/'}
})
await chmod('commandr.mjs', 0o755)
