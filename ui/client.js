const $=id=>document.getElementById(id)
const paths={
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
let profile={topics:defaults,saved:[],keywords:[]},page='home',filter='all',layout='grid',limit=12,slide=0,articles=[],featured=[],shown=[],checked=0,busy=false,online=false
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
function topicName(k){return k==='all'?(page==='home'?'For you':'All saved'):k==='ai'?'AI':topics[k][0]}
function meta(a){return '<div class="meta"><span>'+esc(a.source)+'</span><time datetime="'+new Date(a.date).toISOString()+'" title="'+esc(dateStr(a.date,{dateStyle:'medium',timeStyle:'short'}))+' IST">'+ago(a.date)+'</time></div>'}
function bookmark(a,i){
 const on=profile.saved.some(s=>s.url===a.url),label=on?'Remove from saved':'Save article'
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
function scene(a,hero=false){
 if(hero&&a.topic==='quantum')return '/lab.webp'
 return '/scene'+topics[a.topic][2]+'.webp'
}
function paintHero(){
 const box=$('hero')
 box.classList.remove('skeleton')
 if(!featured.length||page!=='home'||$('find').value.trim()){box.hidden=true;return}
 box.hidden=false
 slide=(slide+featured.length)%featured.length
 const a=featured[slide]
 box.innerHTML='<img class="hero-img" alt="" fetchpriority="high" src="'+scene(a,true)+'"><div class="veil"></div>'+
 '<div class="feature '+(a.title.length>90?'long':'')+'"><div class="eyebrow"><b>'+icon('bolt',16)+'TOP STORY</b>'+topics[a.topic][0]+'</div>'+
 '<h2><a target="_blank" rel="noopener noreferrer" href="'+link(a.url)+'">'+esc(a.title)+'</a></h2>'+meta(a)+
 '<div class="cta"><a class="primary" target="_blank" rel="noopener noreferrer" href="'+link(a.url)+'">'+icon('book',18)+'Read article</a>'+bookmark(a,'hero')+'</div></div>'+
 (featured.length<2?'':'<div class="slide-controls"><div class="dots">'+featured.map((s,i)=>'<button data-slide="'+i+'" aria-label="Top story '+(i+1)+'" aria-current="'+(slide===i)+'"></button>').join('')+'</div><button data-slide="'+(slide-1)+'" aria-label="Previous story">'+icon('left',20)+'</button><button data-slide="'+(slide+1)+'" aria-label="Next story">'+icon('right',20)+'</button></div>')
}
function card(a,i){
 const [name,color]=topics[a.topic]
 const fallback=scene(a),src=a.art||a.photo||fallback
 return '<article class="card"><div class="visual"><img alt="" referrerpolicy="no-referrer" src="'+linkAsset(src)+'" data-fallback="'+fallback+'" loading="'+(i<3?'eager':'lazy')+'"></div>'+
 '<div class="copy"><span class="cat" style="--cat:'+color+'">'+icon(a.topic,16)+name+'</span><h3><a href="'+link(a.url)+'" target="_blank" rel="noopener noreferrer">'+esc(a.title)+'</a></h3><p>'+esc(a.summary)+'</p>'+meta(a)+'</div>'+bookmark(a,i)+'</article>'
}
function linkAsset(s){return /^\/(?:scene[0-5]|lab)\.webp$/.test(s)?s:link(s)}
$('feed').addEventListener('error',e=>{const img=e.target;if(img.dataset.fallback){img.src=img.dataset.fallback;delete img.dataset.fallback}},true)
function paintFeed(){
 const rows=layout==='list'
 $('feed').classList.toggle('rows',rows)
 for(const k of ['list','grid']){$(k).classList.toggle('active',layout===k);$(k).setAttribute('aria-pressed',layout===k)}
 $('feed').innerHTML=shown.slice(0,limit).map(card).join('')
 if(!shown.length){
 const empty=page==='saved'&&!profile.saved.length,search=$('find').value.trim()
 $('feed').innerHTML='<div class="empty"><h2>'+(empty?'No saved stories yet':search?'No matches for “'+esc(search)+'”':'No stories here yet')+'</h2><p>'+(empty?'Use the bookmark on any article to keep it here.':'Try a different topic or search term.')+'</p><button class="primary" id="clear">'+(empty?'Browse daily feed':'Clear filters')+'</button></div>'
 $('clear').onclick=()=>navigate(empty?'home':page)
 }
 $('more').hidden=limit>=shown.length
}
function render(){
 const saved=page==='saved',query=$('find').value.trim().toLowerCase()
 for(const k of ['home','saved']){$(k).classList.toggle('active',k===page);$(k).setAttribute('aria-pressed',k===page)}
 $('greeting').innerHTML=query?'Search results':saved?'Saved articles':'Welcome back, <span>Dev</span>'
 const keys=saved?defaults.filter(k=>profile.saved.some(s=>s.topic===k)):profile.topics
 if(!keys.includes(filter))filter='all'
 $('tabs').innerHTML=['all',...keys].map(k=>'<button data-topic="'+k+'" aria-pressed="'+(filter===k)+'" class="'+(filter===k?'selected':'')+'">'+icon(k,17)+topicName(k)+'</button>').join('')
 const items=(saved?profile.saved:articles).filter(a=>keys.includes(a.topic)&&(filter==='all'||filter===a.topic)&&(!query||[a.source,a.title,a.summary,topics[a.topic][0]].join(' ').toLowerCase().includes(query)))
 featured=saved||query?[]:highlights(items)
 if(slide>=featured.length)slide=0
 const rest=items.filter(a=>a.url!==featured[0]?.url)
 const auto=!saved&&!query&&filter==='all'
 const ordered=auto?pick(rest):saved?rest:rest.sort((a,b)=>b.date-a.date)
 const used={}
 shown=ordered.map(a=>{
 const index=used[a.topic]||0
 used[a.topic]=index+1
 const art=(!index&&auto)?scene(a):a.topic==='ai'&&index%2&&!a.photo?'/scene5.webp':a.topic==='quantum'&&index%2&&!a.photo?'/lab.webp':null
 return {...a,art}
 })
 paintHero();paintFeed()
}
function navigate(k){page=k;filter='all';$('find').value='';slide=0;limit=12;document.querySelector('.topbar').classList.remove('searching');$('mobileSearch').innerHTML=icon('search');render();$('tabs').scrollLeft=0;window.scrollTo(0,0)}
$('home').onclick=()=>navigate('home')
$('saved').onclick=()=>navigate('saved')
$('tabs').onclick=e=>{
 const clicked=e.target.closest('[data-topic]')
 if(!clicked)return
 filter=clicked.dataset.topic;limit=12;slide=0;render()
 $('tabs').querySelector('.selected').scrollIntoView({block:'nearest',inline:'nearest'})
}
for(const k of ['grid','list'])$(k).onclick=()=>{layout=k;paintFeed();try{localStorage.setItem('view',k)}catch{}}
$('more').onclick=()=>{limit+=12;paintFeed()}
function persist(){
 try{localStorage.setItem('devSettings',JSON.stringify(profile))}
 catch{message('Browser storage is unavailable. Changes will last until you close the page.')}
}
document.addEventListener('click',e=>{
 const btn=e.target.closest('button')
 if(!btn)return
 if(btn.dataset.slide!=null){
 const label=btn.getAttribute('aria-label');slide=Number(btn.dataset.slide);paintHero()
 if(!e.detail)$('hero').querySelector('[aria-label="'+label+'"]')?.focus()
 }
 if(btn.dataset.save!=null){
 const a=btn.dataset.save==='hero'?featured[slide]:shown[Number(btn.dataset.save)]
 const index=profile.saved.findIndex(s=>s.url===a.url)
 if(index===-1){profile.saved.unshift(a);message('Article saved')}else{profile.saved.splice(index,1);message('Removed from saved')}
 persist()
 if(page==='saved')render()
 else document.querySelectorAll('[data-save]').forEach(b=>{
 const i=b.dataset.save,story=i==='hero'?featured[slide]:shown[Number(i)]
 if(story?.url===a.url){const pressed=index===-1;b.classList.toggle('on',pressed);b.title=pressed?'Remove from saved':'Save article';b.setAttribute('aria-label',b.title);b.setAttribute('aria-pressed',pressed)}
 })
 }
})
let startX
$('hero').addEventListener('touchstart',e=>startX=e.touches[0].clientX,{passive:true})
$('hero').addEventListener('touchend',e=>{const dx=e.changedTouches[0].clientX-startX;if(Math.abs(dx)>65){slide+=dx>0?-1:1;paintHero()}},{passive:true})
$('find').oninput=()=>{slide=0;limit=12;render()}
function search(open){
 document.querySelector('.topbar').classList.toggle('searching',open)
 $('mobileSearch').innerHTML=icon(open?'close':'search')
 if(open)$('find').focus()
 else{$('find').value='';$('find').blur();$('find').oninput()}
}
$('mobileSearch').onclick=()=>search(!document.querySelector('.topbar').classList.contains('searching'))
document.addEventListener('keydown',e=>{
 if($('personalize').open)return
 if(e.key==='/'&&e.target!==$('find')&&!e.metaKey&&!e.ctrlKey){e.preventDefault();search(true)}
 if(e.key==='Escape')search(false)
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
$('prefs').onclick=$('avatar').onclick=()=>{
 selected=profile.topics.slice();$('keys').value=profile.keywords.join(', ');choices();$('personalize').showModal()
}
$('reset').onclick=()=>{selected=defaults.slice();$('keys').value='';choices()}
$('close').onclick=()=>$('personalize').close()
$('personalize').onclick=e=>{if(e.target===$('personalize'))$('personalize').close()}
$('settings').onsubmit=e=>{
 e.preventDefault()
 profile.topics=defaults.filter(k=>selected.includes(k))
 profile.keywords=$('keys').value.split(',').map(s=>s.trim()).filter(Boolean)
 persist();$('personalize').close();navigate('home');message('Your feed has been updated')
}
const day=()=>dateStr(Date.now(),{weekday:'long',month:'long',day:'numeric',year:'numeric'})
function updateTime(){
 $('today').textContent=day()
 if(!checked)return
 $('status').textContent=busy?'Updating…':(online?'Updated ':'Cached ')+ago(checked)
 $('status').classList.toggle('old',!online)
 $('status').title='Last successful check · '+dateStr(checked,{dateStyle:'medium',timeStyle:'short'})+' IST'
}
async function get(path,post=false){
 const r=await fetch('/api/'+path,post?{method:'POST',headers:{'X-Signal':'refresh'}}:{})
 if(!r.ok)throw Error('Feed unavailable')
 return r.json()
}
function showData(data){
 articles=data.articles;checked=data.checked;online=!data.initial&&Date.now()-checked<25*3600000
 $('details').textContent=data.count+' sources · 9:00 AM IST daily'
 try{localStorage.setItem('cachedFeed',JSON.stringify(data))}catch{}
 render();updateTime()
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
 const n=data.articles.filter(a=>!articles.some(s=>s.url===a.url)).length
 showData(data)
 if(manual)message(n?n+' new '+(n===1?'article':'articles'):'You’re up to date')
 }catch{
 online=false
 if(manual)message(articles.length?'Sources unavailable. Showing the last briefing.':'Could not refresh. Please try again.')
 }finally{
 busy=false;$('refresh').classList.remove('busy');$('refresh').disabled=false;updateTime()
 if(!articles.length){$('status').textContent='Offline';render()}
 }
}
$('refresh').onclick=()=>refresh(true)
async function init(){
 updateTime()
 try{layout=localStorage.getItem('view')==='list'?'list':'grid';profile=JSON.parse(localStorage.getItem('devSettings'))||profile}catch{}
 const news=await get('feed').catch(()=>null)
 if(news)showData(news)
 else try{const cached=JSON.parse(localStorage.getItem('cachedFeed'));if(cached)showData({...cached,initial:true})}catch{}
 if(!news||news.initial||Date.now()-checked>30*60000||checked<dailyCutoff())await refresh()
}
function dailyCutoff(){
 // 09:00 in Asia/Kolkata is 03:30 UTC year-round.
 return Math.floor((Date.now()-3.5*3600000)/86400000)*86400000+3.5*3600000
}
function check(){
 updateTime()
 document.querySelectorAll('time[datetime]').forEach(t=>t.textContent=ago(Date.parse(t.dateTime)))
 if(document.hidden||busy||Date.now()-lastTry<300000)return
 const scheduled=dailyCutoff()
 if(checked<scheduled||Date.now()-checked>30*60000)refresh()
}
setInterval(check,60000)
document.addEventListener('visibilitychange',check)
init()
