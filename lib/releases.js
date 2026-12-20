const day=86400000
const validId=s=>typeof s==='string'&&/^[\w.-]+\/[\w.-]+$/.test(s)&&!s.split('/').includes('..')
const clean=s=>String(s||'').replace(/\[([^\]]+)\]\([^)]*\)/g,'$1').replace(/<[^>]*>/g,' ').replace(/\*\*|\x60/g,'').replace(/\s+/g,' ').trim().slice(0,550)
function subject(text){
  if(/quantum|qubit/i.test(text))return 'quantum'
  if(/\brobot(s|ics|ic)?\b|humanoid|embodied AI/i.test(text))return 'robotics'
  if(/astronom|spacecraft|exoplanet|galaxies/i.test(text))return 'space'
  if(/\b(FPGA|ASIC|processor design|hardware accelerator)/i.test(text))return 'hardware'
  return 'ai'
}
function modelCatalog(raw){
  return JSON.parse(raw).data.filter(m=>validId(m.id)&&!/-latest$/i.test(m.id)&&m.name&&m.description).map(m=>({
    title:m.name, date:m.created*1000, url:'https://openrouter.ai/'+m.id,
    summary:clean(m.description),topic:subject(m.name), modelId:(m.hugging_face_id||m.id).toLowerCase()
  }))
}
function modelCards(raw){
  return JSON.parse(raw).filter(m=>validId(m.id)&&!m.private&&m.likes>=20&&
    !/gguf|uncensored|[-_](awq|gptq|mlx|exl[23])\b/i.test(m.id)).map(m=>{
      const [organization,name]=m.id.split('/')
      const task=(m.pipeline_tag||'machine-learning').replaceAll('-',' ')
      return {title:organization+' · '+name,date:Date.parse(m.createdAt),url:'https://huggingface.co/'+m.id,
        topic:subject(name+' '+task),summary:[task[0].toUpperCase()+task.slice(1),m.library_name,m.tags?.find(t=>t.startsWith('license:'))?.replace('license:','License · ')].filter(Boolean).join(' · '),
        likes:m.likes,modelId:m.id.toLowerCase()}
    })
}
function dailyPapers(raw){
  return JSON.parse(raw).map(row=>row.paper).filter(p=>/^\d{4}\.\d{4,5}$/.test(p?.id)).map(p=>({
    title:clean(p.title),date:Date.parse(p.publishedAt),url:'https://arxiv.org/abs/'+p.id,
    summary:clean(p.summary), topic:subject(p.title),votes:p.upvotes||0
  })).sort((a,b)=>b.votes-a.votes)
}
function quantumPapers(raw){
  const results=[]
  for(const match of raw.matchAll(/<entry>([\s\S]*?)<\/entry>/g)){
    const tag=key=>(match[1].split('<'+key+'>')[1]||'').split('</'+key+'>')[0].trim().replace(/&amp;/g,'&').replace(/&quot;/g,'"')
    const id=tag('id').match(/\/abs\/(\d{4}\.\d{4,5})(?:v\d+)?$/)?.[1]
    const title=clean(tag('title')),summary=clean(tag('summary'))
    if(!id||!/qubit|quantum (comput|simulat|processor|error|circuit|gate|algorithm|machine learning|advantage|hardware|software|memory|network)|fault.toleran|quantum-classical|variational quantum|quantum anneal|quantum optimiz/i.test(title+' '+summary))continue
    results.push({title,summary,date:Date.parse(tag('published')),url:'https://arxiv.org/abs/'+id,topic:'quantum'})
  }
  return results
}
function notes(body){
  const lines=String(body||'').split('\n').filter(s=>!/^\s*#/.test(s)).map(s=>clean(s)
    .replace(/^[*+\-]\s*/,'').replace(/(?: by @\S+)?(?: in )?https?:\/\/\S+.*/,'')
    .replace(/\s*\(#\d+\)\s*$/,'').trim())
    .filter(s=>s.length>25&&!/^(changelog|full changelog|release notes|changes since|\[|<!--|!\[|---|fix\(patch\): cherry-pick)/i.test(s))
  return lines.slice(0,2).join(' · ').slice(0,400)
}
function github(name,repo,topic,description){
  const url='https://github.com/'+repo+'/releases'
  return {name,kind:'tool',url,endpoint:'https://api.github.com/repos/'+repo+'/releases/latest',read(raw){
    const r=JSON.parse(raw)
    if(!r.tag_name||r.prerelease||r.draft||!r.html_url?.startsWith(url+'/tag/'))return []
    const version=r.tag_name.replace(/^rust-/,'')
    return [{title:name+' '+version,date:Date.parse(r.published_at),topic,summary:notes(r.body)||description,url:r.html_url}]
  }}
}
export const releaseSources=[
  {name:'OpenRouter',kind:'model',url:'https://openrouter.ai/models',endpoint:'https://openrouter.ai/api/v1/models',read:modelCatalog},
  {name:'Hugging Face',kind:'model',url:'https://huggingface.co/models',endpoint:'https://huggingface.co/api/models?sort=trendingScore&limit=100',read:modelCards},
  {name:'Hugging Face Daily Papers',kind:'paper',url:'https://huggingface.co/papers',endpoint:'https://huggingface.co/api/daily_papers',read:dailyPapers},
  {name:'arXiv · Quantum Physics',kind:'paper',url:'https://arxiv.org/list/quant-ph/recent',endpoint:'https://export.arxiv.org/api/query?search_query=cat%3Aquant-ph&start=0&max_results=40&sortBy=submittedDate&sortOrder=descending',read:quantumPapers},
  github('Ollama','ollama/ollama','ai','Run and manage language models locally.'),
  github('Claude Code','anthropics/claude-code','ai','Anthropic’s coding agent for working with a codebase.'),
  github('Codex CLI','openai/codex','ai','OpenAI’s coding agent for the terminal.'),
  github('Gemini CLI','google-gemini/gemini-cli','ai','Google’s open-source AI agent for the terminal.'),
  github('PyTorch','pytorch/pytorch','ai','Machine learning framework for training and deploying models.'),
  github('Transformers','huggingface/transformers','ai','Hugging Face library for training and running pretrained models.'),
  github('vLLM','vllm-project/vllm','ai','High-throughput inference server for language models.'),
  github('Qiskit','Qiskit/qiskit','quantum','IBM’s open-source SDK for building and running quantum circuits.'),
  github('LeRobot','huggingface/lerobot','robotics','Robotics datasets, training and inference tools from Hugging Face.')
]
export function parseReleases(source,text,now=Date.now()){
  return source.read(text).filter(a=>a.title&&a.date<=now+60000&&a.date>now-30*day)
    .sort((a,b)=>b.date-a.date).slice(0,20)
    .map(a=>({...a,source:source.name,kind:source.kind}))
}
export async function collectRelease(source){
  const response=await fetch(source.endpoint,{headers:{'User-Agent':'SignalDaily/1.0 (+https://signal-daily-dev.vercel.app/)'},signal:AbortSignal.timeout(10000)})
  if(!response.ok)throw Error('Source unavailable')
  return parseReleases(source,await response.text())
}
export function mergeReleases(latest,previous,now=Date.now()){
  const seen=new Set(),counts=new Map(),items=[]
  // A catalog entry and a Hugging Face card can refer to the same weights.
  for(const a of [...latest,...previous].sort((a,b)=>b.date-a.date)){
    const id=a.modelId||a.url
    if(seen.has(id)||seen.has(a.url)||a.date<=now-30*day)continue
    if((counts.get(a.source)||0)>=(a.kind==='tool'?4:30))continue
    seen.add(id);seen.add(a.url);items.push(a)
    counts.set(a.source,(counts.get(a.source)||0)+1)
  }
  return items
}
