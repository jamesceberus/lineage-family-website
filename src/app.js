const $=s=>document.querySelector(s),main=$('#main'),modal=$('#modal'),list=people.slice()
const icons={
share:'<path d="M12 15V3m-4 4 4-4 4 4M6 10H4v11h16V10h-2"/>',
photos:'<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="9.5" r="1.7"/><path d="m3 18 5-5 3 3 5-6 5 6"/>',
cousins:'<path d="M5 20V10h14v10M12 10V4"/><circle cx="12" cy="4" r="2" fill="currentColor"/><circle cx="5" cy="19" r="3" fill="currentColor"/><circle cx="19" cy="19" r="3" fill="currentColor"/>',
tree:'<rect x="9" y="3" width="6" height="5" rx="1"/><rect x="2" y="16" width="6" height="5" rx="1"/><rect x="16" y="16" width="6" height="5" rx="1"/><path d="M12 8v4m-7 4v-4h14v4"/>',
people:'<circle cx="9" cy="8" r="3.5"/><path d="M2 20v-1a6 5 0 0 1 6-5h2a6 5 0 0 1 6 5v1M16 5a3.5 3.5 0 0 1 0 6.5M18 14a5 5 0 0 1 4 5v1"/>',
clock:'<circle cx="12" cy="12" r="9"/><path d="M12 6v6l4 2"/>',
book:'<path d="M12 6q-4-3-10-1v14q6-2 10 1 4-3 10-1V5q-6-2-10 1v14"/>',
search:'<circle cx="10.5" cy="10.5" r="7.5"/><path d="m16 16 5 5"/>',
plus:'<path d="M5 12h14M12 5v14"/>',minus:'<path d="M5 12h14"/>',
close:'<path d="M5 5l14 14M5 19 19 5"/>',
fit:'<path d="M3 9V4h5m8 0h5v5m0 6v5h-5M8 20H3v-5"/>',
heart:'<path d="M12 20 4 12C-2 5 7 0 12 7c5-7 14-2 8 5Z" fill="currentColor" stroke="none"/>',
lock:'<rect x="5" y="10" width="14" height="11" rx="2"/><path d="M8 10V7a4 4 0 1 1 8 0v3m-4 5v2"/>',
home:'<path d="M3 10 12 3l9 7v11h-6v-7H9v7H3Z"/>'
}
const icon=k=>'<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">'+icons[k]+'</svg>'
document.querySelectorAll('i[data-icon]').forEach(el=>el.outerHTML=icon(el.dataset.icon))
let seed=917;function rand(){seed=(seed*16807)%2147483647;return seed/2147483647}
function limb(x,y,len,a,d){
 const X=x+Math.cos(a)*len,Y=y+Math.sin(a)*len;
 let s='<path d="M'+x+' '+y+' L'+X+' '+Y+'" stroke="currentColor" stroke-width="'+(d*d*.134+.7)+'" stroke-linecap="round"/>'
 if(!d){for(let k=0;k<6;k++)s+='<ellipse rx="2.2" ry="3.5" transform="translate('+(X+rand()*12-6)+' '+(Y+rand()*12-6)+') rotate('+rand()*170+')" fill="currentColor"/>';return s}
 for(let i=-1;i<=1;i+=2)s+=limb(X,Y,len*(.65+rand()*.19),a+i*(.23+rand()*.6),d-1)
 return s
}
$('#oak').innerHTML='<path d="M-26 42Q-4 39-4 25L-3 4H4L4 26Q6 37 26 42Z" fill="currentColor"/>'+[-1.16,-.62,0,.62,1.16].map((a,i)=>limb(0,18-Math.abs(2-i)*2,Math.abs(i-2)==2?15:17,a-1.57,5)).join('')
const sprig='<svg class="sprig" aria-hidden="true" viewBox="0 0 82 38" fill="currentColor"><path d="M3 12Q38 34 81 22" fill="none" stroke="currentColor" stroke-width="1.3"/><path d="M20 20Q13 9 0 10q6 10 20 10M32 24Q31 9 19 4q0 13 13 20M48 26Q45 12 35 10q2 12 13 16M63 25Q64 16 55 12q0 9 8 13M29 23Q20 19 10 28q12 3 19-5M48 26Q36 24 26 35q14 1 22-9M65 25Q57 25 50 35q11-1 15-10"/></svg>'
const male='M3 84Q7 76 31 68L34 57Q25 52 26 44Q17 29 30 16Q39 6 57 11Q72 14 70 25L68 30L70 38L69 41L74 48Q74 50 69 50L70 54L68 55L69 58L67 59Q69 66 61 65L55 64L55 71Q64 77 69 91L82 100H0Z'
const female='M14 100Q19 86 44 76L48 65L42 60Q29 57 30 49Q18 55 16 44Q12 34 24 31Q24 19 35 15Q40 8 54 11Q72 10 73 25Q73 31 69 31L70 38L68 41L74 48Q75 50 69 51L70 54L68 55L69 58L67 59Q69 66 61 65L56 64Q54 73 60 78Q74 85 82 100Z'
function avatar(p,small=false){
 const photo=portraits[p.i]
 if(photo?.windowStyle)return '<span class="avatar portrait20 '+(small?'mini':'')+'"><img class="face'+p.i+'" style="'+photo.windowStyle+'" alt="" src="'+photo.file+'"></span>'
 if(p.extended&&!photo)return '<span aria-hidden="true" class="avatar mini serif">'+p.name[0]+'</span>'
 return '<span class="avatar '+(p.female?'f ':'')+(small?'mini ':'')+(p.i===16?'james':p.i===23?'anna':'')+'">'+(photo?'<img class="face'+p.i+'" alt="" src="'+photo.file+'">':'<svg viewBox="0 0 100 100" aria-hidden="true"><path fill="currentColor" '+(p.female?'transform="translate(100 0) scale(-1 1)"':'')+' d="'+(p.female?female:male)+'"/></svg>')+'</span>'
}
function year(date){return date?.match(/\d{4}/)?.[0]||'?'}
function years(p){if((p.source||p.book)&&!p.b)return p.d?'Died '+p.d:'Dates unknown';if(p.living)return p.b?'Born '+p.b:'Year unknown';return (p.b.startsWith('Abt')?'c. ':'')+year(p.b)+' – '+(p.d.startsWith('Abt')?'c. ':'')+year(p.d)}
function shortName(p){return ({0:'John F. Hennessy Jr.',16:'James F. McDonnell Sr.',20:'Charlotte A. Casey',24:'Thomas E. Murray Sr.',10:"James H. O’Grady",13:'Michael J. Kinnelly'})[p.i]||p.name}
let page='full',dragged=false
function render(view){
 window.onresize=null;document.body.classList.remove('exploring36');main.className='';page=view;modal.close();window.scrollTo(0,0)
 document.querySelectorAll('nav button').forEach(b=>{let active=b.dataset.page===page||page==='tree'&&b.dataset.page==='full';b.classList.toggle('active',active);if(active)b.setAttribute('aria-current','page');else b.removeAttribute('aria-current')})
 if(page==='home')homeView()
 else if(page==='plates')platePage()
 else if(page==='golden')goldenPage()
 else if(page==='lace')lacePage()
 else if(page==='library')readingRoom()
 else if(page==='full')drawFull()

 else if(page==='research')research()
 else if(page==='cousins')cousinsView()
 else if(page==='photos')photosPage()
 else directory()
}
function goPage(view){
 if(view==='fan'){location.hash='kinfan-'+(treeId??45);return}
 if(view==='full')return treeId===null?pickTreePerson('Where would you like to start?',i=>focusTree(i)):focusTree(treeId)
 if(view==='cousins')return openCousins(page==='full'?treeId:cousinId??treeId)
 const route=view==='photos'&&albumFilter==='Landucci'?'landucci-photos':view
 if(location.hash!=='#'+route)history.pushState(null,'','#'+route)
 render(view)
}
function control(a,label,k){return '<button data-do="'+a+'" aria-label="'+label+'" title="'+label+'">'+icon(k)+'</button>'}
function show(html){
 modal.innerHTML='<button class="close" aria-label="Close" data-do="close">'+icon('close')+'</button><div class="pad">'+html+'</div>'
 if(!modal.open)modal.showModal()
 modal.scrollTop=0
}
function row(p,label=''){
 return '<button class="row" data-person="'+p.i+'">'+(p.private?icon('lock'):avatar(p,true))+'<span><span class="serif">'+p.name+'</span><small>'+(p.private?'Private':years(p))+'</small></span><span class="right">'+label+'</span></button>'
}
function ancestry(p){if(p.book)return '<button class="secondary" data-page="golden">Golden Clan</button>';return '<a class="secondary" rel="noreferrer" href="'+p.url+'" target="_blank">View on Ancestry</a>'}
function refs(e){
 return '<div class="refs">'+e.refs.map(key=>'<a target="_blank" rel="noreferrer" href="'+library[key][1]+'">'+library[key][0]+'</a>').join('')+'</div>'
}
function historyCard(e){
 return '<article class="story '+typeClass(e)+'"><div class="kicker">'+(e.date?e.date+' · ':'')+e.type+'</div><h4>'+e.title+'</h4><p>'+e.body+'</p>'+refs(e)+(issues.includes(e)?'<button class="secondary" data-task="q-'+(questions.length-issues.length+issues.indexOf(e))+'">Add research notes</button>':'')+'</article>'
}
// Show the shared source in the profile itself as well as in the source list.
function featuredSchoolStory(i){
 return factsFor(i).find(e=>e.refs.includes('brothers160'))
}
function schoolStoryPanel(entry){
 if(!entry)return ''
 const [source,url]=library.brothers160
 return '<section class="schoolStory"><small>Greens Farms Academy · '+entry.date+'</small><h4>'+entry.title+'</h4><p>'+entry.body+'</p><a target="_blank" rel="noopener noreferrer" href="'+url+'">'+source+' ↗</a></section>'
}
function life(p,shown){
 const all=factsFor(p.i).filter(e=>e!==shown),known=all.filter(e=>!issues.includes(e)).sort((a,b)=>+(year(a.date)==='?'?9999:year(a.date))-(year(b.date)==='?'?9999:year(b.date))),pending=all.filter(e=>issues.includes(e))
 const cards=draftCards166.get(p.i)
 const voyage=p.i===land.philip?'<section><h3>Philip aboard USS Europa</h3>'+voyage168.map(a=>'<a href="'+a.file+'" target="_blank" rel="noopener"><img style="max-width:100%;display:block;width:340px;height:auto" src="'+a.file+'" alt="'+a.title+'"></a><a href="'+library[a.source][1]+'" target="_blank" rel="noopener">'+a.when+'</a>').join('')+'</section>':''
 return voyage+(cards?'<section><h3>Draft registration · '+cards[0].when+'</h3>'+cards.map((a,j)=>'<a href="'+a.file+'" target="_blank" rel="noopener"><img style="width:45%;height:130px;object-fit:contain" src="'+a.file+'" alt="'+a.title+'"></a>').join('')+'<p>'+cards[0].caption+'</p></section>':'')+(known.length?'<section><h3>Life &amp; work</h3>'+known.map(historyCard).join('')+'</section>':'')+(pending.length?'<section><h3>Open research</h3>'+pending.map(historyCard).join('')+'</section>':'')
}
function memory(p){
 const key='memory-'+p.i
 show('<h2>Family memories</h2><p>'+p.name+'</p><label for="memoryText">What do you remember?</label><textarea class="field" id="memoryText" placeholder="Write down a family story, who told it and when…"></textarea><p class="dim" id="memoryInfo">Only this browser saves these notes. They stay separate from the published archive.</p><div class="actions"><button class="secondary" data-person="'+p.i+'">Cancel</button><button class="primary" id="keepMemory">Save memory</button></div>')
 $('#memoryText').value=notes[key]?.note||''
 $('#memoryText').focus()
 $('#keepMemory').onclick=()=>{
 const next={...notes,[key]:{note:$('#memoryText').value.trim()}}
 try{localStorage.setItem('lineage-review-v1',JSON.stringify(next));notes=next}
 catch{$('#memoryInfo').textContent='This browser cannot save the memory. Copy your note before leaving this page.';return}
 recentProfile(p)
 }
}
let cousinSet=1
function recentProfile(p){
 const schoolStory=featuredSchoolStory(p.i)
 const note=notes['memory-'+p.i]?.note||''
 const sibs=sibsOf(p.i)
 const family=(p.partner!==undefined?row(people[p.partner],connections[p.i].get(p.partner)||'Co-parent'):'')+p.parents.map(i=>row(people[i],people[i].female?'Mother':'Father')).join('')+sibs.filter(i=>i!==p.i).map(i=>row(people[i],people[i].female?'Sister':'Brother')).join('')
 const kin=treeName(p.i)!==p.name?treeName(p.i):''
 const children=p.children?'<section><h3>'+(p.children.length===1?'Child':'Children')+'</h3>'+p.children.map(i=>row(people[i],people[i].female?'Daughter':'Son')).join('')+'</section>':''
 const jump=locateButton(p)
 const group=p.i===48?'College class notes connect Lisa to Stephanie. Gregory’s guestbook suggests Gregory is also a cousin. Lisa’s family tree names Robert Burke and Cynthia Thoreen as her parents.':p.i===47?'Norma’s obituary names Elaine and her siblings. Philip’s link follows that obituary and the city directories.':p.i===49?'Jackie’s parents and siblings appear in Jack Brown’s memorial.':p.parents.length?'Parent links follow Ancestry’s family groups.':'This profile appears in the family tree with the children listed above.'
 const familyLinks=[p.i,...(p.i===47?['norma','iron18']:p.i===49?['brown']:p.parents),...(p.i>=64?['eleanorRyan','billRyan']:p.i===46||[44,45].includes(p.i)?['eleanorRyan','barbara']:['barbara','johnIII'])]
 const place=p.bp?p.bp.replace(', Fairfield, Connecticut, USA',', Connecticut').replace(', New York, USA','').replace(', USA',''):''
 show(`<div class="center">${avatar(p)}<h2>${p.name}</h2><div class="years">${[kin,years(p),place].filter(Boolean).join(' · ')}</div></div>
 <div class="actions">${jump}${ancestry(p)}</div>
 ${schoolStoryPanel(schoolStory)}${photoStrip(p)}${p.i===land.rick?rickStats107():p.i===land.steph?stephSchool107():''}${p.i===47?'<button data-landalbum class="secondary">'+icon('photos')+' Landucci &amp; Serratto photos</button>':''}<section class="memory"><div id="savedMemory"></div><button class="secondary" data-memory="${p.i}">${icon('book')}${note?' Edit family memory':' Add a family memory'}</button></section>
 ${p.i===48?'<section><h3>Burke cousins</h3>'+cousinRows21(48)+'</section>':''}${children}${life(p,schoolStory)}
 <section><h3>Family connections</h3>${family}${[37,38].includes(p.i)?[land.steph,land.philMc].map(i=>row(people[i],'First cousin')).join(''):''}
 </section>
 <section><h3>Records</h3><p class="dim">Names and available birth years come from the family tree. ${group} ${p.b?'Only the birth year is shown.':'Birth year unknown.'}</p>${refs({refs:familyLinks})}<button class="secondary" data-task="audit-${p.i}">Review sources</button></section>`)
 $('#savedMemory').textContent=note
}
function extendedProfile(p){
 const root=people[p.line],grand=people[root.trunk]
 const linked=(id,role)=>row(people[id],role)
 const partners=p.partner===undefined?'':linked(p.partner,'Partner in tree')
 const family=(p.other?linked(p.other,'First husband'):'')+p.parents.map(i=>linked(i,'Parent')).join('')+partners+p.children.map(i=>linked(i,'Child')).join('')
 const siblingsOf=sibsOf(p.i)
 const relatives=siblingsOf.map(i=>linked(i,'Sibling')).join('')
 show(`<div class="center">${portraits[p.i]?avatar(p):''}<h2>${p.name}</h2><div class="years">${years(p)}</div></div>
 <div class="actions">${locateButton(p)}${ancestry(p)}</div>${photoStrip(p)}
 <section><h3>Family history</h3><p>${grand.name} and ${root.name} are siblings${grand.parents.length?', children of '+grand.parents.map(i=>people[i].name).join(' and '):''}.</p>
 <button class="secondary" data-locate="${root.i}">Show this branch</button></section>
 <section><h3>Family</h3>${family}${relatives}</section>${familyPaths14(p)}${life(p)}
 <section><h3>Records</h3><p class="dim">Names, family links and available years follow the Ancestry family groups unless a source note explains a difference. A listed partner does not establish current marital status.</p>${refs({refs:[p.i]})}<button class="secondary" data-task="audit-${p.i}">Review sources</button></section>`)
}

function profile(i){
 if(people[i]?.land)return landProfile(people[i])
 if(people[i]?.brown)return brownProfile(people[i])
 if(people[i]?.source||i===rid(1523)||i===rid(1524))return sourceProfile(people[i])
 if(people[i]?.book)return bookProfile(people[i])
 if(people[i]?.extended)return extendedProfile(people[i])
 if(people[i]?.recent)return recentProfile(people[i])
 const p=people[i],src=collections[i],rel=[...(p.sibling?[row(people[p.sibling],'Brother')]:[]),...p.parents.map((j,k)=>row(people[j],k?'Mother':'Father')),row(people[p.partner],'Co-parent'),...sibsOf(i).filter(j=>j!==p.sibling).map(j=>row(people[j],'Sibling')),...linksOf(i,'Child').map(j=>row(people[j],'Child'))]
 show('<div class="center">'+avatar(p)+'<h2>'+p.name+'</h2><div class="years">'+years(p)+'</div></div><div class="actions">'+locateButton(p)+ancestry(p)+'</div>'+photoStrip(p)+'<section><div class="detail"><span class="dim">Birth</span><div>'+p.b+'<span class="dim">'+(p.bp||'Place unknown')+'</span></div></div><div class="detail"><span class="dim">Death</span><div>'+(p.d||'Date unknown')+'<span class="dim">'+(p.dp||'Place unknown')+'</span></div></div></section>'+life(p)+'<section><h3>Family</h3>'+rel.join('')+'</section>'+'<section><h3>Sources</h3><p class="dim">The original profiles follow the McDonnell, Murray, Hennessy tree. Golden Clan, Real Lace and the linked sources supply additional relationships. Entries labeled “Family tree” reflect profile transcriptions. '+(src?'Selected collections attached to this profile are listed below. The records still need review.':'No source collection was visible on this profile.')+'</p>'+(src?'<ul>'+src.map(s=>'<li>'+s+'</li>').join('')+'</ul>':'')+'<button class="secondary" data-task="audit-'+i+'">Review sources</button></section>')
}
function privacy(){
 show('<h2>About the family tree</h2><p>Anyone with the website link can view this archive and download the tree. Select any person to see their relatives or trace a connection to someone else. For living relatives it shows birth years only and omits home addresses and contact information.</p><p>The '+people.length+' profiles build on a snapshot of the McDonnell, Murray, Hennessy tree on Ancestry. The original dates and relationships reflect the tree. Published findings link to their own sources. Tree entries still need checking against original documents. Ancestry changes do not sync automatically.</p><p>The album combines family tree photographs with photographs from Golden Clan, the archives cited in Real Lace stories and pictures from schools, publications and organizations. Open a picture to see its source. Silhouettes stand in for missing portraits. The landscape is an illustration of the Irish countryside.</p><p class="dim">Research notes and review status stay in this browser. Clearing site data removes them.</p><button class="primary" data-do="close">Return to archive</button>')
}
function normalize(s){return s.toLowerCase().replace(/['’.]/g,'').trim()}
function matches(p,query){return normalize([p.name,p.alias,p.recent?p.first+' '+p.name.split(' ').pop():p.extended?p.branch:'',p.recent?p.alias+' '+p.name.split(' ').pop():'',p.i===46?'Janis Hennessy':'',p.b,p.d,p.bp,p.dp,...factsFor(p.i).map(e=>e.title+' '+e.body+' '+e.date)].join(' ')).includes(normalize(query))}
const field='<input class="field" type="search" aria-label="Search by name, place or year" placeholder="Search a name, place, year or topic…">'
const none='<p class="empty">No matches. Try a different name, place or year.</p>'
function openFamily(i){
 modal.close()
 const hash='#family-'+i
 if(location.hash===hash)launch()
 else location.hash=hash
}
function search(){
 pickTreePerson('Search people',openFamily)
}
function directory(){
 const time=page==='timeline'
 main.innerHTML='<div class="wrap"><h1>'+(time?'Family timeline':'People')+'</h1><p class="sub">'+(time?'Explore family events alongside published accounts. Select an event to see the person and their sources.':'Search all '+people.length+' profiles by name, including recorded maiden names and married names.')+'</p><div class="filters">'+field+'<select id="branch" class="field" aria-label="Filter by branch"><option value="">All surnames</option>'+surnames.map(n=>'<option>'+n+'</option>').join('')+'</select><select id="sort" class="field" aria-label="Sort order">'+(time?'<option>Oldest first</option><option>Newest first</option>':'<option>By surname</option><option>By birth year</option>')+'</select></div>'+(time?'<div class="tabset timelineTypes"><button class="selected" data-kind="All events">All events</button><button data-kind="Life events">Life events</button><button data-kind="Published source">Published sources</button><button data-kind="Vital">Births &amp; deaths</button></div>':'')+'<div class="rows"></div></div>'
 let filter='All events'
 const update=()=>{
 const branch=$('#branch').value,include=p=>!branch||familyNames[p.i].includes(branch)
 const term=normalize($('.filters input').value)
 const subset=list.filter(p=>include(p)&&(nameMatches(p,term)||matches(p,term))),reverse=$('#sort').selectedIndex
 if(location.hash.startsWith('#surname-')||branch){
  const route=branch?'#surname-'+encodeURIComponent(branch):'#people'
  if(!time&&location.hash!==route)history.replaceState(null,'',route)
 }
 const dateKey=date=>+year(date)*10000+('JanFebMarAprMayJunJulAugSepOctNovDec'.indexOf(date.match(/Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec/)?.[0]) + 1)*100+(parseInt(date.match(/^\d{1,2} /)?.[0])||0)
 const events=subset.flatMap(p=>['b','d'].filter(k=>p[k]).map(k=>({p,k,date:p[k]})))
 const selected=historic.filter(e=>e.date&&e.ids.some(id=>include(people[id])))
 for(const e of selected)events.push({p:people[e.ids[0]],date:e.date,e})
 const q=normalize($('.filters input').value)
 const shown=events.filter(({p,k,date,e})=>{
   if(filter==='Vital'&&e||filter==='Life events'&&!e||filter==='Published source'&&e?.type!=='Published source')return false
   const match=e?[e.title,e.body,...e.ids.flatMap(i=>[people[i].name,people[i].alias])]:[p.name,p.alias,p[k+'p'],k==='b'?'Birth':'Death']
   return normalize([date,...match].join(' ')).includes(q)
 }).sort((a,b)=>(dateKey(a.date)-dateKey(b.date))*(reverse?-1:1))
 $('.rows').innerHTML=(time?shown.map(({p,date,k,e})=>'<button data-person="'+p.i+'" '+(e?'data-story="'+entries.indexOf(e)+'"':'')+' class="row"><span class="event">'+year(date)+'</span>'+avatar(p,true)+'<span><span class="serif">'+(e?e.title:p.name)+'</span><small>'+(e?e.ids.map(i=>people[i].name).join(' · '):(k==='b'?'Birth':'Death')+' · '+date)+'</small><small>'+(e?e.type+(date!==year(date)?' · '+date:''):(p[k+'p']||'Place unknown'))+'</small></span></button>'):subset.sort((a,b)=>reverse?dateKey(a.b)-dateKey(b.b):byLast(a.i,b.i)).map(p=>row(p,p.bp))).join('')||none
 }
 if(time)$('.timelineTypes').onclick=ev=>{
  const btn=ev.target.closest('[data-kind]');if(!btn)return
  filter=btn.dataset.kind
  document.querySelectorAll('[data-kind]').forEach(b=>b.classList.toggle('selected',btn===b));update()
 }
 $('.filters').oninput=update;update()
}
let tab='findings',notes={}
try{notes=JSON.parse(localStorage.getItem('lineage-review-v1'))||{}}catch{}
const repo='https://github.com/mattprusak/autoresearch-genealogy'
function task(key){
 const [kind,n]=key.split('-'),q=kind==='q'?questions[n]:null,p=people[q?q[0]:n]
 const title=q?q[1]:'Source review for '+p.name,help=q?q[2]:'Check the original record against the profile. Record the collection, page or image, and what it supports. Look for two independent sources. Multiple indexes of one record count as a single source.'
 const prompt=p.living?'':'Review this genealogy question about '+p.name+' ('+years(p)+'). '+title+'\n'+help+'\nThe Ancestry tree reports a birth on or around '+p.b+' in '+p.bp+(p.d?' and a death on or around '+p.d+(p.dp?' in '+p.dp:''):'')+'. Treat this information as a lead. Separate evidence from hypotheses. Cite original records with page or image numbers and URLs when available. Identify conflicts and specify what remains unknown. Exclude living people.'
 const data=notes[key]||{}
 const evidence=q?issues[+n-(questions.length-issues.length)]:null
 show('<h2>'+title+'</h2><p>'+help+'</p>'+(evidence?refs(evidence):'')+row(p,'Profile')+(collections[p.i]?'<h3>Selected collections</h3><ul>'+collections[p.i].map(x=>'<li>'+x+'</li>').join('')+'</ul>':'')+'<div class="actions">'+ancestry(p)+'<button class="secondary" data-do="prompt">Copy research prompt</button></div><section><label for="note">Research notes</label><textarea id="note" class="field" placeholder="Add a citation, finding or next step…"></textarea><label><input type="checkbox" id="done"> '+(q?'Mark question resolved':'Mark review complete')+'</label><p class="dim">Saved on this browser only.</p><button class="primary" data-do="save">Save research</button></section>')
 $('#note').value=data.note||'';$('#done').checked=!!data.done
 if(p.living||p.book||p.source){$('[data-do=prompt]').remove();if(!p.book)modal.querySelector('p').textContent='Compare the family tree with the published sources linked in this profile. Your notes stay in this browser and are never published.'}
 else $('[data-do=prompt]').onclick=async e=>{try{await navigator.clipboard.writeText(prompt);e.target.textContent='Prompt copied'}catch{const area=document.createElement('textarea');area.className='field';area.value=prompt;e.target.after(area);area.select()}}
 $('[data-do=save]').onclick=()=>{const next={...notes,[key]:{note:$('#note').value,done:$('#done').checked}}
 try{localStorage.setItem('lineage-review-v1',JSON.stringify(next));notes=next}catch{modal.querySelector('section p').textContent='Browser storage unavailable. Copy your notes before closing.';return}
 modal.close();if(page==='research')research();$('#toast').textContent='Research saved';setTimeout(()=>$('#toast').textContent='',2200)}
}
let category='All',query=''
function findings(){
 const filtered=entries.slice().sort((a,b)=>a.title.localeCompare(b.title)).filter(e=>(category==='All'||e.type===category)&&normalize([e.title,e.date,e.body,...e.ids.flatMap(i=>[people[i].name,people[i].alias,people[i].recent?people[i].first+' '+people[i].name.split(' ').pop():'']),...e.refs.map(r=>library[r][0])].join(' ')).includes(normalize(query)))
 $('#tally').textContent=filtered.length+' '+(filtered.length===1?'entry':'entries')
 $('#resultsList').innerHTML=filtered.map(e=>'<button class="row discovery" data-person="'+e.ids[0]+'" data-story="'+entries.indexOf(e)+'">'+avatar(people[e.ids[0]],true)+'<span><span class="kicker '+typeClass(e)+'">'+(e.date?e.date+' · ':'')+e.type+'</span><span class="serif">'+e.title+'</span><small>'+e.ids.map(i=>people[i].name).join(' · ')+'</small></span></button>').join('')||none
}
function research(){
 const qs=tab==='questions',done=Object.entries(notes).filter(([k,v])=>v.done&&k.startsWith(qs?'q-':'audit-')).length
 function item(key,p,title,detail){return '<button class="row" data-task="'+key+'">'+avatar(p,true)+'<span><span class="serif">'+title+'</span><small>'+detail+(notes[key]?.note?' · Notes saved':'')+'</small></span><span class="right"><span class="tag">'+(notes[key]?.done?(qs?'Resolved':'Reviewed'):qs?'Open':'Review')+'</span></span></button>'}
 main.innerHTML='<div class="wrap"><h1>Research</h1><button class="secondary" data-page="library">Family library</button> <button class="secondary" data-page="golden">Golden Clan collection</button> <button class="secondary" data-page="lace">Real Lace collection</button><p class="sub">Read published accounts and entries from Ancestry. Family tree entries still need checking against original records. Notes stay in this browser.</p><div class="tabset"><button data-tab="findings" class="'+(tab==='findings'?'selected':'')+'">Findings</button><button data-tab="questions" class="'+(qs?'selected':'')+'">Questions</button><button data-tab="sources" class="'+(tab==='sources'?'selected':'')+'">Source review</button></div><p class="info">'+done+' of '+(qs?questions.length+' questions resolved':list.length+' profiles reviewed · Selected collections listed for '+Object.keys(collections).length+' profiles')+'</p><div class="rows">'+(qs?questions.map(([i,title],n)=>item('q-'+n,people[i],title,people[i].name+' · '+years(people[i]))):list.map(p=>item('audit-'+p.i,p,p.name,years(p)+' · '+(collections[p.i]?collections[p.i].length+' collection'+(collections[p.i].length===1?'':'s')+' listed':'No collection listed')))).join('')+'</div><p class="credit">Research methods adapted from <a href="'+repo+'" rel="noreferrer" target="_blank">Matt Prusak’s autoresearch-genealogy</a>. Prompts are available only for deceased relatives.</p></div>'
 if(tab==='findings'){
  $('.info').outerHTML='<div class="filters"><input type="search" class="field" placeholder="Search stories, names or sources…" aria-label="Search findings"><select class="field" aria-label="Evidence type"><option value="All">All findings</option><option value="Published source">Published sources</option><option>Family tree</option><option>Check needed</option></select></div><p id="tally" class="info" aria-live="polite"></p>'
  $('.rows').id='resultsList'
  $('.filters input').value=query;$('.filters select').value=category
  $('.filters').oninput=()=>{query=$('.filters input').value;category=$('.filters select').value;findings()}
  findings()
 }
}
function storyAt(id){
 const e=entries[id]
 show('<h2>Family history</h2>'+historyCard(e)+'<section><h3>People in this entry</h3>'+e.ids.map(i=>row(people[i],'Profile')).join('')+'</section>')
}
document.addEventListener('click',e=>{
 let b=e.target.closest('button');if(!b||dragged)return
 let d=b.dataset
 if(d.big!==undefined){modal.close();location.hash='big-'+d.big}
 else if(b.id==='share22')shareLink(b,page==='home'?'':page==='full'?'#tree-'+treeId:location.hash)
 else if(d.copy!==undefined)shareLink(b,'#person-'+d.copy)
 else if(d.compare!==undefined)chooseConnection()
 else if(d.names!==undefined){$('#names22').focus({preventScroll:true});$('#names22').scrollIntoView()}
 else if(d.surname!==undefined)surnamePage(+d.surname)
 else if(d.kinlist!==undefined)openCousins(+d.kinlist)
 else if(d.guide!==undefined){goPage('plates');platePage(+d.guide)}
 else if(d.route!==undefined)chooseConnection(+d.route)
 else if(d.booktree)focusTree(clan.tom)
 else if(d.degree)openCousins(cousinId,+d.degree)
 else if(d.landalbum!==undefined){albumFilter='Landucci';goPage('photos')}
 else if(d.collection){albumFilter=d.collection;history.replaceState(null,'',albumFilter==='Landucci'?'#landucci-photos':albumFilter==='Yearbooks'?'#yearbooks':'#photos');photosPage()}
 else if(d.photo!==undefined){if((page==='golden'||page==='plates')&&!d.albumPerson)albumFilter='Golden Clan';if(page==='library'&&!d.albumPerson)albumFilter='Family library';if(page==='lace'&&!d.albumPerson)albumFilter='Real Lace';if(page==='home'&&!d.albumPerson)albumFilter='All photos';viewPhoto(+d.photo,d.albumPerson||'')}
 else if(d.cycle)cyclePhoto(+d.cycle)
 else if(d.memory!==undefined)memory(people[+d.memory])
 else if(d.page){if(d.page==='photos')albumFilter='All photos';if(d.page==='cousins')cousinSet=1;goPage(d.page)}
 else if(d.story!==undefined)storyAt(+d.story)
 else if(d.family!==undefined)openFamily(+d.family)
 else if(d.locate!==undefined)(page==='home'?openFamily:focusTree)(+d.locate)
 else if(d.person!==undefined)(['people','cousins'].includes(page)&&!modal.open?openFamily:profile)(+d.person)

 else if(d.do==='close')modal.close()
 else if(d.do==='privacy')privacy()
 else if(d.tab){tab=d.tab;research()}
 else if(d.task)task(d.task)
 else if(d.tagged!==undefined){modal.close();location.hash='album-'+d.tagged}
 else if(b.id==='search')search()
})
modal.onclick=e=>{if(e.target===modal)modal.close()}
document.addEventListener('keydown',e=>{if(page!=='atlas'&&(e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==='k'&&!modal.open){e.preventDefault();search()}})
function launch(){
 const route=location.hash.slice(1)||'big'
 if(atlasRoute(route))return
 const [,kind,id,degree]=route.match(/^(person|tree|cousins|surname)-(\d+)(?:-([12]))?$/)||[]
 if(route.startsWith('surname-'))return surnamePage(surnames.findIndex(n=>'surname-'+encodeURIComponent(n)===route))
 if(kind==='cousins'&&people[id]){cousinId=+id;cousinSet=+(degree||1);return render('cousins')}
 if(people[id]&&(kind==='person'||kind==='tree')){
  treeId=+id;render('full')
  if(kind==='person')profile(+id)
  return
 }
 if(route==='landucci-photos'){albumFilter='Landucci';return render('photos')}
 if(route==='photos')albumFilter='All photos'
 if(route==='findings'){tab='findings';return render('research')}
 if(['library','lace','plates','golden','timeline','people','research','photos'].includes(route))return render(route)
 if(route==='seconds'){cousinSet=2;cousinId=45;return render('cousins')}
 const old={landucci:47,fox:377,stories:397}
 if(Object.hasOwn(old,route)){treeId=old[route];return render('full')}
 render('home')
 if(route==='cousins'||route==='full')goPage(route)
}
window.addEventListener('hashchange',launch)
