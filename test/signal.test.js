import test from 'node:test'
import assert from 'node:assert/strict'
import {parseFeed,sources} from '../lib/feeds.js'
import {feed,update} from '../lib/news.js'
import refresh from '../api/refresh.js'
import vm from 'node:vm'
import fs from 'node:fs'

test('RSS rejects unsafe URLs and returns dated text',()=>{
  const sample='<item><title><![CDATA[Qubit &amp; AI]]></title><link>https://example.org/new</link><pubDate>'+new Date().toUTCString()+'</pubDate></item>'
  assert.equal(parseFeed(sample,sources[0])[0].title,'Qubit & AI')
  assert.equal(parseFeed(sample.replace('https://','javascript:'),sources[0]).length,0)
})
test('refresh deduplicates and retains the last good feed if sources fail',async()=>{
  let item
  const store={read:async()=>item,write:async(_,v)=>{item=v}}
  const a={title:'Testing live news',url:'https://example.org',date:Date.now()}
  await update(store,async()=>[a])
  assert.equal(item.articles.filter(x=>x.url===a.url).length,1)
  await assert.rejects(update(store,async()=>[]))
  assert.equal((await feed(store)).articles[0].url,a.url)
})
test('cron and manual refresh permissions',async()=>{
  const res={setHeader(){},status(n){return {end:()=>n}}}
  assert.equal(await refresh({method:'GET',headers:{}},res),401)
  assert.equal(await refresh({method:'POST',headers:{}},res),403)
  assert.equal(await refresh({method:'POST',headers:{'x-signal':'refresh','sec-fetch-site':'cross-site'}},res),403)
})
test('personalization stays in this browser',async()=>{
  const nodes={},events={},saved={}
  const element=id=>nodes[id]??={innerHTML:'',textContent:'',value:'',classList:{add(){},remove(){},toggle(){}},dataset:{},addEventListener(){},setAttribute(){},scrollIntoView(){},querySelector:()=>element('sub'),showModal(){this.open=true},close(){this.open=false}}
  const document={getElementById:element,querySelector:()=>element('nav'),querySelectorAll:()=>[],addEventListener:(name,fn)=>events[name]=fn}
  const raw=JSON.parse(fs.readFileSync('lib/baseline.json'))
  raw.checked=Date.now()
  const calls=[]
  const context=vm.createContext({document,window:{scrollTo(){}},setInterval(){},setTimeout(){},clearTimeout(){},localStorage:{getItem:k=>saved[k],setItem:(k,v)=>saved[k]=v},fetch:async path=>{calls.push(path);return Response.json(raw)}})
  await vm.runInContext(fs.readFileSync('ui/client.js','utf8'),context)
  assert(nodes.hero.innerHTML.includes('Read article'))
  assert(nodes.status.title.endsWith('IST'))
  events.click({target:{closest:()=>({dataset:{save:'0'}})}})
  nodes.saved.onclick()
  assert(nodes.feed.innerHTML.includes('Remove from saved'))
  nodes.home.onclick()
  nodes.find.value='Space.com'
  nodes.find.oninput()
  assert(nodes.feed.innerHTML.includes('Space.com'))
  assert(!nodes.feed.innerHTML.includes('The Quantum Insider'))
  nodes.prefs.onclick()
  nodes.keys.value='testbed, AI'
  nodes.settings.onsubmit({preventDefault(){}})
  assert.deepEqual(JSON.parse(saved.devSettings).keywords,['testbed','AI'])
  assert.deepEqual(calls,['/api/feed'])
})
