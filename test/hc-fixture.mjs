#!/usr/bin/env node
// A deterministic CLI double. Fail on any extra call or unexpected arguments.
import { appendFileSync, existsSync } from 'node:fs'
const cmd = process.argv.slice(2).join(' ')
const dir = process.env.COMMANDR_FIXTURE
appendFileSync(dir + '/calls', cmd + '\n')
const t = {address:'t7',created_ms:1,labels:{task:'release'},cwd:dir,argv:['codex'],state:'live',
  screen:'main',cols:80,rows:24,name:'Review changelog', pid:101, status_ms:100,
  status:{app:'Codex',state:'blocked',msg:'Can I proceed?'}}
const emit = obj => console.log(JSON.stringify(obj))
switch(cmd) {
  case 'events --json':
    emit({seq:42,terminals:[t]})
    setInterval(() => emit({jsonrpc:'2.0',method:'heartbeat',params:{seq:42}}),10000)
    break
  case 'machine ls --json': emit({machines:[]}); break
  case 'get t7 --json':
    emit(existsSync(dir+'/changed') ? {...t, pid:102} : t)
    break
  case 'read t7 --lines 0 --json': emit({text:'Preview text here',complete:true}); break
  case 'attach t7':
  case 'attach --observe t7':
    if (!process.stdin.isTTY || !process.stdout.isTTY || process.stdin.isRaw) process.exit(3)
    console.log('Fixture received TTY')
    break
  default: process.exit(2)
}
