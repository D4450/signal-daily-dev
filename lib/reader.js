import {parseDocument,DomUtils} from 'htmlparser2'
import {createHash} from 'node:crypto'

// Only text blocks are sent to the client. Never serve publisher HTML, scripts or pixels.
const ignored=new Set(['nav','header','footer','aside','figure','figcaption','iframe','video','script','style','form','button','input','noscript','svg','audio','dialog','table','template','canvas','picture'])
const omitClass=/(^|\s)(continue|comments-area|sharedaddy|related-posts|sidebar|newsletter|wp-block-embed|wp-block-buttons?|ad-container|wp-block-techcrunch-event-cta|social-share|author-bio|gform_wrapper|caption|hidden|sr-only|paywall|subscriber-only|premium-content|wp-block-social-links|wp-block-related-posts)(\s|$)/i
const isExtra=node=>ignored.has(node.name)||node.attribs?.hidden!=null||node.attribs?.['aria-hidden']==='true'||omitClass.test(node.attribs?.class||'')
const inline=node=>isExtra(node)?'':node.type==='text'?node.data:node.name==='br'?' ':(node.children||[]).map(inline).join('')
const omitText=/^(?:read full article$|comments$|source$|\d+ min read$|image:\s|related topics:|we purchased ours on Amazon|the post .* appeared first on|read (?:more|the full story) (?:at|on) |follow (?:us|tom.s hardware|space\.com) |add us as a |subscribe (?:to|now)|sign up (?:to|for)|submit your innovation|all rights reserved|advertisement$|image credit:|be the first to know|note: by registering|https?:\/\/\S+$)/i
const endMatter=/^(?:explore more$|keep reading$|related$|related articles$|related stories$|support our mission to keep content open|get the latest news from Google|see today.s quantum computing news|👉 More information|discover more topics from NASA)/i
function content(root){
  const blocks=[]
  let length=0
  function visit(node){
    if(length>=64000||isExtra(node))return
    if(/^(?:p|h[2-5]|li|blockquote|pre)$/.test(node.name)){
      const text=inline(node).replace(/[\s\u200b\u2060]+/g,' ').trim()
      if(blocks.length&&endMatter.test(text)){length=64000;return}
      if(!text||text==='…'||omitText.test(text)||text===blocks.at(-1)?.text)return
      let type=node.name.startsWith('h')?'h':node.name==='blockquote'?'quote':node.name
      if(type==='p'&&node.children?.length===1&&node.children[0].name==='strong'&&text.length<120)type='h'
      blocks.push({type,text})
      length+=text.length
    }else for(const child of node.children||[])visit(child)
  }
  visit(root)
  return blocks
}
export function fromSyndication(fragment){
  let html=fragment.trim().replace(/^<!\[CDATA\[([\s\S]*?)\]\]>$/,'$1')
  if(!html.includes('<')&&html.includes('&lt;'))html=DomUtils.textContent(parseDocument(html))
  return content(parseDocument(html))
}
export const storyId=url=>createHash('sha256').update(url).digest('hex').slice(0,24)
export function cardData({blocks,...story}){
  const words=blocks?.reduce((total,b)=>total+b.text.split(/\s+/).length,0)||0
  return {...story,id:storyId(story.url),minutes:words>120?Math.ceil(words/220):null}
}

// For excerpt-only feeds, allow only these publishers and known article containers.
// A browser cannot supply a URL. Lookups always use fixed, stored feed records.
const sites={
 'OpenAI':['openai.com','article'],
 'Quantum Computing Report':['quantumcomputingreport.com','article__body'],
 'SpaceNews':['spacenews.com','entry-content'],
 'TechCrunch':['techcrunch.com','entry-content'],
 'The Verge':['www.theverge.com','duet--article--article-body-component'],
 'EE Times':['www.eetimes.com','articleBody'],
 'European Space Agency':['www.esa.int','main'],
 'ServeTheHome':['www.servethehome.com','td-post-content'],
 'The Next Platform':['www.nextplatform.com','bodytext'],
 'Data Center Dynamics':['www.datacenterdynamics.com','article-body'],
 'Data Center Knowledge':['www.datacenterknowledge.com','ArticleBase-BodyContent'],
 'NVIDIA Developer':['developer.nvidia.com','entry-content'],
 'Google Research':['research.google','blog-detail-wrapper'],
 'Google AI':['blog.google','uni-blog-article-container'],
 'Hugging Face Blog':['huggingface.co','blog-content'],
 'Quanta Magazine':['www.quantamagazine.org','post__wrapper'],
 'ScienceDaily · Robotics':['www.sciencedaily.com','#text'],
 'Universe Today':['www.universetoday.com','article-content'],
 'Quantum Zeitgeist':['quantumzeitgeist.com','entry-content'],
 'Physics World':['physicsworld.com','entry-content'],
 'SiliconANGLE':['siliconangle.com','single-post-content']
}
export function publicText(html,selector){
  const root=parseDocument(html)
  const container=DomUtils.findOne(node=>['article','main'].includes(selector)?node.name===selector:selector.startsWith('#')?node.attribs?.id===selector.slice(1):node.attribs?.class?.split(/\s+/).includes(selector),root.children)
  if(!container||DomUtils.findOne(n=>/\b(paywall|subscriber-only|premium-content)\b/.test(n.attribs?.class||''),container.children)||/["']isAccessibleForFree["']\s*:\s*["']?false/i.test(html))return []
  return content(container)
}
async function openPage(item){
  const site=sites[item.source]
  if(!site)return []
  const url=new URL(item.url)
  if(url.origin!=='https://'+site[0]||url.username||url.password)return []
  const r=await fetch(url,{redirect:'error',signal:AbortSignal.timeout(6500),headers:{'User-Agent':'SignalDaily/1.0 (+https://signal-daily-dev.vercel.app/)','Accept':'text/html'}})
  if(!r.ok||!r.headers.get('content-type')?.includes('text/html'))return []
  let html='',size=0
  const decoder=new TextDecoder()
  for await(const chunk of r.body){
    size+=chunk.length
    if(size>3000000)return []
    html+=decoder.decode(chunk,{stream:true})
  }
  return publicText(html+decoder.decode(),site[1])
}
export async function reading(item){
  let blocks=item.blocks||[]
  let format=item.kind==='paper'?'Abstract':item.kind==='tool'?'Release notes':item.kind==='model'?'Model overview':'Article'
  const isExcerpt=!item.kind&&(!blocks.length||blocks.length<3||/\[…\]|\[\.\.\.\]|…$/.test(blocks.at(-1)?.text)||item.partial)
  if(isExcerpt){
    format='Publisher excerpt'
    try{
      const full=await openPage(item)
      if(full.length>=3&&full.map(b=>b.text).join(' ').length>Math.max(item.summary.length,blocks.map(b=>b.text).join(' ').length)){
        blocks=full
        format='Article'
      }
    }catch{ /* A restricted page or an unavailable source keeps its syndicated excerpt. */ }
  }
  if(!blocks.length&&item.summary)blocks=[{type:'p',text:item.summary}]
  if(!blocks.length)format='Headline only'
  if(blocks.length>1&&blocks[0].text===item.title)blocks=blocks.slice(1)
  return {format,blocks,author:item.author||''}
}
