import {sources,parseFeed,unique} from './feeds.js'
import baseline from './baseline.json' with {type:'json'}
const key='news/briefing.json'
export async function feed(storage){
  try{return await storage.read(key)||{...baseline,initial:true}}
  catch{return {...baseline,initial:true}}
}
async function collect(source){
  const r=await fetch(source[3],{headers:{Accept:'application/rss+xml,application/xml,text/xml,*/*'},signal:AbortSignal.timeout(10000)})
  if(!r.ok)throw Error('Feed unavailable')
  const articles=parseFeed(await r.text(),source)
  if(!articles.length)throw Error('No dated articles found')
  return articles
}
export async function update(storage,load=collect){
  const results=await Promise.allSettled(sources.map(load))
  const succeeded=results.filter(f=>f.status==='fulfilled'&&f.value.length)
  if(!succeeded.length)throw Error('No sources returned dated articles')
  const previous=await storage.read(key)||baseline
  const latest=succeeded.flatMap(f=>f.value)
  const articles=unique([...latest,...previous.articles.filter(a=>a.date>Date.now()-21*864e5)]).slice(0,275)
  const checked=Date.now(),count=succeeded.length
  await storage.write(key,{articles,checked,count})
  return {checked,count,stories:articles.length,persisted:true}
}
