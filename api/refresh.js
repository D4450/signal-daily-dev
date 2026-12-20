import { timingSafeEqual } from 'node:crypto'
import { sources } from '../lib/feeds.js'
import { storage } from '../lib/store.js'
import { update, feed } from '../lib/news.js'

function scheduled(req){
  const secret=process.env.CRON_SECRET
  if(!secret)return false
  const a=Buffer.from(req.headers.authorization||''),b=Buffer.from('Bearer '+secret)
  return a.length===b.length && timingSafeEqual(a,b)
}

let active
async function run(manual){
  if(manual){
    // Shares a five-minute cache across browsers. Always allow the first
    // request after 9 AM IST to pick up the new day's articles.
    const old=await feed(storage)
    const now=Date.now()
    const cutoff=Math.floor((now-3.5*3600000)/86400000)*86400000+3.5*3600000
    if(old.readerVersion===1&&old.sources?.filter(s=>s.kind==='news').length===sources.length&&!old.initial&&now-old.checked<300000&&old.checked>=cutoff){
      return {checked:old.checked,count:old.count,stories:old.articles.length,releases:old.releases.length,persisted:true}
    }
  }
  return update(storage)
}
export default async function refresh(req,res){
  res.setHeader('Cache-Control','no-store')
  const manual=req.method==='POST'
  if(manual){
    if(req.headers['x-signal']!=='refresh'||req.headers['sec-fetch-site']==='cross-site')return res.status(403).end()
  }else if(req.method!=='GET'||!scheduled(req)){
    return res.status(401).end()
  }
  try{
    active??=run(manual).finally(()=>{active=null})
    return res.json(await active)
  }catch(error){
    console.error('Feed refresh failed',error.name,error.statusCode)
    return res.status(503).json({error:'Could not refresh news. The last briefing is still available.'})
  }
}
