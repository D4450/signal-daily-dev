const $=id=>document.getElementById(id)
const paths={
 focus:'<rect x="4" y="3" width="16" height="18" rx="1.2"/><path d="M7.5 7h9v5h-9zM8 16h8"/>',
 up:'<path d="m6 15 6-6 6 6"/>',
 share:'<circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="M8.6 10.5l6.8-4M8.6 13.5l6.8 4"/>',
 mouse:'<rect x="5" y="2" width="14" height="20" rx="7"/><path d="M12 6v4"/>',
 sources:'<ellipse cx="12" cy="5" rx="8" ry="3"/><path d="M4 5v14c0 4 16 4 16 0V5M4 12c0 4 16 4 16 0"/>',
 model:'<path d="m12 2 9 5v10l-9 5-9-5V7zM3 7l9 5 9-5M12 12v10M7.5 4.5l9 5"/>',
 paper:'<path d="M5 3h10l4 4v14H5zM14 3v5h5M9 12h6m-6 4h5"/>',
 tool:'<path d="m7 7-5 5 5 5m10-10 5 5-5 5m-3-14-4 18"/>',
 feed:'<rect x="3" y="4" width="18" height="16" rx="2.5"/><path d="M7 8h10M7 12h5m-5 4h5m4-4h1v4h-1z"/>',
 save:'<path d="M6 21V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v16l-6-4-6 4Z"/>',
 search:'<circle cx="10.5" cy="10.5" r="7.5"/><path d="m16 16 5 5"/>',
 adjust:'<path d="M3 7h3m5 0h10M3 17h10m5 0h3"/><circle cx="8.5" cy="7" r="2.5"/><circle cx="15.5" cy="17" r="2.5"/>',
 refresh:'<path d="M20.5 10A8.7 8.7 0 0 0 5.2 6.4L3 9M3.5 14a8.7 8.7 0 0 0 15.3 3.6L21 15M3 4v5h5m13 11v-5h-5"/>',
 list:'<path d="M9 5h12M9 12h12M9 19h12M3 5h1M3 12h1M3 19h1"/>',
 grid:'<rect x="3" y="3" width="7" height="7" rx="1.3"/><rect x="14" y="3" width="7" height="7" rx="1.3"/><rect x="14" y="14" width="7" height="7" rx="1.3"/><rect x="3" y="14" width="7" height="7" rx="1.3"/>',
 left:'<path d="m15 6-6 6 6 6"/>',right:'<path d="m9 6 6 6-6 6"/>',down:'<path d="m6 9 6 6 6-6"/>',close:'<path d="M6 6l12 12M18 6 6 18"/>',
 clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
 book:'<path d="M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5Q17 3 12 6v14"/>',
 all:'<path d="m10 4 2.3 6.7L19 13l-6.7 2.3L10 22l-2.3-6.7L1 13l6.7-2.3L10 4Zm9-3v6m-3-3h6m-2 13v4m-2-2h4"/>',
 ai:'<path d="M12 6a3 3 0 0 0-6-.5A4 4 0 0 0 3.8 12a4.1 4.1 0 0 0 2.1 6.7A3.2 3.2 0 0 0 12 18zm0 0a3 3 0 0 1 6-.5 4 4 0 0 1 2.2 6.5 4.1 4.1 0 0 1-2.1 6.7A3.2 3.2 0 0 1 12 18M6 5.5q0 2 1.5 2.5m10.5-2.5Q18 7.5 16.5 8M3.8 12Q5 10.7 7 11m13.2 1Q19 10.7 17 11M12 12q0 3 3.5 3.5M12 12q0 3-3.5 3.5"/>',
 quantum:'<ellipse cx="12" cy="12" rx="12" ry="4.5" transform="rotate(45 12 12)"/><ellipse cx="12" cy="12" rx="12" ry="4.5" transform="rotate(-45 12 12)"/><circle cx="12" cy="12" r="1.1" fill="currentColor"/>',
 robotics:'<rect x="4" y="7" width="16" height="13" rx="3"/><path d="M12 7V3H9m0 9v3m6-3v3M2 12v3m20-3v3"/>',
 space:'<circle cx="12" cy="12" r="8"/><path d="M5 10Q0 14 1.4 16.5c2.8 4.4 24-5 21-9.5Q21 5 17 6"/>',
 hardware:'<rect x="5" y="5" width="14" height="14" rx="2"/><rect x="9" y="9" width="6" height="6" rx="1"/><path d="M9 2v3m6-3v3m-6 14v3m6-3v3M2 9h3m-3 6h3m14-6h3m-3 6h3"/>',
 bolt:'<path fill="currentColor" d="M14 2 4 14h7l-1 8 10-12h-7z"/>'
}
function icon(k,n=18){return '<svg width="'+n+'" height="'+n+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+paths[k]+'</svg>'}
document.querySelectorAll('[data-icon]').forEach(el=>el.innerHTML=icon(el.dataset.icon))
const topics={ai:['Artificial Intelligence','#b79cff',0],quantum:['Quantum Computing','#6ac5ff',4],robotics:['Robotics','#62d7c2',1],space:['Space','#ffb279',2],hardware:['Hardware','#f1a4ca',3]}
const defaults=Object.keys(topics)
const types={model:['Models','Model','View model','Listed'],paper:['Papers','Paper','Read paper','Submitted'],tool:['Tools','Tool','Release notes','Released']}
const pageFromURL=()=>({'#releases':'releases','#saved':'saved'}[window.location?.hash]||'home')
let releases=[],sources=[],kind='all'
let profile={topics:defaults,saved:[],keywords:[]},page=pageFromURL(),filter='all',layout='focus',index=0,articles=[],shown=[],checked=0,busy=false,online=false
const dateOptions={timeZone:'Asia/Kolkata'}
const dateStr=(value,opts)=>new Date(value).toLocaleString('en-US',{...dateOptions,...opts})
function ago(date){
 const m=Math.floor((Date.now()-date)/60000)
 return m<1?'just now':m<60?m+'m ago':m<1440?Math.floor(m/60)+'h ago':m<10080?Math.floor(m/1440)+'d ago':dateStr(date,{month:'short',day:'numeric'})
}
function esc(s){return String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
function link(s){return /^https:\/\//.test(s)?esc(s):'#'}
let timer
function message(s){$('notice').textContent=s;$('notice').classList.add('show');clearTimeout(timer);timer=setTimeout(()=>$('notice').classList.remove('show'),3000)}
function topicName(k){return k==='quantum'?'Quantum':k==='all'?(page==='home'?'For you':'All saved'):k==='ai'?'AI':topics[k][0]}
function bookmark(a,i){
 const on=profile.saved.some(s=>s.url===a.url),label=on?'Remove from saved':a.kind?'Save '+types[a.kind][1].toLowerCase():'Save article'
 return '<button class="save '+(on?'on':'')+'" data-save="'+i+'" aria-label="'+label+'" title="'+label+'" aria-pressed="'+on+'">'+icon('save',19)+'</button>'
}
const match=a=>profile.keywords.some(k=>(a.title+' '+a.summary).toLowerCase().includes(k.toLowerCase()))
function score(a){
 let v=a.date/3600000
 if(match(a))v+=120
 if(a.title.length>100)v-=25
 if(/research|processor|launch|chip|testbed|humanoid|breakthrough|new |scientist|model|qubit|fusion|demonstrate|inference|GPT|spacecraft/i.test(a.title))v+=11
 if(/appointment|sponsor|partner|financial|weekend|review:|shopping|webinar|interview|analyst|appoints|contract|roundup/i.test(a.title))v-=20
 return v
}
function pick(items,used=new Set()){
 const byTopic=Object.fromEntries(defaults.map(k=>[k,items.filter(a=>a.topic===k&&!used.has(a.url)).sort((a,b)=>score(b)-score(a))]))
 const result=[]
 for(const k of ['ai','robotics','space','hardware','quantum','ai','quantum']){
  if(byTopic[k].length)result.push(byTopic[k].shift())
 }
 return result.sort((a,b)=>Number(match(b))-Number(match(a))).concat(Object.values(byTopic).flat().sort((a,b)=>score(b)-score(a)))
}
function highlights(items){
 const now=Date.now()
 const rank=a=>score(a)+(a.topic==='quantum'?48:a.topic==='ai'?14:0)+(a.title.length<=86?16:0)+(/quantum (processor|computer|machine)|qubits?|quantum chip|quantum computing/i.test(a.title)?14:0)
 const sorted=items.slice().sort((a,b)=>rank(b)-rank(a))
 const picks=[]
 for(const item of sorted){
  if(picks.length>=5)break
  if(!picks.some(p=>p.topic===item.topic)&&(!picks.length||now-item.date<8*864e5))picks.push(item)
 }
 return picks.concat(sorted.filter(a=>!picks.includes(a))).slice(0,5)
}
const feed=$('feed')
let frame=0
const two=n=>String(n).padStart(2,'0')
function card(a,i){
 const release=types[a.kind],focus=layout==='focus'
 const fallback=a.kind?'/'+a.kind+'.svg':a.topic==='quantum'&&i%2===0?'/lab.webp':'/scene'+(a.topic==='ai'&&i%2&&!a.cover?5:topics[a.topic][2])+'.webp'
 const photo=a.kind||a.cover||!a.photo||!a.photo.startsWith('https://')?fallback:link(a.photo)
 const source=a.kind==='paper'?'arXiv':a.kind==='tool'?'GitHub':a.source
 const date=release?release[3]+' '+dateStr(a.date,{day:'numeric',month:'short'}):ago(a.date)
 const label=release?release[1]:i===0&&page==='home'&&!$('find').value?'Top story':'News'
 const href='target="_blank" rel="noopener noreferrer" href="'+link(a.url)+'"'
 const size=a.title.length>140?'xxl':a.title.length>105?'xl':a.title.length>76?'long':a.title.length>50?'mid':'short'
 const text=String(a.summary||'').replace(/\s*The post .*/,'').replace(/\s+/g,' ').trim()
 const stamp=esc(dateStr(a.date,{dateStyle:'medium',timeStyle:'short'}))
 const cat='<span class="category">'+icon(a.topic,16)+esc(topicName(a.topic))+(a.topic==='quantum'?'<span>Computing</span>':'')+'</span>'
 const art='<img class="cover" src="'+photo+'" alt="" data-fallback="'+fallback+'" referrerpolicy="no-referrer" loading="'+(focus||i<5?'eager':'lazy')+'">'
 return '<div class="visual">'+art+'<span class="sticker">'+icon(a.kind||'bolt',16)+label+'</span></div>'+
  '<div class="copy"><div class="meta">'+cat+'<span class="by">'+esc(source)+'</span><time datetime="'+new Date(a.date).toISOString()+'" title="'+stamp+' IST">'+date+'</time></div>'+
  '<h2 class="'+size+'"><a '+href+'>'+esc(a.title)+'</a></h2>'+
  (focus&&text?'<p>'+esc(text)+'</p>':'')+
  '<div class="actions"><a class="primary" '+href+'>'+icon(a.kind||'book',19)+(release?release[2]:'Read article')+'</a>'+bookmark(a,i)+
  '<button class="share" aria-label="Share link" title="Share link" data-share="'+i+'">'+icon('share',19)+'</button></div></div>'
}
feed.addEventListener('error',e=>{
 const image=e.target
 if(image.dataset.fallback){image.src=image.dataset.fallback;delete image.dataset.fallback}
},true)
function fillNearby(){
 if(layout!=='focus')return
 for(let j=Math.max(index-2,0);j<Math.min(index+3,shown.length);j++){
   const item=feed.children[j]
   if(item&&!item.firstChild)item.innerHTML=card(shown[j],j)
 }
}
// Keep long publisher titles and the action row inside one viewport.
function fitStory(){
 const current=feed.children?.[index]
 if(layout!=='focus'||!current)return
 const copy=current.querySelector('.copy')
 const title=current.querySelector('h2')
 if(!copy||!title)return
 title.style.fontSize=''
 current.classList.remove('compact')
 if(copy.scrollHeight>copy.clientHeight+2){
   current.classList.add('compact')
   let size=parseFloat(getComputedStyle(title).fontSize)
   while(copy.scrollHeight>copy.clientHeight+2&&size>16){
     size-=2
     title.style.fontSize=size+'px'
   }
 }
}
function progress(){
 $('position').innerHTML='<b>'+two(index+1)+'</b> / '+two(shown.length)
 $('jump').value=index+1
 $('jump').style.setProperty('--end',100*(index+1)/shown.length+'%')
 $('up').disabled=index===0
 $('next').disabled=index===shown.length-1
}
function moveTo(i,smooth=true){
 if(!shown.length)return
 const target=Math.min(Math.max(0,i),shown.length-1)
 feed.scrollTo({top:target*feed.clientHeight,behavior:smooth&&!matchMedia('(prefers-reduced-motion:reduce)').matches?'smooth':'instant'})
}
function onFrame(){
 frame=0
 if(layout!=='focus'||!shown.length||!feed.clientHeight)return
 const current=Math.min(shown.length-1,Math.max(0,Math.round(feed.scrollTop/feed.clientHeight)))
 if(current!==index){
   feed.children[index]?.classList.remove('current')
   index=current;fillNearby();progress()
   feed.children[index]?.classList.add('current');fitStory()
 }
}
feed.addEventListener('scroll',()=>{if(!frame)frame=requestAnimationFrame(onFrame)},{passive:true})
$('jump').oninput=e=>moveTo(Number(e.target.value)-1,false)
$('up').onclick=()=>moveTo(index-1)
$('next').onclick=()=>moveTo(index+1)
window.addEventListener('resize',()=>{if(layout==='focus'){moveTo(index,false);fitStory()}})
document.fonts?.ready.then(fitStory)
function paintFeed(start=0){
 const focus=layout==='focus'
 index=Math.min(start,Math.max(0,shown.length-1))
 feed.className=focus?'deck':'rows'
 for(const k of ['focus','list']){
   $(k).classList.toggle('active',layout===k)
   $(k).setAttribute('aria-pressed',layout===k)
 }
 $('progress').hidden=!focus||!shown.length
 if(!shown.length){
   const saved=page==='saved'&&!profile.saved.length,empty=page==='releases'&&!releases.length,query=$('find').value.trim()
   const title=empty?(busy?'Checking release feeds…':'No releases available'):saved?'No saved items yet':query?'No matches for “'+esc(query)+'”':'No matches here'
   const hint=empty?'Check the sources or refresh to try again.':saved?'Tap the bookmark on any story or release to save it here.':'Try another topic or adjust your interests.'
   feed.innerHTML='<div class="empty"><h2>'+title+'</h2><p>'+hint+'</p><button class="primary" id="clear">'+(empty?'Refresh':saved?'Browse news':'Clear filters')+'</button></div>'
   $('clear').onclick=()=>empty?refresh(true):navigate(saved?'home':page)
   return
 }
 feed.innerHTML=shown.map((a,i)=>'<article aria-label="'+(i+1)+' of '+shown.length+'" data-index="'+i+'" class="card '+(a.kind?'drop '+a.kind:'story')+(i===index?' current':'')+'">'+(!focus||Math.abs(i-index)<3?card(a,i):'')+'</article>').join('')
 if(focus){
   progress()
   feed.scrollTop=index*feed.clientHeight
   fitStory()
 }else feed.scrollTop=0
}
function orderDrops(pool){
 const rank=a=>a.date+3600000*(a.kind==='model'?(a.source==='OpenRouter'?24:Math.min(24,Math.sqrt(a.likes||0)/2)):Math.min(18,Math.sqrt(a.votes||0)*2))
 const groups=Object.keys(types).map(k=>pool.filter(a=>a.kind===k).sort((a,b)=>Number(match(b))-Number(match(a))||(kind==='all'?rank(b)-rank(a):b.date-a.date)))
 return kind==='all'?Array.from({length:Math.max(...groups.map(g=>g.length))},(_,i)=>groups.map(g=>g[i]).filter(Boolean)).flat():groups[Object.keys(types).indexOf(kind)]
}
function render(keep=false){
 const query=$('find').value.trim().toLowerCase(),saved=page==='saved',drops=page==='releases'
 const previous=keep?shown[index]?.url:null
 for(const k of ['home','releases','saved']){
   const b=$(k==='releases'?'releaseTab':k)
   b.classList.toggle('active',k===page);b.setAttribute('aria-pressed',k===page)
 }
 $('greeting').textContent=query?'Search results':saved?'Saved items':drops?'New releases':'Welcome back, Dev.'
 $('find').placeholder=saved?'Search saved':drops?'Search releases':'Search news'
 $('find').setAttribute('aria-label',$('find').placeholder)
 feed.setAttribute('aria-label',drops?'Releases':saved?'Saved items':'News articles')
 $('releaseTopic').hidden=!drops
 $('tabs').setAttribute('aria-label',drops?'Filter by release type':'Filter by topic')
 document.querySelector('.toolbar').classList.toggle('releaseBar',drops)
 const keys=saved?defaults.filter(k=>profile.saved.some(s=>s.topic===k)):profile.topics
 if(!keys.includes(filter))filter='all'
 const tabs=drops?Object.keys(types):keys
 const active=drops?kind:filter
 $('tabs').innerHTML=['all',...tabs].map(k=>'<button data-topic="'+k+'" aria-pressed="'+(k===active)+'" class="'+(k===active?'selected':'')+'">'+icon(k,17)+(drops?(k==='all'?'All':types[k][0]):topicName(k))+'</button>').join('')
 if(drops){
   $('topicChoice').innerHTML=['all',...keys].map(k=>'<option value="'+k+'">'+(k==='all'?'Topic':topicName(k))+'</option>').join('')
   $('topicChoice').value=filter
   $('releaseTopic').classList.toggle('chosen',filter!=='all')
 }
 const items=(saved?profile.saved:drops?releases:articles).filter(a=>keys.includes(a.topic)&&(filter==='all'||filter===a.topic)&&
   (!query||[a.title,a.summary,a.source,a.kind,topics[a.topic][0],a.kind==='tool'?'GitHub':a.kind==='paper'?'arXiv':''].join(' ').toLowerCase().includes(query)))
 if(saved)shown=items
 else if(drops)shown=orderDrops(items)
 else if(query||filter!=='all')shown=items.sort((a,b)=>b.date-a.date)
 else{
   const lead=highlights(items)[0]
   shown=lead?[{...lead,cover:true},...pick(items,new Set([lead.url])).map((a,i)=>({...a,cover:i<4}))]:[]
 }
 paintFeed(previous?Math.max(0,shown.findIndex(a=>a.url===previous)):0)
 updateTime()
}
function navigate(k,record=true){
 if(record&&k!==page)window.history?.pushState(null,'',k==='home'?'#news':'#'+k)
 page=k;kind='all';filter='all';$('find').value=''
 document.querySelector('.topbar').classList.remove('searching')
 $('mobileSearch').innerHTML=icon('search')
 render();$('tabs').scrollLeft=0
}
window.addEventListener('popstate',()=>navigate(pageFromURL(),false))
$('home').onclick=()=>navigate('home')
$('releaseTab').onclick=()=>navigate('releases')
$('saved').onclick=()=>navigate('saved')
$('topicChoice').onchange=()=>{filter=$('topicChoice').value;render()}
$('tabs').onclick=e=>{
 const clicked=e.target.closest('[data-topic]')
 if(!clicked)return
 if(page==='releases')kind=clicked.dataset.topic
 else filter=clicked.dataset.topic
 render()
 $('tabs').querySelector('.selected').scrollIntoView({block:'nearest',inline:'nearest'})
}
for(const k of ['focus','list'])$(k).onclick=()=>{
 if(layout===k)return
 layout=k;paintFeed(index)
 if(layout==='list')feed.children[index]?.scrollIntoView({block:'nearest'})
 try{localStorage.setItem('view',k)}catch{}
}
function persist(){
 try{localStorage.setItem('devSettings',JSON.stringify(profile))}
 catch{message('Browser storage is unavailable. Changes will last until you close the page.')}
}
document.addEventListener('click',async e=>{
 const btn=e.target.closest('button')
 if(!btn)return
 if(btn.dataset.share!=null){
   const a=shown[Number(btn.dataset.share)]
   try{
     if(navigator.share)await navigator.share({title:a.title,url:a.url})
     else{await navigator.clipboard.writeText(a.url);message('Link copied')}
   }catch(err){if(err.name!=='AbortError')window.prompt('Copy the link',a.url)}
 }
 if(btn.dataset.save!=null){
   const a=shown[Number(btn.dataset.save)]
   const found=profile.saved.findIndex(s=>s.url===a.url)
   if(found===-1){profile.saved.unshift(a);message('Saved')}else{profile.saved.splice(found,1);message('Removed from saved')}
   persist()
   if(page==='saved'){
     const old=index;render()
     if(layout==='focus')moveTo(old,false)
   }else{
     btn.classList.toggle('on',found===-1)
     btn.title=found===-1?'Remove from saved':'Save item'
     btn.setAttribute('aria-label',btn.title);btn.setAttribute('aria-pressed',found===-1)
   }
 }
})
$('find').oninput=()=>render()
$('sourcesBtn').onclick=()=>{
 const order=page==='releases'?['model','paper','tool','news']:['news','model','paper','tool']
 $('sourceList').innerHTML=order.map(k=>{
   const group=sources.filter(s=>s.kind===k)
   return group.length?'<h3>'+(k==='news'?'News':types[k][0])+'</h3>'+group.map(s=>{
    const count=(k==='news'?articles:releases).filter(a=>a.source===s.name).length
    const stamp=dateStr(s.checked,{hour:'numeric',minute:'2-digit',month:'short',day:'numeric'})
    return '<a target="_blank" rel="noopener noreferrer" href="'+link(s.url)+'"><span>'+esc(s.name)+'<small>'+count+' in feed</small></span><span class="'+(s.ok?'ok':'miss')+'">'+(s.ok?'Checked':'Unavailable')+'<small>'+esc(stamp)+' IST</small></span></a>'
   }).join(''):''
 }).join('')||'<p>Source checks will appear after the next live refresh.</p>'
 $('directory').showModal()
}
$('closeSources').onclick=()=>$('directory').close()
$('directory').onclick=e=>{if(e.target===$('directory'))$('directory').close()}

function search(open){
 document.querySelector('.topbar').classList.toggle('searching',open)
 $('mobileSearch').innerHTML=icon(open?'close':'search')
 if(open)$('find').focus()
 else{$('find').value='';$('find').blur();$('find').oninput()}
}
$('mobileSearch').onclick=()=>search(!document.querySelector('.topbar').classList.contains('searching'))
document.addEventListener('keydown',e=>{
 if($('personalize').open||$('directory').open)return
 if(e.key==='/'&&e.target!==$('find')&&!e.metaKey&&!e.ctrlKey){e.preventDefault();search(true)}
 if(e.key==='Escape')search(false)
 if(layout==='focus'&&e.target.tagName!=='INPUT'&&e.target.tagName!=='SELECT'){
  if(['ArrowDown','PageDown','ArrowUp','PageUp'].includes(e.key)){
   e.preventDefault()
   moveTo(index+(/Down/.test(e.key)?1:-1))
  }
 }
})
let selected
function choices(){
 $('choices').innerHTML=defaults.map(k=>'<button type="button" data-k="'+k+'" aria-pressed="'+selected.includes(k)+'" class="'+(selected.includes(k)?'selected':'')+'">'+icon(k,17)+topics[k][0]+'</button>').join('')
 $('apply').disabled=!selected.length
}
$('choices').onclick=e=>{
 const k=e.target.closest('[data-k]')?.dataset.k
 if(!k)return
 selected=selected.includes(k)?selected.filter(x=>x!==k):selected.concat(k)
 choices()
 if(!e.detail)$('choices').querySelector('[data-k="'+k+'"]').focus()
}
$('prefs').onclick=()=>{
 selected=profile.topics.slice();$('keys').value=profile.keywords.join(', ');choices();$('personalize').showModal()
}
$('reset').onclick=()=>{selected=defaults.slice();$('keys').value='';choices()}
$('close').onclick=()=>$('personalize').close()
$('personalize').onclick=e=>{if(e.target===$('personalize'))$('personalize').close()}
$('settings').onsubmit=e=>{
 e.preventDefault()
 profile.topics=defaults.filter(k=>selected.includes(k))
 profile.keywords=$('keys').value.split(',').map(s=>s.trim()).filter(Boolean)
 persist();$('personalize').close();navigate(page==='releases'?'releases':'home');message('Your feed has been updated')
}
const day=()=>dateStr(Date.now(),{weekday:'long',month:'long',day:'numeric',year:'numeric'})
function updateTime(){
 $('today').textContent=day()
 if(!checked)return
 const current=sources.filter(s=>page==='releases'?s.kind!=='news':s.kind==='news')
 const available=online&&(!current.length||current.some(s=>s.ok))
 $('status').textContent=busy?'Updating…':(available?'Updated ':'Cached ')+ago(checked)
 $('status').classList.toggle('old',!available)
 $('status').title='Last successful check · '+dateStr(checked,{dateStyle:'medium',timeStyle:'short'})+' IST'
}
async function get(path,post=false){
 const r=await fetch('/api/'+path,post?{method:'POST',headers:{'X-Signal':'refresh'}}:{})
 if(!r.ok)throw Error('Feed unavailable')
 return r.json()
}
function showData(data){
 articles=data.articles;releases=data.releases||[];sources=data.sources||[];checked=data.checked;online=!data.initial&&Date.now()-checked<25*3600000

 try{localStorage.setItem('cachedFeed',JSON.stringify(data))}catch{}
 render(true);updateTime()
}
let lastTry=0
async function refresh(manual=false){
 if(busy)return
 busy=true;lastTry=Date.now()
 $('refresh').classList.add('busy');$('refresh').disabled=true;updateTime()
 try{
 const result=await get('refresh',true)
 const data=await get('feed')
 if(!result.persisted||data.checked<result.checked)throw Error()
 const drops=page==='releases'
 const n=(drops?data.releases||[]:data.articles).filter(a=>!(drops?releases:articles).some(s=>s.url===a.url)).length
 showData(data)
 if(manual)message(n?n+' new '+(drops?'release':'article')+(n===1?'':'s'):'You’re up to date')
 }catch{
 online=false
 if(manual)message(articles.length?'Sources unavailable. Showing the last briefing.':'Could not refresh. Please try again.')
 }finally{
 busy=false;$('refresh').classList.remove('busy');$('refresh').disabled=false;updateTime()
 if(!articles.length){$('status').textContent='Offline';render()}else if(!releases.length&&page==='releases')render()
 }
}
$('refresh').onclick=()=>refresh(true)
async function init(){
 updateTime()
 try{layout=localStorage.getItem('view')==='list'?'list':'focus';profile=JSON.parse(localStorage.getItem('devSettings'))||profile}catch{}
 const news=await get('feed').catch(()=>null)
 if(news)showData(news)
 else try{const cached=JSON.parse(localStorage.getItem('cachedFeed'));if(cached)showData({...cached,initial:true})}catch{}
 if(!news||news.initial||!news.sources||!news.releases||Date.now()-checked>30*60000||checked<dailyCutoff())await refresh()
}
function dailyCutoff(){
 // 09:00 in Asia/Kolkata is 03:30 UTC year-round.
 return Math.floor((Date.now()-3.5*3600000)/86400000)*86400000+3.5*3600000
}
function check(){
 updateTime()
 document.querySelectorAll('.story time[datetime]').forEach(t=>t.textContent=ago(Date.parse(t.dateTime)))
 if(document.hidden||busy||Date.now()-lastTry<300000)return
 const scheduled=dailyCutoff()
 if(checked<scheduled||Date.now()-checked>30*60000)refresh()
}
setInterval(check,60000)
document.addEventListener('visibilitychange',check)
init()
