// Build one navigable graph from the evidence on each profile. Parent lists
// govern descent, including children with only one known parent.
const connections=people.map(()=>new Map())
function connect(a,b,forward,reverse){
 if(a===b||!people[a]||!people[b])return
 connections[a].set(b,forward)
 connections[b].set(a,reverse)
}
function pairLabel(a,b){
 if(a===dorothy68.g||b===dorothy68.g)return 'Marriage license'
 const label=people[a].pairRole||people[b].pairRole
 if([[30,46],[33,47],[34,48],[burke.joe,burke.arline],[burke.paul,burke.mary],[burke.brianna,burke.ben],[burke.bill,burke.maggie],[burke.philip,burke.phyllis],[0,15],[50,51]].some(pair=>pair.includes(a)&&pair.includes(b)))return "Spouse"
 if(label==='Spouse'||label==='Probable spouse')return label
 if(label==='Former spouse'||label==='Paired in memorial')return label
 if([land.karen,land.mary,land.heidi].some(i=>a===i||b===i))return 'Listed together'
 if([90,296,126,157].some(i=>(i===a&&people[i].other===b)||(i===b&&people[i].other===a)))return 'Earlier marriage'
 return people.some(p=>p.parents.includes(a)&&p.parents.includes(b))?'Co-parent':'Partner in tree'
}
for(const p of people){
 for(const a of p.parents)connect(p.i,a,'Parent','Child')
 for(const a of [p.partner,p.other])if(a!=null){
  const role=pairLabel(p.i,a);connect(p.i,a,role,role)
 }
 // Preserve the difference between a known grandparent and an unknown parent.
 if(p.grouped)connect(p.i,p.line,'Grandparent','Grandchild')
 if(brownFamily.others.includes(p.i))connect(p.i,brownFamily.jack,'Grandparent','Grandchild')
 if(p.sibling!=null)connect(p.i,p.sibling,'Sibling','Sibling')
}
connect(48,burke.steph,'Cousin','Cousin')
connect(48,burke.greg,'Likely cousin','Likely cousin')
const burkeLinks=id=>[...connections[id]].filter(([,r])=>r==='Cousin'||r==='Likely cousin')
const cousinRows21=id=>burkeLinks(id).map(([j,role])=>row(people[j],role)).join('')
const linksOf=(id,role)=>[...connections[id]].filter(([,r])=>r===role).map(([i])=>i)
const sibsOf=id=>[...new Set([...linksOf(id,'Sibling'),...people[id].parents.flatMap(a=>linksOf(a,'Child'))])].filter(i=>i!==id)
const pairsOf=id=>[...connections[id]].filter(([,r])=>!['Parent','Child','Sibling','Grandparent','Grandchild','Cousin','Likely cousin'].includes(r)).map(([i])=>i)
function kinPath(a,b){
 const queue=[a],seen=new Map([[a,null]])
 for(const id of queue){
  if(id===b)break
  for(const next of connections[id].keys())if(!seen.has(next)){seen.set(next,id);queue.push(next)}
 }
 if(!seen.has(b))return []
 const path=[]
 for(let i=b;i!=null;i=seen.get(i))path.unshift(i)
 return path
}
let treeId=null,treeTrail=[]
const locateButton=p=>'<button class="primary" data-family="'+p.i+'">'+icon('tree')+' Center on tree</button><button class="secondary" data-route="'+p.i+'">Trace connection</button><button class="secondary" data-kinlist="'+p.i+'">'+icon('cousins')+' Cousins</button><button class="secondary" data-copy="'+p.i+'">'+icon('share')+' Copy profile link</button>'
const treeName=i=>({30:'Jim Hennessy',44:'Jake Hennessy',45:'Will Hennessy',46:'Janis Ryan',49:'Jackie Brown',50:'William J. Ryan',51:'Eleanor McGuire',377:'Darby Fox'})[i]||shortName(people[i])
function focusTree(id,remember=true){
 if(!people[id])return
 if(remember&&treeId!==null&&id!==treeId)treeTrail.push(treeId)
 treeId=id
 const target='#tree-'+id
 if(location.hash!==target)history.pushState(null,'',target)
 render('full')
}
function treeRow(i,desc=''){
 const p=people[i],name=otherNames20[i]?.find(n=>normalize(n)===normalize($('#treeLookup')?.value||''))||treeName(i)
 return '<button class="row graphRow" data-locate="'+i+'">'+avatar(p,true)+'<span><span class="serif">'+p.name+'</span><small>'+(name!==p.name?name+' · ':'')+years(p)+'</small></span><span class="right">'+desc+'</span></button>'
}
function treeSearch(query){
 const q=normalize(query).replace(/-/g,' '),terms=q.split(/\s+/)
 const scores=people.map(p=>{
  const name=normalize(p.name+' '+treeName(p.i)+' '+(p.alias||'')).replace(/-/g,' ')
  const words=p.name.split(' ').filter(w=>!/^([JS]r[.]?|II|III|IV)$/.test(w))
  const simple=normalize(words[0]+' '+words.at(-1))
  const score=q&&(simple===q||otherNames20[p.i]?.some(s=>normalize(s)===q))?0:!q?1:normalize(p.name)===q||normalize(treeName(p.i))===q?0:name.startsWith(q)?1:name.includes(q)?2:nameMatches(p,q)?3:matches(p,q)?4:5
  return {i:p.i,score}
 })
 return scores.filter(x=>x.score<5).sort((a,b)=>a.score-b.score||byLast(a.i,b.i)).map(x=>x.i)
}
function pickTreePerson(prompt,onPick,exclude=-1){
 show('<h2>'+prompt+'</h2><input class="field" id="treeLookup" type="search" placeholder="Name, nickname, year or place" aria-label="Find a person"><div id="hits" class="dim" role="status"></div><div id="treeMatches"></div>')
 const field=$('#treeLookup'),box=$('#treeMatches')
 field.oninput=()=>{
  const ids=treeSearch(field.value).filter(i=>i!==exclude)
  $('#hits').textContent=ids.length+(ids.length===1?' person':' people')
  box.innerHTML=ids.map(i=>treeRow(i)).join('')||none
 }
 box.onclick=e=>{const b=e.target.closest('[data-locate]');if(b){e.stopPropagation();onPick(+b.dataset.locate)}}
 field.onkeydown=e=>{if(e.key==='Enter')box.querySelector('button')?.click()}
 field.oninput();field.focus()
}
function traceTree(a,b){
 const path=kinPath(a,b)
 const choose=(which)=>pickTreePerson(which?'Connect to whom?':'Start with whom?',i=>which?traceTree(a,i):traceTree(i,b),which?a:b)
 const steps=path.map((id,k)=>{
  const rel=k?connections[path[k-1]].get(id):''
  return (k?'<div class="stepLabel">'+rel+' of '+treeName(path[k-1])+(['Grandparent','Grandchild'].includes(rel)?' · parent unidentified':'')+'</div>':'')+treeRow(id)
 }).join('')
 show('<h2>Family connection</h2><div class="endpoints"><button id="changeA"><small>From · Change</small>'+treeName(a)+'</button><button id="changeB"><small>To · Change</small>'+treeName(b)+'</button></div><p class="dim">Select a name to center the tree on that person.</p><div class="steps">'+(steps||'No recorded connection.')+'</div>')
 $('#changeA').onclick=()=>choose(false)
 $('#changeB').onclick=()=>choose(true)
}
function showKin(i){
 const rows=(title,ids)=>ids.length?'<h3>'+title+'</h3>'+ids.map(id=>treeRow(id)).join(''):''
 
 show('<h2>'+people[i].name+'</h2><p class="dim">Select a relative to center the tree.</p><div class="kinList">'+rows('Parents',people[i].parents)+rows('Siblings',sibsOf(i))+pairsOf(i).map(j=>treeRow(j,connections[i].get(j))).join('')+rows('Children',linksOf(i,'Child'))+burkeLinks(i).map(([j,role])=>treeRow(j,role)).join('')+rows('Grandparent · Parent unidentified',linksOf(i,'Grandparent'))+rows('Grandchildren · Parents unidentified',linksOf(i,'Grandchild'))+'</div>')
}
// Lay out each household around the selected person, keeping each child's
// connector anchored to exactly the recorded parent or pair of parents.
function household(id,small=false,compact=false){
 const nodes=[],lines=[],marks=[]
 const card=small?172:218,height=compact?112:small?134:128,step=card+(small?14:22),pitch=height+(compact?38:small?43:60)
 const add=(i,x,y,role)=>nodes.push({i,x,y,role})
 const segment=(x,y,X,Y,kind='')=>lines.push({x,y,X,Y,kind})
 const run=(ids,mid,y,roles)=>{
  const xs=ids.map((i,k)=>mid+(k-(ids.length-1)/2)*step)
  ids.forEach((i,k)=>add(i,xs[k],y,roles[k]||roles[0]))
  return xs
 }
 function descend(x,y,xs,kind='',offset=0){
  if(!xs.length)return
  const bend=y+(pitch+height)/2+offset
  segment(x,y+height,x,bend,kind)
  segment(Math.min(x,...xs),bend,Math.max(x,...xs),bend,kind)
  for(const xx of xs)segment(xx,bend,xx,y+pitch,kind)
 }
 function ancestors(i,x,y,mid,role){
  const parents=people[i].parents
  if(!parents.length)return
  const xs=run(parents,mid,y-pitch,[role])
  if(xs.length===2)segment(xs[0],y-pitch+height/2,xs[1],y-pitch+height/2,'pair')
  const start=y-pitch+height*(xs.length===2?.5:1)
  segment(mid,start,mid,y-(pitch-height)/2)
  segment(mid,y-(pitch-height)/2,x,y-(pitch-height)/2)
  segment(x,y-(pitch-height)/2,x,y)
  return xs
 }
 const kids=linksOf(id,'Child'),pairs=pairsOf(id),p=people[id]
 const solo=!pairs.length&&!kids.length
 const siblings=solo?sibsOf(id).filter(j=>p.parents.length&&people[j].parents.length===p.parents.length&&p.parents.every(a=>people[j].parents.includes(a))):[]
 if(solo&&p.parents.length){
  const xs=run([id,...siblings],0,0,['Selected',...siblings.map(()=>'Sibling')])
  const ps=ancestors(id,0,0,0,'Parent')
  if(siblings.length){
   lines.pop()
   const y=-(pitch-height)/2
   segment(xs[0],y,xs.at(-1),y)
   xs.forEach(x=>segment(x,y,x,0))
  }
  if(!small||ps.length===1)p.parents.forEach((a,k)=>ancestors(a,ps[k],-pitch,ps[k]*2.12,'Grandparent'))
 }else{
  const family=[id,...pairs]
  if(pairs.length===2)family.unshift(family.pop())
  const spacing=small?step:step*1.20
  const positions=new Map(family.map((i,k)=>[i,(k-(family.length-1)/2)*spacing]))
  const x=positions.get(id)
  for(const [i,xx] of positions){
   add(i,xx,0,i===id?'Selected':connections[id].get(i))
   if(i!==id)segment(x,height/2,xx,height/2,'pair')
   if(!small||i===id)ancestors(i,xx,0,small?0:xx*1.72,small?'Parent':treeName(i).split(' ')[0]+'’s parent')
  }
  const groups=new Map()
  for(const j of kids){
   const other=people[j].parents.find(a=>a!==id)
   const source=other==null?x:(positions.get(other)+x)/2
   if(!groups.has(source))groups.set(source,[])
   groups.get(source).push(j)
  }
  const gap=step*.2,span=(kids.length-1)*step+(groups.size-1)*gap
  let cursor=groups.size>1?-span/2+x/2:-span/2
  for(const [src,ids] of [...groups].sort((a,b)=>a[0]-b[0])){
   const mid=cursor+(ids.length-1)*step/2
   const xs=run(ids,mid,pitch,['Child'])
   if(src!==x)segment(src,height/2,src,height)
   descend(src,0,xs)
   cursor+=ids.length*step+gap
  }
  if(id===burke.steph){
   add(48,0,-pitch,'Cousin')
   descend(0,-pitch,[0],'indirect')
   marks.push({y:-(pitch-height)/2,label:'Cousins · degree unknown'})
  }
  const indirect=[...linksOf(id,'Grandparent'),...linksOf(id,'Sibling')]
  if(!p.parents.length&&!pairs.length&&!kids.length&&indirect.length){
   const xx=run(indirect,0,-pitch,[p.grouped||linksOf(id,'Grandparent').length?'Grandparent':'Sibling'])
   descend(0,-pitch,[0],'indirect')
   if(xx.length===1)marks.push({y:-(pitch-height)/2,label:'Parent unidentified'})
  }
 }
 return {nodes,lines,marks,card,height}
}
function drawFull(){
 const small=innerWidth<730,compact=innerHeight<780
 const {nodes,lines,marks,card,height}=household(treeId,small,compact)
 const minX=-Math.max(...nodes.map(n=>Math.abs(n.x)))-card/2,minY=Math.min(...nodes.map(n=>n.y))
 const graphWidth=-2*minX,H=Math.max(...nodes.map(n=>n.y))+height-minY
 const edge=lines.map(l=>'<line x1="'+(l.x-minX)+'" y1="'+(l.y-minY)+'" x2="'+(l.X-minX)+'" y2="'+(l.Y-minY)+'" class="'+l.kind+'"/>').join('')
 const cells=nodes.map(({i,x,y,role})=>{
  const p=people[i],active=i===treeId
  const face=portraits[i]?avatar(p,true):'<span class="avatar mini serif">'+treeName(i).split(' ').filter(w=>!/^Jr|^Sr|^III?$/.test(w)).map(w=>w[0]).filter((c,k,a)=>!k||k===a.length-1).join('')+'</span>'
  const dates=p.b||p.d?years(p):'Dates unknown'
  const label=active?'View profile of ':'Center tree on '
  return `<div class="leaf19 ${active?'selected':''}" style="left:${x-card/2-minX}px;top:${y-minY}px;width:${card}px;height:${height}px">
   <button class="who19" ${active?'data-person':'data-locate'}="${i}" aria-label="${label}${p.name}" title="${label}${p.name}">${face}<span><strong>${treeName(i)}</strong><small>${dates}</small></span></button>
   <button class="bio19" data-person="${i}" aria-label="Open profile of ${p.name}"><span>${role}</span><b>${icon('book')} Profile</b></button></div>`
 }).join('')
 const siblingCount=sibsOf(treeId).length
 const cousins21=burkeLinks(treeId)
 const total=new Set([...connections[treeId].keys(),...sibsOf(treeId)]).size
 const extras=linksOf(treeId,'Grandchild').length
 const countKids=linksOf(treeId,'Child').length

 main.innerHTML=`<div class="scene family19">
 <div class="heading19"><h1>${sprig} ${treeName(treeId)} ${sprig}</h1>
 <p><button data-page="people">${people.length} people</button> · <button data-big="${treeId}">Full tree</button> · <button data-page="photos">${album.length} photographs</button></p></div>
 <div class="tools19">
 <button id="find19">${icon('search')} Find anyone</button>
 <button id="kin19">${icon('people')} Relatives (${total})</button>
 <button data-route="${treeId}">${icon('tree')} Connections</button>
 </div>
 <div class="mapArea" tabindex="0" aria-label="Family tree centered on ${people[treeId].name}. Pan with arrow keys and zoom with plus or minus.">
 <div class="drawing19" style="width:${graphWidth}px;height:${H}px"><svg class="links19" width="${graphWidth}" height="${H}" aria-hidden="true">${edge}</svg>${cells}
 ${marks.map(m=>'<span class="gap19" style="top:'+(m.y-minY)+'px">'+m.label+'</span>').join('')}</div></div>
 <div class="info19"><button data-person="${treeId}">${treeName(treeId)}</button> ${cousins21.length?'<button id="burkeKin21">Burke cousins</button>':''}${siblingCount?'<button id="sibs19">'+siblingCount+(siblingCount===1?' sibling':' siblings')+'</button>':''}${extras?'<button id="moreKin19">'+extras+' grandchildren</button>':''}${countKids>2?'<button id="kids19">'+countKids+' children</button>':''}</div>
 <div class="foot19"><div><button id="return19" ${treeTrail.length?'':'disabled'}>Back</button><button id="reset19" title="Return to the family homepage">${icon('home')} Home</button></div>
 <div class="zoom19">${control('out','Zoom out','minus')}<button data-do="reset" aria-label="Reset zoom"></button>${control('in','Zoom in','plus')}${control('fit','Fit family on screen','fit')}</div>
 <div><a href="Our-Family-Tree.pdf" download>Tree PDF</a><button data-do="privacy" aria-label="About this archive">ⓘ</button></div></div></div>`
 $('#find19').onclick=()=>pickTreePerson('Find anyone in the tree',openFamily)
 $('#kin19').onclick=()=>showKin(treeId)
 const subset=(title,ids)=>show('<h2>'+title+'</h2><p class="dim">Select a name to center the tree.</p><div class="kinList">'+ids.map(i=>treeRow(i)).join('')+'</div>')
 if($('#burkeKin21'))$('#burkeKin21').onclick=()=>show('<h2>Burke cousins</h2><p>Select a name to center the tree. The records do not establish the degree of kinship.</p><div class="kinList">'+cousins21.map(([i,role])=>treeRow(i,role)).join('')+'</div>'+factsFor(48).filter(e=>e.ids.includes(burke.steph)||e.ids.includes(burke.greg)).map(historyCard).join(''))
 if($('#sibs19'))$('#sibs19').onclick=()=>subset('Siblings of '+treeName(treeId),sibsOf(treeId))
 if($('#kids19'))$('#kids19').onclick=()=>subset('Children of '+treeName(treeId),linksOf(treeId,'Child'))
 if($('#moreKin19'))$('#moreKin19').onclick=()=>subset('Grandchildren with an unidentified parent',linksOf(treeId,'Grandchild'))
 $('#return19').onclick=()=>focusTree(treeTrail.pop(),false)
 $('#reset19').onclick=()=>goPage('home')
 const area=$('.mapArea'),sheet=$('.drawing19'),pct=$('.zoom19 [data-do="reset"]')
 const w=()=>area.clientWidth,h=()=>area.clientHeight
 let x,y,z,low
 const clamp=(v,a,b)=>Math.min(Math.max(v,a),b)
 function paint(){
  x=graphWidth*z<=w()?(w()-graphWidth*z)/2:clamp(x,w()-graphWidth*z-16,16)
  y=H*z<=h()?(h()-H*z)/2:clamp(y,h()-H*z-12,12)
  sheet.style.transform='translate3d('+x+'px,'+y+'px,0) scale('+z+')'
  pct.textContent=Math.round(z*100)+'%'
 }
 function fit(all=false){
  low=Math.min((w()-26)/graphWidth,(h()-20)/H,1)
  const best=(w()-28)/graphWidth
  const widthFit=best>=(small?.83:.72)?best:(w()-28)/Math.min(graphWidth,small?358:972)
  z=all?low:Math.min(1.15,Math.max(.60,Math.min(widthFit,(h()-24)/H)))
  const focus=nodes.find(n=>n.i===treeId)
  x=w()/2-(graphWidth*z>w()?focus.x-minX:graphWidth/2)*z
  y=h()/2-H*z/2;paint()
 }
 function zoomTo(k,cx=w()/2,cy=h()/2){
  const next=clamp(k,Math.min(low,.64),2.2)
  x=cx-(cx-x)*next/z;y=cy-(cy-y)*next/z;z=next;paint()
 }
 fit()
 window.onresize=()=>small!==(innerWidth<730)||compact!==(innerHeight<780)?drawFull():fit()
 $('.zoom19').onclick=e=>{
  const k=e.target.closest('button')?.dataset.do
  if(k==='in'||k==='out')zoomTo(k==='in'?z*1.22:z/1.22)
  else fit(k==='fit')
 }
 area.onwheel=e=>{
  e.preventDefault()
  const b=area.getBoundingClientRect()
  if(e.ctrlKey||e.metaKey||e.deltaMode===1)zoomTo(z*Math.exp(-e.deltaY*(e.deltaMode===1?.08:.007)),e.clientX-b.left,e.clientY-b.top)
  else{x-=e.deltaX;y-=e.deltaY;paint()}
 }
 area.onkeydown=e=>{
  if(e.key==='+'||e.key==='=')zoomTo(z*1.3)
  else if(e.key==='-')zoomTo(z/1.3)
  else if(e.key==='0')fit(true)
  else if(e.key.startsWith('Arrow')){e.preventDefault();x+=({ArrowLeft:75,ArrowRight:-75})[e.key]||0;y+=({ArrowUp:75,ArrowDown:-75})[e.key]||0;paint()}
 }
 area.onfocusin=e=>{
  if(!e.target.closest('.leaf19')||!e.target.matches(':focus-visible'))return
  const r=e.target.closest('.leaf19').getBoundingClientRect(),b=area.getBoundingClientRect()
  if(r.left<b.left||r.right>b.right)x+=b.left+b.width/2-r.left-r.width/2
  if(r.top<b.top||r.bottom>b.bottom)y+=b.top+b.height/2-r.top-r.height/2
  paint()
 }
 const pointers=new Map()
 let origin,span
 const gesture=()=>{
  const [a,b]=[...pointers.values()],box=area.getBoundingClientRect()
  return {u:(a[0]+b[0])/2-box.left,v:(a[1]+b[1])/2-box.top,d:Math.hypot(a[0]-b[0],a[1]-b[1])}
 }
 area.onpointerdown=e=>{
  if(e.button!==0)return
  pointers.set(e.pointerId,[e.clientX,e.clientY])
  if(pointers.size===1){dragged=false;origin=[e.clientX,e.clientY,x,y]}
  else{span=gesture();dragged=true}
 }
 area.onpointermove=e=>{
  if(!pointers.has(e.pointerId))return
  pointers.set(e.pointerId,[e.clientX,e.clientY])
  if(pointers.size===2){
   const t=gesture()
   x+=t.u-span.u;y+=t.v-span.v;zoomTo(z*t.d/Math.max(1,span.d),t.u,t.v);span=t
  }else if(pointers.size===1){
   const dx=e.clientX-origin[0],dy=e.clientY-origin[1]
   if(Math.hypot(dx,dy)<5&&!dragged)return
   dragged=true;area.setPointerCapture(e.pointerId);x=origin[2]+dx;y=origin[3]+dy;paint()
  }
 }
 area.onpointerup=area.onpointercancel=e=>{
  pointers.delete(e.pointerId)
  if(pointers.size===1)origin=[...[...pointers.values()][0],x,y]
  if(!pointers.size)setTimeout(()=>dragged=false,0)
 }
}
