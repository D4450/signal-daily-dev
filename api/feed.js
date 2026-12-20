import { storage } from '../lib/store.js'
import { feed } from '../lib/news.js'
export default async function news(req,res){
  if(req.method!=='GET')return res.status(405).end()
  res.setHeader('Cache-Control','no-store')
  return res.json(await feed(storage))
}
