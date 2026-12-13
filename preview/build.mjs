import { fileURLToPath } from "node:url"
import { readFile, writeFile } from 'node:fs/promises'
import { build } from 'esbuild'

const here = path => new URL(path, import.meta.url)
const [bundle, template, license] = await Promise.all([
  build({
    entryPoints: [fileURLToPath(here('web.ts'))], bundle: true, minify: true, write: false,
    // Only the native terminal binding imports fs. It must disappear during tree shaking.
    platform: 'browser', external: ['node:fs'], target: 'es2022',
  }),
  readFile(here('index.html'), 'utf8'),
  readFile(here('../node_modules/tui/LICENSE'), 'utf8'),
])
const script = bundle.outputFiles[0].text
if (script.includes('node:fs')) throw Error('Unexpected Node dependency in demo')
await writeFile(here('../Commandr.html'), template
  .replace('/* bundle */', () => script.replace(/<\/script/gi, '<\\/script'))
  .replace('/* license */', () => license))
