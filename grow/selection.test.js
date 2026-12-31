import test from 'node:test'
import assert from 'node:assert/strict'
import {readSettings,quoteURL,settings} from './selection.js'
import {estimate} from './estimate.js'

test('Ссылка на смету сохраняет 96 комплектаций без данных запроса',()=>{
 for(const id of ['36','left','right','108'])for(const partitions of settings.partitions)
 for(const crew of settings.crew)for(const reserve of settings.reserve){
  const values={partitions,crew,reserve}
  const link=new URL(quoteURL('https://example.test/bor100/?name=test#brief',id,{...values,district:'private'}))
  assert.equal(link.pathname,'/bor100/')
  assert.equal(link.hash,'#price')
  assert.deepEqual(Object.fromEntries(link.searchParams),{stage:id,...values})
  const restored=readSettings(link.searchParams)
  assert.deepEqual(restored,values)
  assert.equal(estimate(id,partitions==='yes',crew,+reserve).total,
    estimate(link.searchParams.get('stage'),restored.partitions==='yes',restored.crew,+restored.reserve).total)
 }
})
test('Ошибочные и пустые настройки используют значения по умолчанию',()=>{
 assert.deepEqual(readSettings(new URLSearchParams('crew=constructor&reserve=-1')),{crew:'all',reserve:'10',partitions:'yes'})
})
