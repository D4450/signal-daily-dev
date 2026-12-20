import {sources,parseFeed,unique} from './feeds.js'
import {releaseSources,collectRelease,mergeReleases} from './releases.js'
import baseline from './baseline.json' with {type:'json'}
const key='news/briefing.json'
export async function feed(storage){
  try{return await storage.read(key)||{...baseline,initial:true}}
  catch{return {...baseline,initial:true}}
}
async function collect(source){
  const r=await fetch(source[3],{headers:{'User-Agent':'SignalDaily/1.0 (+https://signal-daily-dev.vercel.app/)',Accept:'application/rss+xml,application/atom+xml,application/xml,text/xml,*/*'},signal:AbortSignal.timeout(10000)})
  if(!r.ok)throw Error('Feed unavailable')
  const articles=parseFeed(await r.text(),source)
  if(!articles.length)throw Error('No dated articles found')
  return articles
}
export async function update(storage,load=collect,loadRelease=collectRelease){
  const previous=await storage.read(key)||baseline
  const now=Date.now()
  const prior=previous.sources||[]
  const checks=[
    ...sources.map(s=>({name:s[1],url:s[3],kind:'news',fetch:()=>load(s)})),
    ...releaseSources.map(s=>({name:s.name,url:s.url,kind:s.kind,fetch:()=>loadRelease(s)}))
  ]
  // arXiv asks clients to space queries by at least three seconds.
  let nextArxiv=0
  const results=await Promise.all(checks.map(async s=>{
    const old=prior.find(p=>p.name===s.name)
    // GitHub limits anonymous API requests. Reuse recent checks between visits.
    const arxiv=loadRelease===collectRelease&&s.name.startsWith('arXiv')
    if(previous.readerVersion===1&&old?.ok&&
      (s.kind==='tool'&&now-old.checked<30*60000||arxiv&&now-old.checked<3*3600000))return {status:old,items:[]}
    if(arxiv)await new Promise(resolve=>setTimeout(resolve,3200*nextArxiv++))
    const status={name:s.name,url:s.url,kind:s.kind,checked:now,ok:false}
    try{
      const items=await s.fetch()
      if(s.kind==='news'&&!items.length)throw Error('Empty news feed')
      return {status:{...status,ok:true,returned:items.length},items}
    }catch{return {status,items:[]}}
  }))
  const statuses=results.map(r=>r.status)
  const latest=results.filter(r=>r.status.kind==='news').flatMap(r=>r.items)
  const newReleases=results.filter(r=>r.status.kind!=='news').flatMap(r=>r.items)
  if(!latest.length&&!newReleases.length)throw Error('No sources returned dated items')
  const articles=unique([...latest,...previous.articles.filter(a=>a.date>now-31*864e5)])
  const releases=mergeReleases(newReleases,previous.releases||[],now)
  const checked=Date.now(),count=statuses.filter(s=>s.kind==='news'&&s.ok).length
  await storage.write(key,{articles,checked,count,releases,sources:statuses,readerVersion:1})
  return {checked,count,stories:articles.length,releases:releases.length,persisted:true}
}
