import {storage} from '../lib/store.js'
import {feed} from '../lib/news.js'
import {storyId,reading} from '../lib/reader.js'

export default async function read(req,res){
  if(req.method!=='GET')return res.status(405).end()
  const id=req.query.id
  if(typeof id!=='string'||!/^[0-9a-f]{24}$/.test(id))return res.status(400).end()
  const batch=await feed(storage)
  const item=[...batch.articles,...(batch.releases||[])].find(a=>storyId(a.url)===id)
  if(!item)return res.status(404).json({error:'This item is no longer in the feed.'})
  const body=await reading(item)
  res.setHeader('Cache-Control','public, max-age=300, s-maxage=1800, stale-while-revalidate=3600')
  return res.json(body)
}
