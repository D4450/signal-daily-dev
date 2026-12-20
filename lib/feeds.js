export const sources=[
 [0,'The Quantum Insider','quantum','https://thequantuminsider.com/feed/'],
 [2,'Quantum Computing Report','quantum','https://quantumcomputingreport.com/feed/'],
 [3,'TechCrunch','ai','https://techcrunch.com/category/artificial-intelligence/feed/'],
 [4,'MIT News','ai','https://news.mit.edu/rss/topic/artificial-intelligence2'],
 [5,'IEEE Spectrum','robotics','https://spectrum.ieee.org/feeds/topic/robotics.rss'],
 [6,'Space.com','space','https://www.space.com/feeds/all'],
 [7,"Tom’s Hardware",'hardware','https://www.tomshardware.com/feeds/all'],
 [9,'MIT Technology Review','ai','https://www.technologyreview.com/topic/artificial-intelligence/feed/'],
 [10,'The Robot Report','robotics','https://www.therobotreport.com/feed/'],
 [12,'OpenAI','ai','https://openai.com/news/rss.xml'],
 [14,'The Verge','ai','https://www.theverge.com/rss/ai-artificial-intelligence/index.xml'],
 [15,'SpaceNews','space','https://spacenews.com/feed/']
]
function plain(s){
 const entities={amp:'&',quot:'"',apos:"'",lt:'<',gt:'>',nbsp:' ',rsquo:'’',lsquo:'‘',rdquo:'”',ldquo:'“',ndash:'–',mdash:'—',hellip:'…'}
 s=s.replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g,'$1')
 for (let i=0;i<2;i++) s=s.replace(/&(#x[\da-f]+|#\d+|[a-z]+);/gi,(a,b)=>{
  if(!b.startsWith('#'))return entities[b]??a
  const n=b[1]==='x'?parseInt(b.slice(2),16):Number(b.slice(1))
  return n>0&&n<=1114111?String.fromCodePoint(n):''
 })
 return s.replace(/<[^>]*>/g,' ').replace(/\s+/g,' ').trim()
}
function safe(s){try{const u=new URL(plain(s));return u.protocol==='https:'?u.href:''}catch{return ''}}
export function parseFeed(data,[id,source,topic],now=Date.now()){
 const result=[]
 const atom=/<feed\b/i.test(data.slice(0,500))
 const pattern=atom?/<entry\b[^>]*>([\s\S]*?)<\/entry>/gi:/<item\b[^>]*>([\s\S]*?)<\/item>/gi
 for(const m of data.matchAll(pattern)){
  const item=m[1]
  const tag=name=>plain(item.match(new RegExp('<'+name+'[^>]*>([\\s\\S]*?)</'+name+'>','i'))?.[1]||'')
  const url=atom?safe(item.match(/<link\b[^>]*\brel="alternate"[^>]*\bhref="([^"]+)"/i)?.[1]||''):safe(tag('link'))
  const title=tag('title'),date=Date.parse(tag(atom?'published':'pubDate'))
  if(!url||!title||!date||date>now+3e5||date<now-30*864e5)continue
  if(/sponsored|press release|who.s news:|gift guide|\b(?:discounts?|giveaway|deals?|coupons?)\b/i.test(title))continue
  if(id===7&&!/nvidia|AMD|intel|RAM|chip|processor|CPU|memory|quantum|datacenter|data center|semiconductor|TSMC|GPU|silicon|DRAM|\bAI\b/i.test(title))continue
  const summary=tag(atom?'summary':'description').replace(/^Insider Brief\s*/,'').split(/ The post | Read more |\s*\[…\]/)[0].slice(0,450)
  if(id===4&&!/\bAI\b|language model|neural|learning|artificial intelligence|robot/i.test(title+' '+summary)) continue
  const photo=safe(item.match(/<(?:media:content|media:thumbnail|enclosure)\s[^>]*?\burl=["']([^"']+)/i)?.[1]||item.match(/<img [^>]*?src=["']([^"']+)/i)?.[1]||'')
  result.push({title,url,date,topic,source,summary,photo})
  if(result.length>=12)break
 }
 return result
}
export function unique(articles){
 const seen=new Set()
 return articles.sort((a,b)=>b.date-a.date).filter(a=>{
  const k=a.title.toLowerCase().replace(/\W/g,'')
  if(seen.has(k)||seen.has(a.url))return false
  seen.add(k);seen.add(a.url);return true
 })
}
