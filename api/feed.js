import {reviewTopics} from '../lib/feeds.js'
import {orderNews} from '../lib/order.js'
import {cardData} from '../lib/reader.js'
import { storage } from '../lib/store.js'
import { feed } from '../lib/news.js'
export default async function news(req,res){
  if(req.method!=='GET')return res.status(405).end()
  res.setHeader('Cache-Control','no-store')
  const data=await feed(storage)
  return res.json({...data,articles:orderNews(reviewTopics(data.articles)).map(cardData),releases:data.releases?.map(cardData)})
}
