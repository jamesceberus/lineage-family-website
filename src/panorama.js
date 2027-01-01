// The rows share person IDs with the archive. Keep families together
// horizontally, but always derive descent from the recorded parent IDs.
function panoramaLayout(){
 const W=160,H=128,pitch=227,step=W+24,gap=40
 const level=new Map([[45,5]]),queue=[45]
 for(const i of queue)for(const [j,r] of connections[i]){
  if(level.has(j))continue
  level.set(j,level.get(i)+({Child:1,Parent:-1,Grandchild:2,Grandparent:-2}[r]||0));queue.push(j)
 }
 // Extend the upper edge when research adds a generation above the original lanes.
 const offsetRows=Math.max(0,-Math.min(...level.values()))
 for(const [i,r] of level)level.set(i,r+offsetRows)
 const baseRow=4+offsetRows
 const groups=[],byId=[],point=[],links=[],pairs=[],unknown=[]
 for(const p of people){
  if(byId[p.i])continue
  const ids=[p.i]
  for(const i of ids)for(const j of pairsOf(i))if(!ids.includes(j))ids.push(j)
  // Keep Dorothy between her husbands. The first person in this group is John.
  if(ids.length===3&&p.i!==1&&p.i!==jack93.dad)ids.unshift(ids.pop())
  if([30,33,415,454].includes(p.i))ids.reverse()
  const g={id:p.i,ids,row:level.get(p.i),width:W+(ids.length-1)*step}
  groups.push(g);for(const i of ids)byId[i]=g
 }
 const rows=Array.from({length:Math.max(...level.values())+1},()=>[])
 // Place the joined branches on opposite sides of the households they share.
 const lanes=[
 [575,3,6,10,13,18,21,25,28,605,607,609,611],
 [457,56,58,60,62,529,2,9,17,24,628,601,629,630,631,632,633,634,635,636,637,603,uber62.juan],
 [459,461,460,452,409,land.lauraE,godfreyLarson188,52,54,516,518,531,bronx67,488,1,492,16,536,538,613,614,615,616,617,618,619,598,620,621,622,623,624,uber62.jay,uber62.phil,uber62.marie,uber62.dom,brownFamily.savino,heaton90.arthur,heaton90.will,uber62.petra,uber62.antonia,uber62.joe,552,296,285,286,288,290,292,294],
 [467,466,465,464,454,455,456,411,412,413,429,415,148,152,157,50,514,524,525,490,491,147,0,494,496,543,532,544,545,546,547,540,541,542,uber62.fran,uber62.mike,626,627,373,heaton90.kenneth,heaton90.michael,heaton90.anthony,uber62.rich,uber62.renee,uber62.teresa,550,441,478,73,81,404,399,408,90,92,97,400,108,407,113,115,118,405,126,128,402,406,134,142,299],
 [471,468,469,417,418,420,432,433,434,435,436,424,425,427,150,343,154,155,156,349,350,351,520,522,64,66,30,33,31,32,534,34,535,edmundBurke170,35,498,499,500,501,502,503,504,505,506,375,376,377,heaton90.tony,heaton90.ken,378,379,554,555,440,443,445,446,447,448,444,480,481,482]
 ]
 const children=g=>g.ids.flatMap(i=>linksOf(i,'Child'))
 const placed=new Set()
 const append=(row,g)=>{if(g&&!placed.has(g)&&g.row===row){rows[row].push(g);placed.add(g)}}
 const skips=new Map()
 for(const p of people){
  const ids=linksOf(p.i,'Grandchild')
  if(ids.length)skips.set(p.i,{id:-p.i,ids:[],row:level.get(p.i)+1,width:W,missing:ids})
 }
 for(let d=0;d<rows.length;d++){
  for(const i of lanes[d-offsetRows]||[])append(d,i<0?skips.get(-i):byId[i])
  for(const g of rows[d-1]||[]){
   for(const i of g.missing||children(g))append(d,byId[i])
   for(const i of g.ids)append(d,skips.get(i))
  }
  for(const g of groups)append(d,g)
 }
 const near=(g,h)=>g.ids.some(i=>h.ids.some(j=>people[i].parents.some(k=>people[j].parents.includes(k))))
 // Reserve space for each household and its descendants, including later generations.
 for(let d=rows.length-1;d>=baseRow;d--)for(const g of rows[d]){
  g.kids=[...new Set((g.missing||children(g)).map(i=>byId[i]))].filter(k=>k.row===d+1)
  // Put the Fox–Heaton couple at the shared edge of the two families.
  if(g.ids.includes(heaton90.tony))g.kids=g.kids.filter(k=>!k.ids.includes(388))
  if(g.ids.includes(brownFamily.darby))g.kids.sort((a,b)=>Number(a.ids.includes(388))-Number(b.ids.includes(388)))
  g.childSpan=g.kids.reduce((x,k)=>x+k.span+26,0)-26
  g.span=Math.max(g.width,g.childSpan)
 }
 function placeBranch(g,left){
  g.x=left+g.span/2
  let childLeft=g.x-g.childSpan/2
  for(const k of g.kids){placeBranch(k,childLeft);childLeft+=k.span+26}
 }
 let cursor=0
 for(const g of rows[baseRow]){placeBranch(g,cursor);cursor+=g.span+gap}
 const mid=(x)=>x.length?(Math.min(...x)+Math.max(...x))/2:0
 const align=g=>{g.y=pitch*g.row;g.ids.forEach((i,j)=>point[i]={x:g.x+step*(j-(g.ids.length-1)/2),y:g.y})}
 for(const row of rows.slice(baseRow))row.forEach(align)
 // Project the parent centers onto a row with minimum spacing. Blocks
 // that touch move together, so a crowded branch never overlaps a card.
 for(let d=baseRow-1;d>=0;d--){
  const row=rows[d],blocks=[]
  let offset=0
  for(const [index,g] of row.entries()){
   const xs=children(g).map(i=>point[i].x)
   for(const i of g.ids)if(skips.has(i))xs.push(skips.get(i).x)
   const weight=xs.length?3:.05
   const next=row.slice(index+1).find(k=>children(k).length)
   let target=xs.length?mid(xs):next?mid(children(next).map(i=>point[i].x))-300:(row[index-1]?.target||0)+300
   if(g.id===1)target=point[0].x-215
   if(g.id===24)target=point[23].x+250
   if(g.id===16)target=point[15].x+335
   if(g.id===373)target=point[49].x+60
   if(g.id===50)target=point[46].x-87
   if(g.id===0)target=(point[31].x+point[32].x)/2
   g.target=target
   offset+=g.width/2
   g.offset=offset
   blocks.push({items:[g],v:target-offset,w:weight})
   while(blocks.length>1&&blocks.at(-2).v>blocks.at(-1).v){
    const b=blocks.pop(),a=blocks.at(-1)
    a.v=(a.v*a.w+b.v*b.w)/(a.w+b.w);a.w+=b.w;a.items.push(...b.items)
   }
   offset+=g.width/2+(near(g,row[index+1]||{ids:[]})?36:68)
  }
  for(const b of blocks)for(const g of b.items){g.x=b.v+g.offset;align(g)}
 }
 for(const g of groups)for(let j=1;j<g.ids.length;j++){
  const a=g.ids[j-1],b=g.ids[j]
  pairs.push({a,b,role:connections[a].get(b)})
 }
 const bucket=new Map()
 for(const p of people){
  const ids=linksOf(p.i,'Parent').sort((a,b)=>a-b)
  if(!ids.length)continue
  const key=ids.join(',')
  if(!bucket.has(key))bucket.set(key,{ids,kids:[],row:level.get(p.i)-1})
  bucket.get(key).kids.push(p.i)
 }
 function add(ids,kids,row,from,to,dash=false){
  const x=from??mid(ids.map(i=>point[i].x)),ends=to?[to.x]:kids.map(i=>point[i].x)
  links.push({ids,kids,row,x,ends,low:Math.min(x,...ends),high:Math.max(x,...ends),dash})
 }
 for(const {ids,kids,row} of bucket.values())add(ids,kids,row)
 for(const [id,g] of skips){
  unknown.push(g)
  add([id],g.missing,g.row-1,null,g,true)
  add([id],g.missing,g.row,g.x,null,true)
 }
 for(let d=0;d<rows.length-1;d++){
  const used=[]
  for(const e of links.filter(e=>e.row===d).sort((a,b)=>(b.high-b.low)-(a.high-a.low))){
   let lane=0
   while(used[lane]?.some(o=>o.low-12<e.high&&o.high+12>e.low))lane++
   ;(used[lane]??=[]).push(e);e.lane=lane
  }
  for(const e of links.filter(e=>e.row===d))e.y=d*pitch+H+18+(pitch-H-36)*(e.lane+1)/(used.length+1)
 }
 const left=Math.min(...point.map(p=>p.x))-W/2-30,right=Math.max(...point.map(p=>p.x))+W/2+30
 return {point,groups,rows,pairs,links,unknown,level,W,H,pitch,left,right,height:(rows.length-1)*pitch+H}
}

// Lay out only the people one step from the selected person, plus siblings.
// Real parent links determine the forks. Dashed lines never imply parentage.
function recordRole66(id,i,role){
 if((id===488&&[489,490,491].includes(i))||(i===488&&[489,490,491].includes(id)))return 'Possible '+role.toLowerCase()
 return role
}
function closeFamilyLayout(id){
 const W=168,H=148,gap=24,step=W+gap,pitch=206
 const nodes=[],lines=[],pairs=[],points=new Map()
 const place=(i,x,y,role)=>{
  const n={i,x,y,role:recordRole66(id,i,role)}
  points.set(i,n);nodes.push(n)
 }
 const line=(x,y,u,v,kind='')=>lines.push({x,y,u,v,kind})
 const fork=(x,y,ends,t,mid,kind='')=>{
  if(!ends.length)return
  line(x,y,x,mid,kind)
  line(Math.min(x,...ends),mid,Math.max(x,...ends),mid,kind)
  for(const end of ends)line(end,mid,end,t,kind)
 }
 const row=(ids,y,role)=>ids.forEach((i,k)=>place(i,(k-(ids.length-1)/2)*step,y,role))
 const sorted=ids=>ids.sort((a,b)=>(parseInt(year(people[a].b))||9999)-(parseInt(year(people[b].b))||9999))
 const parents=linksOf(id,'Parent'),siblings=sorted(sibsOf(id)),partners=pairsOf(id)
 const kids=sorted(linksOf(id,'Child')),older=linksOf(id,'Grandparent'),younger=linksOf(id,'Grandchild')
 place(id,0,0,'View profile')
 let left=0,right=0
 for(const [k,i] of partners.entries()){
  const side=k===0?++right:-(++left)
  const role=connections[id].get(i)
  place(i,side*step,0,role)
  pairs.push({x:side*step/2,role})
 }
 // Balance both sides, keeping a partner immediately next to the focus.
 const take=Math.max(0,Math.min(siblings.length,Math.ceil((siblings.length+right-left)/2)))
 siblings.forEach((i,k)=>place(i,step*(k<take?k-take-left:k-take+right+1),0,'Sibling'))
 for(const [i,role] of burkeLinks(id))place(i,step*(left+take<=right+siblings.length-take?-(++left+take):++right+siblings.length-take),0,role)
 row(parents,-pitch,'Parent')
 row(older,-pitch,'Grandparent')
 row(kids,pitch,'Child')
 row(younger,kids.length?2*pitch:pitch,'Grandchild')
 const xs=ids=>ids.map(i=>points.get(i).x)
 const same=siblings.filter(i=>parents.length&&parents.every(p=>people[i].parents.includes(p)))
 if(parents.length){
  if(parents.length===2)line(-gap/2,-pitch,gap/2,-pitch,'pair')
  fork(0,parents.length===2?-pitch:-pitch+H/2,[0,...xs(same)],-H/2,-pitch/2)
 }
 // Siblings with incomplete parent information have their own dotted link.
 const indirect=[...siblings.filter(i=>!same.includes(i)),...burkeLinks(id).map(([i])=>i)]
 if(indirect.length)fork(0,-H/2,xs(indirect),-H/2,-H/2-14,'gap37')
 if(older.length)fork(0,-H/2,xs(older),-pitch+H/2,-pitch/2,'gap37')
 const groups=new Map()
 for(const i of kids){
  const mate=partners.find(p=>people[i].parents.includes(p))
  if(!groups.has(mate))groups.set(mate,[])
  groups.get(mate).push(i)
 }
 let k=0
 for(const [mate,children] of groups){
  const start=mate==null?0:points.get(mate).x/2
  fork(start,mate==null?H/2:9,xs(children),pitch-H/2,pitch/2+k++*13)
 }
 if(younger.length){
  const y=points.get(younger[0]).y
  if(kids.length){
   const via=Math.min(...xs(kids))-step/2
   line(0,H/2,0,H/2+12,'gap37')
   line(0,H/2+12,via,H/2+12,'gap37')
   fork(via,H/2+12,xs(younger),y-H/2,y-pitch/2,'gap37')
  }else fork(0,H/2,xs(younger),y-H/2,y/2,'gap37')
 }
 return {nodes,lines,pairs,W,H,step,pitch}
}
