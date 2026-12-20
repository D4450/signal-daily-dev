import {fromSyndication} from './reader.js'
// id, display name, default subject, public feed, editorial role.
// Roles and subject fit are used only when ordering the server response.
export const sources=[
 [0,'The Quantum Insider','quantum','https://thequantuminsider.com/feed/','specialist'],
 [2,'Quantum Computing Report','quantum','https://quantumcomputingreport.com/feed/','specialist'],
 [3,'TechCrunch','ai','https://techcrunch.com/category/artificial-intelligence/feed/','newsroom'],
 [4,'MIT News','ai','https://news.mit.edu/rss/topic/artificial-intelligence2','research'],
 [5,'IEEE Spectrum','robotics','https://spectrum.ieee.org/feeds/topic/robotics.rss','specialist'],
 [6,'Space.com','space','https://www.space.com/feeds/all','specialist'],
 [7,"Tom’s Hardware",'hardware','https://www.tomshardware.com/feeds/all','specialist'],
 [9,'MIT Technology Review','ai','https://www.technologyreview.com/topic/artificial-intelligence/feed/','newsroom'],
 [10,'The Robot Report','robotics','https://www.therobotreport.com/feed/','specialist'],
 [12,'OpenAI','ai','https://openai.com/news/rss.xml','primary'],
 [14,'The Verge','ai','https://www.theverge.com/rss/ai-artificial-intelligence/index.xml','newsroom'],
 [15,'SpaceNews','space','https://spacenews.com/feed/','specialist'],
 [20,'Semiconductor Engineering','hardware','https://semiengineering.com/feed/','specialist'],
 [21,'EE Times','hardware','https://www.eetimes.com/feed/','specialist'],
 [23,'IEEE Spectrum · Semiconductors','hardware','https://spectrum.ieee.org/feeds/topic/semiconductors.rss','specialist'],
 [24,'ServeTheHome','hardware','https://www.servethehome.com/feed/','specialist'],
 [25,'The Next Platform','centers','https://www.nextplatform.com/feed/','specialist'],
 [26,'Data Center Dynamics','centers','https://www.datacenterdynamics.com/en/rss/','specialist'],
 [27,'Data Center Knowledge','centers','https://www.datacenterknowledge.com/rss.xml','specialist'],
 [30,'NVIDIA','chips','https://blogs.nvidia.com/feed/','primary'],
 [31,'NVIDIA Developer','engineering','https://developer.nvidia.com/blog/feed/','primary'],
 [36,'Ars Technica','ai','https://arstechnica.com/ai/feed/','newsroom'],
 [38,'Google Research','research','https://research.google/blog/rss/','research'],
 [39,'Google AI','ai','https://blog.google/technology/ai/rss/','primary'],
 [40,'Microsoft Research','research','https://www.microsoft.com/en-us/research/feed/','research'],
 [41,'Hugging Face Blog','engineering','https://huggingface.co/blog/feed.xml','primary'],
 [43,'WIRED','ai','https://www.wired.com/feed/tag/ai/latest/rss','newsroom'],
 [45,'Quanta Magazine','research','https://www.quantamagazine.org/feed/','specialist'],
 [48,'NASA','space','https://www.nasa.gov/feed/','primary'],
 [49,'European Space Agency','space','https://www.esa.int/rssfeed/Our_Activities/Space_Science','primary'],
 [50,'Universe Today','space','https://www.universetoday.com/feed/','specialist'],
 [52,'Quantum Zeitgeist','quantum','https://quantumzeitgeist.com/feed/','digest'],
 [53,'Physics World','quantum','https://physicsworld.com/feed/','specialist'],
 [54,'AWS Machine Learning','engineering','https://aws.amazon.com/blogs/machine-learning/feed/','primary'],
 [55,'AWS Quantum Computing','quantum','https://aws.amazon.com/blogs/quantum-computing/feed/','primary'],
 [60,'The Register','ai','https://www.theregister.com/headlines.atom','newsroom'],
 [66,'PyTorch Blog','engineering','https://pytorch.org/blog/feed.xml','primary'],
 [71,'SiliconANGLE','ai','https://siliconangle.com/feed/','newsroom'],
 [78,'ScienceDaily · Robotics','robotics','https://www.sciencedaily.com/rss/computers_math/robotics.xml','digest'],
 [86,'Blocks & Files','centers','https://blocksandfiles.com/feed/','specialist']
]

const hasAI=/\b(ai|llms?|ml|agents?|agentic|gpt|openai|anthropic|claude|deepmind|gemini|mistral|chatgpt|chatbots?|grok|copilot|transformers?|machine learning|neural|deep learning|language models?)\b|artificial intelligence/i
const hasChip=/\b(gpus?|tpus?|npus?|hbm\d*|xpus?|cuda cores?|cerebras|blackwell|rubin|trainium|inferentia|gaudi|instinct mi\d+|a[1-9]00s?|h[12]00s?)\b|\b(?:ai|ml|inference|neural|training|tensor|machine learning|edge)[ -](?:silicon|comput(?:e|ing)|hardware|processors?|accelerator|chips?|asics?)|chip(?:s|let)? for ai/i
const hardware=/semiconductor|chip|processor|\b(cpu|amd|tsmc|intel|nvidia|dram|sram|ram|flash|memory|silicon(?!\s+valley)|transistor|fpga|asics?|quantum|nand|lithography|foundr(?:y|ies))\b/i
const centers=/data[ -]?cent(?:er|re)|hyper[ -]?scal|\bhpc\b|supercomput|server racks?|server farms?|gpu clusters?|ai (?:factories|factory|cloud|infrastructure)|liquid cooling|high.performance computing/i
const quantum=/quantum|qubits?|entanglement/i
const robotics=/\b(?:robot(?:s|ics?|icists?)?|humanoid|embodied ai|autonomous vehicles?|self-driving|cobots?)\b/i
const research=/\b(?:stud(?:y|ies)|scientists?|researchers?|research|neural networks?|machine learning|benchmarks?|deep learning|reasoning|world models?)\b/i
const engineer=/\b(?:cuda|mlops|inference|vllm|pytorch|onnx|fine.tuning|tensorrt|hugging face|llama.cpp|rocm)\b/i
const exclude=/sponsored|press release|who.s news:|gift guide|advertorial|^apod:|^quiz of|^storage news ticker|\b(?:discounts?|giveaway|deals?|coupons?|webinars?|sweepstakes|horoscopes?|ambassador community)\b/i
function classify(id,defaultTopic,title,summary){
 const text=title+' '+summary.slice(0,220)
 if(exclude.test(title)||/^(?:sponsored|advertisement|partner content)/i.test(summary))return
 if(/gaming|\b(game console|xbox|playstation|nintendo|warranty swap|gift ideas|sex lives|polyamorous)\b/i.test(title))return
 // General publications and broad category feeds need topic checks.
 if([7,60,71,45].includes(id)&&!([hasAI,hasChip,centers,quantum,robotics,engineer].some(p=>p.test(title))||id!==45&&hardware.test(title)))return
 if([4,39,43].includes(id)&&![hasAI,quantum,robotics,hasChip,engineer].some(p=>p.test(text)))return
 if(id===53&&!quantum.test(text)){
   if(hardware.test(title))return 'hardware'
   if(hasAI.test(title))return 'research'
   return
 }
 if(id===78&&!robotics.test(text))return
 if(id===26&&!centers.test(text)&&!hasChip.test(text))return
 if(id===38&&!hasAI.test(text)&&!research.test(title)&&!quantum.test(title))return
 if(quantum.test(title))return 'quantum'
 if(robotics.test(title))return 'robotics'
 if(/vulkan|directx|graphics cards?/i.test(title)&&!hasAI.test(title))return 'hardware'
 if(hasChip.test(title)||hasAI.test(title)&&/chip|processor|accelerator|silicon(?!\s+valley)/i.test(title))return 'chips'
 if(centers.test(title))return 'centers'
 if(defaultTopic==='ai'&&research.test(title))return 'research'
 if(engineer.test(title)&&!['research','hardware'].includes(defaultTopic))return 'engineering'
 if(id===30&&!hasChip.test(text))return hasAI.test(text)?'ai':undefined
 if([60,71].includes(id)&&hardware.test(title))return 'hardware'
 if(defaultTopic==='hardware'&&hasChip.test(text))return 'chips'
 return defaultTopic
}
// Apply current topic rules to previously cached cards as well as new arrivals.
const byPublisher=new Map(sources.map(row=>[row[1],row]))
export function reviewTopics(items){
 const result=[]
 for(const item of items){
   const source=byPublisher.get(item.source)
   if(!source)continue
   const topic=classify(source[0],source[2],item.title,item.summary||'')
   if(topic)result.push(topic===item.topic?item:{...item,topic})
 }
 return result
}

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
export function parseFeed(data,[id,source,defaultTopic],now=Date.now()){
 const result=[]
 const atom=/<feed\b/i.test(data.slice(0,500))
 const pattern=atom?/<entry\b[^>]*>([\s\S]*?)<\/entry>/gi:/<item\b[^>]*>([\s\S]*?)<\/item>/gi
 for(const m of data.matchAll(pattern)){
  const item=m[1]
  const raw=name=>item.match(new RegExp('<'+name+'(?:\\s[^>]*)?>([\\s\\S]*?)</'+name+'>','i'))?.[1]||''
  const tag=name=>plain(raw(name))
  const url=atom?safe(item.match(/<link\b[^>]*\brel="alternate"[^>]*\bhref="([^"]+)"/i)?.[1]||''):safe(tag('link'))
  const title=tag('title'),date=Date.parse(tag(atom?'published':'pubDate'))
  if(!url||!title||!date||date>now+3e5||date<now-31*864e5)continue
  let summary=tag(atom?'summary':'description').replace(/^Insider Brief\s*/,'').split(/ The post | Read more |\s*\[…\]/)[0].slice(0,450)
  const photo=safe(item.match(/<(?:media:content|media:thumbnail|enclosure)\s[^>]*?\burl=["']([^"']+)/i)?.[1]||item.match(/<img [^>]*?src=["']([^"']+)/i)?.[1]||'')
  const author=(tag('dc:creator')||tag('author')).replace(/^(No Author|Technical Paper Link)$/i,'').slice(0,160)
  const body=raw(atom?'content':'content:encoded')||raw('description')
  const blocks=fromSyndication(body)
  if(blocks[0]?.text===title)blocks.shift()
  if(!summary||id===48)summary=blocks.find(b=>b.type==='p'&&b.text.length>55)?.text.slice(0,450)||summary
  if(id===38&&summary.length<45)summary=''
  const topic=classify(id,defaultTopic,title,summary)
  if(!topic)continue
  const partial=id===21||/Read full article|Read the full story at|\[&hellip;\]|continue reading (?:on|at)/i.test(body)
  result.push({title,url,date,topic,source,summary,photo,author,blocks,partial})
  if(result.length>=10)break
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
