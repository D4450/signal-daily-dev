import {sources} from './feeds.js'

const providers=new Map(sources.map(([,name,topic,,role])=>[name,{topic,role}]))
const related={
 hardware:['chips','centers'],chips:['hardware','engineering'],ai:['research','engineering','chips'],
 research:['ai','quantum'],centers:['hardware','chips'],engineering:['chips','ai']
}
const editorial=new Set(['Ars Technica','MIT Technology Review','IEEE Spectrum','IEEE Spectrum · Semiconductors','Quanta Magazine','Physics World','The Register','WIRED'])
function priority(a){
 const {topic,role}=providers.get(a.source)||{}
 const fit=a.topic===topic||related[topic]?.includes(a.topic)
 // An official feed is strongest for its own announcements. Prefer independent
 // reporting for other stories, especially from subject specialists.
 const firstHand=role==='primary'&&/introduc|launch|releas|announc|open.source|available|new |deploy/i.test(a.title)
 const weight={research:21,specialist:19,newsroom:13,primary:firstHand?20:5,digest:0}
 let hours=(weight[role]??0)+(fit?6:0)+(editorial.has(a.source)?6:0)
 if(a.topic==='quantum'||a.topic==='chips'||a.topic==='ai')hours+=8
 if(/qubits?|quantum comput|processor|inference|ai chip|training|\b(gpu|tpu|llm)s?\b|breakthrough|deep learning|open.weight|new model|humanoid/i.test(a.title))hours+=8
 if(a.blocks?.length>=4&&!a.partial)hours+=5
 if(!a.summary&&!a.blocks?.length)hours-=8
 if(/appointments?|revenue|financial|sponsor|weekend|roundup|review:|shopping|ceo |contract|depart|industry outlook|analyst|lawsuit|year in review/i.test(a.title))hours-=16
 return a.date/3600000+hours
}
// Return an ordering only. The public feed contains no weights or provider roles.
export function orderNews(items){
 return items.map(a=>({a,p:priority(a)})).sort((a,b)=>b.p-a.p||b.a.date-a.a.date).map(x=>x.a)
}
