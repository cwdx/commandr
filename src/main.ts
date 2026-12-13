import { parseArgs } from 'node:util'
import { runApp } from 'tui'
import { demo } from './demo.ts'
import { desk } from './model.ts'
import { palette } from './themes.ts'
import { loadPlugin } from './extension.ts'
import { live } from './live.ts'
import { inspect } from './git.ts'
import { coreSource, herdrSource } from './sources.ts'

const { values } = parseArgs({options:{
  demo:{type:'boolean'}, herdr:{type:'boolean'}, help:{type:'boolean',short:'h'},
  repo:{type:'string',multiple:true}, plugin:{type:'string',multiple:true},
  theme:{type:'string'}, phone:{type:'boolean'}, still:{type:'boolean'}, plain:{type:'boolean'}, 'moshi-session':{type:'string'}
}})
if (values.help) {
  console.log('Commandr   node commandr.mjs [--demo | --herdr] [--repo DIR]… [--phone]\n' +
    '        [--still | --plain] [--theme tide|ember|paper] [--plugin FILE]… [--moshi-session NAME]\n'+
    'Default uses hc. Only pass trusted directories and plugins. Press ? for keys.')
} else if (!process.stdin.isTTY || !process.stdout.isTTY) {
  console.error('Commandr needs an interactive terminal.')
  process.exitCode = 1
} else {
  const source = values.herdr ? herdrSource : coreSource
  const d = desk(values.demo ? 'demo' : source.id)
  d.phone = !!values.phone || process.env.MOSHI_CLIENT === '1'
  d.plain = !!values.plain || !!process.env.NO_COLOR
  d.reducedMotion = !!values.still || d.plain
  d.session = values['moshi-session'] || ''
  for (const file of values.plugin || []) loadPlugin(file,d.panels)
  d.theme = palette(values.theme || 'tide')
  if (values.demo) {
    const app = runApp(demo(() => app.stop(),d))
    process.exitCode = await app.done()
  } else {
    process.exitCode = await live(d, source, (values.repo || []).map(root => () => inspect(root)))
  }
}
