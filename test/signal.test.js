import test from 'node:test'
import assert from 'node:assert/strict'
import {parseFeed,sources,reviewTopics} from '../lib/feeds.js'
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
  await update(store,async()=>[a],async()=>[])
  assert.equal(item.articles.filter(x=>x.url===a.url).length,1)
  await assert.rejects(update(store,async()=>[],async()=>[]))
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
  const element=id=>nodes[id]??={style:{setProperty(){}},innerHTML:'',textContent:'',value:'',classList:{add(){},remove(){},toggle(){}},dataset:{},addEventListener(){},setAttribute(){},scrollIntoView(){},querySelector:()=>element('sub'),showModal(){this.open=true},close(){this.open=false}}
  const document={getElementById:element,querySelector:()=>element('nav'),querySelectorAll:()=>[],addEventListener:(name,fn)=>events[name]=fn}
  const raw=JSON.parse(fs.readFileSync('lib/baseline.json'))
  raw.readerVersion=1;raw.checked=Date.now();raw.releases=[];raw.sources=[]
  const calls=[]
  const context=vm.createContext({document,window:{scrollTo(){},addEventListener(){}},setInterval(){},setTimeout(){},clearTimeout(){},localStorage:{getItem:k=>saved[k],setItem:(k,v)=>saved[k]=v},fetch:async path=>{calls.push(path);return Response.json(raw)}})
  await vm.runInContext(fs.readFileSync('ui/client.js','utf8'),context)
  assert(nodes.feed.innerHTML.includes('Read article'))
  assert(nodes.status.title.endsWith('IST'))
  events.click({target:{closest:()=>({dataset:{save:'0'},classList:{toggle(){}},setAttribute(){}})}})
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

import {releaseSources,parseReleases,mergeReleases} from '../lib/releases.js'
test('model variants, expired catalog listings and non-release links stay out',()=>{
  const created=Date.now()/1000-100
  const model={title:'Model',name:'Model',description:'Example model',id:'dev/model',created}
  const items=parseReleases(releaseSources[0],JSON.stringify({data:[model,{...model,id:'dev/model:free'},{...model,created:created-31*86400},{...model,id:'../test'}]}))
  assert.deepEqual(items.map(x=>x.url),['https://openrouter.ai/dev/model'])
  assert.equal(mergeReleases(items,[{...items[0],url:'https://huggingface.co/dev/model'}]).length,1)
})
test('preprints use the original date and canonical arXiv page',()=>{
  const date=new Date(Date.now()-86400000).toISOString()
  const item='<entry><id>http://arxiv.org/abs/2601.00001v2</id><title>Quantum circuits</title><published>'+date+'</published><updated>'+new Date().toISOString()+'</updated><summary>Qubits</summary></entry>'
  const [paper]=parseReleases(releaseSources[3],item)
  assert.equal(paper.url,'https://arxiv.org/abs/2601.00001')
  assert.equal(paper.date,Date.parse(date))
})
test('stable releases stay available if a source fails, with visible status',async()=>{
  const source=releaseSources.find(s=>s.name==='Qiskit')
  const tool={tag_name:'1.1',published_at:new Date().toISOString(),html_url:source.url+'/tag/1.1'}
  assert.equal(parseReleases(source,JSON.stringify({...tool,prerelease:true})).length,0)
  const releases=parseReleases(source,JSON.stringify(tool))
  let item
  const storage={read:async()=>item,write:async(_,v)=>{item=v}}
  const news=async()=>[{title:'Article',date:Date.now(),url:'https://example.org/news'}]
  await update(storage,news,async s=>s===source?releases:[])
  assert.equal(item.releases[0].title,'Qiskit 1.1')
  item.sources.find(s=>s.name==='Qiskit').checked=0
  await update(storage,news,async()=>{throw Error('offline')})
  assert.equal(item.sources.find(s=>s.name==='Qiskit').ok,false)
  assert.equal(item.releases[0].url,tool.html_url)
})
test('Atom sources use publication dates and publisher links',()=>{
 const date=new Date(Date.now()-86400000).toISOString()
 const sample='<feed><entry><title type="html"><![CDATA[New AI]]></title><link rel="alternate" type="text/html" href="https://example.org/report"/><updated>'+new Date().toISOString()+'</updated><published>'+date+'</published><summary>Details</summary></entry></feed>'
 const [item]=parseFeed(sample,sources.find(s=>s[1]==='The Verge'))
 assert.equal(item.date,Date.parse(date))
 assert.equal(item.summary,'Details')
 assert.equal(item.url,'https://example.org/report')
})

import {orderNews} from '../lib/order.js'
import {cardData,fromSyndication,publicText,reading,storyId} from '../lib/reader.js'

test('only clean text goes to the reader, with headings, lists and quotes',()=>{
 const body='<![CDATA[<p>Hello &amp; welcome</p><script>untrusted()</script><h2>Chips</h2><ol><li>One</li><li>Two</li></ol><blockquote>Test</blockquote><aside>Promotion</aside><h2>Keep reading</h2><p>Other story</p>]]>'
 const blocks=fromSyndication(body)
 assert.deepEqual(blocks.map(b=>b.type),['p','h','li','li','quote'])
 assert.equal(blocks[0].text,'Hello & welcome')
 assert.equal(fromSyndication('&lt;p&gt;CPU &amp;amp; GPU&lt;/p&gt;')[0].text,'CPU & GPU')
 assert.deepEqual(publicText('<script>{"isAccessibleForFree":false}</script><article><p>Restricted</p></article>','article'),[])
 assert.deepEqual(publicText('<div class="body"><div class="paywall"><p>Restricted</p></div></div>','body'),[])
})

test('article lookup uses stable in-app IDs, small cards and explicit excerpt labels',async()=>{
 const a={title:'Story',url:'https://example.org/news',source:'OpenAI',summary:'Excerpt',blocks:[]}
 const card=cardData(a)
 assert.equal(card.id,storyId(a.url))
 assert.match(card.id,/^[a-f0-9]{24}$/)
 assert(!('blocks' in card))
 const excerpt=await reading(a)
 assert.equal(excerpt.format,'Publisher excerpt')
 assert.equal(excerpt.blocks[0].text,'Excerpt')
 assert.equal((await reading({...a,kind:'paper'})).format,'Abstract')
 assert.equal((await reading({...a,blocks:fromSyndication('<p>One</p><p>Two</p><p>Three</p>')})).format,'Article')
})
test('publication filters start at IST midnight, Monday and the first of the month',()=>{
 const client=fs.readFileSync('ui/client.js','utf8')
 const start=vm.runInNewContext('('+client.slice(client.indexOf('function periodStart('),client.indexOf('let dayStart'))+')')
 const now=Date.parse('2026-04-01T00:01:00+05:30')
 assert.equal(start('today',now),Date.parse('2026-03-31T18:30Z'))
 assert.equal(start('week',now),Date.parse('2026-03-29T18:30Z'))
 assert.equal(start('month',now),Date.parse('2026-03-31T18:30Z'))
 assert.equal(start('month',now-120000),Date.parse('2026-02-28T18:30Z'))
 assert.equal(start('all',now),0)
})
test('news uses specialist reporting, source fit and timeliness without exposing ranks',()=>{
 const base={title:'A quantum computer',date:Date.now(),topic:'quantum'}
 const digest={...base,source:'Quantum Zeitgeist'}
 const specialist={...base,source:'Quantum Computing Report'}
 const old={...specialist,date:base.date-4*864e5}
 const result=orderNews([digest,old,specialist])
 assert.deepEqual(result,[specialist,digest,old])
 assert.deepEqual(Object.keys(result[0]),Object.keys(base).concat('source'))
})
test('broad feeds distinguish chips, data centers, engineering, research and off-topic promotions',()=>{
 const items=['New AI chips','Cloud data centers','CUDA inference library','New AI research','Holiday gaming deals','Election news']
 const text=items.map((title,i)=>'<item><title>'+title+'</title><pubDate>'+new Date().toUTCString()+'</pubDate><link>https://example.org/'+i+'</link></item>').join('')
 const rows=parseFeed(text,sources.find(s=>s[1]==='The Register'))
 assert.deepEqual(rows.map(a=>a.topic),['chips','centers','engineering','research'])
})

test('legacy stories get current filters and unrelated silicon mentions stay out of chips',()=>{
 const rows=[
   {source:'Ars Technica',topic:'chips',title:'Silicon Valley’s AI tools'},
   {source:'SpaceNews',topic:'chips',title:'ForwardEdge ASIC partners with launch firm'},
   {source:'Tom’s Hardware',topic:'hardware',title:'Best gaming PCs'},
   {source:'Tom’s Hardware',topic:'hardware',title:'The future of AI silicon'}
 ]
 assert.deepEqual(reviewTopics(rows).map(a=>a.topic),['ai','space','chips'])
})
