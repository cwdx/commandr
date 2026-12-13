import test from 'node:test'
import assert from 'node:assert/strict'
import { subscription, read, get } from '../src/core.ts'

const t = { address:'box/t1b', cwd:'/repo', created_ms:200, state:'live', pid:10,
  argv:['zsh'],labels:{}, screen:'main', cols:90,rows:24, status_ms:201 }
const snapshot = JSON.stringify({seq:4,terminals:[t]})
const event = (seq:number,type:string,data:unknown) => JSON.stringify({
  jsonrpc:'2.0',method:'event',params:{seq,terminal:t.address,type,data}
})
test('Core snapshot, status, missed, duplicate, heartbeat and removal', () => {
  const fold = subscription()
  assert.equal(fold(snapshot)?.[0].address,t.address)
  const status = fold(event(5,'status',{status:{state:'blocked',msg:'Ask'}}))![0]
  assert.equal(status.status_ms,201)
  assert.equal(status.status?.msg,'Ask')
  assert.equal(fold(JSON.stringify({method:'heartbeat',params:{seq:5}})),undefined)
  assert.deepEqual(fold(JSON.stringify({method:'missed',params:{seq:15,terminals:[t]}})),[t])
  assert.equal(fold(event(15,'removed',{})),undefined)
  assert.equal(fold(event(16,'turn',{turn:7}))?.[0].turn,7)
  assert.deepEqual(fold(event(17,'removed',{})),[])
})
test('loss is not completion, and restart replaces all facts', () => {
  const fold = subscription()
  fold(snapshot)
  const lost = fold(event(5,'lost',{reason:'signaled'}))![0]
  assert.equal(lost.state,'live')
  assert.equal(lost.pid,null)
  assert.deepEqual(fold(event(6,'restarted',{...t,pid:22})),[{...t,pid:22}])
  assert.equal(fold(event(7,'finished',{exit_code:1}))?.[0].state,'finished')
})
test('sequence gaps, invalid records and new generations fail closed', () => {
  const fold = subscription()
  assert.throws(()=>fold(event(1,'created',t)), /snapshot/)
  fold(snapshot)
  assert.throws(()=>fold(event(6,'removed',{})), /gap/)
  assert.throws(()=>subscription()(JSON.stringify({seq:1,terminals:[{...t,address:'--cli'}]})), /address/)
  assert.throws(()=>subscription()(JSON.stringify({seq:1,terminals:[{...t,title:{}}]})), /terminal/)
  assert.deepEqual(subscription()(JSON.stringify({seq:0,terminals:[]})),[])
})
test('CLI addresses are data, never commands or implicit picks', async () => {
  for (const id of ['--help','', 't1\n', 'a/t7 -x','../../t2','/t1','current']) {
    await assert.rejects(read(id),/address/)
    await assert.rejects(get(id),/address/)
  }
})
