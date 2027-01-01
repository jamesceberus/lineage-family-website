// Index recorded names, including documented alternate surnames. Never infer a name from a partner.
function surnameOf(name){
 const words=name.replace(/,? (?:Sr|Jr|II|III|IV|V|CFC)\.?$/i,'').trim().split(/\s+/)
 return words.length>1?words.at(-1):''
}
const surnameMap=new Map()
const familyNames=people.map(p=>{
 const forms=[p.name,...(otherNames20[p.i]||[])]
 if(p.i===440)forms.push('Stephanie Burke')
 if([411,412,415].includes(p.i))forms.push(p.name.split(' ')[0]+' Serratto')
 const names=[...new Set(forms.map(surnameOf).filter(Boolean))]
 for(const n of names){
  if(!surnameMap.has(n))surnameMap.set(n,[])
  surnameMap.get(n).push(p.i)
 }
 return names
})
const surnames=[...surnameMap.keys()].sort((a,b)=>a.localeCompare(b))
const byLast=(a,b)=>(familyNames[a][0]||'zzzz').localeCompare(familyNames[b][0]||'zzzz')||people[a].name.localeCompare(people[b].name)
function nameMatches(p,q){
 const name=normalize([p.name,treeName(p.i),p.alias,p.first,...familyNames[p.i]].join(' ')).replaceAll('-',' ')
 return q.replaceAll('-',' ').split(/\s+/).every(term=>name.includes(term))
}
function shareLink(button,hash){
 const link=new URL(location.href)
 link.hash=hash
 link.search=''
 if(link.protocol==='file:')link.href='https://lineage-family-archive-jh.spiritedorbit4.chatgpt.site/'+link.hash
 const fallback=()=>{
  show('<h2>Share this link</h2><p>Anyone with the link can view the public archive.</p><input id="publicURL" aria-label="Link to copy" readonly class="field">')
  $('#publicURL').value=link.href;$('#publicURL').select()
 }
 if(!navigator.clipboard)return fallback()
 const label=button.innerHTML
 navigator.clipboard.writeText(link.href).then(()=>{
  button.textContent='Link copied'
  setTimeout(()=>button.innerHTML=label,2000)
 },fallback)
}
function chooseConnection(start){
 if(start===undefined)return pickTreePerson('Who should we start with?',chooseConnection)
 pickTreePerson('Connect '+treeName(start)+' to…',other=>traceTree(start,other),start)
}
function homeView(){
 const prints=[[41,'In Brooklyn','c. 1925'],[46,'Anne’s wedding dance','1940'],[29,'A winter walk','1944'],[50,'Riding in Peapack','1968'],[73,'Norma’s 90th birthday','2012']]
 main.innerHTML=`<div class="welcome22">
 <section class="vista22">
 <h1>${sprig}Our family tree${sprig}</h1>
 <div class="stats22"><button data-page="people">${people.length} people</button><b></b><button data-names>${surnames.length} surnames</button><b></b><button data-page="photos">${album.length} photographs</button></div>
 <div class="finder22"><form id="start22" role="search">${icon('search')}<input type="search" autocomplete="off" id="who22" placeholder="Find yourself or a relative" aria-label="Find yourself or a relative" aria-controls="matches22"><button type="submit">Search</button></form>
 <div id="matches22" hidden></div></div>
 <div class="paths22"><button data-big="0">${icon('tree')} Full tree</button><button data-names>${icon('book')} Browse surnames</button><button data-compare>${icon('cousins')} How are we related?</button></div>
 </section>
 <div class="content22"><section><div class="title22"><h2>Family album</h2><button data-page="photos">View all photos</button></div>
 <div class="prints22">${prints.map(([i,label,date])=>`<button data-photo="${i}"><img src="${album[i].file}" alt=""><span>${label}<small>${date}</small></span></button>`).join('')}</div></section>
 <section id="names22" tabindex="-1"><div class="title22"><h2>Browse by surname</h2><button data-page="people">All people</button></div>
 <div id="letters22">${[...'ABCDEFGHIJKLMNOPQRSTUVWXYZ'].map(l=>`<button data-letter="${l}" ${surnames.some(n=>n[0]===l)?'':'disabled'}>${l}</button>`).join('')}</div>
 <div class="names22">${surnames.map((name,k)=>`<button data-surname="${k}" id="surname-${k}">${name}<small>${surnameMap.get(name).length}</small></button>`).join('')}</div>
 </section>
 <footer><button data-page="library">${icon('book')} Family library</button><a href="Our-Family-Tree.pdf" download>Download tree PDF</a><button data-do="privacy">About the archive</button></footer></div></div>`
 const input=$('#who22'),box=$('#matches22')
 function results(){
  const ids=treeSearch(input.value)
  box.innerHTML=ids.slice(0,5).map(i=>treeRow(i,'View tree')).join('')||none
  if(ids.length>5)box.innerHTML+='<button id="allHits">See all '+ids.length+' matches</button>'
  box.hidden=false
  if($('#allHits'))$('#allHits').onclick=()=>{const q=input.value;pickTreePerson('Choose a person',openFamily);$('#treeLookup').value=q;$('#treeLookup').oninput()}
 }
 input.oninput=input.onfocus=()=>{if(input.value.trim())results();else box.hidden=true}
 $('#start22').onsubmit=e=>{
  e.preventDefault()
  if(!input.value.trim())return pickTreePerson('Where would you like to start?',openFamily)
  results()
  const hits=box.querySelectorAll('[data-locate]')
  if(hits.length===1)hits[0].click()
  else if(hits.length)hits[0].focus()
 }
 $('.finder22').onkeydown=e=>{
  if(e.key==='Escape'){input.focus();box.hidden=true;e.preventDefault()}
  if(!['ArrowDown','ArrowUp'].includes(e.key)||box.hidden)return
  e.preventDefault()
  const items=[input,...box.querySelectorAll('button')],i=items.indexOf(e.target)
  items[(i+(e.key==='ArrowDown'?1:-1)+items.length)%items.length].focus()
 }
 $('.finder22').onfocusout=e=>{if(e.relatedTarget&&!e.currentTarget.contains(e.relatedTarget))box.hidden=true}
 $('.welcome22').onpointerdown=e=>{if(!e.target.closest('.finder22'))box.hidden=true}
 $('#letters22').onclick=e=>{
  const l=e.target.dataset.letter;if(!l)return
  const start=$('#surname-'+surnames.findIndex(n=>n.startsWith(l)))
  start.focus({preventScroll:true});start.scrollIntoView({block:'center'})
 }
}
function surnamePage(k){
 const name=surnames[k]
 if(!name)return goPage('people')
 if(location.hash!=='#surname-'+encodeURIComponent(name))history.pushState(null,'','#surname-'+encodeURIComponent(name))
 render('people')
 $('#branch').value=name;$('#branch').dispatchEvent(new Event('input',{bubbles:true}))
}
function ancestorLevels(id){
 const levels=[[id]]
 for(let n=1;n<=3;n++){
  const ids=levels[n-1].flatMap(i=>people[i].parents)
  if(n>1)ids.push(...levels[n-2].flatMap(i=>linksOf(i,'Grandparent')))
  levels.push([...new Set(ids)])
 }
 return levels
}
const ancestryIndex=people.map(p=>ancestorLevels(p.i))
function cousinGroups(id){
 const relatives=[[],[],[]],levels=ancestryIndex[id]
 for(const p of people){
  if(id===p.i||sibsOf(id).includes(p.i))continue
  const other=ancestryIndex[p.i]
  if(levels.flat().includes(p.i)||other.flat().includes(id))continue
  for(const depth of [2,3]){
   const shared=levels[depth].filter(i=>other[depth].includes(i))
   if(!shared.length)continue
   // A memorial may name grandchildren without identifying their parents.
   const possibleSibling=depth===2&&(!people[id].parents.length||!p.parents.length)
   relatives[possibleSibling?2:depth-2].push({id:p.i,shared})
   break
  }
 }
 return relatives
}
let cousinId=null
function openCousins(id,degree=1){
 if(id==null)return pickTreePerson('Whose cousins would you like to see?',i=>openCousins(i,degree))
 cousinId=id;cousinSet=degree
 const route='#cousins-'+id+'-'+degree
 if(location.hash!==route)history.pushState(null,'',route)
 render('cousins')
}
function cousinsView(){
 const id=cousinId,groups=cousinGroups(id),unknown=burkeLinks(id),degree=cousinSet
 const list=groups[degree-1],byAncestor=new Map()
 for(const item of list){
  const key=item.shared.slice().sort((a,b)=>a-b).join(',')
  if(!byAncestor.has(key))byAncestor.set(key,[])
  byAncestor.get(key).push(item.id)
 }
 main.innerHTML=`<div class="wrap cousins22"><h1>Cousins of ${treeName(id)}</h1>
 <div class="actions"><button class="primary" id="changeCousin">${icon('search')} Change person</button><button class="secondary" data-locate="${id}">${icon('tree')} Household</button><button class="secondary" data-big="${id}">${icon('tree')} Full tree</button></div>
 <div class="tabset">${groups.slice(0,2).map((group,k)=>`<button data-degree="${k+1}" class="${degree===k+1?'selected':''}">${k?'Second':'First'} cousins · ${group.length}</button>`).join('')}</div>
 <p class="dim">These lists use recorded family links. Gaps in the tree can leave relatives out.</p>
 ${unknown.length?'<section><h3>Degree unknown</h3>'+cousinRows21(id)+'</section>':''}
 ${list.length?'<input class="field" id="cousinFind" type="search" placeholder="Filter cousins by name" aria-label="Filter cousins by name">':''}
 <div id="kinResults"></div>
 ${degree===1&&groups[2].length?'<section><h3>Shared grandparent</h3><p class="dim">A parent is missing from the records, so these relatives could be siblings or first cousins.</p><div class="rows">'+groups[2].map(({id:i,shared})=>row(people[i],shared.map(treeName).join(', '))).join('')+'</div></section>':''}</div>`
 $('#changeCousin').onclick=()=>openCousins(null,degree)
 function update(){
  const q=normalize($('#cousinFind')?.value||'')
  $('#kinResults').innerHTML=[...byAncestor].map(([key,ids])=>{
   const hits=ids.filter(i=>nameMatches(people[i],q)).sort(byLast)
   if(!hits.length)return ''
   return `<section><div class="kicker">Shared ${degree===2?'great-':''}grandparents</div><h3>${key.split(',').map(i=>`<button data-person="${i}">${treeName(+i)}</button>`).join(' &amp; ')}</h3>
   <div class="rows">${hits.map(i=>row(people[i],linksOf(i,'Grandparent').length?'Parent unknown':'View family')).join('')}</div></section>`
  }).join('')||'<p class="empty">'+(q?'No matching names.':'No '+(degree===1?'first':'second')+' cousins recorded for '+treeName(id)+'.')+'</p>'
 }
 if($('#cousinFind'))$('#cousinFind').oninput=update
 update()
}
