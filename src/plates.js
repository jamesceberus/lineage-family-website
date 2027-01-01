
// Numbers P-1 through P-12 are plate references in the illustrated edition.
const readerLink='https://simonandschuster.glassboxx.com/reader/index.php'
const rid=code=>relative(code).i
const portraitKeys=[
 {year:'1936',page:'P-5',place:'Fifth Avenue, Manhattan',credit:'Walter Scott Shinn',rows:[
  ['Standing',[908,16,924,894]],['Middle',[895,913,915,23,909,910,906,907]],['Seated in front',[940,15,914,911]]]},
 {year:'Late 1960s',page:'P-12',place:'Anna with her fourteen children',credit:'Courtesy of Mrs. Richard Harris',rows:[
  ['Standing',[909,895,908,924,907,15,894,940,906]],['Seated',[914,913,915,23,910,911]]]}
]
const names9={15:'Barbara',16:'James Sr.',23:'Anna',908:'Anne',924:'Catherine',894:'Charles',895:'Murray',913:'Sheila',915:'James Jr.',909:'Sean',910:'Genevieve',906:'Gerald',907:'Charlotte',940:'Mary',914:'Morgan',911:'Marjorie'}
const asId9=k=>k>100?rid(k):k
let family9,plates9
function makeKeys(){
 family9=portraitKeys[0].rows.flatMap(r=>r[1]).map(asId9)
plates9=[
 [1,'1905','The Murray family','Thomas and Catherine pose with their eight children. Marie is in her mother’s arms. Tom Jr. wears glasses.','Private collection',[24,27,...people[24].children]],
 [2,'1860–1929','Thomas E. Murray Sr.','An individual portrait of the inventor. The dates in the caption are his lifespan.','Mrs. Richard Harris',[24]],
 [3,'1906','The automobile on St. Mark’s Avenue','At the Brooklyn house, Anna is third from the left in the lower row, next to Jack. Julia is second from the right.','John F. Murray',[23,clan.jack,clan.julia]],
 [4,'About 1915','Catherine Bradley and three daughters','Catherine Murray stands at the left, followed by her mother, Anna and Julia.','Mrs. Richard Harris',[clan.cath,27,23,clan.julia]],
 [4,'About 1925','Grandchildren in Brooklyn','Catherine Bradley is fourth from the left in the upper row. Barbara’s sister Catherine McDonnell is third from the left in front.','Jeanne Murray Vanderbilt',[27,rid(924),clan.rose,clan.mj,clan.pat,clan.jeanne]],
 [5,'About 1930','Jack and his son','Jack Murray appears with John Jr. in Southampton. The younger John is named in the caption.','Mrs. Sidney B. Wood Jr.',[clan.jack]],
 [5,'1940','Anna and James at the riding club','Barbara’s parents stand together outdoors at the Southampton Riding and Hunting Club.','Wide World Photos',[23,16]],
 [5,'1936','The Fifth Avenue family portrait','Barbara sits between Mary and Morgan. Anna holds Sean, the youngest child.','Walter Scott Shinn',family9],
 [6,'1936','On the beach in Southampton','A view of the beach by the Southampton Bathing Corporation. The caption draws attention to the men’s formal collars.','Private collection',[]],
 [7,'1930s','A coaching party','At the Southampton Riding and Hunting Club, Catherine McDonnell is fourth from the left, between Marcia Murray and Rosamund Murray.','Mrs. Sidney B. Wood Jr.',[rid(924),clan.jeanne,clan.rose]],
 [7,'1936','A visitor from Rome','Cardinal Pacelli visits the United States with Cardinal O’Connell and Bishop Spellman.','Private collection',[]],
 [8,'1940','Anne’s wedding dance','The bride, Anne McDonnell, dances with Henry Ford, her new husband’s grandfather.','Bert Morgan',[clan.anne]],
 [8,'1945','Jeanne and Alfred','The Vanderbilt newlyweds shortly after their wedding. The caption gives the year.','Private collection',[clan.jeanne,clan.alf]],
 [9,'1959','Crystal trees at the Country Club','The dining room decorated for Charlotte Ford’s debut in Grosse Pointe.','Joe Clark · Time-Life Picture Agency / Time Inc.',[]],
 [9,'1959','Greeting the guests','Charlotte stands at the left beside Anne McDonnell Ford. Henry Ford II greets a guest.','Joe Clark · Time-Life Picture Agency / Time Inc.',[clan.cf,clan.anne,clan.henry]],
 [10,'December 1965','Newlyweds in St. Moritz','Charlotte Ford and Stavros Niarchos photographed in Switzerland after their marriage.','Wide World Photos',[clan.cf,clan.stav]],
 [10,'1968','Riding in Peapack','Barbara’s brother T. Murray McDonnell rides with Jacqueline Onassis in New Jersey.','Wide World Photos',[clan.murray]],
 [11,'Late 1960s','Spellman and Sheen','Cardinal Francis Spellman and Bishop Fulton Sheen. Sheen officiated at Anne’s wedding.','Jack Manning · The New York Times',[]],
 [11,'1967','Mother and daughter after Mass','Anna McDonnell with her daughter Anne outside St. Vincent Ferrer in New York.','William E. Sauro · The New York Times',[23,clan.anne]],
 [12,'Late 1960s','The McDonnell siblings reunited','Barbara stands between Charlotte and Charles. Anna is seated in the middle, with James Jr. and Genevieve beside her.','Mrs. Richard Harris',family9.filter(i=>i!==16)]
]
}
function plateHistory(){
 Object.assign(library,{
   bookplates:['John Corry · Golden Clan, ch. V, plates P-1 to P-12 and index pp. 189–190',readerLink],
   margie9:['Naples Daily News · Margaret Mary McDonnell Murphy, 2018','https://www.legacy.com/us/obituaries/naplesnews/name/margaret-murphy-obituary?id=12148762'],
   south9:['Southampton History Museum · Bert Morgan, SHM_000066','https://nyheritage.contentdm.oclc.org/digital/collection/p16694coll212/id/59/'],
   guests9:['Southampton History Museum · Bert Morgan, SHM_000068','https://nyheritage.contentdm.oclc.org/digital/collection/p16694coll212/id/57/'],
   bridal9:['The Bert Morgan Archive · Wedding portrait','https://www.flickr.com/photos/bertmorganarchive/4424797608'],
   petals9:['The Bert Morgan Archive · Anna with the newlyweds','https://www.flickr.com/photos/bertmorganarchive/4424797642/'],
   pontiac:['The Pontiac Press · December 22, 1959, p. 8 · Oakland University','https://our.oakland.edu/server/api/core/bitstreams/68222ad1-bbf2-4013-990b-47cb1054d778/content#page=8'],
   spina9:['Walter P. Reuther Library · Tony Spina, 28452','https://reuther231.lib.wayne.edu/node/8863']
 })
 for(const [key,id] of Object.entries({thf117710:139533,thf621592:512335,thf116882:91575}))library[key]=['The Henry Ford · '+key.toUpperCase(),'https://www.thehenryford.org/collections/explore/artifact/'+id]
 const at=entries.length
 add([15,23,16,rid(940),rid(914)],'1936','Barbara in the front row','Walter Scott Shinn photographed the sixteen McDonnells in their Manhattan apartment. The caption places Barbara second from the left in front, with Mary on one side and Morgan on the other. Her childhood portrait in this archive appears to be a detail of that sitting.','bookplates',15)
 add([15,23,clan.charlotte,rid(894)],'','The siblings together again','In the late 1960s portrait, the fourteen siblings pose with Anna. Barbara is sixth from the left in the standing row. The caption credits Mrs. Richard Harris, the married name of Barbara’s sister Charlotte.','bookplates',clan.charlotte)
 add([rid(906),rid(911)],'','Gerald and Marjorie in the captions','The portraits use Gerald and Marjorie. The tree and Margaret Murphy’s obituary use Gerard and Margaret, known as Margie. The portrait guide keeps the caption names and links them to the likely profiles.','bookplates','margie9',rid(906),rid(911))
 add([23,clan.julia,clan.jack],'1906','A car outside the Brooklyn house','The photograph on plate P-3 places Anna in the bottom row, third from the left, with her brother Jack in the car. Julia is second from the right. The setting is their home on St. Mark’s Avenue.','bookplates')
 add([clan.jack],'','John and John Jr.','A photograph taken around 1930 in Southampton identifies Jack Murray’s son as John Jr. Mrs. Sidney B. Wood Jr. supplied the photograph.','bookplates')
 add([clan.anne,clan.henry,23,16],'13 Jul 1940','Under a shower of petals','Bert Morgan photographed Anna McDonnell beside her daughter Anne and Henry Ford II as the couple left for their honeymoon. The museum also identifies Anna among the guests with the elder Henry Ford. The book shows a different moment, Anne dancing with her husband’s grandfather.','petals9','bridal9','south9','guests9','bookplates')
 add([23,clan.anne],'1967','Leaving St. Vincent Ferrer','William E. Sauro photographed Anna and her daughter Anne after Mass in New York. Plate P-11 brings the two women together again, 27 years after Anne’s Southampton wedding.','bookplates')
 add([clan.murray],'1968','A hunt in New Jersey','A Wide World Photos picture in the book shows T. Murray McDonnell on a hunt with Jacqueline Onassis in Peapack. Corry also describes her visits to the family there.','bookplates','gc11')
 add([clan.cf,clan.af,clan.ed,clan.anne,clan.henry],'1959','All five at Charlotte’s debut','A newspaper photograph shows Charlotte with her sister Anne, brother Edsel and both parents. In the book, Joe Clark’s two photographs on plate P-9 show the room and the receiving line. Tony Spina also photographed the evening.','pontiac','spina9','bookplates')
 for(const e of entries.slice(at))e.golden=true
}
function plateTag(id){
 const count=plates9.filter(p=>p[5].includes(id)).length
 if(!count)return ''
 return `<div class="plateTag"><button class="secondary" data-guide="${id}">${icon('book')} ${count} Golden Clan ${count===1?'photograph':'photographs'}</button></div>`
}
function platePage(filterId){
 const inPortrait=family9.includes(filterId)
 let focus=inPortrait?Object.keys(names9).map(Number).find(k=>asId9(k)===filterId):15
 main.innerHTML=`<div class="keyPage"><div class="keyTop"><button data-page="golden">${icon('book')} Golden Clan</button><button data-page="photos">${icon('photos')} Family album</button></div>
 <h1>The McDonnell portraits</h1>
 <p class="lead">Find the same face in two family photographs, taken more than thirty years apart. Choose a name below either portrait to highlight that person in both. Open a photo to see it without the marker.</p>

 <div id="keySelection" aria-live="polite"></div>
 <div class="keyGrid">${portraitKeys.map((p,j)=>`<section><div class="kicker">${p.page} · ${p.year}</div><h2>${p.place}</h2>${portraitPrint(j)}${p.rows.map(([row,ids])=>`<div class="seats"><h3>${row}</h3><div>${ids.map((k,n)=>`<button data-seat="${k}" aria-pressed="false"><small>${n+1}</small> ${names9[k]}</button>`).join('')}</div></div>`).join('')}<p>${j?'Photograph courtesy of Mrs. Richard Harris.':'Anna holds Sean. Photograph by Walter Scott Shinn.'}</p></section>`).join('')}</div>
 <p class="keyNote">Count from the viewer’s left. The book uses Gerald and Marjorie, likely Gerard and Margaret “Margie” in the tree. The keys follow the printed captions.</p>
 <section class="index9"><h2>Illustration guide</h2><p>The book contains 20 photographs across 12 plates. Open any of the 16 family photographs below for its caption and credit. Four additional scenes are listed by title.</p>
 <div class="keyReader"><span>These screenshots come from John Corry’s <i>Golden Clan</i>. For the complete plates, choose <b>Illustrations</b> in the reader after page 80.</span><a target="_blank" rel="noreferrer" class="primary" href="${readerLink}">Open Glassboxx</a></div>
 <div class="filters"><input type="search" class="field" placeholder="Search a name, place or year" aria-label="Search the illustration guide"><select class="field" aria-label="People in the photographs"><option value="">All photographs</option>${[...new Set(plates9.flatMap(p=>p[5]))].sort((a,b)=>people[a].name.localeCompare(people[b].name)).map(i=>`<option value="${i}">${people[i].name}</option>`).join('')}</select></div>
 <div class="indexRows"></div></section>
 <section><h2>Related photographs</h2><div class="bookGallery">${extra9.map(a=>`<button data-photo="${a.key}"><img alt="" src="${a.file}"><span>${a.title}</span><small>${a.when}</small></button>`).join('')}</div>
 <h3>More photographs from Anne’s wedding</h3><div class="refs">${['petals9','bridal9','guests9','south9'].map(k=>`<a target="_blank" rel="noreferrer" href="${library[k][1]}">${library[k][0]}</a>`).join('')}</div></section></div>`
 const update=k=>{
  const i=asId9(k)
  document.querySelectorAll('.portraitMarker').forEach((marker,j)=>{
   const point=portraitKeys[j].positions[k]
   marker.hidden=!point
   if(point){
    marker.style.left=100*point[0]/486+'%'
    marker.style.top=100*point[1]/(j?394:345)+'%'
   }
   const label=marker.parentElement.nextElementSibling
   label.textContent=point?names9[k]:'James Sr. is absent'
  })
  const locations=portraitKeys.map(p=>{
   const r=p.rows.find(([,ids])=>ids.includes(k))
   return p.year+' · '+(r?r[0]+', '+(r[1].indexOf(k)+1)+' from left':'Absent')
  })
  $('#keySelection').innerHTML=`<button data-person="${i}">${avatar(people[i],true)}<span><strong>${people[i].name}</strong><small>View profile</small></span></button><div>${locations.join('<br>')}</div>`
  document.querySelectorAll('[data-seat]').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.seat===k))
 }
 update(focus)
 $('.keyGrid').onclick=e=>{const b=e.target.closest('[data-seat]');if(b)update(+b.dataset.seat)}
 const chooser=$('.index9 select'),input=$('.index9 input')
 const refresh=()=>{
  const found=plates9.filter(([plate,date,title,desc,by,ids])=>(!chooser.value||ids.includes(+chooser.value))&&normalize(['P-'+plate,date,title,desc,by,...ids.map(i=>people[i].name)].join(' ')).includes(normalize(input.value)))
  $('.indexRows').innerHTML=found.map(([plate,date,title,desc,by,ids])=>`<article><div><div class="kicker">P-${plate} · ${date}</div>${platePrint(title)}</div><div><h3>${title}</h3><p>${desc}</p><small>${by}</small></div></article>`).join('')||'<p>No photographs match this search.</p>'
 }
 if(Number.isInteger(filterId))chooser.value=String(filterId)
 chooser.onchange=input.oninput=refresh;refresh()
 if(Number.isInteger(filterId)&&!inPortrait)$('.index9').scrollIntoView()
}

// Coordinates follow the left-to-right printed captions in each row.
portraitKeys[0].positions={
 908:[121,54],16:[309,62],924:[374,61],894:[446,79],
 895:[68,123],913:[117,106],915:[189,75],23:[247,121],909:[268,148],910:[323,133],906:[382,136],907:[424,124],
 940:[123,169],15:[204,188],914:[312,208],911:[416,201]
}
portraitKeys[1].positions={
 909:[26,84],895:[92,101],908:[145,103],924:[196,108],907:[258,104],15:[304,107],894:[350,101],940:[402,101],906:[455,94],
 914:[9,160],913:[92,164],915:[167,163],23:[244,164],910:[310,167],911:[407,161]
}
function portraitPrint(j){
 const a=readerPhotos.get(j?20:8)
 return `<button class="portraitOpen" data-photo="${a.key}" aria-label="Enlarge ${a.title}">
 <span class="portraitSheet"><img width="486" height="${j?394:345}" src="${a.file}" alt="${a.title}"><span class="portraitMarker" hidden></span></span>
 <span class="portraitName"></span><span>Enlarge ↗</span></button>`
}
function platePrint(title){
 const a=readerPhotos.get(1+plates9.findIndex(p=>p[2]===title))
 return a?`<button class="smallPlate" data-photo="${a.key}" aria-label="View ${a.title}"><img width="${a.width}" height="${a.height}" loading="lazy" alt="" src="${a.file}">${a.detail?'<span>Detail</span>':''}</button>`:''
}
