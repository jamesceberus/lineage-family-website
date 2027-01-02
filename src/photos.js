// A source for each photograph. The group images and portraits use the original files.
const album=[
 [30,'photos/board.jpg','Jim and the Exchange Club','2025–26','Jim is fifth from the left in a light blue tie and glasses, just behind the man in a yellow sweater. The club lists him as its director of IT and website management. His family identified him in the photograph.','club','wide'],
 [36,'photos/bradley.webp','Bradley Hennessy','2024–25','Bradley in his senior season on the Dickinson men’s squash team.','dickinsonPortrait'],
 [40,'photos/andrew.webp','Andrew Hennessy','2020–21','Andrew in Wesleyan red. The university lists him as a senior on its wrestling practice roster.','wesPortrait'],
 [39,'photos/brooks.jpg','Brooks on the mat','17 February 2015','Brooks, in yellow at right, wrestles Dylan Ehret of Greenwich. He won the 106-pound match for Brunswick with a pin in one minute and nineteen seconds.','townCrown','wide'],
 [34,'photos/peter.jpg','Peter Hennessy','October 2013','Peter’s portrait accompanied an interview about leading Cassidy Turley’s New York tri-state region.','peter'],
 [35,'photos/david.webp','David Hennessy','Lacrosse the Nations','Dave with young lacrosse players. A Christmas trip from his three daughters brought him to La Chureca and introduced him to the organization.','company'],
 [31,'photos/john.webp','John F. Hennessy III','February 2021','Engineering News-Record published this portrait in a remembrance of John’s years leading Syska Hennessy. Photograph courtesy of Syska Hennessy.','engineer'],
 [15,'15.jpg','Barbara McDonnell','Childhood portrait','This tree portrait appears to be a detail from the 1936 Fifth Avenue photograph in Golden Clan. The book places Barbara second from the left in the front row.',15],
 [24,'photos/office.jpg','Thomas Murray with Thomas Edison','1908','In Thomas Murray’s office, from left to right, Arthur Williams, Thomas Edison, John W. Lieb, Nicholas Brady and Thomas Murray. The original print includes a typewritten caption.','edisonPhoto','wide'],
 [24,'photos/thomas.jpg','Thomas E. Murray Sr.','Inventor portrait','The National Inventors Hall of Fame features this portrait in its account of Murray’s work on electrical safety.','invent'],
 [23,'23.jpg','Anna Loretta Murray','Family portrait','Anna, the daughter of Thomas Murray and Catherine Bradley, in a photograph from her family tree profile.',23],
 [16,'16.jpg','James F. McDonnell Sr.','Family portrait','The family tree preserves this seated portrait of Barbara’s father, James Francis McDonnell.',16],
 [24,'24.jpg','The Murray family collection','Undated group portrait','This photograph is attached to Thomas Murray’s family tree profile. The family is arranged differently here than in the 1905 photograph on plate P-1 of Golden Clan. The date of this portrait remains unknown.','murrayGroup','wide'],
 [40,'photos/andrew-2017.webp','Andrew at Wesleyan','2017–18','Andrew’s first-year wrestling portrait. He came to Wesleyan from Brunswick School.','wesleyan'],
 [36,'photos/bradley-2022.webp','Bradley at Dickinson','2022–23','Bradley’s sophomore portrait for the Dickinson squash roster.','dickinsonRoster']
 ,[46,'photos/janis.jpg','Janis Hennessy','New Canaan','Janis in her professional portrait. Photograph by Jamie Bannon, published on her real estate biography.','janis'],
 [45,'photos/will.jpg','Will and Ms. Guda','New Canaan High School','Will Hennessy stands beside his teacher, Ms. Guda, at graduation. His family identified them in this photograph from the Hennessy Family Endowed Scholarship page.','scholarship','wide'],
 [50,'photos/bill.jpg','William John Ryan','Family portrait','Bill served in the Navy during World War II and later spent two decades as a detective in Charlestown. His family shared this portrait for his memorial.','billRyan'],
 [51,'photos/eleanor.jpg','Eleanor Louise Ryan','Family portrait','A portrait of Eleanor McGuire Ryan from her memorial. Her family asked friends to take someone to lunch in her memory.','eleanorRyan'],
 [70,'photos/lily.webp','Lily Gacicia','2014–15','Lily’s portrait from Trinity College’s women’s ice hockey roster. The biography names Penney and Peter as her parents.','trinity'],
 [36,'photos/seniors.webp','Dickinson squash seniors','February 2025','Dickinson’s team photograph for Senior Day. The school honored Bradley, Omar Ali, Aidan Ray and Sam Knipp. The caption does not identify the players by position.','seniorDay','wide']
 ,[44,'photos/jake.webp','Jake and Janis','July 2011','Jake stands beside his mother, Janis, in the photograph published with the announcement of his Raymond F. Gates Jr. Memorial Scholarship. The newspaper credits a contributed photograph.','gates','wide']
 ,[relative(1014).i,'photos/paul.jpg','Brother Paul Hennessy','1932–2020','Paul was the younger brother of John F. Hennessy Jr. His memorial identifies both of their parents.','paulH'],
 [relative(12788344392).i,'photos/simon.jpg','Simon Pearce','Life Stories','A still from the Life Stories interview with glassmaker Simon Pearce, father of Andrew, Adam, David and Kevin.','simonP','wide'],
 [relative(12788344373).i,'photos/adam.webp','Adam Pearce','CNN Heroes','LoveYourBrain shared this portrait when the organization’s co-founder Adam Pearce was named a CNN Hero.','adamP'],
 [relative(834).i,'photos/brothers.webp','Kevin and Adam Pearce','LoveYourBrain','The Pearce brothers in a photograph from their foundation. Their mother, Patricia McDonnell, is a first cousin of Jim Hennessy.','brothersP','wide']
].map(([id,file,title,when,caption,source,wide],key)=>({id,file,title,when,caption,source,wide,key}))
Object.assign(library,{
 dickinsonPortrait:['Dickinson College Athletics · 2024–25 squash','https://dickinsonathletics.com/sports/mens-squash/roster/bradley-hennessy/7024'],
 dickinsonRoster:['Dickinson College Athletics · 2022–23 squash roster','https://dickinsonathletics.com/sports/mens-squash/roster/2022-23'],
 wesPortrait:['Wesleyan University · Andrew Hennessy, wrestling','https://athletics.wesleyan.edu/sports/wrestling/roster/andrew-hennessy/15874'],
 townCrown:['Bob Luckey · Greenwich Time','https://www.greenwichtime.com/sports/article/Brunswick-wrestlers-pin-Greenwich-for-Town-Crown-6086298.php'],
 edisonPhoto:['Wikimedia Commons · Murray and Edison','https://commons.wikimedia.org/wiki/File:Murray-edison.jpg'],
 murrayGroup:library[24]
})
const portraits=Object.fromEntries(album.filter(a=>a.key!==12&&a.key!==8).map(a=>[a.id,a]).reverse())
let albumFilter='All photos',reel=[]
const categories={
 'All photos':()=>true,
 'Portraits':a=>Object.values(portraits).some(pic=>pic.file===a.file),
 'Group photographs':a=>a.also?.length>0||[0,5,8,12,16,20,21,25].includes(a.key)
}
function photosPage(){
 const photos=album.filter(categories[albumFilter]).sort((a,b)=>byLast(a.id,b.id))
 main.innerHTML=`<div class="album">
 <div class="title"><h1>${sprig}Family photographs${sprig}</h1>
 <p>${album.length} photographs <b></b> ${new Set(album.flatMap(photoPeople)).size} relatives</p></div>
 <div class="plateTag"><button class="secondary" data-page="plates">${icon('book')} Golden Clan illustration guide</button></div><div class="albumFilters" role="group" aria-label="Filter photographs">${Object.keys(categories).map(k=>`<button aria-pressed="${k===albumFilter}" data-collection="${k}">${k==='Landucci'?'Landucci &amp; Serratto':k}</button>`).join('')}</div>
 ${['Landucci','All photos'].includes(albumFilter)?watch35(null):''}
 <div class="photoGrid">${photos.map(a=>`<button class="print ${a.wide||''}" data-photo="${a.key}">
 <span class="printImage"><img class="pic${a.key}" src="${a.thumb||a.file}" alt="" loading="lazy"></span>
 <span class="printText"><span class="serif">${a.title}</span><small>${a.when}</small></span></button>`).join('')}</div></div>`
}
function photoStrip(p){
 const tagged=taggedPhotos(p.i),related=relatedPhotos(p.i),group=[...tagged,...related]
 if(!group.length)return plateTag(p.i)
 const hint=portraits[p.i]?.focus?'<button class="portraitSource20" data-photo="'+portraits[p.i].key+'" data-album-person="'+p.i+'">'+icon('photos')+' View original photograph</button>':''
 const strip=items=>`<div class="film">${items.map(a=>`<button data-photo="${a.key}" data-album-person="${p.i}" aria-label="Enlarge ${a.title}, ${a.when}"><img class="pic${a.key}" alt="" src="${a.thumb||a.file}"><span>${icon('photos')} ${a.when}</span></button>`).join('')}</div>`
 return hint+plateTag(p.i)+(tagged.length?'<button class="secondary classicTags" data-tagged="'+p.i+'">'+icon('photos')+' Photos of '+photoName(p.i)+' ('+tagged.length+')</button>'+strip(tagged):'')+(related.length?'<h3>Related items</h3>'+strip(related):'')
}
function viewPhoto(key,fromPerson){
 const a=album[key],p=people[a.id]
 if(fromPerson!==undefined)reel=fromPerson===''?album.filter(categories[albumFilter]):photoPeople(a).includes(+fromPerson)?taggedPhotos(+fromPerson):relatedPhotos(+fromPerson)
 if(fromPerson===''&&page==='photos')reel.sort((a,b)=>byLast(a.id,b.id))
 const i=reel.indexOf(a)
 const controls=reel.length>1?`<div class="photoArrows"><button data-cycle="-1" aria-label="Previous photo">←</button><span>${i+1} of ${reel.length}</span><button data-cycle="1" aria-label="Next photo">→</button></div>`:''
 show(`<div class="lightbox" data-current="${a.key}">
 <div class="photoTop">${controls}<a href="${a.file}" target="_blank" rel="noreferrer">Full size ↗</a></div>
 <div class="mount"><img src="${a.file}" alt="${a.title}"></div>
 <div class="photoNotes"><div class="kicker">${a.when}</div><h2>${a.title}</h2><p>${a.caption}</p>
 ${a===familyAlbum28[0]||a===reunion18?watch35(a===reunion18?land.eddie:land.aug,'talkOne35'):a===familyAlbum28[1]?watch35(land.kate,'kate35'):a.id===land.mike?watch35(land.mike,'kgw35'):a.id===land.alex?watch35(land.alex):''}
 <div class="photoLinks">
 ${photoPeople(a).length?'<strong>In this photo</strong>'+photoPeople(a).map(i=>'<button class="secondary" data-tagged="'+i+'">'+people[i].name+'</button>').join(''):'<button class="secondary" data-person="'+a.id+'">Related profile · '+p.name+'</button>'}
 ${a.credit?`<small class="dim">${a.credit}</small>`:`<a href="${library[a.source][1]}"  target="_blank" rel="noreferrer">${library[a.source][0]} ↗</a>`}</div></div></div>`)
}
function cyclePhoto(dir){
 const current=modal.querySelector('[data-current]')
 if(!current||!modal.open||reel.length<2)return
 const at=reel.indexOf(album[+current.dataset.current])
 viewPhoto(reel[(at+dir+reel.length)%reel.length].key)
 modal.querySelector('[data-cycle="'+dir+'"]').focus({preventScroll:true})
}
document.addEventListener('keydown',e=>{
 if(e.key==='ArrowLeft'||e.key==='ArrowRight')cyclePhoto(e.key==='ArrowLeft'?-1:1)
})

const goldenPhotos=[
 [24,'trio','Murray, Edison and Chrysler','1923','The inventor Thomas E. Murray with Thomas Edison and Walter Chrysler. The original is in the Thomas Edison National Historical Park collection. Photographer unknown.','trio',[]],
 [clan.anne,'thf117707','Anne with three generations of Fords','22 April 1943','Anne McDonnell Ford holds Charlotte beside Henry Ford II, in his Navy uniform, and his parents Eleanor and Edsel Ford.','thf117707',[clan.henry,clan.cf]],
 [clan.anne,'thf98445','At the front door','21 December 1944','Anne McDonnell and Henry Ford II with Charlotte standing beside little Anne in her carriage. The next photograph follows them into the snow.','thf98445',[clan.henry,clan.cf,clan.af]],
 [clan.anne,'thf98451','A winter walk','21 December 1944','Four days before Christmas, Henry and Anne walk with their daughters. Charlotte is on the right and Anne rides in the carriage.','thf98451',[clan.henry,clan.cf,clan.af]],
 [clan.anne,'thf610093','Dinner at the Dearborn Inn','19 December 1946','Anne and Henry Ford II attended a banquet honoring employees who had worked at Ford for 35 years. Henry and Clara Ford also sat near the podium.','thf610093',[clan.henry]],
 [clan.maisie,'maisie','Sister Marie Lufkin','3 March 2008','Maisie, a daughter of Anna’s sister Marie, pictured with a child at Little Sisters of the Assumption Family Health Services. Photograph © Jerry Naunheim Jr. via the Society of the Sacred Heart.','maisie',[]],
 [clan.af,'annefamily','Anne Ford with Alessandro and Allegra','Family portrait','Anne Ford, the younger daughter of Anne McDonnell, with her son Alessandro Uzielli and her daughter Allegra Ford Thomas. Anne identifies both children on her author page.','anneBio',[clan.al,clan.allegra]]
].map(([id,f,title,when,caption,source,also])=>{
 if(source.startsWith('thf'))caption+=' Ford Motor Company. From the Collections of The Henry Ford. Gift of Ford Motor Company.'
 const a={id,file:'photos/'+f+'.jpg',title,when,caption,source,also,key:album.length}
 album.push(a)
 return a
})
for(const [id,index] of [[clan.anne,1],[clan.maisie,5],[clan.af,6]])portraits[id]=goldenPhotos[index]
categories['Golden Clan']=a=>goldenPhotos.includes(a)||[8,9,10,11,12,7].includes(a.key)

const extra9=[
 ['thf117710','Four generations at Grosse Pointe Shores','22 April 1943','Charlotte is seated with her great-grandparents Henry and Clara. The museum identifies Anne McDonnell Ford as fourth from the left in the standing row. Ford Motor Company Photographic Department. From the Collections of The Henry Ford. Gift of Ford Motor Company.',[clan.cf,clan.henry]],
 ['thf621592','A June wedding in the Ford family','21 June 1947','Anne McDonnell and Henry Ford II appear in this family portrait from the wedding of Martha Firestone and William Clay Ford. From the Collections of The Henry Ford.',[clan.henry]],
 ['thf116882','The anniversary portrait','1953','Philippe Halsman photographed the family for Ford Motor Company’s fiftieth anniversary. The museum identifies both Anne McDonnell and Henry Ford II among the sitters. From the Collections of The Henry Ford. Gift of Ford Motor Company.',[clan.henry]],
 ['pontiac','Charlotte’s debut in the papers','22 December 1959','The Pontiac Press printed this AP Wirephoto at the upper left of page 8. From left are Anne Ford, Charlotte Ford, Edsel Ford II, Henry Ford II and Anne McDonnell Ford. Open the full page to read the report. Courtesy of Oakland University Libraries.',[clan.henry,clan.af,clan.cf,clan.ed]]
].map(([source,title,when,caption,also])=>{
 const a={id:clan.anne,file:'photos/'+source+'.jpg',title,when,caption,source,also,key:album.length}
 album.push(a);goldenPhotos.push(a)
 return a
})

// Each entry corresponds to a family photograph in the printed order of the plates.
const readerPhotos=new Map()
for(const [number,filename,width,height] of [
 [1,'Murray-Family-1905',486,362],[2,'Thomas-Murray-Sr',486,597],[3,'Murray-Brooklyn-1906',486,439],
 [4,'Murray-Daughters-1915',459,444],[5,'Murray-Grandchildren-1925',486,335],[6,'Murray-Jack-and-John',319,380],
 [7,'McDonnell-Southampton-1940',387,477],[8,'McDonnell-1936',486,345],[10,'Southampton-Coaching',486,369],
 [12,'McDonnell-Wedding-1940',339,533],[13,'Murray-Vanderbilt-1945',314,403],[15,'Ford-Receiving-Line-1959',486,387],
 [16,'Ford-Niarchos-1965',486,385],[17,'McDonnell-Peapack-1968',486,529],[19,'McDonnell-After-Mass-1967',486,605],
 [20,'McDonnell-Reunion',486,394]
]){
 const [plate,date,title,description,credit,ids]=plates9[number-1]
 const id=number===8||number===20?15:ids[0]
 const detail=number===2||number===19
 const a={id,width,height,also:ids.filter(i=>i!==id),file:'photos/plates/'+filename+'.jpg',
  title,when:number===2?'Undated portrait':date,detail,source:'bookplates',key:album.length,
  caption:description+' '+credit+' · John Corry, <i>Golden Clan</i>, P-'+plate+' · '+(detail?'Detail from a Glassboxx screenshot':'Glassboxx screenshot')}
 album.push(a)
 goldenPhotos.push(a)
 readerPhotos.set(number,a)
}

const lacePhotos=[
 [clan.anne,'petals11','A shower of petals','13 July 1940','Anna Murray McDonnell, Henry Ford II and Anne McDonnell Ford at the car in Southampton. Birmingham describes Barbara and Sean gathering petals that day. The photo credit identifies only the three adults. Bert Morgan Archive · Morgan Collection / Getty Images.','petals9',[23,clan.henry]],
 [clan.anne,'wedding11','Anne and Henry on their wedding day','13 July 1940','The newlyweds in Southampton. Barbara was one of Anne’s younger sisters. The archive caption names the bride and groom only. Bert Morgan Archive · Morgan Collection / Getty Images.','bridal9',[clan.henry]],
 [clan.tom,'signing11','Thomas Murray Jr. at the White House','30 August 1954','Look at the far right of the standing row for Commissioner Thomas E. Murray Jr., Anna’s brother. President Dwight D. Eisenhower signs the Atomic Energy Act of 1954. National Archives, Eisenhower Presidential Library, 72-1031-1.','signing11',[]]
].map(([id,f,title,when,caption,source,also])=>{
 const a={id,file:'photos/lace/'+f+'.jpg',title,when,caption,source,also,key:album.length}
 album.push(a)
 return a
})
categories['Real Lace']=a=>lacePhotos.includes(a)||a===readerPhotos.get(12)

const album12=[
 [rid(1130),'mary','Mary Ryan Larson','Burlington, Massachusetts','Bill Ryan’s sister Mary. Her memorial names the five grandchildren listed on Will’s Ryan side. Portrait from Edward V. Sullivan Funeral Home.','larson12',[]],
 [rid(1131),'terri','Theresa Ryan Reed-Hinckley','1929–2024','Bill Ryan’s youngest sister, known to the family as Terri. Photograph from her Dignity Memorial notice.','reed12',[]],
 [rid(943),'george','George Murnane IV','Family portrait','George’s parents, sister, brother and grandmother Mary are named alongside this portrait in his family memorial. Whitney & Murphy Funeral Home.','george12',[]],
 [rid(12788344372),'andrew','Andrew at the lathe','Vermont','Andrew Pearce turning wood at the workshop. From Andrew Pearce Bowls, The Andrew Pearce Story and Process.','andrew12',[]],
 [rid(834),'family','Kevin, Pia and Adam Pearce','The Crash Reel','A slope-side family photograph from Lucy Walker’s film page. The filmmaker labels the file Kev, Pia and Adam.','crash12',[rid(847),rid(12788344373)]],
 [rid(834),'snow','Kevin in the air','The Crash Reel','A snowboarding photograph of Kevin Pearce from filmmaker Lucy Walker’s gallery for The Crash Reel.','crash12',[]],
 [familyIndex.jack0,'cuddy','John Murray Cuddihy','1928 · Portrait','Robert Henri’s painted portrait of Julia Murray Cuddihy’s son John, known as Jack. Reproduced by Portsmouth Abbey.','abbey12',[]]
].map(([id,f,title,when,caption,source,also])=>{
 const a={id,file:'photos/library/'+f+'.jpg',title,when,caption,source,also,key:album.length}
 album.push(a);if(!portraits[id]&&f!=='family'&&f!=='snow')portraits[id]=a
 return a
})
categories['Family library']=a=>album12.includes(a)

const foxPhotos=[
 [brownFamily.rod,'rodfox','Rod Fox','New York · 2016','Keynote speaker at the Property Insights Conference. Portrait from Advisen’s program, slide 8.','rodPhoto'],
 [brownFamily.darby,'darby','Darby Brown Fox','Author portrait','Darby Fox, therapist and author of Rethinking Your Teenager. Portrait from her official website.','darbyBook'],
 [brownFamily.john,'johnfox','John Fox','Virginia men’s lacrosse','John’s roster portrait from the University of Virginia. He served as a captain for two seasons.','johnFox']
].map(([id,file,title,when,caption,source])=>{
 const a={id,file:'photos/library/'+file+'.jpg',title,when,caption,source,key:album.length,also:[]}
 portraits[id]=a;album.push(a);return a
})
categories['Brown & Fox']=a=>foxPhotos.includes(a)
const researchPhotos=[
 [167,'margot','Dr. Margot Hillyer','Atlanta · Emory','Margot Murnane Hillyer in Emory’s Quality Improvement and Patient Safety program. Portrait from Emory School of Medicine.','emory14',true],
 [117,'ginny','Ginny Enstad','Winter Park · 2017','Ginny behind a red fan in Paige Minear’s interview about Ginny’s Orchids. Photograph from The Pink Clutch.','ginny14',true],
 [117,'orchid','Orchids by the window','Winter Park · 2017','An arrangement featured in The Pink Clutch’s story on Ginny’s Orchids.','ginny14',false],
 [117,'winter','Orchids at Christmas','Winter Park · 2017','A holiday arrangement from Paige Minear’s feature on Ginny’s Orchids.','ginny14',false],
 [164,'chris','Dr. Christopher Hillyer','New York Blood Center','The father of Whitney, Peter and Margot. Portrait from New York Blood Center Enterprises.','chris14',true],
 [branches14[1].ids[0],'cy','Cyrus Roberts Vance','Secretary of state · 1977–80','Simon and Clare’s paternal grandfather. Official portrait from the U.S. Department of State, Office of the Historian.','cy14',true]
].map(([id,f,title,when,caption,source,face])=>{
 const a={id,file:'photos/research/'+f+'.jpg',title,when,caption,source,key:album.length,also:[]}
 if(face)portraits[id]=a
 album.push(a);return a
})
categories['Cousin stories']=a=>researchPhotos.includes(a)

// Family contributions carry their own credit instead of an external publication.
const brianPortrait={
 id:37, key:album.length, file:'photos/brian-hennessy.png', title:people[37].name,
 when:'Family photograph · Undated',
 caption:'Brian is Kevin Hennessy and Elaine Landucci’s son and Kerry’s brother.',
 credit:'Photo and identification provided by the family.'
}
album.push(brianPortrait)
portraits[brianPortrait.id]=brianPortrait

const reunion18={id:land.norma,file:'photos/landucci90.jpg',key:album.length,title:'Norma’s 90th birthday',when:'2012 · St. Ignatius College Preparatory',caption:'About 48 people appear here. St. Ignatius names Norma and four guests, her nephews Eddie Dubost and Mike Cronan, her son Paul Landucci and her grandson Philip McMahon. The caption does not give their positions.',also:[land.mike,land.philMc,land.paul,land.eddie],source:'reunion18'}
album.push(reunion18)
categories.Landucci=a=>a===brianPortrait||a===reunion18

// Position the original photograph inside a circular window. All album items
// retain their original framing, caption, source and stable position.
function portrait20(id,photo,x,y,diameter,w,h){
 if(portraits[id]||!photo||!(photo.id===id||photo.also?.includes(id)))throw Error('Check portrait '+id)
 const left=Math.min(w-diameter,Math.max(0,x-diameter/2)),top=Math.min(h-diameter,Math.max(0,y-diameter/2))
 portraits[id]={...photo,focus:[(left+diameter/2)/w,(top+diameter/2)/h,Math.min(w,h)/diameter],
  windowStyle:'width:'+w*100/diameter+'%;height:'+h*100/diameter+'%;left:'+(-left*100/diameter)+'%;top:'+(-top*100/diameter)+'%'}
}
const newPortraits20=[
 [32,'kathleen.jpg','Kathleen M. Hennessy','Westchester · 2014','Kathleen in the architect profile for Dream Home, Penthouse Edition. Westchester Magazine, printed page 12.','kathleen20',198,49,90,351,203],
 [38,'kerry.webp','Kerry Hennessy','Scenic designer','Kerry’s portrait from the biography on her scenic design portfolio. Her family confirmed the identification.','kerry20',132,99,161,275,413],
 [212,'vance-jr.jpg','Cyrus R. Vance Jr.','Council on Criminal Justice','Peggy McDonnell’s husband and the father of Simon and Clare. Portrait from the Council on Criminal Justice.','vance20',240,196,371,480,480],
 [258,'azarian.jpg','Michael Azarian','Architecture · 2018','Sheila Murphy’s husband Michael, pictured in officeinsight’s announcement of his work at Kimmerle Group.','azarian20',350,201,334,730,548],
 [329,'elena.jpg','Elena Ford','Ford Motor Company','Charlotte Ford’s daughter Elena. Executive portrait reproduced on her 1792 Exchange profile.','elena20',394,292,496,768,1151],
 [332,'ford-iii.jpg','Henry Ford III','Ford Motor Company','Edsel and Cynthia Ford’s son Henry, pictured in Ford Motor Company’s leadership directory.','henry20',474,479,852,960,1280]
].map(([id,file,title,when,caption,source,...frame])=>{
 const a={id,file:'photos/research/'+file,title,when,caption,source,key:album.length,also:[]}
 portrait20(id,a,...frame);album.push(a);return a
})
// The caption keys kept by the Golden Clan reader give the order within each row.
// Leave the two disputed caption names out of the individual portraits.
for(const code of [909,895,924,907,894,940,913,915,910]){
 const [x,y]=portraitKeys[1].positions[code]
 portrait20(asId9(code),readerPhotos.get(20),x,y,code===909?48:53,486,394)
}
portrait20(asId9(914),readerPhotos.get(8),312,209,51,486,345)
for(const [i,x,y,d] of [[290,64,53,119],[27,177,127,112],[292,372,157,127]])portrait20(i,readerPhotos.get(4),x,y,d,459,444)
portrait20(294,readerPhotos.get(6),158,118,106,319,380)
portrait20(307,readerPhotos.get(13),91,109,118,314,403)
portrait20(308,readerPhotos.get(13),206,56,109,314,403)
portrait20(324,readerPhotos.get(16),109,81,152,486,385)
portrait20(325,readerPhotos.get(16),311,74,148,486,385)
portrait20(99,album12.find(a=>a.source==='crash12'&&a.also.includes(99)),190,151,114,368,460)
portrait20(323,album.find(a=>a.source==='thf98445'),136,151,49,356,475)
portrait20(327,album.find(a=>a.source==='pontiac'),164,155,50,789,1150)
portrait20(286,album.find(a=>a.source==='signing11'),446,123,44,460,368)
const landPhotos20=categories.Landucci
categories.Landucci=a=>landPhotos20(a)||a.id===38
const williamBurke21={id:burke.bill,title:'William H. Burke III',file:'photos/research/billy-burke.png',source:'billyB',caption:'Gregory’s brother Billy, pictured in his memorial published by Miles Funeral Home.',when:'1951–2020',also:[],key:album.length}
album.push(williamBurke21)
portraits[burke.bill]=williamBurke21

const kevinTeams=[
 {file:'photos/research/kevin-walnut-creek.jpg',title:'Kevin at sectionals',when:'June 2025 · Walnut Creek Racquet Club',source:'kevin25',caption:'Kevin is fourth from the left, in the red shirt and white cap. The club’s newsletter names him in its photograph of the men’s 65+ team. His family confirmed the identification.'},
 {file:'photos/research/kevin-nationals.png',title:'Walnut Creek’s first national title',when:'November 2002 · City of Industry, California',source:'kevin02',caption:'The club identifies Kevin Hennessy as the second player from the left in the front row. He and Patti May won the deciding match in the mixed doubles final.'}
].map(item=>{
 const a={id:33,key:album.length,also:[],...item}
 album.push(a)
 return a
})
portrait20(33,kevinTeams[0],122,43,42,287,215)
const groupPhotos=categories['Group photographs']
categories['Group photographs']=a=>kevinTeams.includes(a)||groupPhotos(a)

const medals24={
 id:47,key:album.length,file:'photos/research/elaine-huntsman.jpg',source:'elainePhoto',
 title:'Elaine and Denny at the Huntsman Games',when:'Huntsman World Senior Games · Pickleball',
 caption:'Elaine Landucci Hennessy is on the right in black, beside her doubles partner Denny Erardi. The Eagle River Pickleball Association names both players in its gallery. Elaine’s family confirmed her position in the photograph.',
 also:[]
}
album.push(medals24)
portrait20(47,medals24,425,137,193,750,1000)
const landucci24=categories.Landucci,groups24=categories['Group photographs']
categories.Landucci=a=>a===medals24||landucci24(a)
categories['Group photographs']=a=>a===medals24||groups24(a)

const familyPortraits25=[
 [land.norma,'norma','Norma Serratto Landucci','San Francisco Chronicle · 2020','Elaine’s mother Norma, known as Nonni to her family. This portrait accompanied her memorial in the San Francisco Chronicle.','norma',242,190,328,407,500],
 [land.mingo,'mingo','Dominic “Mingo” Serratto','San Francisco Chronicle · 2015','Norma’s brother Dominic was known as Mingo. His nephew Mike Cronan named Portland’s Caffe Mingo for him.','mingo18',180,226,358,360,500],
 [land.lauren,'lauren','Lauren Serratto Luttig','The Sacramento Bee · 2025','Lauren was the daughter of Dominic and Laura Serratto and a first cousin of Elaine. This portrait appeared with her memorial in The Sacramento Bee.','lauren18',158,205,290,321,499]
].map(([id,file,title,when,caption,source,...bounds])=>{
 const item={id,file:'photos/research/'+file+'-portrait.jpg',title,when,caption,source,key:album.length,also:[]}
 album.push(item)
 portrait20(id,item,...bounds)
 return item
})
const landucciPhotos25=categories.Landucci
categories.Landucci=a=>familyPortraits25.includes(a)||landucciPhotos25(a)

const brothers26 = [
 [land.paul,'paul-portrait.png','Paul Landucci at St. Ignatius','San Francisco · 1969','Paul’s school portrait comes from the sixth row of the 1969 yearbook. The fourth name in the row matches the fourth portrait from the left.','paulSchool26'],
 [land.paul,'paul-1969.jpg','Paul’s yearbook page','St. Ignatius · 1969','Look in the second row of the lower block, fourth portrait from the left. The six names to the right place Paul Landucci between Michael Lagomarsino and James Laveroni.','paulSchool26'],
 [land.paul,'cross-country.jpg','A possible second photograph of Paul','Cross-country · 1969','The caption lists Landucci first in the back row, at the far left. Paul appears in the same yearbook, but the team caption gives only a surname.','paulTeam26'],
 [land.rick,'rick-landucci.png','Rick Landucci on the mound','Novara · Italy','Rick winds up in uniform number 9. Panathlon Club Novara names him in the first photograph on page 126. His family confirmed the identification.','rickPhoto26',79,33,64,153,233]
].map(([id,file,title,when,caption,source,...bounds])=>{
 const a={id,file:'photos/research/'+file,title,when,caption,source,key:album.length,also:[]}
 album.push(a)
 if(bounds.length)portrait20(id,a,...bounds)
 return a
})
const priorLand26=categories.Landucci,priorGroup26=categories['Group photographs']
categories.Landucci=a=>brothers26.includes(a)||priorLand26(a)
categories['Group photographs']=a=>a===brothers26[2]||priorGroup26(a)

const familyAlbum28=[
 [land.alf,[land.aug,land.pauline,land.nath,land.frankE],'dubost-1900.png','The Dubost family in Adelaida','Around 1900','On the left, Alfred, Nathalie and Frank Emil Dubost stand behind Pauline Duquesne and Auguste Dubost. Alfred was Eddie’s grandfather. The schoolhouse appears at right. Family portrait from the Historic Dubost Ranch brochure, school photograph by Tracey Adams. Published by Le Souvenir Français USA.','dubPhoto28'],
 [land.curt,[land.kate],'dubost-ranch.jpg','Curt and Kate at Dubost Ranch','Spring 2024','Eddie’s first cousin Curt and his wife Kate with their paella at the family winery in Adelaida. Photograph published in Edible San Luis Obispo.','dubRanch28']
].map(([id,also,file,title,when,caption,source])=>{
 const a={id,also,file:'photos/research/'+file,title,when,caption,source,key:album.length}
 album.push(a)
 return a
})
for(const [key,x,y,d] of [['alf',54,51,69],['nath',159,63,76],['frankE',226,65,70],['pauline',70,132,79],['aug',197,153,82]])portrait20(land[key],familyAlbum28[0],x,y,d,864,424)
portrait20(land.curt,familyAlbum28[1],300,182,180,1024,683)
portrait20(land.kate,familyAlbum28[1],403,230,152,1024,683)
const earlierAlbum28=categories.Landucci
categories.Landucci=a=>familyAlbum28.includes(a)||earlierAlbum28(a)

const additions35=[
 ['mike','mike63.png','Mike Cronan’s senior portrait','St. Ignatius · 1963','The school printed Michael S. Cronan’s name below this portrait. He is in the middle row, third from the left, immediately beside James Cronin.','mikeSenior35'],
 ['mike','mike-basketball.jpg','Captain Mike Cronan','Basketball · 1963','Mike, number 10, takes the court for St. Ignatius. The yearbook identifies him as captain in the caption below his feet.','captain35'],
 ['mike','mike105.jpg','Mike and the Wildcats','Basketball team · 1963','Mike kneels in the front row wearing number 10, fifth from the left. The caption lists Cronan and Cronin side by side.','basketball35'],
 ['mike','mike96.jpg','The St. Ignatius football team','Football · 1963 yearbook','The team caption places Cronan third from the left in the back row, between Baker and French. The following page describes Mike’s defensive play.','football35'],
 ['alex','alexandrine-dubost.png','Alexandrine outside the general store','Adelaida · California','The Dubost family identifies Alexandrine on the porch of the store and post office she ran with Alfred. The caption does not name the child she is holding.','dubStore28'],
 ['alex','postcard-1912.png','A postcard from Alexandrine','24 July 1912','Alexandrine wrote in French to friends back home. The postcard turned up in an antique shop in London in 2017. The family published a translation with the original.','dubStore28'],
 ['alf','adelaida-store.png','The Dubost store and post office','Adelaida · California','The sign above the porch carries Alfred Dubost’s name. His grandson Curt recalls the store site in his talk for the Templeton Historical Museum Society.','dubStore28'],
 ['rick','ital35.webp','Italy lifts the European trophy','Haarlem · 31 July 1977','Italy celebrates its 1–0 win over the Netherlands. Rick Landucci helped complete the combined no-hitter. The archive names the team only. Rick’s presence in this frame is unconfirmed. Photograph by Hans Peters, Anefo, Nationaal Archief, CC0.','trophy35']
].map(([key,file,title,when,caption,source])=>{
 const a={id:land[key],also:[],file:'photos/research/'+file,title,when,caption,source,key:album.length}
 album.push(a)
 return a
})
portrait20(land.mike,additions35[0],198,220,405,426,580)
const prevFamily35=categories.Landucci,prevGroup35=categories['Group photographs']
categories.Landucci=a=>additions35.includes(a)||prevFamily35(a)
categories['Group photographs']=a=>[2,3,7].some(k=>a===additions35[k])||prevGroup35(a)
const films35=[
 ['talkOne35','Curt Dubost tells the family story','Templeton Historical Museum Society · 2022 · Part 1','curt',[['22:28','The store and post office','alf'],['26:23','Who’s who in the family portrait','aug pauline nath frankE alf'],['27:24','Grandmother Alexandrine and the twins','alex alfJ moe'],['28:19','Six generations on the ranch','anneD ted tim'],['29:12','Cousins Carol and Ed','carol eddie frankD']]],
 ['talkTwo35','Curt opens the school records','Templeton Historical Museum Society · 2022 · Part 2','curt',[['3:40','Ray and Francis in a 1925 class photo','ray frankD']]],
 ['kgw35','Mike Cronan on the Caffe Mingo fire','KGW News · Portland · 2024','mike',[['0:14','Mike talks about his staff','mike']]],
 ['fox35','Outside Mike’s two restaurants','FOX 12 Oregon · Portland · 2024','mike',[['0:45','The morning after the fire','mike']]],
 ['kate35','Kate Dubost and Zach Raines on winemaking','Forgotten Grapes · 2026','kate',[['7:28','How the family started making wine','kate curt']]]
]
function watch35(person,only=''){
 const rows=films35.map(([key,title,credit,speaker,points])=>{
  if(only&&key!==only)return ''
  const all=person==null||land[speaker]===person
  const clips=points.filter(([, ,keys])=>all||keys.split(' ').some(k=>land[k]===person))
  if(!clips.length)return ''
  const link=(s,c='')=>'<a target="_blank" rel="noreferrer" href="'+library[key][1]+c+'">'+s+' ↗</a>'
  return '<div class="clip35">'+link('▶ '+title)+'<small>'+credit+'</small>'+clips.map(([when,s])=>{
   const [m,t]=when.split(':').map(Number)
   return link('<b>'+when+'</b> '+s,'&amp;t='+(m*60+t)+'s')
  }).join('')+'</div>'
 }).join('')
 return rows?'<details class="watch35"><summary>'+ (person==null?'Watch five family videos':'Watch on YouTube') +'</summary>'+rows+'</details>':''
}

const farm36={id:48,title:'Stony Creek Horse Farm',file:'photos/research/stony-creek.png',source:'paddock36',caption:'A view over the fence in North Salem, New York. This photograph appeared in the Connecticut Hunter & Jumper Association’s 2010 Medal Finals program, four years before Lisa bought the farm.',when:'North Salem · 2010',also:[],wide:'wide',key:album.length}
album.push(farm36)
const portraitMaggie36={id:burke.maggie,title:'Margaret “Maggie” Mahoney Burke',file:'photos/research/maggie-burke.jpg',source:'maggie36',caption:'Maggie taught in Worcester and Holden. Her family shared this portrait with her memorial at Miles Funeral Home.',when:'1951–2015',also:[],key:album.length}
album.push(portraitMaggie36)
portraits[burke.maggie]=portraitMaggie36

for(const [id,file,title,caption,when,source,frame] of [
 [siblings39.maureen,'maureen-clancy','Maureen O’Grady Clancy','Maureen, daughter of John O’Grady Jr. and Terese O’Rourke, pictured in her family’s memorial.','Garden City','clancy39',[181,240,360,360,640]],
 [siblings39.cummin,'cummin-clancy','Cummin Clancy','Team Ireland’s portrait shows Cummin in his Villanova singlet. He represented Ireland in the discus at the 1948 London Games.','Villanova','olympic39',[175,95,182,400,400]]
]){
 const a={id,title,file:'photos/research/'+file+'.png',source,caption,when,also:[],key:album.length}
 album.push(a);portrait20(id,a,...frame)
}

for(const [id,file,title,caption,when,source,also,frame] of [
 [siblings39.c0,'maura-clancy','Maura T. Clancy','The Insurance Federation of New York published this portrait with Maura’s biography.','New York','maura42',[],[79,83,150,158,235]],
 [siblings39.c1,'sean-paddy','Paddy and Sean Clancy','Sean visits his uncle Paddy in Oughterard, the Galway town where Sean’s father Cummin grew up. Sister Phyl Clancy published the photograph on page 59.','Oughterard · 1996','clan42',[],[463,129,229,543,485]],
 [siblings39.maureen,'clancy-couple','Maureen and Cummin Clancy','Maureen O’Grady and Cummin Clancy in New York, pictured together on page 58 of Meet the Clancys.','New York','couple42',[siblings39.cummin]],
 [siblings39.cummin,'garden-city-clancys','The Garden City Clancys','The 1997 family history identifies the group as the Clancy family of Garden City on Long Island. The original caption gives no individual names.','Garden City','family42',[]]
]){
 const a={id,title,file:'photos/research/'+file+'.png',source,caption,when,also,key:album.length}
 album.push(a)
 if(frame)portrait20(id,a,...frame)
}

// The three senior portraits are individual cells from the school's labeled pages.
const schoolPortraits49=[
 [41,'hannah','Hannah Hennessy',2008,'the-community-school-2008','Printed page 133, top left.'],
 [42,'kelly','Kelly Hennessy',2011,'the-community-school-2011','Printed page 72, top right.'],
 [43,'erin','Erin Hennessy',2014,'2014','Scan 67, second row, third from the left.']
]
for(const [id,slug,title,y,yearbook,loc] of schoolPortraits49){
 const source='svcs'+y,when='Class of '+y
 library[source]=['Sun Valley Community School · '+y+' yearbook','https://www.flipsnack.com/9FCAA5AD75E/'+yearbook+'/full-view.html']
 const a={id,file:'photos/research/'+slug+'-'+y+'.jpg',title,when,caption:title+' in the senior class at Sun Valley Community School, Idaho. '+loc,source,key:album.length,also:[]}
 portraits[id]=a;album.push(a);foxPhotos.push(a)
}

// Portraits from published memorials and Folger Theatre.
library.folger49=['Folger Theatre · Romeo and Juliet, 2024','https://www.folger.edu/whats-on/romeo-and-juliet/']
for(const [id,file,title,when,caption,source] of [
 [brownFamily.savino,"savino","Savino John Uberuaga","Boise High · 1930s","Savino in his football helmet. The Basque Museum in Boise supplied this photograph for a history of Idaho’s Basque community.","savinoFootball"],
 [brownFamily.lisa,"lisa-barini","Lisa Barini-García","Idaho State Bar · 2018","Portrait published in the memorial for Lisa, mother of Savina and Julen, in The Advocate.","bariniMemorial"],
 [373,'jack-brown','John “Jack” Brown','Wood River Weekly · 2023','Jack’s portrait accompanied his obituary on page 7 of the December 13 issue. The date of the photograph is unknown.','brown'],
 [391,'savina','Savina Barini-Brown','Folger Theatre · 2024','Credited as Savina Barini, assistant director of Romeo and Juliet. Savina’s brother Julen worked on the same production.','folger49'],
 [392,'julen','Julen Barini-Brown','Folger Theatre · 2024','Julen made his Folger debut as assistant to the director of Romeo and Juliet. The program also lists his work on Cats at The Spot.','folger49']
]){
 const a={id,file:'photos/research/'+file+'.jpg',title,when,caption,source,key:album.length,also:[]}
 portraits[id]=a;album.push(a);foxPhotos.push(a)
}

const georgetownPortrait={
 id:0,key:album.length,file:'photos/research/john-hennessy-jr-1949.jpg',
 title:'John Francis Hennessy Jr.',when:'Georgetown University · Class of 1949',
 caption:'John’s senior portrait appears at right in the middle row of the B.S. seniors on printed page 59, scan 63. Georgetown lists him as John Hennessy, Jr.',
 source:'georgetown49',also:[]
}
album.push(georgetownPortrait)
portraits[0]=georgetownPortrait


// Keep the original album keys stable when adding a new tree portrait.
const yearbookPhotos=new Set(album.filter(a=>[
 'georgetown49','paulSchool26','paulTeam26','mikeSenior35','captain35','basketball35',
 'football35','svcs2008','svcs2011','svcs2014'
].includes(a.source)))
const priorGroups=categories['Group photographs']
categories.Yearbooks=a=>yearbookPhotos.has(a)
categories['Group photographs']=a=>a.yearbookGroup||priorGroups(a)

for(const [id,slug,title,when,caption,source,kind,also=[]] of [
 [92,'charlotte-mcdonnell-1943','Charlotte McDonnell','Manhattanville · 1943','Charlotte’s senior portrait. Her yearbook lists English as her major, history as her minor and the Glee Club among her activities.','tower43','portrait'],
 [15,'barbara-mcdonnell-1953','Barbara Anne McDonnell','Manhattanville · 1953','Barbara’s senior portrait appeared in Tower the year she married John Francis Hennessy Jr. Her entry names the Convent of the Sacred Heart in Noroton, Connecticut, as her school.','tower53','portrait'],
 [134,'margaret-mcdonnell-1955','Margaret Mary McDonnell','Manhattanville · 1955','Margie’s senior portrait, two years after her sister Barbara’s. Her classmates singled out her play on the varsity tennis team.','tower55','portrait'],
 [92,'charlotte-tower-1942','Making the yearbook','Manhattanville · 1942','Charlotte McDonnell sits at the far left in the front row of the Tower board photograph. She was one of three business managers.','towerBoard42','group'],
 [15,'barbara-forum-1950','The Freshman Forum officers','Manhattanville · 1950','The caption names Barbara McDonnell, Claire Duchaine, Phyllis Duffy and Sue Purcell. Sue was the president.','towerForum50','group'],
 [15,'barbara-notices-1952','Posting the club notices','Manhattanville · 1952','Barbara McDonnell stands between C. Price and J. Kammerer as the three arrange the week’s club notices. The yearbook even gives the time, Tuesday at 7:15.','towerNotices52','group'],
 [134,'margaret-chairs-1952','Freshmen on chair duty','Manhattanville · 1952','The yearbook catches four students carrying chairs. The caption names J. Rote, M. McDonnell, N. McCarthy and A. Skakel. The class index lists Margaret McDonnell.','towerChairs52','group'],
 [15,'barbara-council-1953','The Senior Class Council','Manhattanville · 1953','Barbara McDonnell is seated second from the left, between F. Murphy and J. Fox. The council’s account recalls the class arriving in the fall of 1949.','towerCouncil53','group'],
 [35,'david-hennessy-1985','David and a Dalmatian','Middlebury · 1985','David Hennessy’s senior picture shows him playing with a Dalmatian. The caption gives his field of study as history.','middSenior85','individual'],
 [35,'middlebury-lacrosse-1985','David Hennessy and Rod Fox','Middlebury lacrosse · 1985','In the middle row, count from the left. Rod Fox is second and David Hennessy is sixth, beside fellow captain Doug Price. The team finished 9–4 and won the ECAC tournament.','middTeam85','group',[380]]
]){
 const a={id,file:'photos/research/'+slug+'.jpg',title,when,caption,source,also,key:album.length,yearbookGroup:kind==='group'}
 album.push(a)
 yearbookPhotos.add(a)
 if(kind==='portrait')portraits[id]=a
 if(also.includes(380))foxPhotos.push(a)
}

// The class indexes and the named Freshman Forum photograph identify B. McDonnell.
const barbaraSchool=[]
for(const [year,scan,slug,title,note] of [
 [1950,134,'lacrosse','Freshman lacrosse','Barbara is the kneeling player on the left, facing T. Cadden. The yearbook lists the two of them before their nine standing teammates.'],
 [1950,134,'basketball','Freshman basketball','Look at the far right of the front row. The caption lists B. McDonnell just after T. Cadden, her teammate in the lacrosse photograph on the same page.'],
 [1950,134,'field-hockey','Freshman field hockey','Two players cross sticks in front of the team. The caption ends with E. Buckley and B. McDonnell. It does not give a separate order for the two players in front.'],
 [1951,127,'field-hockey','A second season of field hockey','Barbara stands third from the left in the second row, between K. Dunne and D. MacLellan. The captain, J. Larkin, sits in front.'],
 [1950,132,'freshman-class','On the steps with her classmates','Barbara is fourth from the left in the front row, between A. Leddy and J. Maloney. The students had arrived at Manhattanville the previous fall.'],
 [1950,132,'freshman-council','Freshman Class Council','Barbara sits at the right end of the front row. The first name in the row is E. Trotter, who would sit beside her in the next year’s council picture.'],
 [1950,183,'finances','Helping pay for the yearbook','The editors of Tower pictured their freshman financial committee together. They listed Barbara last, after A. Fitzgerald.'],
 [1951,123,'sophomore-council','Sophomore Class Council','Barbara sits at the far left, followed by E. Trotter and P. Duffy. The council gathered around a sofa for this photograph.'],
 [1951,126,'sophomore-class','The class of 1953 as sophomores','Barbara is third from the left in the second row of the lower photograph on this page. The caption puts her between E. McMahon and A. M. Leddy.'],
 [1951,138,'children-of-mary','Children of Mary in the garden','Barbara is on the far right in the front row, beside M. Saito. The students gathered outside beneath a statue of Mary.'],
 [1951,140,'catholic-action','Catholic Action Council','The council caption places Barbara fifth in the back row, between M. K. Donovan and A. Hessel.'],
 [1952,120,'junior-class','The last year on the old campus','Barbara is fourth in the second row, between J. Neri and A. Leddy. The junior class wrote about saying goodbye to their old campus.'],
 [1952,120,'junior-council','Junior Class Council','The front row of the council photograph lists Barbara fourth, between P. Duffy and J. Slattery.'],
 [1952,133,'children-of-mary','At the statue of Mary','The yearbook lists Barbara with the Children of Mary council again, between T. Ugaya and J. Slattery.'],
 [1952,136,'welfare','Student Welfare representatives','Barbara sits at the right end of the front row, beside the chair, J. O’Brien. The following year Barbara headed Welfare herself.'],
 [1953,127,'children-of-mary','Children of Mary Council','In her senior year Barbara sits at the far left of the council photograph. K. Dunne and J. Slattery sit next to her.']
]){
 const source='tower'+year+'scan'+scan
 library[source]=['Manhattanville College · Tower, '+year+' (scan '+scan+')','https://archive.org/download/mvilleyearbook'+year+'/mvilleyearbook'+year+'.pdf#page='+scan]
 const a={id:15,file:'photos/research/barbara-'+slug+'-'+year+'.jpg',title,when:'Manhattanville · '+year,caption:note,source,also:[],key:album.length,yearbookGroup:true}
 album.push(a)
 yearbookPhotos.add(a)
 barbaraSchool.push(a)
}

// Keep the two uncaptioned Holy Cross pages with Penney’s related photographs.
for(const [id,file,title,when,caption,source,kind] of [
 [46,'janis-board','Janis Hennessy','New Canaan, Connecticut','Janis Ryan Hennessy in the leadership directory of the New Canaan Board of Realtors.','janisBoard'],
 [51,'eleanor-child-37','Eleanor McGuire · No. 37','North Quincy · published in 1948','The right-hand key in The Manet reads “37. Eleanor McGuire.” Eleanor stands in a light dress just below number 31 at the far right of the collage. The snapshot is undated.','nqChild'],
 [51,'eleanor-mcguire-1948','Eleanor Louise McGuire','North Quincy High · 1948','Eleanor’s senior portrait appears on the left in the fourth row. She sang in the chorus and belonged to the riding and tennis clubs.','nqSenior'],
 [64,'penney-ryan-1977','Penney Ellen Ryan','Holy Cross · 1977','Second from the left in the bottom row on page 155 of Purple Patcher. The senior directory lists Penney as a French major from Quincy.','hcPenney','portrait'],
 [64,'holy-cross-cheer','Holy Cross cheerleaders','Holy Cross · 1977','Penney’s senior entry lists cheerleading. The yearbook leaves the individual photographs on this page unlabeled.','hcCheer','context'],
 [64,'holy-cross-key','Purple Key','Holy Cross · 1977','Penney chaired Purple Key. The yearbook shows the group without a key to individual faces.','hcKey','context'],
 [157,'terry-nursing-1947','Theresa in home nursing class','Wilmington High · 1947','Terry Ryan stands at the far left in the back row, a year before graduation.','whNurse','group'],
 [157,'theresa-ryan-1948','Theresa Ryan','Wilmington High · 1948','Terry’s senior portrait. Her entry lists scrapbooking as a hobby and getting up in the morning as her pet peeve.','whRyan'],
 [157,'terry-cheer-1948','The Wilmington cheerleaders','Wilmington High · 1948','Theresa is second from the right in the second row. She cheered in both her junior and senior years.','whCheer','group'],
 [157,'terry-council-1948','Student council secretary','Wilmington High · 1948','Theresa sits second from the left in the front row beside the council’s vice president.','whCouncil','group'],
 [157,'terry-oracle-1948','The Oracle staff','Wilmington High · 1948','Theresa is at the right end of the second row in the yearbook staff photograph.','whStaff','group'],
 [157,'terry-camera-1948','Camera club','Wilmington High · 1948','Look for Theresa between B. Blaisdell and M. Wicks in the front row.','whCamera','group'],
 [515,'norma-ditullio-1944','Norma Ann DiTullio','Quincy High · 1944','The yearbook’s advertising manager appears as Norma Ann Di Tullio, on the right in the sixth row.','qhNorma','portrait'],
 [520,'susan-gacicia-1969','Susan A. Gacicia','Quincy High · 1969','Susan’s senior portrait on page 49. The yearbook lists her as French Club treasurer and co-head cheerleader.','qhSusan','portrait'],
 [520,'susan-cheer','The Quincy cheerleaders','Quincy High · 1969','The caption places Susan in the front row just to the right of the mascot. She shared leadership of the squad with L. Quintiliani.','qhCheer','group'],
 [65,'peter-gacicia-1972','Peter P. Gacicia III','Quincy High · 1972','Peter’s senior portrait at lower right. His yearbook entry lists football, wrestling and tennis.','qhPeter','portrait'],
 [65,'peter-boys-state','Boys State delegates','Quincy High · 1972','From left, Robert Trubiano, Ed Panasci and Peter Gacicia on the senior awards page.','qhState','group'],
 [65,'peter-stage','Page and Stage','Quincy High · 1972','Peter appears in the second row between Susan Koplan and Ann Donahue.','qhStage','group'],
 [65,'peter-football','Quincy football','Quincy High · 1972','The team caption places Peter between Steve Laneau and Rich Walter in the second row.','qhFootball','group'],
 [522,'alan-gacicia-1976','Alan Gacicia','Quincy High · 1976','Alan’s senior portrait in the middle of the bottom row. He played soccer for three years.','qhAlan','portrait'],
 [522,'alan-soccer','Quincy soccer','Quincy High · 1976','Alan is second from the right in the front row, beside Joe McCarthy.','qhSoccer','group'],
 [70,'lily-2011','Lily’s first season','Trinity College · 2011–12','Lily Gacicia’s first-year portrait from the women’s ice hockey roster in Hartford, Connecticut.','trinity'],
 [70,'lily-2012','Lily’s sophomore season','Trinity College · 2012–13','Lily played in every game of her second season with the Bantams.','trinity'],
 [70,'lily-championship','The championship plaque','Trinity College · March 8, 2015','Lily and her fellow captains celebrate the first NESCAC championship in Trinity women’s hockey history. Lily helped set up the first goal against Middlebury.','lilyFinal','group']
]){
 const a={id,key:album.length,file:'photos/research/'+file+'.jpg',title,when,caption,source,also:[],yearbookGroup:kind==='group'||kind==='context',contextOnly:kind==='context'}
 album.push(a)
 if(library[source][1].includes('#page='))yearbookPhotos.add(a)
 if(kind==='portrait'&&!portraits[id])portraits[id]=a
}

// Document images accompany the subjects without counting as portraits or face tags.
for(const [id,also,file,title,when,caption,source] of [
 [488,[2,5],'bronx','Frank’s Bronx birth return','September 10, 1907','The likely birth record for Francis. Look for Nora McCarthy in the right column. The clerk indexed the surname as Hennessey.','fxBronx'],
 [queens210.martin,[489,490,491],'queens','Four names on Menahan Street','Ridgewood · 1940','Lines 58–61 show Maureen’s family. Francis Martin Hennessey worked in the gas and oil business. The lower left panel gives the family’s residence in 1935. Open the source to see the entire page.','fxQueens'],
 [2,[5,488,1],'signatures','John and Norah sign the register','Manhattan · April 22, 1901','The reverse of their marriage certificate carries the signatures of the couple and both witnesses.','fxMarriage'],
 [531,[],'historian','The battery historians','230th Field Artillery Battalion','The staff credits in On the Way name Francis X. Hennessy as the historian for Able Battery.','fxWar']
])album.push({id,also,file:'photos/research/fx-'+file+'.jpg',title,when,caption,source,key:album.length,contextOnly:true})

// Household extracts are records, not face tags.
for(const [id,also,file,title,when,caption,source] of [
 [533,[48,534,535,538,539,540,541],'cynthia','Cynthia’s childhood in Worcester','1940 · Sheet 4B','The Thoreen family appears on lines 44–48. Cynthia is the first daughter listed.','thoreen40'],
 [533,[48,534,535,538,539,540,541,542],'c50','Four Thoreen sisters','1950 · Sheet 21','Lines 23–28 show the family ten years later. The full sheet also gives Cynthia’s and Patricia’s occupations.','thoreen50'],
 [532,[48,534,535,536,537,543,544,545,546,547],'robert','Robert Sr. and his siblings','1940 · Sheet 6B','Look for Robert on line 58 of the original schedule, between his brothers Lee and Philip.','burke40']
])album.push({id,also,file:'photos/research/worcester-'+file+'.jpg',title,when,caption,source,key:album.length,contextOnly:true})

const grantPhoto57={id:land.linda,also:[land.philip,land.norma,land.stefano,land.delfina,land.anne,land.mingo,land.laura,land.lauren,land.lauraE,47,land.steph,land.philMc],file:'photos/research/grant-8-31.jpg',key:album.length,contextOnly:true,title:'Linda at age two',when:'1950 · Grant Avenue, San Francisco',caption:'Three neighboring households on sheet 30. Lauren Serratto appears on line 16, the girls’ grandparents on lines 18 and 19, and Linda J. Landucci on line 24. Open the original to read the occupations on the right.',source:'grant57'}
album.push(grantPhoto57)
const landFilter57=categories.Landucci
categories.Landucci=a=>a===grantPhoto57||landFilter57(a)

const festival58={id:brownFamily.matt,also:[brownFamily.pair1,brownFamily.grand6,brownFamily.grand7],file:'photos/research/festival58.png',title:'The Idaho Shakespeare Festival program',when:'Boise · 2020 season',caption:'Matthew Brown and Marla Henken appear together in the annual giving list. The second excerpt comes from the advisory board roster. The program pages are 86 and 18 in the PDF.',contextOnly:true,source:'stage58',key:album.length}
album.push(festival58)

// Only people depicted are tagged. Family links are indexed separately below.
const brownAlbum59={}
for(const [key,id,slug,title,when,caption,source,related] of [
 ['waverly',394,'waverly-brown-2002','Waverly Brown at the Kindercup','Dollar Mountain · March 2002','Waverly wears bib 6 at the start of the four-and-under race. Photograph by Willy Cook, Idaho Mountain Express, March 6, 2002. Identified by the newspaper and confirmed by the family.','start58',[378,393]],
 ['marla',386,'marla-henken-1988','Marla Henken at Middlebury','The Kaleidoscope · 1988','The photography editor’s own senior picture. Her name appears at the lower right of the photograph on printed page 167.','marla59',[379,395,396,550,551,554,555]],
 ['deborah',554,'deborah-henken','Dr. Deborah B. Henken','NIH · Staff portrait','Marla’s sister Deborah in her official portrait for the Eunice Kennedy Shriver National Institute of Child Health and Human Development.','deb59',[386,550,551,555]],
 ['fair',554,'deborah-henken-2019','Deborah Henken and Linda Kiefer','NIH · 2019','Linda Kiefer, left, and Deborah Henken, right, at Safety, Health and Wellness Day. Courtesy of Deborah Henken, NICHD. Published in The NIH Catalyst, page 6.','wellness59',[]]
]){
 const a={id,key:album.length,file:'photos/research/'+slug+'.jpg',title,when,caption,source,related,also:[]}
 brownAlbum59[key]=a
 album.push(a);foxPhotos.push(a)
}
yearbookPhotos.add(brownAlbum59.marla)
portrait20(394,brownAlbum59.waverly,74,103,96,200,290)
portrait20(386,brownAlbum59.marla,609,369,476,893,761)
portraits[554]=brownAlbum59.deborah

{
 const a={...{"id":378,"file":"photos/research/tim-brown-1982.jpg","title":"Tim Brown’s senior portrait","when":"The Community School · Sun Valley · 1982","caption":"Middle left on printed page 20, beneath Tiffany Wright. The yearbook names Tim Brown beneath the photograph. The family confirmed the identification.","source":"sunvalley1982","also":[]},key:album.length}
 album.push(a);foxPhotos.push(a);yearbookPhotos.add(a)
 portrait20(378,a,123,97,172,264,214)
}
{
 const a={...{"id":49,"file":"photos/research/jackie-brown-1983.jpg","title":"Jackie Brown’s senior portrait","when":"The Community School · Sun Valley · 1983","caption":"Top right on printed page 21, beside Brandon Lever. The yearbook names Jackie Brown beneath the photograph. The family confirmed the identification.","source":"sunvalley1983","also":[]},key:album.length}
 album.push(a);foxPhotos.push(a);yearbookPhotos.add(a)
 portraits[49]=a
}

{
 const a={id:brownFamily.steven,key:album.length,file:'photos/research/steven-brown-1983.jpg',title:'Steve Brown with the soccer team',when:'The Community School · Sun Valley · 1983',caption:'Steven stands at the far right in sunglasses. The caption lists him last in the standing row as Steve Brown. The family confirmed his identification. Printed page 54.',source:'soccer1983',also:[],yearbookGroup:true}
 album.push(a);foxPhotos.push(a);yearbookPhotos.add(a)
 portrait20(a.id,a,716,83,92,796,442)
}

const sandyAlbum62=(()=>{
 const u=uber62
 const out={}
 function item(key,title,when,caption,source,ids,related=[],contextOnly=false){
  const a={id:ids[0],also:ids.slice(1),key:album.length,title,when,caption,source,file:'photos/research/'+key+'.jpg',related,contextOnly}
  album.push(a);foxPhotos.push(a);out[key]=a
  return a
 }
 const kids=people[u.s].children
 item('sandy-meridian','Sandra on line 15','Meridian · 1950','Read down the name column for Savino, Jeanne, Sandra and Michael. Sandra’s age appears to the right of the word “daughter.” The original schedule also has a second entry for her in the sample questions at the bottom of the sheet.','meridian62',[u.s,u.v,u.m,u.mike],[],true)
 item('sandy-wedding','Sandy and Jack’s wedding notice','Ketchum · December 1958','The first column of the December 7 Times-News gives the names of the wedding party, describes the reception at Trail Creek Cabin and traces Sandy’s school years. Follow the source to page 20 for the full account.','wedding62',[u.s,u.j,u.renee,u.v,u.m],kids,true)
 item('savino-service','Grandchildren at St. John’s Cathedral','Boise · August 25, 1984','Sandy’s six children appear in the two columns of pallbearers above Jeffrey Uberuaga. The family service card is preserved by the Basque Museum in Boise.','card62',[u.v,u.s,...kids],[],true)
 const wedding=item('juan-juana','Juan and Juana’s wedding','Boise · 1910','The Basques in USA directory identifies this as Juan Uberuaga’s wedding photograph. The accompanying entry and the FamilySearch marriage listing name the bride as Juana Arriola. They were Sandy’s paternal grandparents.','roots62',[u.juan,u.juana],[u.s,...u.siblings])
 portrait20(u.juan,wedding,86,82,72,211,217)
 portrait20(u.juana,wedding,145,51,68,211,217)
 const pair=item('uberuaga-weddings','Two weddings in Jay’s scrapbook','Boise · Book 28','Philip Uberuaga and Marie Belaustegui are on the left. On the right are Pedro Cengotita and Petra Uberuaga. The two brides appear beside their husbands in the top row of Book 28 at the Basque Museum.','weddings62',[u.phil,u.wife,u.pete,u.petra],[u.s,u.v,u.jay,u.teresa,u.fran])
 portrait20(u.phil,pair,118,112,92,889,553)
 portrait20(u.wife,pair,259,112,98,889,553)
 portrait20(u.pete,pair,620,124,148,889,553)
 portrait20(u.petra,pair,749,163,142,889,553)
 item('uberuaga-home','The family on Grove Street','Boise · Book 38','Jay’s scrapbook shows the home of Juan and Juana at upper left. Her notes identify the seven siblings in the two photographs at upper right. Savino stands between Joe and Domingo in the first photograph. Courtesy of the Basque Museum, Boise.','home62',u.siblings,[u.s,u.juan,u.juana,u.mike,u.rich,u.renee])
 const joe=item('joe-uberuaga','Joseph Manuel Uberuaga','Boise and Mexico City','Sandy’s uncle Joe. His memorial appeared in the Idaho Statesman in 2016 and was reproduced by Euskal Kultura.','joe62',[u.joe],[u.s,u.v])
 portrait20(u.joe,joe,298,176,224,600,400)
 return out
})()

// The firm calls John Jr. “John Hennessy II” in the original captions.
for(const [id,slug,title,caption,source] of [
 [1,'John-Francis-Hennessy-Sr','John Francis Hennessy Sr.','This painted portrait shows the co-founder of Syska & Hennessy. The firm printed it on the same page as a photograph of his son John with Governor Hugh Carey.','syska36'],
 [0,'John-Hennessy-Jr-Governor-Carey','John Jr. with Governor Hugh Carey','Governor Hugh Carey and John Hennessy Jr. stand beside two decorated cakes. The firm identifies John as John Hennessy II in the original caption.','syska36'],
 [0,'John-Hennessy-Jr-speaking','John Jr. at the microphone','John addresses a gathering from a stair landing. The firm published this color photograph in its 90th anniversary issue, without a date for the event.','syska38']
]){
 const a={id,key:album.length,file:'photos/research/'+slug+'.jpg',title,caption,source,when:'Syska Hennessy archives',also:[]}
 album.push(a)
 foxPhotos.push(a)
 if(id===1)portrait20(1,a,203,127,221,395,520)
}

const license66={id:491,also:[kennedy66],key:album.length,file:'photos/research/kennedy-queens.jpg',title:'Maureen and Eugene’s license',when:'Queens · December 28, 1960',source:'bride66',contextOnly:true,caption:'The two handwritten entries share number 10911. Maureen appears in the upper extract from scan 238 and Eugene in the lower one from scan 277. Both pages are linked under Sources. Images from Reclaim The Records.'}
album.push(license66)
foxPhotos.push(license66)
const twoJames67={id:491,also:[489,490,529,530,531,bronx67],key:album.length,file:'photos/research/two-james.jpg',pdf:'photos/research/two-james.pdf',title:'Two boys named James',when:'Queens and the Bronx · 1940–1950',source:'bronx40',contextOnly:true,caption:'Maureen’s brother appears in the first extract. Caroline’s son appears in the next two. Open the PDF to follow the links to all three National Archives sheets.'}
album.push(twoJames67)
foxPhotos.push(twoJames67)
const records68={}
for(const [key,id,also,title,when,source,caption] of [
 ['birth68',8,[9,12,1],'Dorothy’s birth certificate','Manhattan · June 1902','birth68','Dorothy’s entry is dated June 13. The PDF includes the two marriage index entries and the 1940 household.'],
 ['wedding68',8,[1],'Dorothy and John’s license','Manhattan · April 1927','bride68','The third groom in the lower extract and the bride above share number 10407. Both original pages are linked in the PDF.'],
 ['home68',8,[1,0,147],'The family on Livingston Avenue','The Bronx · April 1940','d40','John, Dorothy and their sons appear on lines 71–74. The C-4 in Dorothy’s row records four years of college.'],
 ['gordon68',491,[dorothy68.g],'Maureen and Francis’s license','Queens · July 1958','gBride68','Maureen appears fifth in the upper extract. Francis appears beside license 5841 below. Open the PDF for both original pages.']
]){
 const a={id,also,key:album.length,file:'photos/research/'+key+'.jpg',pdf:'photos/research/'+(id===8?'dorothy68':'gordon68')+'.pdf',title,when,source,caption,contextOnly:true}
 records68[key]=a;album.push(a);foxPhotos.push(a)
}
const peterAlbum69={}
for(const [file,title,when,caption,source,kind] of [
 ['dekes','Delta Kappa Epsilon','Kenyon College · 1981','Look at the second column of the caption. Peter Hennessy is the last name in the third row, just before “4th Row.” Reveille, page 47.','dke69','group'],
 ['dtz','Peter at DTZ','Commercial Observer · February 2015','Emily Assiran photographed Peter for Commercial Observer’s interview about the future of DTZ.','dtz69','portrait'],
 ['savills','Peter joins Savills','The Real Deal · December 2019','The Real Deal published this portrait of Peter as vice chairman of Savills in its review of New York brokerage moves. See page 6.','savills69','portrait'],
 ['team','Kenyon men’s soccer team','Kenyon College · 1980 yearbook','Kenyon lists Peter as a letterwinner from 1979 through 1981. The team photograph on page 187 of Reveille has no individual names.','team69','context'],
 ['leaders','The 1981 soccer season','Kenyon College · 1982 yearbook','The account on page 73 names Peter and Tim Truitt as senior leaders. The four photographs have no individual captions.','lead69','context']
]){
 const a={key:album.length,id:34,also:[],file:'photos/research/peter-'+file+'.jpg',title,when,caption,source,contextOnly:kind==='context',yearbookGroup:kind==='group'||file==='team'}
 if(kind!=='portrait')yearbookPhotos.add(a)
 album.push(a);foxPhotos.push(a);peterAlbum69[file]=a
}
const previousPortrait69=categories.Portraits
categories.Portraits=a=>a===peterAlbum69.dtz||a===peterAlbum69.savills||previousPortrait69(a)
const lisaCollege={}
for(const [file,title,when,caption,source] of [
 ['burke-1974','Lisa Burke’s senior portrait','Colby-Sawyer · 1974','The caption names Lisa Burke, and the directory gives her hometown as West Dennis, Massachusetts. Open the PDF to see the original caption.','lisa74'],
 ['burpee-1973','Burpee Hall · Likely group photo','Colby-Sawyer · 1973','The caption lists L. Burke second and K. Roberts near the end. Lisa later named Kathryn Roberts McMullen as her freshman roommate. Lisa’s position in this group is unconfirmed.','lisa73'],
 ['hockey-1972','Field hockey · Team roster','Colby-Sawyer · Fall 1972','The roster lists L. Burke fourth. It gives no first name, and the photograph does not identify individual players.','lisa73']
]){
 const group=source==='lisa73'
 const a={id:48,also:[],key:album.length,file:'photos/research/lisa-'+file+'.jpg',pdf:'photos/research/lisa-colby-sawyer.pdf',title,when,source,caption:caption+' Cleveland Colby Colgate Archives, Colby-Sawyer College.',contextOnly:group,yearbookGroup:group}
 if(!group){a.windowStyle='width:195%;height:195%;left:-49%;top:-3%';portraits[48]=a}
 lisaCollege[file.split('-')[0]]=a
 yearbookPhotos.add(a);album.push(a);foxPhotos.push(a)
}
const kevinCollege74={id:33,also:[],key:album.length,file:'photos/research/kevin-hobart-1980.jpg',pdf:'photos/research/kevin-hobart.pdf',title:'Kevin P. Hennessy at Hobart',when:'Echo & Pine · 1980',caption:'The caption beneath Kevin’s senior portrait on page 112 gives his middle initial. The PDF pairs this photograph with four Hobart directory entries for Kevin of New Canaan. Warren Hunting Smith Library, Hobart and William Smith Colleges.',source:'kevinH80'}
album.push(kevinCollege74)
yearbookPhotos.add(kevinCollege74)
const priorPortrait74=categories.Portraits
categories.Portraits=a=>a===kevinCollege74||priorPortrait74(a)
const kevinSectionals74={id:33,also:[],key:album.length,file:'photos/research/kevin-sectionals-2002.jpg',title:'Walnut Creek wins the Northern California sectionals',when:'Pleasanton · June 2002',caption:'The Mixed 6.0 team celebrates qualifying for nationals. The report names Kevin and his doubles partner Carla Tinonga, but the photograph has no individual labels. The Court Reporter, July 2002, page 5.',source:'kevinSectionals',contextOnly:true}
album.push(kevinSectionals74)
const priorGroups74=categories['Group photographs']
categories['Group photographs']=a=>a===kevinSectionals74||priorGroups74(a)
const johnAlbum75={}
for(const [slug,title,when,caption,source,kind] of [
 ['portrait','John’s senior portrait','Kenyon College · 1977','John outdoors in Gambier, Ohio. His name appears beside the portrait on page 114. The senior index on page 200 also points to his golf and Alpha Delta Phi photographs.','kenyon77','portrait'],
 ['swing','John takes a shot','Kenyon golf · 1977','The middle-left photograph on page 64 names John Hennessy. Kenyon lists him as captain of the men’s golf team that year.','kenyon77','sport'],
 ['putt','On the putting green','Kenyon golf · 1977','John leans over his putter in the lower-right photograph on page 64. Open the album to see both golf photographs on the original page.','kenyon77','sport'],
 ['adp74','Snow on the steps','Alpha Delta Phi · 1974','The caption for the large photograph on page 61 lists John Hennessey among the men on the stairs, between Bob Gibson and George Harbison. The small inset has a separate caption.','kenyon74','group'],
 ['adp75','Back at the fraternity house','Alpha Delta Phi · 1975','The caption on page 66 gives separate lists for the stairs and the front row. John is sixth in the list for the stairs.','kenyon75','group'],
 ['adp76','The year the names went missing','Alpha Delta Phi · 1976','The yearbook editors apologized for losing the names below this group photograph on page 156. Family confirmed John is in the picture. His position is still unknown.','kenyon76','group'],
 ['adp77','Number 20 in the front row','Alpha Delta Phi · 1977','John is fourth from the left in front, wearing a light cap. The key on page 78 gives number 20 as John Hennessey. The index on page 200 lists the same page under J. F. Hennessy.','kenyon77','group'],
 ['acec-photo','John at the lectern','ACEC New York · 34th Engineering Excellence Awards','Engineering Inc. published this photograph in its Winter 2021 tribute on page 28. John was the first chair of the statewide organization.','acec','event'],
 ['oregon-photo','Presenting an award in Montréal','ACEC fall conference · 2008','John stands in the center with Alison Davis and Ken Wightman as he presents a National PAC Award. The Oregon chapter published the photograph on page 2 of its fall newsletter.','acecOregon08','event']
]){
 const a={key:album.length,id:31,also:[],title,when,caption,source,file:'photos/research/john-iii-'+slug+'.jpg',pdf:'photos/research/john-iii-album.pdf',yearbookGroup:kind==='group'}
 if(kind!=='event')yearbookPhotos.add(a)
 album.push(a)
 johnAlbum75[slug]=a
}
const priorPortrait75=categories.Portraits,priorGroups75=categories['Group photographs']
categories.Portraits=a=>a===johnAlbum75.portrait||priorPortrait75(a)
categories['Group photographs']=a=>a===johnAlbum75['oregon-photo']||priorGroups75(a)
const jimAlbum76='photos/research/jim-exchange-club.pdf'
portraits[30].pdf=jimAlbum76
const jimGroups76=[
 ['2019','An evening with the Exchange Club','June 2019','Jim stands at the far right in glasses and a dark tie. His family identified him in this photograph from the Exchange Club of New Canaan gallery. The original filename gives June 18, 2019.','club2019'],
 ['2026','Jim in the back row','Exchange Club of New Canaan · 2026–27','Look just left of center, behind the man in the open-collar blue shirt. Jim’s family spotted him peeking out from the back row. The club lists him as director of IT and website management.','club2026']
].map(([slug,title,when,caption,source])=>{
 const a={key:album.length,id:30,also:[],title,when,caption,source,file:'photos/research/jim-exchange-'+slug+'.jpg',pdf:jimAlbum76}
 album.push(a)
 return a
})
const priorGroups76=categories['Group photographs']
categories['Group photographs']=a=>jimGroups76.includes(a)||priorGroups76(a)
const elaineAlbum77={},elainePdf77='photos/research/elaine-album.pdf'
medals24.pdf=elainePdf77
for(const [slug,title,when,caption,source,kind] of [
 ['grad','Elaine M. Landucci at UCLA','Senior portrait · 1982','Elaine is fourth down in the fifth column on page 331. The caption lists her BA in Communication Studies. Open the PDF for the caption and the two Gamma Phi Beta photo keys.','ucla82','portrait'],
 ['chapter80','Number 69 in Gamma Phi Beta','UCLA · 1980','The UCLA yearbook lists Elaine Landucci as number 69 on pages 230–231. Look near the top of the right half, just past the fold. The album includes the original numbered diagram.','ucla80','chapter'],
 ['chapter81','Number 19 in Gamma Phi Beta','UCLA · 1981','On the right half of the picture, Elaine is second from the left in the first standing row. The guide on pages 238–239 identifies her as number 19.','ucla81','chapter'],
 ['forehand','Elaine returns a forehand','The Longest Tennis Rally · 2026','Elaine in a white cap and gray shirt at the fundraiser for the Alzheimer’s Association. Her family confirmed the identification. Dan Kaplan Photography, The Court Reporter, August 2026, page 11.','wcBenefit26','action'],
 ['rally','A Flight B winner','The Longest Tennis Rally · 2026','Elaine is on the left holding her award. She and Scott Judy won Flight B. Family identification, The Court Reporter, August 2026, page 15.','wcBenefit26','group'],
 ['awards','After the last point','The Longest Tennis Rally · 2026','Elaine is second from the left in the white cap and black jacket. Family identification, The Court Reporter, August 2026, page 14.','wcBenefit26','group'],
 ['district','A sweep at districts','Walnut Creek · 2009','The back cover of the September Court Reporter names Elaine Hennessy second from the left in the back row. She is wearing a dark cap.','wcDistrict09','group'],
 ['sectionals','The team at sectionals','Carmel Valley · 2009','Elaine’s family identified her near the center of the group, in a dark cap and a white shirt. Captain Marianne Dundon described the weekend in the October Court Reporter, page 6.','wcCarmel09','group']
]){
 const a={key:album.length,id:47,also:[],title,when,caption,source,file:'photos/research/elaine-'+slug+'.jpg',pdf:elainePdf77,yearbookGroup:kind==='chapter'}
 if(kind==='portrait'||kind==='chapter')yearbookPhotos.add(a)
 album.push(a)
 elaineAlbum77[slug]=a
}
const previousPortrait77=categories.Portraits,previousLand77=categories.Landucci,previousGroups77=categories['Group photographs']
categories.Portraits=a=>a===elaineAlbum77.grad||previousPortrait77(a)
categories.Landucci=a=>a.id===47||previousLand77(a)
categories['Group photographs']=a=>(a.id===47&&a!==elaineAlbum77.grad&&a!==elaineAlbum77.forehand)||previousGroups77(a)
const willAlbum78={},willPdf78='photos/research/will-album.pdf'
for(const [slug,title,when,caption,source] of [
 ['prom','Will before junior prom','New Canaan · 2012','Will Hennessy and Liza Swindell before the New Canaan High School junior prom. Photograph by Savannah Shepard for the CT Insider gallery.','willProm78'],
 ['team','Odyssey of the Mind','New Canaan · 2013','Will is in the back, just left of center. Look for the tall black hat with a red band. His eyes are visible above a teammate’s patterned hat. His family confirmed his position in this CT Insider photo.','willTeam78'],
 ['musical','A fountain of milk','Odyssey of the Mind · 2013','The New Canaan team performs with puppets and a model cathedral. This photograph shows the production. Will has not been identified in this scene.','willTeam78'],
 ['ted','Will Hennessy at TED','Vancouver · April 2024','Ryan Lash photographed Will at TED2024. Harvard Business School and The Harbus used this portrait with his writing in 2025. Photo by Ryan Lash / TED.','willHbs78']
]){
 const a={key:album.length,id:45,also:[],title,when,caption,source,file:'photos/research/will-'+slug+'.jpg',pdf:willPdf78,contextOnly:slug==='musical'}
 album.push(a)
 willAlbum78[slug]=a
}
const prevPortrait78=categories.Portraits,prevGroup78=categories['Group photographs']
categories.Portraits=a=>a===willAlbum78.ted||prevPortrait78(a)
categories['Group photographs']=a=>a===willAlbum78.team||prevGroup78(a)
const davePdf79='photos/research/dave-lacrosse.pdf'
const kath79={id:32,key:album.length,also:[],file:'photos/research/kathleen-stlawrence.png',title:'Kathleen Hennessy at St. Lawrence',when:'The Gridiron · 1979',caption:'Kathleen’s senior portrait, printed page 163. The facing page lists sociology and Tri Delta. St. Lawrence University, New York Heritage.',source:'stl79',pdf:'photos/research/kathleen-stlawrence.pdf'}
album.push(kath79)
yearbookPhotos.add(kath79)
const previousPortrait79=categories.Portraits
categories.Portraits=a=>a===kath79||previousPortrait79(a)
const lacrosse79={}
for(const [y,title,caption,kind] of [
 [1985,'Dave with the ball','The 1985 roster identifies number 8 as David Hennessy, co-captain with Doug Price. The Kaleidoscope, page 175.','action'],
 [1984,'Protecting the stick','Dave is in the foreground in the white number 8 jersey. The roster dated April 10, 1984, lists Dave Hennessy at attack. The Kaleidoscope, page 169.','action'],
 [2002,'Dave and Rod at Vail','Their family confirmed that Dave Hennessy and Rod Fox are both in the Masters team photograph. Middlebury finished third.','both'],
 [2009,'Number 11 at Vail','Dave is third from the left in the kneeling row, wearing number 11 according to the club roster. The Supermasters won the consolation title.','dave'],
 [1982,'The 1982 Middlebury team','The Kaleidoscope, page 126. This team portrait has no individual photo key. Dave’s position is unconfirmed.','team'],
 [1983,'The 1983 Middlebury team','The roster lists Dave Hennessy and Rod Fox. Their positions in this photograph on page 160 of The Kaleidoscope are unconfirmed.','team'],
 [2006,'Supermasters consolation champions','The alumni roster lists Dave and Rod. The photograph has no individual key.','team'],
 [2007,'The Supermasters in Colorado','Middlebury placed sixth. Dave and Rod appear on the roster. Their positions in the picture are unconfirmed.','team'],
 [2008,'A summer at Vail','Dave wore number 11 and Rod wore number 26 on the club roster. Their positions in this group are unconfirmed.','team']
]){
 const college=y<2000
 const a={id:35,key:album.length,title,when:(college?'Middlebury':'Vail')+' · '+y,caption,file:'photos/research/dave-lax-'+y+'.jpg',source:(college?'midd79year':'vail79year')+y,pdf:davePdf79,also:kind==='both'?[380]:[],related:kind!=='both'&&y!==1982&&kind!=='action'?[380]:[],contextOnly:kind==='team',yearbookGroup:kind!=='action'}
 album.push(a)
 if(college)yearbookPhotos.add(a)
 if(a.also.length||a.related.length)foxPhotos.push(a)
 lacrosse79[y]=a
}
const paulPhoto80={id:relative(1014).i,key:album.length,also:[],file:'photos/research/paul-tampa.jpg',pdf:'photos/research/brother-paul.pdf',title:'Brother Paul with the Christian Brothers',when:'Tampa · February 2, 2013',caption:'Paul stands at the far right in the back row, in a light shirt beside Kevin Griffith. The Christian Brothers name all twenty men in the caption on page 5 of the Province Newsletter.',source:'paulTampa'}
album.push(paulPhoto80)
const priorGroups80=categories['Group photographs']
categories['Group photographs']=a=>a===paulPhoto80||priorGroups80(a)
const janisAlbum81=[],janisPdf81='photos/research/janis-album.pdf'
for(const [slug,title,when,caption,source] of [
 ['seated.jpg','Janis Ryan Hennessy','New Canaan · Undated','Jamie Bannon photographed Janis seated at a marble table. This portrait appears on her real estate website.','janisPortrait'],
 ['warm.jpg','The Warm Up Fund','New Canaan · December 2018','Janis stands at right in a dark hat and patterned scarf with Lori Kelly and Carol McDonald. The Realtors donated to the town’s winter heating fund.','janisFund'],
 ['realtors.jpg','At the Carriage Barn','New Canaan · December 3, 2019','Janis is on the left in a gold scarf. Alice Jennings holds her Realtor Citizen of the Year award at the board’s holiday party.','janisAward'],
 ['ravestock.webp','A night at Ravestock','November–December 2025 issue','In photo 1 at the top, Janis is second from the right in black, between Wendy Werneburg and Francine Silberman. Photographs by Andrea Ceraso for Bedford & New Canaan Magazine.','janisMusic'],
 ['arts.png','Art in the Windows','New Canaan · May 2026','From left, Hilary Wittmann, Matthew Heisler, Laura Budd, Janet Forte and Janis Hennessy. Janet and Janis represented the New Canaan Board of Realtors.','janisArt']
]){
 const a={key:album.length,id:46,also:[],title,when,caption,source,file:'photos/research/janis-'+slug,pdf:janisPdf81}
 album.push(a)
 janisAlbum81.push(a)
}
const priorPortraits81=categories.Portraits,priorGroups81=categories['Group photographs']
categories.Portraits=a=>a===janisAlbum81[0]||priorPortraits81(a)
categories['Group photographs']=a=>janisAlbum81.indexOf(a)>0||priorGroups81(a)
const jackieMidd83={id:49,key:album.length,also:[],file:'photos/research/jackie-middlebury-1985.jpg',title:'Jackie Brown at Middlebury',when:'Middlebury College · Spring 1985',caption:'Jacqueline A. Brown of Sun Valley, Idaho. Middlebury included its spring 1985 transfer students in the 1984 edition of New Faces. Jackie is third from the left in the top row on page 21.',source:'jackieMidd83',pdf:'photos/research/jackie-school.pdf?v=84'}
album.push(jackieMidd83)
yearbookPhotos.add(jackieMidd83)
const portraitsBefore83=categories.Portraits
categories.Portraits=a=>a===jackieMidd83||portraitsBefore83(a)
const jackieAZ84={id:49,key:album.length,also:[],contextOnly:true,file:'photos/research/jackie-arizona-1985.jpg',title:'Yuma Hall · Possible match',when:'University of Arizona · 1985',caption:'The caption names Jackie Brown second from the left in the front row. The index lists Jacqueline Brown on page 372. Middlebury confirms that Jacqueline A. Brown came from Arizona, but this group photograph gives no middle initial or hometown. Her identification here remains tentative.',source:'jackieAZ84',pdf:'photos/research/jackie-school.pdf?v=84'}
album.push(jackieAZ84)
yearbookPhotos.add(jackieAZ84)
const prevGroup84=categories['Group photographs']
categories['Group photographs']=a=>a===jackieAZ84||prevGroup84(a)
const marciaPhoto84={id:66,key:album.length,also:[],file:'photos/research/marcia-ryan-bc.jpg',title:'Marcia Ryan at Boston College',when:'Clough School of Theology and Ministry',caption:'Boston College identifies Marcia Ryan as associate director for supervised ministry and global and community engagement. Her family confirmed the portrait.',source:'marciaStaff84',pdf:'photos/research/marcia-college.pdf'}
album.push(marciaPhoto84)
portraits[66]=marciaPhoto84
const hannah85=[]
for(const [slug,title,when,caption,source] of [
 ['middlebury-2009','Hannah at Middlebury','New Faces · February 2009','Middlebury names Hannah Kathleen Hennessy of Ketchum, Idaho, and the Community School. Her portrait is fourth row, second from the right on printed page 24.','hannahFresh85'],
 ['collage-2008','Hannah’s senior collage','Sun Valley · 2008','The Community School dedicated page 161 to Hannah Hennessy. Her name identifies the page as a whole. The snapshots have no individual captions.','hannahSchool85']
]){
 const a={id:41,key:album.length,file:'photos/research/hannah-'+slug+'.jpg',also:[],source,when,caption,title,pdf:'photos/research/hannah-schools.pdf'}
 album.push(a);yearbookPhotos.add(a);hannah85.push(a)
}
const priorPortrait85=categories.Portraits
categories.Portraits=a=>a===hannah85[0]||priorPortrait85(a)
const sekreta86=[]
for(const [page,title,when,caption] of [
 [13143,'Kathleen Rose McMahon','USF · 1968','Senior portrait, page 148, middle row at the far right. Her entry lists nursing and Fremont, California. The album includes the full entry.'],
 [5029,'Basic nursing','USF · 1966','Page 146, fourth row at the far left. The caption reads McMuhon. The index on page 378 lists Kathleen McMahon.'],
 [5456,'Kathleen in nursing','USF · 1967','Page 180, second row, fifth from the left.'],
 [5557,'Special Events Committee','USF · 1967','Page 281, upper photo. The caption lists K. McMahon first from the left in the front row.'],
 [5575,'Tri Gamma','USF · 1967','Page 299, lower group. The caption lists K. McMahon in the second row, third from the right.'],
 [13299,'Special Events Committee','USF · 1968','Page 304. Cathy McMahon is third from the left in the front row of four.'],
 [13302,'Lecture Committee','USF · 1968','Page 307. The six committee members posed by a column. The caption names Cathy McMahon first without specifying a position.']
]){
 const a={id:432,key:album.length,file:'photos/research/sekreta-'+page+'.jpg',also:[],source:'sekreta'+page,when,caption:caption+' The Don, University of San Francisco, Gleeson Library.',title,pdf:'photos/research/sekreta-usf.pdf'}
 album.push(a);yearbookPhotos.add(a);sekreta86.push(a)
}
portraits[432]=sekreta86[0]
const portraitBefore86=categories.Portraits,groupBefore86=categories['Group photographs']
categories.Portraits=a=>sekreta86.includes(a)?sekreta86.indexOf(a)<3:portraitBefore86(a)
categories['Group photographs']=a=>sekreta86.includes(a)?sekreta86.indexOf(a)>=3:groupBefore86(a)
const jones87=[]
for(const [id,file,title,when,caption,source] of [
 [385,'jones-uw','Jeralyn Jones, MD','University of Washington · Boise','The Boise psychiatry residency lists Jeralyn as a clinical supervisor and former director of the Idaho Advanced Clinician Track.','jonesUW87'],
 [385,'jones-luke','Dr. Jeralyn J. Jones','St. Luke’s · Idaho','St. Luke’s credits Jeralyn with helping start the Idaho psychiatry training program.','jonesSt87'],
 [375,'brown-steve-uw','Steve Brown, PhD','University of Washington · Boise','The Boise program identifies Steven as its psychotherapy training director. He and Jeralyn both trained at California Pacific Medical Center.','steveUW87']
]){
 const a={id,key:album.length,file:'photos/research/'+file+'.jpg',also:[],source,when,caption,title,pdf:'photos/research/jones-brown.pdf'}
 album.push(a);jones87.push(a)
}
portraits[385]=jones87[0]
const beforeJones87=categories.Portraits
categories.Portraits=a=>jones87.includes(a)||beforeJones87(a)
const fox88=[]
for(const [id,file,title,when,caption,source] of [
 [381,'ali12','Alexandra Fox, senior portrait','Middlebury · 2012','Ali appears at the top right of page 145 in the senior section of the Kaleidoscope.','ali1288'],
 [381,'ali09','Ali’s first year','Middlebury · 2009','The yearbook labels her Alexandra Fox. Look for the third portrait down in the left column.','ali0988'],
 [382,'jac-clean','Jackie Fox, summer intern','ONS Foundation · 2012','The foundation’s close-up of Jacqueline from the group photograph. She was studying at Georgetown University.','jackiePhoto88'],
 [382,'group','The summer interns','ONS Foundation · 2012','From left, Chrissy Conroy, Taylor Dunstan and Jackie Fox. Jacqueline is on the right in blue scrubs.','jackieIntern88'],
 [383,'fox','Tim Fox, director','Howden Capital Markets & Advisory','Howden’s staff portrait of Tim, who joined the team in June 2016.','timWork88'],
 [383,'bc','Number 21 for the Eagles','Boston College · 2015','The lacrosse roster lists Tim Fox of New Canaan as a midfielder from Avon Old Farms.','timBC88'],
 [383,'action','New Canaan takes on Fairfield Ludlowe','New Canaan · April 27, 2011','Tim, in red, carries the ball against Chris Stern. Photograph by Lindsay Niegelberg.','timNC88']
]){
 const a={id,key:album.length,file:'photos/research/fox88-'+file+'.jpg',also:[],source,when,caption,title,pdf:'photos/research/fox-siblings.pdf'}
 album.push(a)
 if(id===381)yearbookPhotos.add(a)
 fox88.push(a)
}
portraits[381]=fox88[0]
portraits[382]=fox88[2]
portraits[383]=fox88[4]
const priorPortrait88=categories.Portraits,priorGroup88=categories['Group photographs']
categories.Portraits=a=>fox88.includes(a)?[0,1,2,4,5].includes(fox88.indexOf(a)):priorPortrait88(a)
categories['Group photographs']=a=>a===fox88[3]||priorGroup88(a)
const otters89=[]
for(const [id,file,title,when,caption,source] of [
 [395,'photo21','Leah Brown’s volleyball team','Riverstone · Fall 2021','Leah is third from the right in the back row, wearing No. 4. Her family identified her, and the Riverstone roster confirms her number.','team21RIS89'],
 [395,'photo22','Leah Brown’s volleyball team','Riverstone · Fall 2022','Leah wore No. 4 and led the Otters with 233 serve receptions.','team22RIS89'],
 [395,'photo23','Leah Brown’s volleyball team','Riverstone · Fall 2023','Leah wore No. 10 as a senior. She recorded 315 serve receptions, 96 digs and 36 aces.','team23RIS89'],
 [396,'basket','Cait Brown’s basketball team','Riverstone · Winter 2024–25','The six-player roster lists Cait as No. 14. She earned academic all-conference honors that season.','bb24RIS89']
]){
 const a={id,key:album.length,file:'photos/research/riverstone-'+(file==='photo21'?'photo21-full':file)+'.jpg',title,when,caption:file==='photo21'?caption:caption+' The photograph has no individual labels.',source,contextOnly:file!=='photo21',also:[],pdf:'photos/research/brown-riverstone-91.pdf'}
 album.push(a)
 otters89.push(a)
}
// Family identified Leah in the back row. Keep the original framing in the gallery.
portrait20(395,otters89[0],459,82,76,800,547)
const groupBefore89=categories['Group photographs']
categories['Group photographs']=a=>otters89.includes(a)||groupBefore89(a)
const heatonPhotos90=[]
for(const [id,file,title,when,caption,source] of [
 [388,'office','Anthony Heaton','L Catterton','Anthony leads business development at L Catterton.','firmHt90'],
 [388,'suit','Anthony’s junior portrait','Georgetown · 2014','The Hoyas’ team guide identifies No. 44 as Anthony Heaton of Essex Fells, New Jersey.','notesHt90'],
 [388,'jersey','No. 44 for the Hoyas','Georgetown · Lacrosse','Georgetown’s roster portrait of midfielder Anthony Heaton.','guHt90'],
 [heaton90.joan,'joan','Joan P. Lavender Heaton','1926–2024','Kenneth and Joan’s grandsons Anthony and Alexander are both named in her memorial.','heaton88'],
 [heaton90.ken,'ken','Coach Ken Heaton','NJCU · 2006','Anthony’s uncle in the baseball yearbook, printed page 6. He coached the Gothic Knights from 1990 to 2007.','kenbookHt90']
]){
 const a={id,key:album.length,file:'photos/research/heaton-'+file+'.jpg',title,when,caption,source,also:[],pdf:'photos/research/heaton-family.pdf'}
 album.push(a)
 heatonPhotos90.push(a)
 if(file==='ken')yearbookPhotos.add(a)
 if(!portraits[id])portraits[id]=a
}
const portraitsBefore90=categories.Portraits
categories.Portraits=a=>heatonPhotos90.includes(a)||portraitsBefore90(a)
const savinoNotice92={id:512,key:album.length,title:'Savino’s four children',when:'August 1984 · Boise',file:'photos/research/savino-notice92.jpg',caption:'The first column names Richard of Rifle, Colorado, alongside Michael, Sandra and Renee. The notice is preserved by the Basque Museum in Boise.',source:'savinoFamily',also:[556,557,558,559,374],contextOnly:true}
album.push(savinoNotice92)
const sarahPortrait92={id:rick92.sarah,key:album.length,title:'Sarah Jones Uberuaga',when:'1946–2026 · Idaho',file:'photos/research/sarah-uberuaga92.jpg',caption:'Sarah married Michael Uberuaga in 1965. Her family shared this portrait with Bowman Funeral Directors.',source:'sarah92',related:[557,rick92.tami,rick92.jeff,rick92.greg]}
album.push(sarahPortrait92)
portraits[rick92.sarah]=sarahPortrait92
const beforeRick92=categories.Portraits
categories.Portraits=a=>a===sarahPortrait92||beforeRick92(a)
const book93='photos/research/jack-family93.pdf'
function jackPhoto93(id,slug,title,when,source,caption,also=[],related=[]){
 const a={id,key:album.length,file:'photos/research/'+slug+'93.jpg',pdf:book93,title,when,source,caption,also,related}
 album.push(a)
 return a
}
const zag93=jackPhoto93(373,'gonzaga','John Thomas Brown at Gonzaga','Spokane · 1956','gonzaga93','The caption gives Sun Valley, Idaho. Jack is third from the left in the top row of Spires, page 22. Gonzaga University Archives.')
const irishPair93=jackPhoto93(605,'brown-pair','Catherine McGee and Patrick Brown','Brown family · Date unknown','brownPhoto93','Jack’s great-grandparents, identified together in Erick Falcão de Oliveira’s illustrated family history. Their son William was Ralph’s father.',[606],[373,598,601])
for(const [i,slug] of [[605,'patrick'],[606,'catherine']])portraits[i]={...irishPair93,id:i,file:'photos/research/'+slug+'93.jpg'}
const before93=categories.Portraits
categories.Portraits=a=>a===zag93||a===irishPair93||before93(a)

library.patrol95=['The Community Library, Ketchum · F 06236','https://comlib.tlcdelivers.com/#section=resource&resourceid=570375&currentIndex=5&view=fullDetailsDetailsTab']
const patrol95={id:jack93.jack,key:album.length,contextOnly:true,also:[],
 title:'Sun Valley ski patrol on Bald Mountain',when:'Lefty Bowl · 1962',
 file:'photos/research/sun-valley-patrol-1962.jpg',source:'patrol95',
 caption:'Ski patrollers descend Lefty Bowl on Bald Mountain. Jack Brown served on the Sun Valley ski patrol. The archive does not name the skiers, and it is unknown whether Jack appears in this photograph.'}
album.push(patrol95)

const patAlbum96=[]
for(const [suffix,title,when,source,caption] of [
 ['96.webp','Patrick David Brown','Ketchum, Idaho','patLaw96','Professional portrait from Patrick’s Avvo profile. His family confirmed the identification.'],
 ['76-18.jpg','Pat in profile','Community School · 1975–76','pat76sv','The portrait on the right is labeled Pat Brown. Scan 18 of the Ketchum–Sun Valley Community School yearbook.'],
 ['76-33.jpg','Pat in a striped shirt','Community School · 1975–76','pat76sv','The lower portrait on scan 33 is captioned Pat Brown.'],
 ['78-47.jpg','Pat Brown and Gwen Gibson','Community School · 1978','pat78sv','The caption on printed page 44 names Pat and Gwen in the photograph at the bottom of the page.'],
 ['78-50.jpg','Pat outdoors in Sun Valley','Community School · 1978','pat78sv','Pat Brown is pictured at the upper right on printed page 47, smiling in a plaid shirt and a winter jacket.']
]){
 const a={id:brownFamily.patrick,key:album.length,also:[],file:'photos/research/patrick-brown-'+suffix,title,when,source,caption}
 album.push(a);patAlbum96.push(a)
 if(source==='patLaw96')portraits[a.id]=a
 else yearbookPhotos.add(a)
}
const previousPortrait96=categories.Portraits
categories.Portraits=a=>a===patAlbum96[0]||previousPortrait96(a)

const brownSchool97=[
 {
  "id": 375,
  "file": "photos/research/brown-school-76-63.jpg",
  "title": "Steve Brown in class",
  "when": "Community School · 1975–76 · Scan 63",
  "caption": "The lower right portrait is labeled Steve Brown. He wears glasses and a striped shirt.",
  "source": "school9776",
  "yearbookGroup": false
 },
 {
  "id": 377,
  "file": "photos/research/brown-school-76-65.jpg",
  "title": "Darby Brown outdoors",
  "when": "Community School · 1975–76 · Scan 65",
  "caption": "Darby appears in the upper left portrait. The yearbook pairs her name with the photograph above John Smith’s.",
  "source": "school9776",
  "yearbookGroup": false
 },
 {
  "id": 377,
  "file": "photos/research/brown-school-78-15.jpg",
  "title": "Laura Spain and Darby Brown",
  "when": "Community School · 1978 · Page 12",
  "caption": "The caption names Laura Spain and Darby Brown together in the photograph at the upper left.",
  "source": "school9778",
  "yearbookGroup": true
 },
 {
  "id": 377,
  "file": "photos/research/brown-school-78-22.jpg",
  "title": "Darby in the classroom",
  "when": "Community School · 1978 · Page 19",
  "caption": "The caption lists Darby Brown third among the four students pictured on this page.",
  "source": "school9778",
  "yearbookGroup": false
 },
 {
  "id": 377,
  "file": "photos/research/brown-school-79-27.jpg",
  "title": "Darby’s senior portraits",
  "when": "Community School · 1979 · Page 24",
  "caption": "The yearbook names Darby Brown, K.J. Simpson and Mary Spain together on this page of senior portraits.",
  "source": "school9779",
  "yearbookGroup": false
 },
 {
  "id": 49,
  "file": "photos/research/brown-school-78-25.jpg",
  "title": "Jackie Brown in class",
  "when": "Community School · 1978 · Page 22",
  "caption": "The caption names Jackie Brown second, between Bill Heffner and Betsi Fine.",
  "source": "school9778",
  "yearbookGroup": true
 },
 {
  "id": 49,
  "file": "photos/research/brown-school-78-33.jpg",
  "title": "Jackie and her classmates",
  "when": "Community School · 1978 · Page 30",
  "caption": "Jackie Brown is the second name in the caption, following Regan Sarwas.",
  "source": "school9778",
  "yearbookGroup": false
 },
 {
  "id": 49,
  "file": "photos/research/brown-school-79-14.jpg",
  "title": "Jackie’s eighth-grade class",
  "when": "Community School · 1979 · Page 11",
  "caption": "The numbered key below the outdoor class photograph identifies Jackie Brown as number 17.",
  "source": "school9779",
  "yearbookGroup": true
 },
 {
  "id": 49,
  "file": "photos/research/brown-school-80-21.jpg",
  "title": "Jackie’s ninth-grade class",
  "when": "Community School · 1980 · Page 18",
  "caption": "The caption lists Jackie Brown fifth in the second row, between David Lockwood and Katie Klinglehofer.",
  "source": "school9780",
  "yearbookGroup": true
 },
 {
  "id": 378,
  "file": "photos/research/brown-school-78-40.jpg",
  "title": "Tim Brown at school",
  "when": "Community School · 1978 · Page 37",
  "caption": "The caption lists Tim Brown third, between Lawrence Owen and Brad Bourgette.",
  "source": "school9778",
  "yearbookGroup": false
 },
 {
  "id": 378,
  "file": "photos/research/brown-school-79-15.jpg",
  "title": "Tim’s ninth-grade class",
  "when": "Community School · 1979 · Page 12",
  "caption": "The numbered key beneath the class photograph identifies Tim Brown as number 12.",
  "source": "school9779",
  "yearbookGroup": true
 }
].map(photo=>{
 const a={...photo,key:album.length,also:[]}
 album.push(a)
 yearbookPhotos.add(a)
 foxPhotos.push(a)
 return a
})
const earlierGroup97=categories['Group photographs']
categories['Group photographs']=a=>brownSchool97.includes(a)?a.yearbookGroup:earlierGroup97(a)

const darbyMidd98=[
 ['1980','Darby C. Brown arrives at Middlebury','Spring 1980','New Faces lists Darby among the spring entrants on page 20. She is second from the left in the second row.','darbyFresh98'],
 ['1984','Darby Brown at Middlebury','Kaleidoscope · 1984','Darby’s portrait appears at the lower right of the Sociology and Anthropology page, printed page 253.','darbyYear98']
].map(([year,title,when,caption,source])=>{
 const a={id:377,key:album.length,also:[],title,when,caption,source,file:'photos/research/darby-'+year+'.jpg',pdf:'photos/research/darby-middlebury.pdf'}
 album.push(a)
 yearbookPhotos.add(a)
 foxPhotos.push(a)
 return a
})
const oldDarby98=portraits[377]
delete portraits[377]
portrait20(377,darbyMidd98[1],369,404,365,743,747)
portraits[377]=Object.assign(darbyMidd98[1],portraits[377])
const priorPortrait98=categories.Portraits
categories.Portraits=a=>a===oldDarby98||darbyMidd98.includes(a)||priorPortrait98(a)

const kristenPortrait102={id:land.kristen,key:album.length,also:[],title:'Kristen Elaine Van Antwerp',when:'Moradi Neufer · Professional portrait',file:'photos/research/kristen-van-antwerp.jpg',source:'mcLaw102',caption:'Kristen Van Antwerp, attorney and mediator. The family confirmed her identification in this portrait from Moradi Neufer.',pdf:'photos/research/philip-mcmahon.pdf'}
album.push(kristenPortrait102)
portrait20(land.kristen,kristenPortrait102,354,348,572,700,924)
portraits[land.kristen]=Object.assign(kristenPortrait102,portraits[land.kristen])
const priorPortrait102=categories.Portraits,priorLanducci102=categories.Landucci
categories.Portraits=a=>a===kristenPortrait102||priorPortrait102(a)
categories.Landucci=a=>a===kristenPortrait102||priorLanducci102(a)

const philSI103=[
 ['1994','Freshman','The Ignatian, page 58. Phil McMahon is fourth from the left in the fourth row.','philSI94'],
 ['1995','Sophomore','The Ignatian, page 73. Philip McMahon is second from the left in the bottom row.','philSI95'],
 ['1996','Junior','The Ignatian, page 216. Philip McMahon is in the fourth slot of the top row, counting the Wildcat emblem as the second slot.','philSI96'],
 ['1997','Senior','The Ignatian, page 245. His full name appears below the tuxedo portrait just to the right of the “Best Smile” feature.','philSI97']
].map(([year,grade,caption,source])=>{
 const a={id:land.philMc,key:album.length,also:[],title:'Philip Landucci McMahon · '+grade+' year',when:'St. Ignatius · '+year,caption,source,file:'photos/research/philip-mcmahon-'+year+'.png',pdf:'photos/research/philip-ignatian.pdf'}
 album.push(a)
 yearbookPhotos.add(a)
 return a
})
portrait20(land.philMc,philSI103[3],179,181,337,354,428)
portraits[land.philMc]=Object.assign(philSI103[3],portraits[land.philMc])
const philPortraits103=categories.Portraits,philBranch103=categories.Landucci
categories.Portraits=a=>philSI103.includes(a)||philPortraits103(a)
categories.Landucci=a=>philSI103.includes(a)||philBranch103(a)

const eddieSI105=[
 ['1959','Freshman class','The Ignatian, page 76. This detail comes from the class 1B photograph. The caption lists Dubost first in the top row.','eddieSI59'],
 ['1960','Sophomore year','The Ignatian, page 66. In section 2A, Dubost is sixth from the left in the second row, between Donlan and Elliott.','eddieSI60'],
 ['1961','Junior year','The Ignatian, page 132. In section 3A, Dubost is second from the right in the top row, between De Martini and Gardner.','eddieSI61'],
 ['1962','Senior portrait','The Ignatian, scan 113. The name Edward L. Dubost and his school activities appear directly above his portrait.','eddieSI62'],
 ['1959','Rifle team','The Ignatian, page 141. The caption identifies E. Dubost at the far right of the seated front row.','eddieSIteam']
].map(([year,grade,caption,source])=>{
 const suffix=source==='eddieSIteam'?'-team':''
 const a={id:land.eddie,key:album.length,also:[],title:'Edward Leon Dubost · '+grade,when:'St. Ignatius · '+year,caption,source,file:'photos/research/eddie-dubost-'+year+suffix+'.png',pdf:'photos/research/eddie-dubost-ignatian.pdf'}
 album.push(a)
 yearbookPhotos.add(a)
 return a
})
portrait20(land.eddie,eddieSI105[3],177,181,349,354,428)
portraits[land.eddie]=Object.assign(eddieSI105[3],portraits[land.eddie])
const priorEddiePortraits=categories.Portraits,priorEddieBranch=categories.Landucci,priorEddieGroups=categories['Group photographs']
categories.Portraits=a=>eddieSI105.includes(a)?a!==eddieSI105[4]:priorEddiePortraits(a)
categories.Landucci=a=>eddieSI105.includes(a)||priorEddieBranch(a)
categories['Group photographs']=a=>a===eddieSI105[4]||priorEddieGroups(a)

const stephPortrait106={id:land.steph,key:album.length,also:[],title:'Stephanie Landucci McMahon',when:'Academy of Our Lady of Peace · Women’s Symposium',file:'photos/research/stephanie-mcmahon.webp',source:'stephRoss106',caption:'Stephanie McMahon, a buyer for Ross Dress for Less. Her family confirmed this portrait from the Women’s Symposium speaker biography.'}
album.push(stephPortrait106)
portrait20(land.steph,stephPortrait106,321,288,555,644,644)
portraits[land.steph]=Object.assign(stephPortrait106,portraits[land.steph])
const prevPortrait106=categories.Portraits,prevLanducci106=categories.Landucci
categories.Portraits=a=>a===stephPortrait106||prevPortrait106(a)
categories.Landucci=a=>a===stephPortrait106||prevLanducci106(a)

const stephSenior107={id:land.steph,key:album.length,also:[],title:'Stephanie McMahon · Senior portrait',when:'Loyola Marymount University · 2005',caption:'Stephanie is first in the top row on page 108 of The Tower. This excerpt shows the printed row key beside her portrait. The index on page 361 lists her as Stephanie L. McMahon.',source:'stephTower106',file:'photos/research/stephanie-lmu-yearbook.jpg'}
album.push(stephSenior107)
yearbookPhotos.add(stephSenior107)
const prePortrait107=categories.Portraits,preLanducci107=categories.Landucci
categories.Portraits=a=>a===stephSenior107||prePortrait107(a)
categories.Landucci=a=>a===stephSenior107||preLanducci107(a)

const italianClub107=[["1976", "Novara", "3", "4", "63", "29", "1.71", "7", "1", "42", "103", ".408", "3", "20"], ["1977", "Novara", "6", "2", "72", "45", "0.88", "7", "4", "33", "75", ".440", "0", "11"], ["1978", "Bologna", "13", "1", "126", "96", "1.93", "7", "6", "50", "161", ".311", "2", "17"], ["1979", "Bologna", "13", "4", "143", "111", "2.64", "11", "2", "36", "114", ".316", "0", "21"], ["1980", "Bologna", "12", "2", "130.2", "91", "2.76", "6", "4", "37", "117", ".316", "1", "22"], ["1981", "Bologna", "3", "4", "57.1", "26", "2.98", "5", "1", "12", "33", ".364", "0", "3"], ["1982", "Bologna", "6", "6", "86", "65", "4.71", "5", "1", "29", "120", ".242", "1", "15"], ["Total", "Both", "56", "23", "678", "463", "2.55", "48", "19", "239", "723", ".331", "7", "109"]]
function rickStats107(){
 const table=(caption,head,cols)=>{
  const row=([year,club,w,l,ip,k,era,cg,sho,h,ab,avg,hr,rbi])=>'<tr><th scope="row">'+year+'</th>'+cols({w,l,ip,k,era,cg,sho,h,ab,avg,hr,rbi}).map(v=>'<td>'+v+'</td>').join('')+'</tr>'
  return '<table><caption>'+caption+'</caption><thead><tr>'+head.map(x=>'<th scope="col">'+x+'</th>').join('')+'</tr></thead><tbody>'+italianClub107.slice(0,-1).map(row).join('')+'</tbody><tfoot>'+row(italianClub107.at(-1))+'</tfoot></table>'
 }
 return `<section class="rick107"><h3>San Francisco State</h3>
 <p>Rick played outfield for the Gators and led the Far Western Conference in batting in 1976.</p>
 <table><caption>1976 conference play</caption><thead><tr><th scope="col">AVG</th><th scope="col">H</th><th scope="col">AB</th><th scope="col">R</th><th scope="col">HR</th><th scope="col">RBI</th></tr></thead>
 <tbody><tr><td>.433</td><td>26</td><td>60</td><td>11</td><td>2</td><td>6</td></tr></tbody></table>
 <a href="${library.rickTable111[1]}" target="_blank" rel="noreferrer">Read the 1976 all-conference selections</a>
 <a href="${library.rickState111[1]}" target="_blank" rel="noreferrer">1977 season · 215 at-bats in SF State’s record book</a>
 <a href="photos/research/Rick-Landucci-SF-State-and-Novara.pdf" target="_blank" rel="noreferrer">SF State and the Novara reunion (PDF)</a>
 <details><summary>Cal Poly Pomona connection</summary><p>${rickCollegeNote111}</p>
 <a href="${library.rickCoach111[1]}" target="_blank" rel="noreferrer">Guilizzoni’s recollection</a>
 <a href="${library.rickCPP107[1]}" target="_blank" rel="noreferrer">Cal Poly Pomona season archive</a></details></section>
 <section class="rick107"><h3>Italian club baseball</h3>
 <p>Novara · 1976–77<br>Fortitudo Bologna · 1978–82</p>
 ${table('Pitching',['Year','W–L','IP','K','ERA','CG','SHO'],a=>[a.w+'–'+a.l,a.ip,a.k,a.era,a.cg,a.sho])}
 <p>Wins and losses, innings pitched, strikeouts, earned run average, complete games and shutouts. The .1 and .2 in innings mean one and two outs.</p>
 ${table('Batting',['Year','H','AB','AVG','HR','RBI'],a=>[a.h,a.ab,a.avg,a.hr,a.rbi])}
 <p>Hits, at bats, batting average, home runs and runs batted in. Both tables include club cup and playoff rounds where recorded. Italy’s national team games are separate.</p>
 <a target="_blank" rel="noreferrer" href="${library.rickStats100[1]}">Italian federation record ↗</a>
 <a target="_blank" rel="noreferrer" href="photos/research/Rick-Landucci-Baseball.pdf">Rick’s baseball album (PDF)</a>
 <a download href="photos/research/Rick-Landucci-Italian-Club-Stats.csv">Download statistics (CSV)</a></section>`
}
function stephSchool107(){
 return `<div class="stephSchool107"><a href="${library.stephTower106[1]}" target="_blank" rel="noreferrer">Senior portrait · The Tower, page 108 ↗</a>
 <a href="${library.stephProgram106[1]}" target="_blank" rel="noreferrer">2005 commencement · Page 31 ↗
 <img src="photos/research/stephanie-lmu-program.jpg" alt="Stephanie Landucci McMahon" width="226" height="28"></a>
 <small>Loyola Marymount University · College of Business Administration<br>Excerpt from the program transcript</small></div>`
}

const reunion111={id:land.rick,key:album.length,also:[],contextOnly:true,
 title:'Rick’s reunion with his Novara teammates',when:'Stadio Provini · June 2025',
 file:'photos/research/Rick-Landucci-Novara-Reunion-2025.jpg',source:'rickFibs111',
 caption:'Rick returned to Novara nearly 50 years after his first season there. The federation’s report does not identify the players by position in the photograph. Photo © Federazione Italiana Baseball Softball (FIBS), CC BY-NC-SA 4.0.'}
album.push(reunion111)
const landucciBefore111=categories.Landucci
categories.Landucci=a=>a===reunion111||landucciBefore111(a)

const greenStreet112={id:land.nilda,key:album.length,related:[land.leo,land.maria,land.maryL],contextOnly:true,
 title:'The Landucci household on Green Street',when:'San Francisco · 1950 census',
 file:'photos/research/Nilda-Landucci-Family-Record.jpg',pdf:'photos/research/Nilda-Landucci-Family-Record.pdf',source:'nildaCensus112',
 caption:'Lines 24–27 show Leo, Maria, “Nellie” and Mary Landucci. The name on line 26 likely refers to Nilda. Open the PDF for enlarged entries and links to the city directories.'}
album.push(greenStreet112)
const priorLanducci112=categories.Landucci
categories.Landucci=a=>a===greenStreet112||priorLanducci112(a)

// These are event photographs. The gallery has no individual identification for Michael.
const lunchPhotos118=[
 ['8673','Glenn Stevens and the audience'],
 ['8654','The front tables at the luncheon'],
 ['8597','Conversation at table 15'],
 ['8598','A view across the dining room'],
 ['8650','The governor at the lectern'],
 ['8590','Guests at the luncheon']
].map(([number,title],j)=>({key:album.length+j,id:387,also:[],contextOnly:true,title,when:'New York · April 21, 2015',file:'photos/research/purcell-'+number+'.jpg',source:'lunch118',caption:'American Australian Association luncheon, photograph TWC_'+number+'. Michael Purcell asked a question at this event. His presence in this photograph is unconfirmed.'}))
album.push(...lunchPhotos118)
const groupBefore118=categories['Group photographs']
categories['Group photographs']=a=>lunchPhotos118.includes(a)||groupBefore118(a)

const kellyTalk120={key:album.length,id:42,also:[],file:'photos/research/kelly-middvantage.png',title:'Kelly on Capitol Hill',when:'Middlebury College · MIDDVantage',caption:'Middlebury College pictured Kelly Hennessy ’15.5 on the cover of her interview about congressional oversight. Her conversation with Joshua Mohling ’21 is episode six of the college’s Capitol Hill series.',source:'kellyMidd120'}
album.push(kellyTalk120)
const beforePortrait120=categories.Portraits
categories.Portraits=a=>a===kellyTalk120||beforePortrait120(a)

const ryanCensus121=[
 {id:52,related:[53,152,148,50],source:'kayA121',title:'Cornelius and Catherine Ryan',file:'photos/research/Ryan-Family-1940-Parents.jpg',caption:'The household begins on lines 39 and 40 of sheet 4A. The enumerator recorded Rhode Island as Cornelius’s birthplace and Newfoundland as Catherine’s.'},
 {id:152,related:[148,50,52,53],source:'kayB121',title:'Mary, Kathleen and William Ryan',file:'photos/research/Ryan-Family-1940-Children.jpg',caption:'The children appear on lines 41–43 of sheet 4B. Kathleen is the second entry, between Mary and William. All three list Massachusetts as their birthplace.'}
].map((a,j)=>({...a,when:'Boston · 1940 census',also:[],key:album.length+j,pdf:kayRecord121,contextOnly:true}))
album.push(...ryanCensus121)

// Keep the printed captions and personal pages alongside the existing portrait crops.
const seniorPages122={}
for(const [id,first,y,loc,details] of [
 [42,'Kelly',2011,'top right of page 72','On page 153, Kelly put a line about Shark Week beside photographs of skiing, summer days by the water and childhood trips to the beach.'],
 [43,'Erin',2014,'second row, third from the left, on scan 67','Erin’s page brings together team photos, friends and travel snapshots, including one in front of the Taj Mahal. She signed the page at the lower left.']
]){
 const stem='photos/research/'+first+'-Hennessy-'+y+'-'
 seniorPages122[id]=[
  ['portrait-page',first+'’s senior class',first+' Hennessy’s labeled portrait is at the '+loc+'.'],
  ['senior-collage',first+'’s senior collage',details]
 ].map(([suffix,title,caption],j)=>({key:album.length+j,id,also:[],file:stem+suffix+'.jpg',title,when:'Sun Valley Community School · '+y,source:'svcs'+y,caption,yearbookPage:true}))
 album.push(...seniorPages122[id])
 for(const a of seniorPages122[id])yearbookPhotos.add(a)
}
const bcProcession122={key:album.length,id:43,also:[],contextOnly:true,file:'photos/research/bc-procession-2018.jpg',title:'The Class of 2018 leaves Gasson Hall',when:'Boston College · May 21, 2018',caption:'Graduates head to Alumni Stadium for Boston College’s 142nd commencement. The college does not identify Erin in this photograph. From the University Communications series by Gary Wayne Gilbert and Lee Pellegrini.',source:'erinBC122'}
album.push(bcProcession122)

for(const [id,file,title,when,source,caption] of [
 [gillis123.mickey,'mickey-gillis.png','Malcolm “Mickey” Gillis','Brockton · Memorial portrait, 2020','mickey123','Kathy Rynne Gillis’s husband. Conley Funeral Home published this portrait with his obituary.'],
 [gillis123.bob,'robert-m-gillis.jpg','Robert M. Gillis','Memorial portrait · 2012','bobG123','Mickey’s brother Bob, pictured in his memorial from Doane Beal & Ames. His nephew Robert shares his name.']
]){
 const a={id,key:album.length,also:[],file:'photos/research/'+file,title,when,source,caption,related:id===gillis123.mickey?[156]:[gillis123.mickey]}
 portraits[id]=a
 album.push(a)
}
const rynneDir123={id:155,key:album.length,also:[],contextOnly:true,related:[152,153,156],source:'ros123',file:'photos/research/rynne-directory-1974.jpg',title:'The Rynnes in the Boston directory',when:'1974–75 · Page 898',caption:'Look in the second column, about a third of the way down. The family confirmed these entries for Francis, listed with the U.S. Navy, and Kathleen, a student. Their parents appear at the same address as John and “Cath.”'}
album.push(rynneDir123)
const marty124={id:rynne124.martin,key:album.length,also:[],related:[rynne124.michelle],file:'photos/research/martin-obrien-sr.png',title:'Martin J. “Marty” O’Brien Sr.',when:'Charlestown · Memorial portrait, 2017',caption:'Michelle’s father, a U.S. Navy veteran and Boston firefighter with Ladder 9. Carr Funeral Services published this portrait with his obituary.',source:'obrien123'}
portraits[marty124.id]=marty124
album.push(marty124)


const billRecords125=[
 ['Five years on Sharon Street','Boston · 1946–1950','Five annual lists follow Bill from welding to police work. The 1947 symbol next to his name marks his World War II service.','bill1947_125',[52,53,152,157]],
 ['The Ryan household in the census','Boston · April 1950','Look for Bill on line 10 and in the additional questions below. Theresa appears just above him on line 9.','bill1_125',[52,53,157]],
 ['Three generations in Quincy','Quincy · 1971–1983','The 1971 list includes Eleanor’s parents. Janis and Penney appear in 1978 and Marcia in 1983. The last excerpt shows Bill’s row only.','bill1978_125',[51,54,55,46,64,66]],
 ['Officer William Ryan in Charlestown','June 7, 1979 · Page 14','Read down each column. The first report names William Ryan in full. The next assigns a Bartlett Street case to Officer W. Ryan on Friday and Officer Ryan on Saturday, both likely Bill.','billPatriot126',[]]
].map(([title,when,caption,source,related],j)=>({id:50,key:album.length+j,also:[],contextOnly:true,related,when,file:'photos/research/bill-ryan-'+(j+1)+'.png',pdf:'photos/research/William-J-Ryan-Family-Record.pdf',title,source,caption}))
album.push(...billRecords125)
const sunAlbum127='photos/research/Ryan-Family-Quincy-Sun-1978-1981.pdf'
const sunClips127=sun127.map(({id,n,date,title,caption,source,related},j)=>({
 id,key:album.length+j,contextOnly:true,also:[],related,when:'The Quincy Sun · '+date,
 title,caption,source,file:'photos/research/quincy-sun-'+n+'.png',pdf:sunAlbum127
}))
album.push(...sunClips127)
const bridal129={id:51,key:album.length,related:[50],also:[],source:'globeWedding129',
 file:'photos/research/eleanor-mcguire-1953-globe.png',title:'Eleanor McGuire in her wedding dress',when:'The Boston Daily Globe · December 23, 1953',
 caption:'Eleanor holds a cascading bouquet in her bridal portrait. The caption names her groom, William J. Ryan of Boston. On page 10, look for the fourth photograph from the left in the second row. The Globe credits Sheraton Plaza.'}
album.push(bridal129)
const nqBook='photos/research/Eleanor-McGuire-Ryan-North-Quincy-1946-1948.pdf'
const nqChildPhoto=album.find(a=>a.source==='nqChild'&&a.id===51)
nqChildPhoto.pdf=nqBook
const nqPages=[
 ['nqChild','childhood',1948,'Childhood photographs · 37. Eleanor McGuire','The original key runs down the right margin. Number 37 is just below number 31, beside the list of names.'],
 ['nqSenior','senior',1948,'Eleanor’s senior yearbook page','Eleanor McGuire is on the left in the fourth row. Her entry lists ten school activities.'],
 ['nqGlee','glee',1946,'Glee Club','Mrs. Whitney directed Eleanor’s first-year Glee Club. The group performed on Armistice Day and Thanksgiving.'],
 ['nqTri47','tri47',1947,'Tri-Hi-Y · Junior year','The girls worked with the student council on a campaign for a cleaner cafeteria and went on outings together.'],
 ['nqTri48','tri48',1948,'Tri-Hi-Y · Senior year','The group met at the Quincy YMCA and ended the school year with a trip to a YMCA camp on Cape Cod.'],
 ['nqGirls','girls',1948,'Senior Girls’ Club','The club held a picnic at Squaw Rock, a Valentine’s dance and a benefit for the Red Cross.']
].map(([source,stem,yr,title,desc],j)=>({
 id:51,key:album.length+j,also:[],source,title,yearbookPage:true,yearbookGroup:j>=2,contextOnly:j>=2,
 when:'North Quincy High School · The Manet, '+yr,file:'photos/research/eleanor-nq-'+stem+'.jpg',pdf:nqBook,
 caption:desc+(j>=2?' Eleanor’s senior entry confirms her membership. The photograph does not identify her individually.':'')
}))
for(const a of nqPages){yearbookPhotos.add(a);album.push(a)}
const nqRoster={id:51,key:album.length,also:[],contextOnly:true,source:'nqGrad',title:'Eleanor on the North Quincy graduation list',when:'The Boston Sunday Globe · June 13, 1948',file:'photos/research/eleanor-graduation.png',pdf:nqBook,caption:'Eleanor McGuire appears between Elizabeth McQuin and Warren McKay. The ceremony took place at Municipal Stadium on June 12. See page seven of the album for the newspaper headline.'}
album.push(nqRoster)
const nqClass='photos/research/North-Quincy-Class-of-1948.pdf'
const nqScenes=[
 ['drill',71,'Drill Team · 1948','The team performed at football games and at Boston Garden. Eleanor’s entry lists a gym demonstration in her first year. It does not list Drill Team, and this page does not identify her.'],
 ['candids',55,'Class of 1948 · Senior snapshots','The last page of the senior section shows classmates at school events. The photos have no name key.'],
 ['girls2',72,'Girls’ Club · Group photograph on scan 72','The first of two group photographs in the Girls’ Club spread. The yearbook lists Eleanor as a member but does not identify her position.']
].map(([stem,pg,title,caption],j)=>{
 const source='nqScene'+pg
 library[source]=['The Manet · 1948, scan '+pg,'https://archive.org/download/manet1948nort/manet1948nort.pdf#page='+pg]
 return {id:51,key:album.length+j,also:[],contextOnly:true,yearbookGroup:true,yearbookPage:true,title,caption,source,when:'North Quincy High School · 1948',file:'photos/research/eleanor-nq-'+stem+'.jpg',pdf:pg===55?nqClass:null}
})
for(const a of nqScenes){album.push(a);yearbookPhotos.add(a)}
const sisterClips132=sisters132.map((a,j)=>({...a,key:album.length+j,also:[],contextOnly:true}))
album.push(...sisterClips132)
const marciaHospital136={id:66,key:album.length,also:[],source:'marciaHospital136',file:'photos/research/marcia-ryan-quincy-hospital-1981.png',title:'Marcia Ryan at Quincy City Hospital',when:'The Quincy Sun · May 28, 1981 · Page 8',caption:'Marcia is second from the left at the hospital’s volunteer Appreciation Day. From left, Sheila McCarthy, Marcia Ryan, volunteer director Emma Hassan, Michele Kerr and Richard Gaudet. Photograph by John Capavella.'}
album.push(marciaHospital136)
library.ryans138=['Ryan family photograph','photos/research/eleanor-bill-ryan-boston.png']
const ryans138={id:51,also:[50],key:album.length,source:'ryans138',file:'photos/research/eleanor-bill-ryan-boston.png',title:'Eleanor and Bill Ryan in Boston',when:'Family photograph · Date unknown',caption:'Eleanor Louise McGuire Ryan and William John “Bill” Ryan stand arm in arm beneath a red awning that appears to read “The Fairmont Copley Plaza” in Boston.',credit:'Ryan family photograph'}
album.push(ryans138)
// Reading High School, Pioneer. Keep the caption keys with both groups.
const reedPages143 = [
 ['Biography','crawfSchool142','Crawford Reed’s senior portrait','1943 · Scan 26','Reading High School, Massachusetts. Crawford’s classmates called him the “Benny Goodman of R.H.S.” and noted he had enlisted in the Marines. His portrait and biography are at the upper left of the original page.'],
 ['Band','crawfBand142','Reading High School band','1941 · Page 51','The first row’s tenth name is Crawford Reed, between Richard Griffin and Lorraine Laughlin. The full row key is on the left.'],
 ['Choir','crawfChoir142','Reading High School a cappella choir','1941 · Page 49','The fourth row’s fourth name is Crawford Reed, between Roland Dewhurst and Joseph Anderson. The row key appears on the right.']
].map(([part,source,title,date,caption])=>{
 const a={id:348,key:album.length,yearbookPage:true,source,title,when:'The Pioneer · '+date,caption,file:'photos/research/Crawford-Reed-'+part+'.jpg'}
 album.push(a)
 return a
})
portrait20(348,reedPages143[0],395,399,757,790,2017)
const priorYearbooks143=categories.Yearbooks,priorGroups143=categories['Group photographs']
categories.Yearbooks=a=>reedPages143.includes(a)||priorYearbooks143(a)
categories['Group photographs']=a=>reedPages143.indexOf(a)>0||priorGroups143(a)
const karenEIU145={id:land.karen,key:album.length,yearbookPage:true,source:'warbler145',file:'photos/research/Karen-Isenburg-1979.png',title:'Karen Isenburg at Eastern Illinois University',when:'The Warbler · 1979 · Page 277',caption:'Karen is at the far right of the third row, next to Terry Isaacson. Her entry lists Sidney, Illinois, and Recreation. Her family confirmed the portrait.',credit:'Eastern Illinois University · The Warbler (1979), p. 277 · CC BY-NC-ND 3.0'}
album.push(karenEIU145)
portrait20(land.karen,karenEIU145,704,629,175,1388,1838)
const earlierYearbooks145=categories.Yearbooks
categories.Yearbooks=a=>a===karenEIU145||earlierYearbooks145(a)
const access148=(()=>{
 function page(id,source,filename,title,when,caption,school='',related=[]){
  const item={id,source,key:album.length,file:'photos/research/'+filename+'.jpg',title,when,caption,related,yearbookPage:!!school,contextOnly:!school,credit:school?school+' · Ancestry, U.S. School Yearbooks':library[source][0]}
  album.push(item)
  return item
 }
 const school='Saint Teresa’s Academy, Boise'
 const sandy=page(uber62.s,'sandyPortrait148','Sandra-Uberuaga-1958-Junior-Class','Sandra Uberuaga’s junior portrait','Boise · 1958 · Image 30 of 88','Sandra is second from the left in the bottom row, between Ken Turner and Betty Jo Van Camp.',school)
 const officers=page(uber62.s,'sandyOfficers148','Sandra-Uberuaga-1958-Class-Officers','Junior class president','Boise · 1958 · Image 26 of 88','The caption beside the upper photograph names Sandra Uberuaga as president of the junior class at Saint Teresa’s Academy.',school)
 const rick=page(uber62.rich,'rickBook92','Rick-Uberuaga-1967-Caldwell','Rick Uberuaga at Caldwell High','Caldwell · 1967 · Image 72 of 160','Rick is third from the left in the second row from the bottom. His name is printed beside the row and his family confirmed the identification.','Caldwell High School, Idaho')
 portrait20(uber62.s,sandy,680,2190,395,2195,3115)
 const card=page(50,'bill45_148','Bill-Ryan-1945-Registration','Bill’s signature at age 20','Boston · December 27, 1945 · Front','William John Ryan signed at the bottom right. He named his mother Catherine as his contact and described himself as an unemployed veteran.','',[53])
 const back=page(50,'bill45_148','Bill-Ryan-1945-Reverse','The registrar’s description of Bill','Boston · December 27, 1945 · Reverse','The reverse records blue eyes, brown hair, a height of 5 feet 11 inches and a weight of 150 pounds. The signature here belongs to the registrar.')
 const kay=page(152,'kayBirth148','Bridget-Catherine-Ryan-1923','Bridget Catherine Ryan in the birth index','Boston · 1923','Find Bridget Catherine just below Betty Virginia in the lower part of the Ryan column. The entry points to volume 2, page 106.')
 const ship=page(23,'cedric148','Anna-Murray-Cedric-1913','Aboard the Cedric','Queenstown to New York · September 1913','Lines 2–4 list Katherine, Anna and Julia Murray together. The ditto marks repeat Albany and the Brooklyn address.','',[clan.cath,clan.julia])
 const yearbooks=categories.Yearbooks,groups=categories['Group photographs']
 categories.Yearbooks=a=>[sandy,officers,rick].includes(a)||yearbooks(a)
 categories['Group photographs']=a=>a===officers||groups(a)
 return {sandy,officers,rick,card,back,kay,ship}
})()
const navy149=(()=>{
 const pdf='photos/research/Bill-Ryan-Seabees.pdf'
 function group(source,page,title,caption){
  const a={id:50,key:album.length,file:'photos/research/Bill-Ryan-Seabees-A4-'+page+'.jpg',source,pdf,title,when:'World War II · Company A · Group A-4 · Page '+page,caption,credit:'U.S. Navy Seabee Museum · 33rd Naval Construction Battalion'}
  album.push(a)
  return a
 }
 const front=group('navyFront149',66,'Bill Ryan and John Rynne in the front row','Count the six men sitting on the floor. Bill is third from the left and John is fourth. The caption names them as W. J. Ryan and J. F. Rynne.')
 const middle=group('navyMiddle149',31,'Bill in the center row','Bill stands third from the right in the middle row of twelve. The caption lists W. J. Ryan between R. B. Andrews and A. M. Pastore.')
 front.also=[153]
 portrait20(153,front,1216,736,182,1800,1225)
 front.related=[152]
 function census(year,source,title,caption,related){
  const a={id:153,key:album.length,file:'photos/research/Rynne-Cambridge-'+year+'.jpg',source,pdf,title,when:'Cambridge, Massachusetts · '+year,caption,credit:'National Archives · U.S. census',contextOnly:true,related}
  album.push(a)
  return a
 }
 const oak=census(1940,'john40_150','Michael and Bridget’s household','Lines 53–61 show the Rynne family. John is on line 56, immediately below Rita.',oak150)
 const family=census(1950,'john50_150','John, Kathleen and Francis','Lines 4–6 show the family of three. John’s occupation is recorded at the right.',[152,155])
 const groups=categories['Group photographs']
 categories['Group photographs']=a=>a===front||a===middle||groups(a)
 return {front,middle,pdf,oak,family}
})()
const paul152=(()=>{
 const pdf='photos/research/Paul-Landucci-St-Ignatius.pdf'
 const strip='photos/research/Paul-Landucci-Three-Portraits.jpg'
 const id=land.paul
 function page(year,title,caption,source){
  const a={id,key:album.length,file:'photos/research/Paul-Landucci-'+year+'.jpg',title,caption,when:'St. Ignatius · San Francisco · '+year,credit:'The Ignatian · St. Ignatius College Preparatory',yearbookPage:true,source,pdf}
  album.push(a)
  return a
 }
 const first=page(1968,'Paul’s freshman class','Read the rows across both pages. Paul is at the far right of the fourth row, marked in the margin. The name below is from the original caption.','paul68right152')
 const senior=page(1971,'Paul’s senior portrait','Paul P. Landucci is in the center of the top row on page 143, between Michael J. Lagomarsino and James T. Laveroni.','paul71si152')
 portrait20(id,senior,200,99,94,442,600)
 brothers26[2].contextOnly=true
 for(const a of brothers26.slice(0,2))a.pdf=pdf
 brothers26[1].yearbookPage=true
 const y=categories.Yearbooks,l=categories.Landucci
 categories.Yearbooks=a=>a===first||a===senior||y(a)
 categories.Landucci=a=>a===first||a===senior||l(a)
 return {first,senior,pdf,strip}
})()
const camp153=(()=>{
 const id=land.mary
 const item=(suffix,title,caption)=>{
  const a={id,key:album.length,source:'maryCamp153',file:'photos/research/Mary-Guerra-Campbell-1971'+suffix+'.jpg',title,when:'Campbell Union High School · 1971 · Page 30',caption,credit:'Ancestry · U.S. School Yearbooks',contextOnly:true,yearbookPage:!!suffix}
  album.push(a);yearbookPhotos.add(a)
  return a
 }
 const portrait=item('','Mary Guerra · possible match','The yearbook names this student Mary Guerra. The family thinks she may be the Mary listed with Paul Landucci. The identification remains tentative.')
 const page=item('-p30','Campbell yearbook page · possible match','Second column from the left, middle portrait. The editors list Banner Girl, Girls’ Sports and Photo Commission under Mary Guerra’s name. Her connection to Paul is unconfirmed.')
 portrait20(id,portrait,252,290,499,504,714)
 return {portrait,page}
})()
const school154=(()=>{
 const id=land.dennis,base='photos/research/',pdf=base+'Dennis-McMahon-Two-Graduations.pdf'
 function addPhoto(source,file,title,when,caption,extra={}){
  const a={id,key:album.length,source,file:base+file,title,when,caption,credit:library[source][0],...extra}
  album.push(a)
  yearbookPhotos.add(a)
  return a
 }
 const commission=addPhoto('campGroup154','Mary-Guerra-Photo-Commission-1971.webp','Photo Commission · possible match','Campbell Union High School · 1971','The caption lists Mary Guerra third in the front row, at the right with a camera. The school also lists Photo Commission under her individual portrait. The link to Paul Landucci’s family remains tentative.',{id:land.mary,contextOnly:true})
 const groups=categories['Group photographs']
 categories['Group photographs']=a=>a===commission||groups(a)
 const bell=addPhoto('bell154','Dennis-McMahon-Bellarmine-1962.jpg','Dennis at Bellarmine','San Jose · 1962','Dennis is at the left of the first row of three below the Shakespeare heading. His entry gives his full name and lists a classical diploma. The PDF pairs his portrait with the printed entry, omitting the street address.',{pdf})
 const senior=addPhoto('jay154','Dennis-McMahon-Creighton-1966.jpg','Dennis D. McMahon · senior portrait','Creighton University · 1966','Dennis’s portrait appears above the other photograph in the second column on page 43 of The Bluejay. He earned an A.B. in philosophy.',{pdf})
 const page=addPhoto('jay154','Dennis-McMahon-Bluejay-p43.webp','The Bluejay · senior portraits','Creighton University · 1966 · Page 43','Dennis is at the top of the second column, directly above Sharon McNabb.',{yearbookPage:true})
 const register=addPhoto('directory154','Dennis-McMahon-Bluejay-p304.webp','Creighton graduate directory','The Bluejay · 1966 · Page 304','The right column lists Dennis D. McMahon of Fremont, California, between David McLaughlin and Sharon McNabb.',{yearbookPage:true,contextOnly:true})
 portrait20(id,senior,268,297,530,535,805)
 return {commission,bell,senior,page,register,pdf}
})()
const linda155=(()=>{
 const id=land.linda,base='photos/research/',pdf=base+'Linda-Landucci-UCSB.pdf'
 function photo(file,title,when,caption,source,options={}){
  const a={id,key:album.length,source,file:base+'linda-ucsb-'+file,title,when,caption,credit:library[source][0],pdf,...options}
  album.push(a)
  if(!a.contextOnly)yearbookPhotos.add(a)
  return a
 }
 const face=photo('linda.jpg','Linda at UC Santa Barbara','La Cumbre · 1969 · Page 437','Detail from the residence staff photograph. Linda is at the far left of the middle row. Her family confirmed the identification.','lindaHead155')
 const officers=photo('officers.webp','Coventry Hall chair','UC Santa Barbara · 1967 · Page 430','Linda is second from the left in the front row of hall officers, between Diane Hilbert and Linda Nease.','lindaHall155')
 const coventry=photo('coventry.webp','The residents of Coventry Hall','UC Santa Barbara · 1967 · Page 430','Linda appears again in the lower photograph. She is second from the left in the second row from the front, between Karyl VanderLinden and Marilyn Monks.','lindaHall155')
 const westgate=photo('westgate.webp','Westgate Hall I','UC Santa Barbara · 1968 · Page 383','Linda, the resident assistant, is on the far left in the third row from the front, next to Jeanne Shumway.','lindaRA155')
 const staff=photo('staff.webp','Assistant head resident','UC Santa Barbara · 1969 · Page 437','Linda is first from the left in the middle row, next to Mrs. Gastineau. This group photograph is the source of Linda’s profile picture.','lindaHead155')
 const record=photo('marriage.jpg','Linda Landucci and Dennis McMahon','San Francisco · May 25, 1974','Their line in California’s marriage index lists Dennis D. McMahon and Linda J. Landucci, ages 29 and 26. The state file number is 51691. See page one of the PDF for a transcription.','lindaMarriage155',{contextOnly:true,also:[land.dennis],yearbookPage:true})
 const groups=[officers,coventry,westgate,staff],oldGroups=categories['Group photographs'],oldLanducci=categories.Landucci
 categories['Group photographs']=a=>groups.includes(a)||oldGroups(a)
 categories.Landucci=a=>groups.includes(a)||a===face||a===record||oldLanducci(a)
 portrait20(id,face,158,162,312,315,357)
 return {face,groups,record,pdf}
})()
const rickSchool158=(()=>{
 const id=land.rick,list=[],old=categories.Landucci
 function pair(year,source,title,caption){
  for(const page of [false,true]){
   const a={id,key:album.length,source,credit:library[source][0],yearbookPage:page,
    file:'photos/research/rick-sh-'+year+(page?'-page':'')+'.webp',
    title:page?'Sacred Heart yearbook page · '+year:title,
    when:'San Francisco · '+year,caption}
   album.push(a)
   yearbookPhotos.add(a)
   list.push(a)
  }
 }
 pair(1973,'rickSchool73','Rick’s senior portrait','Richard W. Landucci appears at the top left of page 44 in the 1973 Sacred Heart High School yearbook, next to Paul A. Larson.')
 pair(1971,'rickSchool71','Rick at Sacred Heart','The 1971 yearbook identifies Richard Landucci in the fourth row, fourth from the left, between Michael Lambert and Paul Larson.')
 categories.Landucci=a=>list.includes(a)||old(a)
 return list
})()
const brianTennis159=(()=>{
 const list=[],oldGroups=categories['Group photographs'],oldPortraits=categories.Portraits
 function photo(n,file,title,caption){
  const source='briPic159p'+n
  const a={id:37,key:album.length,file:'photos/research/brian-'+file+'.jpg',source,title,when:n<12?'The Court Reporter · February 2025':'Diablo Country Club · February 22, 2025',caption,credit:library[source][0]}
  album.push(a)
  list.push(a)
 }
 photo(15,'award','Brian’s doubles award','Brian with his 2024 USTA Northern California Player of the Year award for 18+ men’s 3.5 doubles. His family confirmed the club’s identification.')
 photo(16,'steve','Two Walnut Creek award winners','Steve Lehmer stands on the left and Brian Hennessy on the right at the Northern California awards ceremony.')
 photo(10,'sectionals','The Fence Crashers at Johnson Ranch','Brian stands at the far right in a white cap. The club names all seven players from left to right.')
 photo(11,'dinner','Team dinner at Zocalo','Brian is second from the front on the left side of the table. The caption lists Chris Alexander first and Brian second, clockwise from the left.')
 categories['Group photographs']=a=>list.slice(1).includes(a)||oldGroups(a)
 categories.Portraits=a=>a===list[0]||oldPortraits(a)
 return list
})()
const schoolPhotos160=(()=>{
 const oldGroups=categories['Group photographs'],oldFaces=categories.Portraits
 function make(id,file,source,title,when,caption,yearbookPage=false){
  const a={id,key:album.length,source,title,when,caption,credit:library[source][0],file:'photos/research/'+file,yearbookPage}
  album.push(a)
  if(id===35)yearbookPhotos.add(a)
  return a
 }
 const peter=make(34,'peter-gfa-1977.webp','peterTeam160','Peter with the Greens Farms soccer team','Westport News · October 28, 1977','Peter stands at the far right of the middle row, next to John Rosenau. The photograph and original caption appeared on page 32 after the Tri-State championship game. Photograph by Kaliff.')
 const face=make(35,'dave-fresh-1981.jpg','daveFresh160','Dave’s freshman portrait','Middlebury · 1981','David B. Hennessy of New Canaan, Connecticut. His entry in New Faces lists St. George’s School.')
 const page=make(35,'dave-fresh-page.webp','daveFresh160','New Faces · Page 9','Middlebury · 1981','Dave is fourth from the left in the fourth row. His name, hometown and school are printed below the portrait.',true)
 categories['Group photographs']=a=>a===peter||oldGroups(a)
 categories.Portraits=a=>a===face||oldFaces(a)
 return {peter,face,page}
})()
const siblings162=(()=>{
 const group=categories['Group photographs'],portrait=categories.Portraits
 function photo(id,file,source,title,when,caption){
  const a={id,key:album.length,file:'photos/research/'+file,source,title,when,caption,credit:library[source][0]}
  album.push(a)
  return a
 }
 const john=photo(31,'john-iii-memorial.jpg','johnIII','John Francis Hennessy III','Family memorial · 2021','The portrait published with John’s family memorial by F. Ruggiero & Sons. The date of the sitting is unknown.')
 const kath=photo(32,'kathleen-cappelli.jpg','cap162','Kathleen at Cappelli','Cappelli Development Company','The company’s leadership portrait of Kathleen Hennessy, director of architecture and design.')
 const ribbon=photo(32,'kathleen-ribbon.webp','ribbon162','Opening 3THIRTY3','New Rochelle · October 20, 2022','Kathleen is sixth from the left, immediately to the right of Louis Cappelli. The group gathered for the opening of 333 Huguenot Street.')
 categories['Group photographs']=a=>a===ribbon||group(a)
 categories.Portraits=a=>a===john||a===kath||portrait(a)
 return {john,kath,ribbon}
})()
const francis163=(()=>{
 const items=[
 ['portrait','ba163','Francis X. Hennessy, B.A.','Manhattan College · 1947','Francis’s senior portrait from the lower half of page 36. His entry lists Army service and the St. Thomas More Law Society.'],
 ['senior','ba163','The senior page','Manhattan College · 1947 · Page 36','Francis is pictured below Gerald L. Fitzgerald. Both men belonged to Beta Sigma and worked on The Quadrangle.'],
 ['beta','beta163','Beta Sigma','Manhattan College · March 1946 · Page 207','Francis X. Hennessy is on the membership list below the photograph. The names are alphabetical and the photograph has no position key.'],
 ['able','able163','Able Battery near Malmedy','Belgium · On the Way · Page 50','The top photograph shows the battery whose history Francis helped write. The photograph below shows tank destroyers near Recht. The captions do not identify Francis.']
 ].map(([file,source,title,when,caption],i)=>({id:531,key:album.length+i,file:'photos/research/fx-jr-'+file+'.jpg',source,title,when,caption,credit:library[source][0],contextOnly:i>1,yearbookPage:i===1||i===2}))
 album.push(...items)
 portraits[531]=items[0]
 for(const [name,subset] of [['Yearbooks',items.slice(0,3)],['Portraits',[items[0]]],['Group photographs',[items[2]]]]){
  const old=categories[name]
  categories[name]=a=>subset.includes(a)||old(a)
 }
 return items
})()
const wedding164={id:0,also:[15],key:album.length,file:'photos/research/john-barbara-1953.jpg',source:'wedding164',title:'John and Barbara leave St. Ignatius Loyola',when:'Manhattan · October 24, 1953',credit:'Hank Olen / New York Daily News, October 25, 1953, p. 6',caption:'Hank Olen photographed John Francis Hennessy Jr. and Barbara McDonnell leaving the church on Park Avenue. The Daily News published the photograph and caption the next day.'}
album.push(wedding164)
const draftCards166=new Map()
;(()=>{
 const make=(id,file,source,title,when,caption,extra={})=>{
  const a={key:album.length,id,file:'photos/research/'+file,source,title,when,caption,credit:library[source][0],...extra}
  album.push(a)
  return a
 }
 const portrait=make(land.philip,'philip-1937.jpg','galileo166','Philip Paul Landucci','Galileo High School · 1937','Philip’s portrait in the 1937 Telescope, San Francisco.')
 const page=make(land.philip,'galileo-1937.jpg','galileo166','The Galileo yearbook page','The Telescope · 1937','Philip Paul Landucci is second from the left in the top row.',{yearbookPage:true})
 portraits[land.philip]=portrait
 yearbookPhotos.add(portrait)
 yearbookPhotos.add(page)
 const records=[
 [416,'Philip Paul Landucci','16 Oct 1940','43995_03_00106-00053','43995_03_00106-00054',17709357,'Philip, 21, named his father Leonildo as his contact in San Francisco.'],
 [0,'John Francis Hennessy Jr.','19 Jul 1946','44027_12_00071-01050','44027_12_00071-01051',194936397,'John registered the day after he turned eighteen. He gave Georgetown University as his mailing destination and named his father as his contact.'],
 [531,'Francis X. Hennessy Jr.','30 Jun 1942','44027_12_00071-00982','44027_12_00071-00983',194936365,'Francis was a nineteen-year-old Manhattan College student. He named Caroline V. Hennessy as his contact.'],
 [153,'John Francis Rynne','16 Feb 1942','44016_06_00096-00111','44016_06_00096-00112',195444944,'John worked for the New England Confectionery Company in Cambridge. The registration date comes from the index. The date line on the back is blank.'],
 [50,'William John Ryan','27 Dec 1945','44016_05_00134-00786','44016_05_00134-00787',195695994,'Bill registered six days after leaving the Navy. The card lists him as a veteran and names his mother Catherine Ryan.'],
 [574,'James Martin Hennessy','23 Oct 1946','44027_12_00071-01022','44027_12_00071-01023',194936384,'James listed Manhattan College and named Raymond Whitaker as his contact three days after his eighteenth birthday.']
 ]
 for(const [id,name,date,front,back,pid,note] of records){
  draftCards166.set(id,[front,back].map((scan,j)=>{
   const side=j?'back':'front',source='card'+id+side[0]+'166'
   library[source]=['U.S. draft registration · '+name+' · '+side+' · Ancestry','https://www.ancestry.com/imageviewer/collections/2238/images/'+scan+'?pid='+pid]
   return make(id,'draft-'+id+'-'+side+'.webp',source,name+' · '+(j?'Registrar’s report':'Draft registration'),date,(j?'The reverse of the card records the registrar’s description of '+name+'.':note)+' Contact details and signatures are covered in this copy.',{contextOnly:true,draftCard:true})
  }))
 }
 for(const [category,items] of [['Portraits',[portrait]],['Yearbooks',[portrait,page]],['Landucci',[portrait,page,...draftCards166.get(land.philip)]]]){
  const prior=categories[category]
  categories[category]=a=>items.includes(a)||prior(a)
 }
})()
const goriStone167={key:album.length,id:land.maryL,also:[land.angeloG],file:'photos/research/gori-memorial.png',contextOnly:true,source:'goriGrave167',title:'Mary and Angelo Gori',when:'Holy Cross Catholic Cemetery · Colma, California',credit:library.goriGrave167[0],caption:'Their shared memorial in Hall 14 of the Holy Cross Mausoleum, grave 1146D. Mary’s name is above Angelo’s. Photograph by MP Graver.'}
album.push(goriStone167)
{
 const old=categories.Landucci
 categories.Landucci=a=>a===goriStone167||old(a)
}
const voyage168=[
 ['landucci-europa-news.png','europa167','Sgt. Philip P. Landucci aboard Europa','The San Francisco News · October 31, 1945 · Page 15','This paragraph names Philip on the voyage from Bremerhaven to Southampton. The newspaper published the notice seven weeks after the ship left Germany.'],
 ['uss-europa-1945.jpg','vessel168','USS Europa leaving Bremerhaven','Weser River · September 11, 1945','Passengers line the decks of USS Europa (AP-177) as she leaves Germany for Southampton. This is the departure described in Philip’s newspaper clipping. The photograph does not identify individual passengers.']
].map(([file,source,title,when,caption],j)=>({id:land.philip,key:album.length+j,file:'photos/research/'+file,source,title,when,caption,credit:library[source][0],contextOnly:true}))
album.push(...voyage168)
{
 const prior=categories.Landucci
 categories.Landucci=a=>voyage168.includes(a)||prior(a)
}
// Keep old album keys intact. Only the two portraits show Barbara in person.
const barbara169=(()=>{
 const pdf='photos/research/Barbara-McDonnell-Tower.pdf'
 function item(slug,source,title,when,caption,opts={}){
  const a={id:15,also:[],key:album.length,file:'photos/research/barbara-'+slug+'.webp',source,title,when,caption,credit:library[source][0],contextOnly:true,...opts}
  album.push(a)
  if(a.pdf)yearbookPhotos.add(a)
  return a
 }
 const group=item('welfare-1953','barbCouncil169','Barbara chairs the Welfare Council','Manhattanville · Class of 1953','Barbara is seated second from the left, between K. Dunne and K. R. Hanley. The caption on the facing page identifies her as chairman. Open the PDF to see the caption and photograph on the first two pages.',{contextOnly:false,yearbookGroup:true,pdf})
 const senior=item('senior-1953','tower53','Barbara Anne McDonnell’s senior page','Manhattanville · Class of 1953','Page 71 of Tower gives Barbara’s full name, her school in Noroton, her philosophy major and her chemistry minor. Her classmates remembered her laugh and her love of tennis and dancing.',{contextOnly:false,yearbookPage:true,pdf})
 const key=item('key-1953','barbKey169','The council’s names','Manhattanville · 1953 · Page 126','The caption lists B. McDonnell second among the seated students. Her surname breaks across two lines. The photograph appears on page 127.',{yearbookPage:true,pdf})
 const home=item('1940','barbHome169','The McDonnell household','Manhattan · 1940 census','Look for Barbara on line 14, between Mary and Margaret. The first two lines name her parents, James and Anna. This excerpt shows the family on sheet 2A, district 31-1352.',{related:[16,23]})
 const student=item('1950','barbStudent169','Barbara on line 21','Manhattan · 1950 census','The census lists an eighteen-year-old student named Barbara McDonnell at 217 Convent Avenue. Name, age and school point to Barbara. The full sheet is number 11 in district 31-1956.')
 const news=item('daily-1953','wedding164','The wedding in the Daily News','New York · October 25, 1953','The caption and the columns beneath Hank Olen’s photograph describe the ceremony. Eileen Buckley and Marie Spellman, two of Barbara’s Manhattanville classmates, appear among her bridesmaids.',{also:[0]})
 return {group,senior,key,home,student,news,pdf}
})()

// Newspaper text belongs in related records, outside the portrait and face indexes.
const burkePapers170=[
 {id:535,also:[],file:'photos/research/Shelley-Burke-Paxton-1970.jpg',source:'paxton170',title:'The Paxton puppet show',when:'November 22, 1970',caption:'The family confirms that Michelle Burke in the second paragraph is Shelley. The four classmates gave their first show the day before this report appeared.'},
 {id:532,also:[533,534,48,535,edmundBurke170],file:'photos/research/Robert-B-Burke-Worcester-1993.jpg',source:'burkeNotice170',title:'Robert B. Burke’s obituary',when:'April 4, 1993',caption:'The second paragraph names Robert’s wife Cynthia and all four children. Shelley appears here as Michelle Gallagher of Milton.'}
]
for(const item of burkePapers170)album.push(Object.assign(item,{key:album.length,contextOnly:true,namedInRecord:[item.id,...item.also]}))

// The family identified the middle portrait on the left. Preserve the printed spelling in the caption.
const burkeYearbook170={id:edmundBurke170,also:[],key:album.length,source:'dyBurke170',file:'photos/research/Burke-Dennis-Yarmouth-1978.jpg',title:'Edmund Burke II · Senior portrait',when:'Dennis-Yarmouth Regional High School · 1978',caption:'The family identified Edmund Burke II in the middle portrait on the left, labeled “Edmond Burke.” His ambition to fly appears on the last line beside the photograph.',yearbookPage:true}
album.push(burkeYearbook170)
yearbookPhotos.add(burkeYearbook170)
portrait20(edmundBurke170,burkeYearbook170,466,1630,548,2560,3344)

// Display a face in the profile tiles and keep the complete column in the viewer.
const robert172=(()=>{
 const jr=534
 function clipping(slug,source,title,when,caption,extra={}){
  const a={id:jr,also:[],key:album.length,source,file:'photos/research/Robert-Burke-'+slug+'.jpg',title,when,caption,...extra}
  album.push(a)
  return a
 }
 const holyoke=clipping('1981','burkeHolyoke172','Robert Burke · Holyoke','April 28, 1981','Robert appears at bottom left, below Forbes. The paragraph beside his portrait announces his appointment as manager at the Holyoke Shopping Center.',{faceBox:[38,1378,382,2448,1949]})
 const officer=clipping('1984','burkeOfficer172','Robert Burke · Longmeadow','January 9, 1984','Robert is fourth down on the left, between Batalha and Daniels. The announcement of his promotion to branch officer appears in the first column.',{faceBox:[64,1853,400,2423,2987]})
 portrait20(jr,officer,264,2053,400,2423,2987)
 const record={contextOnly:true,namedInRecord:[jr]}
 const wedding=clipping('wedding-1980','burkeWedding172','Mary Martha Joy and Robert Brendan Burke Jr.','July 15, 1980','The Daily Hampshire Gazette reports the June 21 ceremony at St. Brigid’s Church. Robert’s brother appears as Ned Burke of West Dennis.',{...record,namedInRecord:[jr,edmundBurke170],also:[edmundBurke170]})
 const bank=clipping('Shawmut-1981','burkeBank172','Shawmut appoints Burke','April 13, 1981','The announcement identifies Robert’s wife as Martha Joy and gives his field of study at the University of Massachusetts.',record)
 const dogs=clipping('dogs-1982','burkeDogs172','Dog biscuits at the drive-through','March 3, 1982','Robert described the regular visitors to his branch. The photographs show teller Tanya Orlando and Bob Whitehead with his beagle Fred. Robert is quoted in the article.',record)
 const notice=clipping('Springfield-1993','burkeSpringfield172','Robert B. Burke Sr. · Springfield notice','April 4, 1993','The second column identifies the pilot’s son Robert Jr. of Longmeadow and his three siblings.',{id:532,also:[533,jr,48,535,edmundBurke170],contextOnly:true,namedInRecord:[532,533,jr,48,535,edmundBurke170]})
 return {holyoke,officer,wedding,bank,dogs,notice}
})()

const john173=(()=>{
 const path='photos/research/JFH-'
 function record(source,slug,title,when,caption,extra={}){
  const a={id:0,also:[],key:album.length,source,file:path+slug+'.jpg',title,when,caption,contextOnly:true,namedInRecord:[0],...extra}
  album.push(a)
  return a
 }
 const deke=record('johnDke173','MIT-Technique-1951-p124','John with Delta Kappa Epsilon','MIT · Technique, 1951, p. 124','The family identifies John Francis Hennessy Jr. as the third man from the left in the front row of the Sigma Tau chapter. The caption reads “J. Hennesy.” His 1953 wedding notice confirms his fraternity membership. The 1950 chapter roster gives a different middle initial and class year, so that entry remains unresolved.',{contextOnly:false,namedInRecord:null,yearbookPage:true})
 yearbookPhotos.add(deke)
 const council=record('johnCouncil173','Stamford_Advocate_1959_04_30_22','MIT’s counselor in New Canaan','April 30, 1959','The Stamford Advocate announced John’s appointment to MIT’s Educational Council. He was the only member in the New Canaan area.')
 const home=record('johnHouse173','Earls-House-p178','The Boissonnas House','New Canaan · Photograph undated','William Earls photographed the rear of the house that John bought in 1963. Photograph from the Philip Johnson Glass House, reproduced on page 178 of the architectural survey. The next page of the PDF names John as the buyer.',{namedInRecord:null,also:[15],pdf:path+'New-Canaan-House-40.pdf'})
 const business=record('johnPresident173','Daily_News_1967_01_05_37','President of Syska & Hennessy','January 5, 1967','The announcement appears below the two portraits. The photographs show Keith Blinn and William Landa. John is named in the text.')
 const barbara=record('barbaraHope173','Bridgeport_Telegram_1968_07_11_34','Barbara McDonnell Hennessy · Project HOPE','July 11, 1968','The Bridgeport Telegram identifies Barbara as Mrs. John F. Hennessy Jr. of Logan Road. She helped organize the junior premiere of Oliver! to benefit Project HOPE.',{id:15,contextOnly:false,namedInRecord:null,related:[0],faceBox:[76,82,888,1080,3668]})
 const guild=record('johnGuild173','Connecticut_Post_1969_10_30_2','Silvermine Guild of Artists','October 30, 1969','John appears in the New Canaan trustee list between Mrs. Robert Colborn and Mrs. Henry Hopkin Jr.')
 const panel=record('johnPanel173','NBS-p118','The technical evaluation panel','National Bureau of Standards · 1973–75','John is the second name on printed page 118. The PDF includes the panel description and the rosters for both fiscal years.',{pdf:path+'NBS-Technical-Evaluation-Panel.pdf'})
 const ziegler=record('johnZiegler173','The_Cincinnati_Enquirer_1975_08_31_Page_1','A new director of international services','August 31, 1975','John described why the firm chose former White House press secretary Ron Ziegler.')
 const carey=record('johnCarey173','The_Star_Ledger_1976_02_25_30','An appointment to Battery Park City','February 25, 1976','UPI reported Governor Hugh Carey’s appointment of John the previous day. A letter from the authority confirms he was serving by August 1977.')
 const kin=[8,relative(1014).i,dorothy68.c]
 const notice=record('johnStep173','Newsday_Suffolk_Edition__1979_06_27_41','Charles McCarthy’s obituary','June 27, 1979','Newsday identifies Dorothy, John and Paul in the paragraph listing Charles’s survivors. The article also connects Charles to Syska & Hennessy.',{also:kin,namedInRecord:[0,...kin]})
 const senior=record('georgetown49','Georgetown-1949','John’s B.S. senior page','Georgetown · Ye Domesday Booke, 1949, p. 59','John is on the right in the middle row. The PDF also includes the Pathfinders and New York Club pages and the advertisement for his father’s firm. The club captions do not identify John individually.',{contextOnly:false,namedInRecord:null,yearbookPage:true,pdf:path+'Georgetown-1949.pdf'})
 yearbookPhotos.add(senior)
 georgetownPortrait.pdf=senior.pdf
 return {deke,council,home,business,barbara,guild,panel,ziegler,carey,notice,senior}
})()

const johnWar174=(()=>{
 const path='photos/research/john-hennessy-wwii/'
 const pdf=path+'John-Hennessy-Army-Reports.pdf'
 const documents=[{
  source:'johnLegion174',file:path+'legion-of-merit.jpg',pdf,
  title:'Legion of Merit · Award index card',when:'10 Sep 1946',
  caption:'The card names Lt. Col. John F. Hennessey, O-909203. His officer number links this spelling to John F. Hennessy in the Air Services Division reports. The card gives the date and number of the order. The full citation remains unlocated.'
 },...johnReports174.map(({source,date,when,title,caption},i)=>({
  source,when,title,caption,file:path+date+'.webp',thumb:path+date+'-small.webp',pdf:pdf+'#page='+(2+Math.floor(i/2))
 }))]
 return documents.map(item=>{
  const a={...item,id:1,also:[],key:album.length,contextOnly:true,namedInRecord:[1]}
  album.push(a)
  return a
 })
})()

const johnStar174={
 id:1,also:[],key:album.length,source:'johnStar174',file:'photos/research/john-hennessy-wwii/1956-11-24-standard-star.jpg',
 title:'John F. Hennessy · Iona College trustee',when:'Published 24 Nov 1956',faceBox:[0,47,631,631,3818],
 caption:'The Standard-Star printed this photograph when Iona College named John a lay trustee. The profile identifies him as president of Syska and Hennessy and reports his wartime service and Legion of Merit. The newspaper does not date the portrait.'
}
album.push(johnStar174)

const jrService175=(()=>{
 const path='photos/research/john-jr-air-force/'
 const pdf=path+'John-Hennessy-Jr-Air-Force.pdf'
 const items=[
  ['detroit-1953-a','engagement164','Lt. John F. Hennessy Jr.','7 Jul 1953','The Detroit News calls Barbara McDonnell’s fiancé a lieutenant in the first column of “New York Troth.” The notice continues in the next scan.'],
  ['detroit-1953-b','engagement164','The engagement notice continues','7 Jul 1953','The second column of “New York Troth” identifies Lieutenant Hennessy’s schools as Georgetown and MIT. Barbara and John planned an October wedding.'],
  ['daily-news-1953','wedding164','John’s Air Force command','25 Oct 1953','The right column of the Daily News wedding report identifies the Air Research and Development Command. The same paragraph mentions the University Club and Delta Kappa Epsilon.'],
  ['command-40','jrChart175','Air Research and Development Command','15 Apr 1952 · Page 40','Air Force Magazine illustrated the headquarters staff in Baltimore. This chart gives background on John’s command. It does not show John or identify his duty station.'],
  ['command-41','jrCenters175','The command’s research centers','15 Apr 1952 · Page 41','The right half of the chart shows research and testing centers across the United States. The photographs identify command leaders. John does not appear on the chart.']
 ]
 const scans=items.map(([file,source,title,when,caption],i)=>{
  const a={id:0,also:[],key:album.length,source,file:path+file+'.jpg',title,when,caption,contextOnly:true,pdf:pdf+'#page='+(i<3?3:4)}
  if(i<3)a.namedInRecord=[0,15]
  album.push(a)
  return a
 })
 return {scans,pdf}
})()

const elaineRoadshow176=[
 ['05_13','roadBridge176','An hour to reach the Bay Bridge','5 Feb 2016 · Page 13','Elaine Hennessy of Walnut Creek describes the drive home during Super Bowl week. The portrait is columnist Gary Richards. The exchange continues on page 18.'],
 ['05_18','roadMore176','The Bay Bridge bus lane','5 Feb 2016 · Page 18','In the first two columns, Elaine Hennessy asks about a bus lane and a different way to reach the bridge.'],
 ['10_13','roadTunnel176','At the Caldecott Tunnel','10 Feb 2016 · Page 13','A reader signing as Elaine Hennessy of Walnut Creek asks whom to call after seeing a driver change several lanes at once.']
].map(([file,source,title,when,description])=>{
 const a={id:47,also:[],key:album.length,contextOnly:true,source,title,when,
  file:'photos/research/elaine-roadshow/Oakland_Tribune_2016_02_'+file+'.jpg',
  caption:description+' The reader’s name and city match a family notice from 2010. The identification is likely.'}
 album.push(a)
 return a
})

const billPolice177=[
 ['billDuty133','1960-02-09-p8','Six Division 15 pallbearers','9 Feb 1960 · Page 8','The Boston Evening Globe lists William J. Ryan second among the six patrolmen who carried a fellow officer’s casket. His name, middle initial and Charlestown assignment make him a strong match for Bill.'],
 ['billAward133','1963-12-24-p5','Six Commended for Police Work','24 Dec 1963 · Page 5','The last line names William Ryan of Division 15. He and Sgt. John L. Nolan were the two Charlestown officers commended. The name and division make this a likely match for Bill.']
].map(([source,file,title,when,caption])=>{
 const clip={id:50,also:[],key:album.length,contextOnly:true,source,title,when,caption,
  file:'photos/research/bill-ryan-police/'+file+'.jpg'}
 album.push(clip)
 return clip
})

const gagerAlbum179='photos/research/patricia-gager/Patricia-Thoreen-Gager.pdf'
const patPhotos179=[
 ['appointment','patBank179','Chadwick Square branch manager','26 Sep 1958','Patricia is at left. The Evening Gazette announced her appointment alongside a promotion for George N. Hayeck.',1,[19,65,273,642,1300]],
 ['handshake','patState179','Patricia and Mrs. Leslie Sampson','27 Jun 1957','Patricia stands at left with her next opponent in the state championship. Photograph by Charles McCormick.',2,[12,15,245,585,579]],
 ['jacket','patRain179','After a rain-soaked round','15 Jul 1960','Beatrice Belliveau, left, and Patricia Gager, right, wring out a jacket. They were tied for second.',3,[332,23,266,603,970]],
 ['trophy','patCup179','The Worcester County trophy','16 Jul 1960','Patricia, far left, holds the trophy with runner-up Mrs. Davis White. The right panel shows Class B champion Bette Jane Warton.',3,[10,55,216,906,976]],
 ['color','patColor179','Patricia Thoreen Gager','Obituary portrait','The color version of the portrait printed with Patricia’s Worcester obituary.',5,[0,22,150,150,250]],
 ['upset','patState179','An upset in Belmont','27 Jun 1957','The Globe put Patricia’s victory across the top of the sports page.',2],
 ['draw','patAmateur179','A match at Wee Burn','19 Aug 1958','The Stamford Advocate lists Patricia Thoreen of West Boylston in the U.S. Women’s Amateur results.',2],
 ['playoff','patCup179','The first county playoff','16 Jul 1960','Paul N. Johnson’s report gives the nine-hole scores for Patricia Gager and Mrs. Davis White.',3],
 ['birdie','patGreen179','A birdie attempt on the 18th','22 Jul 1960','The caption names Mrs. John Gager at the U.S. Women’s Open. It does not identify the individual figures by position.',4],
 ['totals','patScores179','Four rounds at Worcester','24 Jul 1960','The last line gives the amateur’s scores under Mrs. John G. Gager of Worcester.',4],
 ['obituary','patNotice179','The Thoreen sisters and the Gager family','7 Apr 2010','The Telegram & Gazette names both parents, three sisters and two daughters. The portrait is Patricia’s.',5]
].map(([file,source,title,when,caption,page,faceBox])=>{
 const id=patricia179.i
 const a={id,also:[],key:album.length,source,title,when,caption,file:'photos/research/patricia-gager/'+file+'.jpg',pdf:gagerAlbum179+'#page='+page}
 if(faceBox)a.faceBox=faceBox
 else Object.assign(a,{contextOnly:true,namedInRecord:[id]})
 album.push(a)
 return a
})
portrait20(patricia179.i,patPhotos179[0],155,215,291,642,1300)

const jonesAlbum180='photos/research/jeralyn-jones/Jeralyn-Jones-Dallas-and-Boise.pdf'
const jonesPhotos180=[
 ['Hillcrest-1978-portrait.jpg','jonesSenior180','Hillcrest senior portrait','Dallas · 1978','Jeralyn is third from the left in the middle row. The family confirmed the identification on this labeled senior page.',6,[830,1140,209,1277,1767]],
 ['Hillcrest-1977-portrait.jpg','jonesJunior180','Hillcrest portrait','Dallas · 1977','Jeralyn is fourth from the left in the top row, immediately before Judy Jones.',6,[930,122,169,1275,1785]],
 ['baton.png','jonesHalftime180','Baton twirler at halftime','Hillcrest · 1978','Photograph 4 on page 208. The caption on page 209 names Jeralyn Jones as Hillcrest’s halftime baton twirler.',4,[54,13,239,351,816]],
 ['Hillcrest-1978-officers.jpg','jonesOfficers180','Panther Band officers','Hillcrest · 1978 · Page 206','In photograph 2 at upper right, Jeralyn stands second from the left. Page 207 identifies her as the band secretary.',5,[708,209,186,1277,1767]],
 ['Hillcrest-1978-twirler.jpg','jonesHalftime180','Clarinets and halftime','Hillcrest · 1978 · Page 208','Jeralyn is fourth from the left in the back row of the clarinet section in photograph 2. She also appears in photograph 4 at bottom right. Page 209 gives both captions.',5,[752,250,115,1277,1767]],
 ['Southwestern-1987.jpg','jonesMed180','Southwestern Medical School','Dallas · 1987 · Page 130','Jeralyn’s portrait is in the lower left above her printed name. The personal photographs at the top belong to Cindy Kelly’s entry.',1,[301,806,309,1136,1607]],
 ['practice.jpg','jonesPractice180','A new psychiatry practice','Boise · 23 Aug 1992','The Sunday Idaho Statesman carried Jeralyn’s portrait alongside the announcement.',2,[479,60,225,735,704]],
 ['award.jpg','jonesHonors180','Physician of the Year','Boise · 12 Nov 2013','The Idaho Statesman pictured Jeralyn in its report on her two awards.',3,[20,204,149,445,481]],
 ['Hillcrest-1978-band.jpg','jonesBand180','The band officers’ names','Hillcrest · 1978 · Page 207','Caption 2 names Jeralyn as secretary. The officers are pictured on the facing page, 206.',5],
 ['Hillcrest-1978-activities.jpg','jonesNames180','Clarinet and baton captions','Hillcrest · 1978 · Page 209','Read entries 2 and 4 for the photographs of Jeralyn on page 208.',4],
 ['coffee.jpg','jonesBoise180','Browsing the magazine rack','Boise · 1 Aug 1993','The Idaho Statesman interviewed Jeralyn a year after the move from San Francisco.',2],
 ['faculty.jpg','jonesHonors180','Outstanding Psychiatry Faculty award','Boise · 12 Nov 2013','The continuation of the Statesman article records the University of Washington award.',3]
].map(([file,source,title,when,caption,page,faceBox])=>{
 const a={id:385,also:[],key:album.length,source,title,when,caption,file:'photos/research/jeralyn-jones/'+file,pdf:jonesAlbum180+'#page='+page}
 if(faceBox)a.faceBox=faceBox
 else Object.assign(a,{contextOnly:true,namedInRecord:[385]})
 album.push(a)
 if(file.startsWith('Hillcrest')||file.startsWith('Southwestern')||file==='baton.png')yearbookPhotos.add(a)
 return a
})

const kerryDir181='photos/research/kerry-hennessy/'
const kerryDesign181=kerryDir181+'Kerry-Marie-Hennessy-Design.pdf'
const kerryCMU181=kerryDir181+'Kerry-Hennessy-Carnegie-Mellon.pdf'
const kerryPhotos181=[
 ["Academy-2015", "kerryTV181", "Television Academy portrait", "2015 · Annual report, page 6", "The caption identifies Kerry at the far right, beside Evan Chan.", 1, "face"],
 ["Bentley-Nov-18", "kerryVball181", "First-team volleyball honors", "Bentley · 18 Nov 2009", "The Oakland Tribune lists Kerry first on the All-BCL East girls’ volleyball first team.", 2, "named"],
 ["Bentley-Nov-25", "kerryRoster181", "The all-league roster", "Bentley · 25 Nov 2009", "The Tribune printed the same first-team selection again the following Wednesday.", 2, "named"],
 ["Education", "kerrySchool181", "Bentley and Carnegie Mellon", "Classes of 2010 and 2015", "The education section of Kerry’s résumé also lists two summers at Diablo Valley College.", 2],
 ["Crucible-credits", "kerrySalemPlan181", "Assistant scenic designers", "The Crucible · 2013", "The production team credits Kerry Hennessy and David Peters.", -3, "named"],
 ["Crucible-model", "kerryModels181", "The woods of Salem", "The Crucible · 2013", "Kerry’s final model shows the trees leaning over the stage.", -3],
 ["Aliens-plan", "kerryPlans181", "The Aliens floor plan", "Carnegie Mellon · 7 Feb 2014", "The credit block on the right names Kerry twice, as set designer and drafter.", -2, "named"],
 ["Aliens-model", "kerryAliens181", "A miniature backyard", "The Aliens · 2014", "The model shows how the audience would sit around the picnic table and tires.", -1],
 ["Aliens-stage", "kerryAliens181", "The finished backyard", "The Aliens · 2014", "The picnic table, chairs and fence from the model fill the John Wells Video Studio.", -1],
 ["Opera-model", "kerryOpera181", "The patchwork wall", "The Beggar’s Opera · 2014", "A model from Kerry’s portfolio shows the layered panels of the backdrop.", -4],
 ["Opera-stage", "kerryOpera181", "The wall onstage", "The Beggar’s Opera · 2014", "Kerry’s finished set in the Chosky Theatre at Carnegie Mellon.", -4],
 ["Stage-credits", "kerryTheater181", "Four Carnegie Mellon productions", "2013–2015", "Kerry’s résumé lists two productions as scenic designer and two as assistant scenic designer.", -5],
 ["AGT-13", "kerryAGT13181", "America’s Got Talent, season 13", "Design credits", "Kerry’s name appears under assistant art director on the opening page.", 4, "named"],
 ["AGT-15", "kerryAGT15181", "America’s Got Talent, season 15", "Design credits", "Kerry and Travis O. Deck assisted art director Gregg Rainwater.", 4, "named"],
 ["Emmys-credits", "kerryEmmy181", "The 75th Emmy Awards design team", "Art Directors Guild · 2025 program", "Alana Billingsley and Kerry Hennessy share the art direction credit for the broadcast.", 5, "named"],
 ["Emmys-stage", "kerryStage181", "The Emmy Awards stage", "75th Emmy Awards", "The design team’s photograph shows the stage that Kerry helped design.", 5]
].map(([file,source,title,when,caption,page,kind])=>{
 const a={id:38,also:[],key:album.length,source,title,when,caption,file:kerryDir181+file+'.jpg',
  pdf:(page<0?kerryCMU181:kerryDesign181)+'#page='+Math.abs(page)}
 if(kind==='face')a.faceBox=[333,13,139,500,205]
 else a.contextOnly=true
 if(kind==='named')a.namedInRecord=[38]
 album.push(a)
 return a
})

const finnDir182='photos/research/finn-brown/'
const finnAlbum182=finnDir182+'Finn-Brown-Boise-Harvard-Aqua.pdf'
const finnPages182=finnDir182+'Finn-Brown-Original-Pages.pdf'
const finnPhotos182=[
 ['Finnian-Brown-Y-Combinator','finnYC182','Finnian Brown','Y Combinator · Winter 2024 cohort','Y Combinator’s founder directory identifies Finn as CEO of Aqua Voice and a member of Harvard’s Class of 2019.',1,'portrait'],
 ['Finn-Brown-Aqua-Voice-Founders','finnFounders182','The Aqua Voice founders','Y Combinator','Finn Brown and Jack McIntire outside Y Combinator. Fondo names both founders without specifying who is on each side.',4,'group'],
 ['Jack-Brown-2023','brown','Jack Brown’s fifteen grandchildren','Wood River Weekly · 13 Dec 2023','The middle column names Finn and Reverie together. The portrait shows their grandfather Jack.',1],
 ['Boise-2014','finnState14182','Boise High at Borah','14–15 Mar 2014 · Page 42','The left column lists Finn and Drew Meyers in a tie for third in Class A policy debate.',2],
 ['Boise-2015','finnState15182','Boise High at Madison','13–14 Mar 2015 · Page 3','A year later, the same pair shared third place again. Look under Policy on the left.',3],
 ['Thesis-2019','finnThesis182','Finn’s economics thesis','Harvard · 2019','The Reverse Pit of Doom: The Effect of Bank Behavior on Output during the Panic of 1873. Jeremy Stein advised Finn.',4],
 ['Harvard-2019','finnThesis182','Harvard’s thesis register','Economics · Page 27','The sixth entry pairs Finnian Brown with his adviser and thesis title.',4]
].map(([file,source,title,when,caption,page,kind])=>{
 const a={id:389,also:[],key:album.length,source,title,when,caption,file:finnDir182+file+'.jpg',pdf:(kind?finnAlbum182:finnPages182)+'#page='+page}
 if(kind==='portrait')a.faceBox=[36,17,128,200,200]
 if(!kind)Object.assign(a,{contextOnly:true,namedInRecord:[389]})
 album.push(a)
 return a
})
portrait20(389,finnPhotos182[0],100,81,128,200,200)

const reviDir183='photos/research/reverie-brown/'
const lisaDir184='photos/research/lisa-barini-garcia/'
const reviAlbum183=reviDir183+'Reverie-Brown-Boise-Wesleyan-Utah.pdf'
const lisaAlbum184=lisaDir184+'Lisa-Barini-Garcia-Album.pdf'
function profileRecords184(id,dir,pdf,rows){
 return rows.map(([file,source,title,when,caption,page,kind='record'])=>{
  const a={id,key:album.length,also:[],source,title,when,caption,file:dir+file,pdf:pdf+'#page='+page}
  if(kind==='record')Object.assign(a,{contextOnly:true,namedInRecord:[id]})
  if(kind==='group')Object.assign(a,{contextOnly:true,groupRecord:true})
  if(kind==='yearbook')yearbookPhotos.add(a)
  album.push(a)
  return a
 })
}
const reviPhotos183=profileRecords184(390,reviDir183,reviAlbum183,[
 ['Wesleyan-2024.jpg','reviWes183','Revi Brown, No. 14','Wesleyan · 2024','Wesleyan’s 2024 roster portrait of Revi Brown, pitcher and outfielder from Boise High.',5,'photo'],
 ['Early-Portrait.jpg','reviTufts183','An early Cardinals portrait','Wesleyan · 2021 recap','The athletic department paired this portrait with its account of the Tufts doubleheader.',5,'photo'],
 ['Pitching.jpg','reviWes183','In the pitching circle','Wesleyan · 2024 roster','Revi delivers a pitch in her No. 14 jersey. Photograph by Sam Robinson, Wesleyan Athletics.',6,'photo'],
 ['Batting.jpg','reviWes183','At the plate','Wesleyan · 2024 roster','Revi at bat. Photograph by Helen Deretchin, Wesleyan Athletics.',6,'photo'],
 ['Cardinals.jpg','reviWes183','With the Cardinals','Wesleyan · 2024 roster','Revi celebrates with teammates. Photograph by Max Forstein, Wesleyan Athletics.',6,'photo'],
 ['Tufts-2021.jpg','reviTufts183','The Tufts doubleheader','Wesleyan · 24 Apr 2021','Wesleyan’s game report identifies Revi in the pitching photograph.',5,'photo'],
 ['State-Title.png','reviWin183','The winning hit','Idaho Statesman · 20 May 2018','The sports front describes the bases-loaded single that brought Grace Shimatsu home in the eighth.',1],
 ['Boise-Team.jpg','reviTeam183','Boise High’s championship team','Idaho 5A softball · 2018','The tournament booklet identifies Boise High School. Individual players are unnamed in the caption.',1,'group'],
 ...[2016,2017,2018,2019].map(y=>['Academic-'+y+'.png','revi'+String(y).slice(2)+'183','All-academic softball · '+y,'Boise High · '+y,'The Boise softball list names '+(y===2019?'Revi':'Reverie')+' Brown.',2]),
 ['Utility.png','revi19183','Honorable mention','Idaho Statesman · 2 Jun 2019','Revi appears among the utility players on the conference list.',2],
 ['Signing.png','reviSign183','Boise’s signing list','Idaho Statesman · 7 Feb 2019','The last line names Boise’s Revi Brown and Wesleyan in Connecticut.',5],
 ['Valley-Visions-33.jpg','reviWrite183','Two pieces by Reverie','Valley Visions · 2019, p. 33','The left column tells a story about a semipermeable membrane. The right holds her letter to a favorite place on the mountain.',4],
 ['NESCAC.png','reviNescac183','All-Academic Team','NESCAC · Spring 2024','The entry for Revi Brown lists softball, graduate standing and Boise, Idaho.',6],
 ['All-District.png','reviCsc183','Academic All-District','College Sports Communicators · May 2024','Revi appears in the list of Wesleyan softball honorees.',6],
 ['White-Coat.jpg','reviCoat183','Utah’s Class of 2029','Kingsbury Hall · 15 Aug 2025','The university identifies the class in its white coat ceremony photograph. The caption does not identify individual students.',7,'group']
])
reviPhotos183[0].faceBox=[110,0,1280,1500,2000]
portrait20(390,reviPhotos183[0],750,640,1280,1500,2000)
const lisaPhotos184=profileRecords184(brownFamily.lisa,lisaDir184,lisaAlbum184,[
 ['Stony-Brook-1982.jpg','lisaSenior184','Lisa Barini at Stony Brook','Class of 1982 · Specula','Lisa’s senior portrait, cropped from the second photograph in the top row on page 84.',1,'yearbook'],
 ['Times-News-1998.png','lisaFront184','Outside the law firm','Twin Falls · 12 Apr 1998','Darin Oswald photographed Lisa for the front page of the Times-News. The caption identifies her by name.',4,'photo'],
 ['Specula-84.jpg','lisaSenior184','The complete senior page','Stony Brook · 1982, p. 84','Lisa is second from the left in the top row. Her caption gives her degree in political science.',2,'yearbook'],
 ['Senior-Caption.jpg','lisaSenior184','Lisa’s yearbook caption','Stony Brook · 1982','The original portrait with Lisa’s printed name and degree.',1,'yearbook'],
 ['Intern-1987.png','lisaIntern184','A county appointment','Twin Falls · 14 Oct 1987','The commissioners recorded Lisa’s appointment as a legal intern in the October minutes.',3],
 ['Partner-1993.png','lisaPartner184','The partnership announcement','Twin Falls · 15 Aug 1993','The firm announces its new partner after her five years in the county public defender’s office.',3],
 ['Corporation-1993.png','lisaCorp184','Lisa’s professional corporation','Twin Falls · 19 Sep 1993','An entry from the newspaper’s list of Magic Valley incorporations.',3],
 ['Qualls-1997.png','lisaHorse184','Remembering Tim Qualls','Twin Falls · 25 May 1997','Lisa recalls a neighbor’s tulips, a few wandering cows and the former police chief’s sense of humor.',5],
 ['Interview-1998.png','lisaInterview184','Neighbors in Twin Falls','Times-News · 12 Apr 1998, A7','Lisa describes the families whose everyday lives seldom made the news.',5],
 ['Law-Firm-1998.png','lisaInterview184','A partner reflects','Times-News · 12 Apr 1998, A7','Lisa reflects on changes in her profession and on prejudice she still encountered.',5],
 ['Advocate-2018.jpg','bariniMemorial','The Idaho State Bar remembers Lisa','The Advocate · Sep 2018, p. 49','Lisa’s memorial recounts her life in New York and Idaho. Its printed dates put her age at 57, though the text says 58.',6,'photo']
])
lisaPhotos184[2].faceBox=[700,454,550,2450,3405]
lisaPhotos184[3].faceBox=[12,12,554,578,865]
lisaPhotos184[10].faceBox=[143,176,834,1836,2376]

const aliceDir185='photos/research/alice-kinnelly/'
const aliceAlbum185=aliceDir185+'Alice-Kinnelly-OGrady.pdf'
const alicePhotos185=[
 ["1870", "alice1870185", "The Kennelly household", "Highland · 1870", "Lines 31–36 list Michael, Ellen and four daughters. One-year-old Alice is on the last line.", 2, [12, 13, 14]],
 ["1875", "alice1875185", "Sullivan County on line 35", "Highland · 1875", "Look on the left page, lines 30–37, under Kinley. The birthplace column distinguishes Alice from her three older sisters.", 2, [12, 13, 14]],
 ["1880", "alice1880185", "At school in Highland", "Highland · 1880", "The family appears on lines 35–42. The enumerator wrote “At School” beside Alice, ten.", 2, [12, 13, 14]],
 ["bride", "alicebride185", "Alice’s marriage entry", "Port Jervis · 27 Apr 1898", "The left column lists Alice Kinnelly immediately above Kinnar. Her entry gives number 7037.", 3, [12]],
 ["groom", "alicegroom185", "John’s marriage entry", "Port Jervis · 27 Apr 1898", "Read the last of three O’Grady entries. John J. of the Port Jervis entry shares number 7037 with Alice.", 3, [9]],
 ["1900", "alice1900185", "The O’Gradys on East 109th Street", "Manhattan · 1900", "Lines 38 and 39 record John J. and Alice E. O’Grady, married two years. The entry gives May 1869 for Alice.", 3, [12, 9]],
 ["1905", "alice1905a185", "A family across two pages", "Manhattan · 1905", "The parents and Dorothy are at the bottom of page 46. Their son John appears at the top of page 47.", 4, [12, 9, 8, 492]],
 ["1910", "alice1910185", "Three children born, two living", "Manhattan · 1910", "On line 51, read columns 10 and 11. Dorothy and John appear directly below their mother. This page gives no name for another child.", 5, [12, 8, 492]],
 ["1915", "alice1915185", "The family on East 111th Street", "Manhattan · 1915", "Left page, lines 16–20. The index lists Alice as E Alice O’Gready. The address matches her funeral notices.", 5, [12, 9, 8, 492]],
 ["Times", "aliceTimes185", "Alice’s notice in The New York Times", "18 Apr 1917 · Page 13", "The notice identifies Alice as John J. O’Grady’s wife and gives her maiden name as Kinnelly.", 1, [12, 9]],
 ["Tribune", "aliceTribune185", "The funeral notice in the Tribune", "19 Apr 1917 · Page 7", "The family announced a requiem Mass at St. Cecilia’s and burial at St. Raymond’s Cemetery.", 1, [12, 9]],
 ["church", "alicechurch185", "St. Cecilia’s on East 106th Street", "King’s Handbook of New York City · 1893, p. 405", "An earlier view of the church named in Alice’s funeral notices. The photograph predates her funeral by 24 years.", 6, []]
].map(([file,source,title,when,caption,page,ids])=>{
 const a={id:12,also:[],key:album.length,source,title,when,caption,contextOnly:true,related:ids.filter(i=>i!==12),file:aliceDir185+file+'.jpg',pdf:aliceAlbum185+'#page='+page}
 if(ids.length)a.namedInRecord=ids
 album.push(a)
 return a
})

const franDir186='photos/research/francis-rynne/'
const franAlbum186=franDir186+'Francis-Rynne-Cambridge-Canton.pdf'
const franPhotos186=profileRecords184(155,franDir186,franAlbum186,[
 ['portrait.png','franSenior186','Francis John Rynne','English High School · 1967','Fran’s senior portrait from the right column of the yearbook page.',1,'yearbook'],
 ['senior.jpg','franSenior186','Fran’s senior page','English High School · 1967','Second down on the right. Fran listed golf and bowling as hobbies and Bentley or Boston State as possible colleges.',1,'yearbook'],
 ['captain.png','franRoom186','Baseball co-captain','English High School · 1967','The caption under the Room 119 portrait names Francis Rynne.',2,'yearbook'],
 ['room-119.jpg','franRoom186','Room 119','English High School · 1967','Fran appears at lower right beneath his classmates’ account of his three sports.',1,'yearbook'],
 ['football.jpg','franVarsity186','The undefeated varsity squad','English High School · Fall 1966','Middle row, third from the left counting the assistant coach. Fran wears number 80.',3,'yearbook'],
 ['hockey.jpg','franHockey186','The English High hockey team','English High School · 1967','Fran stands third from the left in the front row, between Chip Hoar and Mike Sullivan.',4,'yearbook'],
 ['ends.jpg','franEnds186','The senior ends','English High School · 1967','The text names Fran as an end. The action photographs do not identify individual players.',3],
 ['baseball.png','franBase186','Four hits in four at-bats','The Boston Globe · May 11, 1966','The school baseball roundup credits Fran with four hits against Latin.',2],
 ['clinic.png','franClinic186','A Saturday baseball clinic','The Boston Sunday Globe · April 2, 1967','Fran appears at the end of the list of players who attended.',2],
 ['score.png','franGoal186','English 3, Dorchester 0','The Boston Globe · February 7, 1967','The box score lists Rynne at right wing and credits him with one goal.',4],
 ['1970.png','fran70186','The first Navy listing','Boston · January 1, 1970','Francis J., John Francis and Kathleen B. appear together. The last column gives their previous address.',5],
 ['1972.png','fran72186','The family in Roslindale','Boston · January 1, 1972','The original page places the family under Delano Court. The index mistakenly uses the preceding heading, Dale Street.',5],
 ['chieftains.png','franPossible186','Possible match · Dorchester Chieftains','The Patriot Ledger · January 3, 1967','The paper names a scorer called Fran Rynne without giving his age or school. His identity remains open.',4,'group']
])
franPhotos186[10].related=[152,153]
franPhotos186[11].related=[152,153,156]
;[[31,20,514,585,715],[2228,1504,514,2898,3909],[50,139,450,583,908],[1747,2876,450,2823,3931],[1055,753,138,2898,3909],[1343,802,214,2833,3909]].forEach((box,i)=>franPhotos186[i].faceBox=box)
portrait20(155,franPhotos186[0],288,277,514,585,715)
const franWedding186=profileRecords184(rynne124.deborah,franDir186,franAlbum186,[
 ['ledger.png','franLedger186','Deborah Donovan in her wedding gown','The Patriot Ledger · June 21, 1973','Photograph by Pagar Studios. The final paragraph identifies both of Fran’s schools.',6,'photo'],
 ['globe.png','franGlobe186','Deborah’s bridal portrait','The Boston Sunday Globe · June 24, 1973','The announcement names the newlyweds, both sets of parents and the couple’s plans for a trip to Bermuda.',6,'photo']
])
for(const a of franWedding186)a.related=[155]
franWedding186[0].faceBox=[18,52,233,286,1626]
franWedding186[1].faceBox=[25,38,236,295,856]

const maryDir187='photos/research/mary-larson/',maryAlbum187=maryDir187+'Mary-Veronica-Ryan-Larson.pdf'
const maryPhotos187=[
 ["Mary.jpg","maryBirth187","Mary Veronica Ryan’s birth index","Massachusetts birth index · Boston, 1922","In the corrections and additions, follow the repeated given name Mary down to Veronica. The entry points to volume 220, page 26.",2,[148]],
 ["Jim.jpg","maryJim187","Jim’s full name at birth","Massachusetts birth index · Boston, 1920","Godfrey James Larson appears in the Boston index for 1920, volume 1, page 14.",1,[149]],
 ["1930.jpg","maryRyan187","Four Ryan children in Boston","1930 census · Boston, Ward 8, sheet 3A","Lines 41–46 list Neal J. and Catherine with Mary, Katharine B., William J. and Teresa. Mary is seven on line 43.",2,[52,53,148,152,50,157]],
 ["Bride.jpg","maryBride187","Mary Ryan’s marriage entry","Massachusetts marriage index · Ryan, 1940","Near the bottom of the page, Mary follows Martin. Her Boston entry gives 1940, volume 10, page 211.",1,[148]],
 ["Groom.jpg","maryGroom187","Godfrey J. Larson’s marriage entry","Massachusetts marriage index · Larson, 1940","Look below Gladys Gertrude for Godfrey J. The Boston year, volume and page agree with Mary Ryan’s entry.",1,[149]],
 ["43.jpg","mary43187","The Larsons in 1943","Boston list of residents · 1943","Godfrey J. Larson, an electrician, and Mary appear together on Harrison Avenue.",3,[148,149]],
 ["44.jpg","mary44187","The Larsons in 1944","Boston list of residents · 1944","The electrician at the same address appears as James. He and Mary are each one year older.",3,[148,149]],
 ["46.jpg","mary46187","The Larsons in 1946","Boston list of residents · 1946","Godfrey and Mary now appear on Washington Street. The city lists his occupation as chauffeur.",3,[148,149]],
 ["Census.jpg","maryHome187","Elizabeth with her parents","1950 census · Wilmington, sheet 10","Lines 18–20 show Godfrey, 30, Mary, 27, and Elizabeth, nine. The index reads Mary T., but the handwritten initial is unclear.",3,[148,149,343]],
 ["wedding53.png","maryWedding187","Bill and Eleanor’s wedding","The Patriot Ledger · November 11, 1953, p. 10","The report names Godfrey J. Larson Jr. of Wilmington as best man. The name, town and family connection point to Jim. Mary is absent from the text. The original column is split in two here.",7,[50,51]],
 ["report.jpg","maryAudit187","A thank-you from the town accountant","Burlington town report · 1973–74, p. 130","Patrick J. Mullin thanks Mrs. Larson and two colleagues. The dates and office fit Mary, but Mullin gives no first name.",4,[]],
 ["father79.png","maryFather187","Godfrey and Jim in one notice","The Boston Globe · November 23, 1979, p. 48","The notice for Godfrey G. Larson identifies his son as Godfrey J. (Jim) Larson of Burlington.",7,[godfreyLarson188,149]],
 ["mother80.png","maryMother187","Mary’s mother, Mary C. Ryan","The Boston Globe · March 9, 1980, p. 59","The notice for Mary C. (Penney) Ryan names her daughter Mrs. Mary V. Larson of Burlington and the other three Ryan children.",6,[53,52,148,152,50,157]],
 ["mem.png","maryTown187","Burlington remembers Mary","Burlington annual report · 2020, p. 8","Mary’s line at the foot of this excerpt gives her date of death, her position as assistant town accountant and her retirement year, 1988.",4,[148]],
 ["jimob.png","maryJimOb187","Jim’s Globe obituary","The Boston Globe · October 13, 2006, p. 58","Jim’s notice names Mary V. (Ryan), Elizabeth Devine and James Larson. The last line records his membership in Local 25.",5,[149,148,343,150,151,347]],
 ["sister07.png","marySister187","Mary in Kathleen’s notice","The Boston Globe · July 10, 2007, p. C7","Kathleen (Ryan) Rynne’s notice names her sisters Mary Larson of Burlington and Theresa Hinckley of Osterville and her brother William Ryan of Quincy.",6,[152,148,157,50,153,155]],
 ["maryob.png","maryOb187","Mary’s Globe obituary","The Boston Globe · January 23, 2020, p. C7","Mary’s notice names her husband Jim, their children and grandchildren, and all three of her siblings. It gives Chestnut Hill Cemetery in Burlington as her burial place.",5,[148,149,343,150,50,157,152,151,347]]
].map(([file,source,title,when,caption,page,ids])=>{
 const a={id:148,also:[],key:album.length,source,title,when,caption,contextOnly:true,related:ids.filter(i=>i!==148),file:maryDir187+file,pdf:maryAlbum187+'#page='+page}
 if(ids.length)a.namedInRecord=ids
 if(source==='maryWedding187')a.related.push(149)
 album.push(a)
 return a
})

const timDir188='photos/research/tim-reed/',timAlbum188=timDir188+'Tim-Reed-Lincoln-Sudbury.pdf'
const timPhotos188=profileRecords184(349,timDir188,timAlbum188,[
 ['Timothy-Reed-Portrait.jpg','timPortrait188','Timothy Reed’s senior portrait','Lincoln-Sudbury · Class of 1973','The formal portrait is labeled Timothy Reed. The school, hometown and report naming his brother Dave make this a strong match.',1,'yearbook'],
 ['Tim-Reed-Candid.jpg','timCandid188','Tim Reed’s candid photograph','Lincoln-Sudbury · Class of 1973','The top left photograph on page 29 appears under Tim Reed in the senior index.',1,'yearbook'],
 ['1973-Portraits-p128.jpg','timPortrait188','The formal portraits on page 128','Lincoln-Sudbury · The Dyad, 1973','Timothy Reed is at the far right of the third row, beside Roberta Reed.',1,'yearbook'],
 ['1973-Candid-p29.jpg','timCandid188','The senior page with Tim Reed','Lincoln-Sudbury · The Dyad, 1973','The top left photograph carries Tim’s name. Kerry Norris, Patti MacKinnon and Dave McPherson share the page.',1,'yearbook'],
 ['1973-Index.jpg','timIndex188','Tim in the senior index','Lincoln-Sudbury · The Dyad, 1973','The index lists Tim Reed on page 29, separately from Arthur and Roberta Reed.',1],
 ['1971-Class-Photo.jpg','timClass188','The lecture hall group','Lincoln-Sudbury · The Dyad, 1971','The lower photograph lists Tim Reed second in the second row.',3,'group'],
 ['1971-Varsity-Hockey.jpg','timVarsity188','Varsity hockey team','Lincoln-Sudbury · The Dyad, 1971','The team caption places T. Reed between G. Peterson and Tom Calkins in the back row.',3,'group'],
 ['1971-Hockey-Action-p173.jpg','timAction188','A play at the net','Lincoln-Sudbury · The Dyad, 1971, p. 173','The caption names Tim Reed, defenseman Swan and goalie deMont during a play near the goal.',3,'group'],
 ['1973-Hockey-p47.jpg','timIce188','The 1973 hockey roster','Lincoln-Sudbury · The Dyad, 1973, p. 47','The first row lists T. Reed sixth. The second row lists D. Reed second. Both identifications rely on initials.',2,'group'],
 ['1973-Lacrosse-p77.jpg','timLax188','Varsity lacrosse team','Lincoln-Sudbury · The Dyad, 1973, p. 77','The caption lists T. Reed sixth in the front row and D. Reed in the third row. The action photographs have no individual labels.',5,'group'],
 ['1970-12-30-Globe.png','timNewton188','A goal against Newton South','The Boston Globe · December 30, 1970','Tim Reed scored 4 minutes and 30 seconds into the second period.',4],
 ['1971-01-03-Globe.png','timBedford188','The opening goal against Bedford','The Boston Globe · January 3, 1971','The first-period scoring summary credits Tim Reed with a goal at 0:22.',4],
 ['1971-02-20-Sun.png','timActon188','The end of a shutout bid','The Sun, Lowell · February 20, 1971','Tim scored early in the final period against Acton-Boxboro.',4],
 ['1971-02-24-Globe.png','timWestwood188','Three teammates against Westwood','The Boston Globe · February 24, 1971','The combined totals for Tim Reed, Ted Barnicle and Jack Sheehan were seven goals and eight assists.',4],
 ['1972-12-27-Sun.png','timBrothers188','Tim scores with an assist from Dave','The Sun, Lowell · December 27, 1972','The reporter identifies Dave as Tim’s brother. These three excerpts follow the original article in reading order.',2],
 ['1973-06-08-Globe.png','timStar188','The lacrosse All-Star list','The Boston Globe · June 8, 1973','Look under second-team defense for Tim Reed of Lincoln-Sudbury. Peter Reed of Concord-Carlisle is a different player.',5],
 ['1988-Crawford-Reed-Globe.png','timFather188','Crawford Reed’s Globe obituary','The Boston Globe · July 17, 1988','The obituary names Theresa and all three sons, records Tim’s middle initial and describes Crawford’s role in Sudbury youth hockey.',6]
])
for(const a of timPhotos188){
 if(a.groupRecord)yearbookPhotos.add(a)
 if(['timIce188','timLax188'].includes(a.source))a.related=[350]
 if(a.source==='timBrothers188'){a.namedInRecord=[349,350];a.related=[350]}
 if(a.source==='timFather188'){a.namedInRecord=[348,157,349,350,351];a.related=[348,157,350,351]}
}
portrait20(349,timPhotos188[0],193,234,361,387,566)

const tifDir189='photos/research/tiffany-purington/',tifAlbum189=tifDir189+'Tiffany-Larson-Purington.pdf'
const tifPhotos189=profileRecords184(151,tifDir189,tifAlbum189,[
 ['portrait.jpg','tifPortrait189','Tiffany Marie Larson’s senior portrait','Haverhill High School · Class of 2002','The portrait appears beside Tiffany’s name on page 121.',1,'yearbook'],
 ['entry.jpg','tifPortrait189','Tiffany’s senior message','Haverhill High School · Class of 2002','The entry pairs Tiffany’s portrait with her activities and a thank-you to her parents and Christa.',1,'yearbook'],
 ['senior-page.jpg','tifPortrait189','The full senior page','Haverhill High School · 2002, p. 121','Tiffany’s entry is the last one at bottom right. Her name and activities appear to the left of her portrait.',1,'yearbook'],
 ['clubs-2001.jpg','tifClub01189','Tiffany and Christa in SADD','Haverhill High School · 2001, p. 15','The lower right caption names Tiffany in the second row and Christa in the third row.',2,'group'],
 ['clubs-2002.jpg','tifClub02189','SADD officers and members','Haverhill High School · 2002, p. 15','The lower left caption lists Tiffany Larson as president in the first row.',2,'group'],
 ['swim-2001.jpg','tifTeam01189','The 2001 swimming and diving team','Haverhill High School · 2001, p. 34','The caption beneath the lower team photograph lists Tiffany in the second row.',3,'group'],
 ['swim-2002.jpg','tifTeam02189','The 2002 swimming and diving team','Haverhill High School · 2002, p. 34','The team caption lists Tiffany fourth in the back row. The individual action photographs are unlabeled.',3,'group'],
 ['education.jpg','tifGrad189','Curriculum and Teaching','Fitchburg State University · 2024','Two excerpts from the winter program pair the degree heading on printed page 9 with Tiffany’s name and hometown on page 10.',5],
 ['degree-list.jpg','tifList189','Degrees awarded on August 31','Fitchburg State University · 2024','The date heading and Tiffany’s entry both come from printed page 16 of the winter commencement program.',5],
 ['cashman.jpg','tifSchool189','Cashman school council minutes','Amesbury · April 17, 2025','The attendance list records Tiffany Purington as a parent representative.',5]
])
for(const a of tifPhotos189)if(a.groupRecord)yearbookPhotos.add(a)
tifPhotos189[3].related=[347]
portrait20(151,tifPhotos189[0],283,300,546,565,639)

const jrDir190='photos/research/john-rynne/',jrAlbum190=jrDir190+'John-J-Rynne.pdf'
const jrPhotos190=[
 ['father89.png','jrFather190','John in his father’s death notice','Boston Globe · December 30, 1989','The notice places John in Roslindale with siblings Francis of Sharon and Kathleen Gillis of Brockton.',2,[154,153,152,155,156]],
 ['father90.png','jrRepeat190','New Year’s Day reprint','Boston Globe · January 1, 1990','The Globe repeated the family notice before the January 2 funeral in Roslindale.',2,[154,153]],
 ['boston75.jpg','jrRoll190','The Rynnes of Delano Court','Boston · January 1, 1975','Two excerpts from page 4 show John F., a policeman, Kathleen and Kathleen M., a student.',3,[153,152,156]],
 ['william62.jpg','jrRyan190','William J. Ryan on Dunlap Street','Boston directory · 1962','The entry beginning Wm J city police gives the same address as John F. Rynne. This is likely Kay’s brother Bill.',4,[153,50]],
 ['john62.jpg','jrRynne190','John F. Rynne on Dunlap Street','Boston directory · 1962','John F., city police, is listed at 15 Dunlap. The next two entries concern a different household in Brighton.',4,[153,50]],
 ['police63.jpg','jrCity190','Kathleen and John in Dorchester','Boston directory · 1963','John F. and Kathleen B. appear together, a few lines above John J. and Ruth F. in Brighton.',4,[153,152]],
 ['police64.jpg','jrPolice190','Two police households','Boston directory · 1964, p. 1583','The Dorchester entry names Kathleen B. beside John F. Rynne. Look just below Fred T.',4,[153,152]],
 ['fire.png','jrRoster190','Martin James O’Brien on the fire roster','Boston Fire Department · Personnel list, O, p. 1','Martin James appears near the bottom, directly below a lieutenant of the same surname. His line gives April 7, 1948, and December 1, 1981.',5,[rynne124.martin,rynne124.michelle]]
].map(([file,source,title,when,caption,page,ids])=>{
 const a=profileRecords184(ids[0],jrDir190,jrAlbum190,[[file,source,title,when,caption,page]])[0]
 a.related=ids.slice(1)
 return a
})
franWedding186[0].related.push(154,156,349)
maryPhotos187.find(a=>a.source==='marySister187').related.push(154,rynne124.michelle)

const nedPhotos191=profileRecords184(edmundBurke170,shelleyDir191,shelleyBook191,[
 ['ned-burke-gymnastics-1978.jpg','nedTeam191','Ned Burke on the boys’ gymnastics team','Dennis-Yarmouth Regional High School · 1978, p. 117','Ned is seated at the far right, third in the front row. The names appear beside the team in the lower left of page 117. Shelley’s brother is pictured here.',3,'yearbook'],
 ['gymnastics-p117-preview.jpg','nedTeam191','Boys’ gymnastics · Page 117 preview','Dennis-Yarmouth Regional High School · 1978','The team and caption appear at the foot of the page. Open the original on Ancestry for the full page. The individual action photographs have separate captions.',3,'group'],
 ['ned-burke-senior-entry.jpg','dyBurke170','Ned’s senior portrait and activities','Dennis-Yarmouth Regional High School · 1978, p. 176','The entry spells his name Edmond Burke, lists Ned and Ed as nicknames and records four years on the gymnastics team.',3,'yearbook']
])
for(const a of nedPhotos191){a.related=[535];yearbookPhotos.add(a)}

const andrewPhotos192=profileRecords184(40,andrewDir192,andrewBook192,[
 ['field.jpg','andrewWork192','Andrew in the field','Wesleyan · Summer 2020','Andrew chose this field photograph for his portfolio. Wesleyan used another crop of it for the summer research poster session.',1,'photo'],
 ['fellow.jpg','andrewFellow192','A mountain view','Wesleyan · Summer 2019','The College of the Environment paired this photograph with Andrew’s summer fellowship project.',1,'photo'],
 ['sophomore.webp','andrewSoph192','Andrew as a sophomore','Wesleyan · 2018–19','Wesleyan Athletics listed Andrew at 133 pounds in his second year on the wrestling team.',2,'photo'],
 ['watershed.png','andrewRiver192','The Shenandoah watershed','December 2019','A map by Andrew Hennessy, Cole Reistrup and Aashni Parikh for the West Virginia Water Project.',3],
 ['forest.png','andrewForest192','Eight plots in Long Lane Forest','Wesleyan · 2021','Andrew’s map locates the permanent plots his team used to measure carbon storage.',3],
 ['poster.png','andrewPoster192','What do caterpillars eat?','Singer Lab · 2020','Andrew and five colleagues presented their research on predators and caterpillar diets at Wesleyan’s summer poster session.',4],
 ['thesis.png','andrewThesis192','Enemy-Free Space for Parasitoids','Wesleyan · May 2022','The title page gives Andrew’s full name. The source opens his complete 69-page thesis, including the family acknowledgment on the following page.',4]
])

const brooksRecords194=profileRecords184(39,brooksDir194,brooksBook194,[
 ['champion.png','brooksBracket194','Three pins for the title','February 14, 2015','The original 106-pound bracket shows Brooks’s three wins and his 22–1 record.',3],
 ['twins.png','brooksResults194','The twins at New Englands','2016','The official results list Brooks and Andrew in fifth place in their respective weight classes.',3],
 ['national.png','brooksNational194','National Preps at 132 pounds','2017','Brooks appears opposite Seth Wagner in the opening round. The bracket prints Brunswick’s state as NJ in error.',3]
])

const gallagherPortrait195={
 id:brooksGallagher193,key:album.length,also:[],source:'gallagherRegis195',
 title:'Brooks Gallagher in his Regis uniform',when:'Regis Rangers · No. 11',
 caption:'Brooks played attack for Regis University in Denver. His senior roster lists Milton, Massachusetts, as his hometown and Milton High as his school.',
 file:'photos/research/brooks-gallagher/regis.jpg'
}
album.push(gallagherPortrait195)
portrait20(brooksGallagher193,gallagherPortrait195,146,58,116,300,225)

const brianPhoto198={
 id:brianGallagher193,key:album.length,also:[],source:'brianGlobe198',
 title:'Brian Gallagher at work',when:'Norwell, Massachusetts · October 1, 1995',
 caption:'Tom Landers photographed Brian cleaning a car interior for The Boston Sunday Globe. The printed caption names Brian Gallagher as the owner of Classic Shine. The family identifies him as Shelley’s husband.',
 file:'photos/research/brian-gallagher/brian-globe.jpg'
}
album.push(brianPhoto198)
portrait20(brianGallagher193,brianPhoto198,446,163,302,742,1062)
const brianAd198={
 id:brianGallagher193,key:album.length,also:[],source:'brianGlobe198',contextOnly:true,namedInRecord:[],
 title:'Classic Shine’s toothbrush ad',when:'The Boston Sunday Globe · October 1, 1995',
 caption:'On the same page as Brian’s interview, Classic Shine offered a ten percent discount on a complete detail. The ad shows the shop’s logo and an illustration of a vintage car.',
 file:'photos/research/brian-gallagher/shine-ad.jpg'
}
album.push(brianAd198)

const campusDir199='photos/research/burke-amherst/'
const campusStory199={
 id:535,also:burkeCampus199.slice(1),key:album.length,contextOnly:true,namedInRecord:burkeCampus199,
 file:campusDir199+'column.jpg',source:'burkeColumn199',title:'Three Burkes at UMass Amherst',
 when:'Worcester Telegram · March 23, 1977',
 caption:'Jack Tubert’s Harrington Corner column names the four Burke children and their parents. The family update begins with a meeting between aerial photographer Edward Cournoyer and Bob Burke at the airport in Hyannis.'
}
album.push(campusStory199)
const lisaPortrait199={
 id:48,also:[],key:album.length,source:'lisaIndex199',file:campusDir199+'lisa78.jpg',
 title:'Lisa Burke at UMass Amherst',when:'Index · Class of 1978',
 caption:'The family identified Lisa in this senior portrait. Her name and field of study appear below the photograph.'
}
album.push(lisaPortrait199)
yearbookPhotos.add(lisaPortrait199)
const lisaPage199={
 id:48,also:[],key:album.length,source:'lisaIndex199',file:campusDir199+'p70.jpg',yearbookPage:true,
 title:'Lisa’s senior yearbook page',when:'UMass Amherst · 1978, p. 70',
 caption:'Lisa Burke is second from the left in the fourth row. The separate list at left includes a Robert Burke, with no portrait or middle initial.'
}
album.push(lisaPage199)
yearbookPhotos.add(lisaPage199)

// People named in the clippings are distinct from the person shown in the engagement portrait.
const burkeRecords201=[
 ['festival','thoreenFestival201',[533,540],'Dancing Through Storyland','Worcester · May 6, 1935','The festival preview lists Patricia in the toyland scene and Cynthia in the fairy tales.'],
 ['wedding','burkeMarriage201',[533,532],'Cynthia and Robert’s wedding announcement','Worcester · October 10, 1951','Cynthia’s parents announced the September 21 ceremony. The second paragraph names her schools and describes the couple’s trip.'],
 ['grad','burkeCape201',[534],'Robert Brendan Burke, Jr. on the graduation list','West Barnstable · May 20, 1973','The entry includes the full middle name and suffix. Open the program to see the May graduates on the fifth scan.'],
 ['engagement','burkeJoy201',[534],'Mary Joy’s engagement portrait','Amherst · January 15, 1980','The photograph shows Mary Martha Joy. The announcement identifies her fiancé as Robert B. Burke Jr., son of the Burkes of West Dennis.']
].map(([slug,source,namedInRecord,title,when,caption])=>{
 const [id,...also]=namedInRecord
 const a={key:album.length,id,also,namedInRecord,contextOnly:true,source,title,when,caption,file:burkeDir201+slug+'.jpg'}
 if(slug==='grad')a.pdf=burkeProgram201+'#page=5'
 album.push(a)
 return a
})

// The caption identifies Robert in the Corsair lineup. The campaign photograph shows Edmund’s family.
const burkeAviation203=[
 ['1941-Instructor','burkeInstructor203','Robert Burke, flight instructor','Worcester · November 4, 1941','Robert was 24 when the Worcester Daily Telegram printed this portrait. The clipping appears at the upper left of printed page 9.',[8,97,300,316,803]],
 ['1943-Corsair','burkeCorsair203','The Corsair test pilots','Stratford, Connecticut · Published June 2, 1943','Robert B. Burke is third from the left, between Ralph E. Hawker and William N. Horan, according to the caption. The Chance Vought pilots stand in front of an F4U Corsair.'],
 ['33187_b049848-00147','burkeBase203','Squantum flight training report','Massachusetts · March 1941','Read lines 11 and 12 in both halves of page 19. The top gives Robert’s name and service number. The matching lines below record his arrival for training and his discharge.'],
 ['33184_B047371-00411','burkeDistrict203','First Naval District report','Massachusetts · March 1941','On page 9, follow Robert’s name on line 5 to entries 5, 5a and 6 below. The district recorded his enlistment, active duty and discharge in March.'],
 ['1942-Africa','burkeAfrica203','Ferry flights to Africa','Worcester · June 3, 1942','The Evening Gazette reported the news Pan American sent Robert’s parents. It also listed his commercial pilot’s license and instructor’s certificate.'],
 ['1946-Brothers','burkeBrothers203','The brothers’ campaign advertisement','Worcester · November 4, 1946','The photograph shows candidate Edmund Burke with his family. Robert appears by name among the sponsors at the bottom right, with the words “Army Air Corps.”']
].map(([file,source,title,when,caption,faceBox])=>{
 const a={id:532,key:album.length,also:[],source,title,when,caption,file:burkeDir201+'aviation/'+file+'.jpg'}
 if(faceBox)a.faceBox=faceBox
 if(source!=='burkeInstructor203'&&source!=='burkeCorsair203')Object.assign(a,{contextOnly:true,namedInRecord:[532]})
 album.push(a)
 return a
})
portrait20(532,burkeAviation203[0],158,247,300,316,803)
const priorPortrait203=categories.Portraits,priorGroup203=categories['Group photographs']
categories.Portraits=a=>a===burkeAviation203[0]||priorPortrait203(a)
categories['Group photographs']=a=>a===burkeAviation203[1]||priorGroup203(a)

const familyPhotos205=(()=>{
 const {anne,ed,children,eugene,father,mother,sister}=households205
 const kennedys=[eugene,father,mother,sister]
 const items=[]
 function item(file,source,ids,title,when,caption,portrait=false){
  const [id,...also]=ids
  const a={file:'photos/research/oleary-kennedy/'+file+'.jpg',id,also,source,key:album.length,title,when,caption}
  if(portrait)a.faceBox=[8,22,300,316,745]
  else Object.assign(a,{contextOnly:true,namedInRecord:ids})
  album.push(a)
  items.push(a)
  return a
 }
 const engagement=item('1943-Anne-Virginia-Burke','anneEng205',[anne],'Anne Virginia Burke at twenty','Worcester · December 19, 1943','The Worcester Sunday Telegram printed Anne’s portrait beside the announcement of her engagement to Ensign Edward J. O’Leary Jr.',true)
 portrait20(anne,engagement,158,172,300,316,745)
 const previous=categories.Portraits
 categories.Portraits=a=>a===engagement||previous(a)
 item('1943-Engagement','anneEng205',[anne,ed],'The engagement announcement','Worcester · December 19, 1943','The column at left names the High School of Commerce and Chance Vought Aircraft’s engineering department.')
 item('OLeary-1950','anne50_205',[anne,ed,...children.slice(0,2)],'Anne and Edward’s household','Shrewsbury · 1950','Lines 14–17 list Edward, Ann, Susan and Edward III. Open the National Archives page to see the full census schedule.')
 item('Kennedy-1940','gene40_205',kennedys,'Eugene at age four','Manhattan · 1940','Lines 30–33 show Thomas, Celestine, Katherine and Eugene Kennedy on sheet 6A.')
 item('Kennedy-1950','gene50_205',kennedys,'The Kennedy family ten years later','Manhattan · 1950','Eugene appears on line 5 below his parents and sister. His additional school questions are at the foot of the full National Archives page.')
 return items
})()

const reedPhotos207=(()=>{
 const {paul,deb,joyce}=reedFamily207
 const items=[]
 function item(id,file,source,title,when,caption,kind='record',also=[]){
  const a={id,also,key:album.length,source:source+'207',title,when,caption,file:'photos/research/lockhart-reed/'+file}
  if(kind!=='portrait')a.contextOnly=true
  if(kind==='group')a.groupRecord=true
  else if(kind!=='portrait'&&kind!=='action')a.namedInRecord=[id,...also]
  if(['portrait','yearbook','group','action'].includes(kind))yearbookPhotos.add(a)
  album.push(a)
  items.push(a)
  return a
 }
 const debbie=item(deb,'Deborah-Lockhart-1981.jpg','debSenior','Deborah S. Lockhart','Chelmsford High · Class of 1981','Debbie’s portrait appears at the lower right of page 68 in The Lion.','portrait')
 const sister=item(joyce,'Joyce-Lockhart-1979.jpg','debJoyce','Joyce Lockhart','Chelmsford High · Class of 1979','Joyce’s portrait is the first in the second row on page 82.','portrait')
 const senior=item(paul,'Paul-Reed-1978.jpg','paulSenior','Paul Reed','Lincoln-Sudbury · Class of 1978','The portrait key on page 90 identifies Paul in the second position on page 91.','portrait')
 portrait20(deb,debbie,267,293,519,535,716)
 portrait20(joyce,sister,262,273,509,525,705)
 portrait20(paul,senior,242,264,475,483,694)
 const previousPortrait=categories.Portraits,previousGroup=categories['Group photographs']
 categories.Portraits=a=>[debbie,sister,senior].includes(a)||previousPortrait(a)
 categories['Group photographs']=a=>items.includes(a)?!!a.groupRecord:previousGroup(a)
 item(deb,'1981-Seniors.jpg','debSenior','Debbie’s senior page','The Lion · 1981, p. 68','Deborah S. Lockhart appears at bottom right. Street addresses have been omitted.','yearbook')
 item(deb,'1981-Advisory.jpg','debAdvisory','Principal’s Advisory','The Lion · 1981, p. 25','The lower photograph lists D. Lockhart at the right of the seated front row.','group')
 item(deb,'1979-Representatives.jpg','debReps','Sophomore representatives','The Lion · 1979, p. 135','The upper photograph lists D. Lockhart in the second row between L. Hartley and Ms. Nordengren.','group')
 item(deb,'1979-Homeroom.jpg','debClass','Homeroom W 126','The Lion · 1979','The bottom photograph lists D. Lockhart in the first row between W. Lawler and D. Malone.','group')
 item(deb,'1981-Activities.jpg','debActivities','Class representative','The Lion · 1981, p. 238','Look in the left column for the entry under Debbi Lockhart.','yearbook')
 item(deb,'1981-Class-Will.jpg','debWill','The senior class will','The Lion · 1981, p. 107','Debbie Lockhart’s line follows Mark Livingston’s in the center column.','yearbook')
 item(joyce,'1979-Joyce-Note.jpg','debNote','Joyce leaves Debbie to Mrs. Perry','The Lion · 1979, p. 115','Joyce’s entry in the senior class will ends with a thank-you to Mrs. Perry.','yearbook',[deb])
 item(joyce,'1979-Joyce-Page.jpg','debJoyce','The labeled portrait rows','The Lion · 1979, p. 82','A detail of the upper left of the page shows Joyce below Susan Lewis.','yearbook')
 for(const [file,source,title,when,caption,kind] of [
  ['1978-Seniors-p91.jpg','paulSenior','Paul’s senior page','The Dyad · 1978, p. 91','Paul is second from the left in the bottom row. The individual candid shots are unlabeled.','yearbook'],
  ['1978-Senior-Key-p90.jpg','paulKey','The portrait key','The Dyad · 1978, p. 90','The right column lists the six portraits on the facing page in order.','yearbook'],
  ['1978-Index-p139.jpg','paulIndex','The senior index','The Dyad · 1978, p. 139','Paul’s entry in the middle column points to page 91.','yearbook'],
  ['1977-Roster-p17.jpg','paulRoster','Paul in the school roster','The Dyad · 1977, p. 17','Paul and Scott Reed appear on consecutive lines in the middle column.','yearbook'],
  ['1978-Hockey-p206.jpg','paulHockey','The hockey team','The Dyad · 1978, p. 206','The caption places Paul fifth in the back row counting the assistant coach.','group'],
  ['1978-Team.jpg','paulTeam','The state champions','Lincoln-Sudbury · 1978','The caption places Paul second from the right in the front row, next to trainer Jeff Wallingford.','group'],
  ['1978-Lacrosse-p274.jpg','paulTeam','The championship roster','The Dyad · 1978, p. 274','The team photograph, caption and scores of three playoff victories.','group'],
  ['1978-Lacrosse-p275.jpg','paulPlay','On the field','The Dyad · 1978, p. 275','These game photographs accompany the roster. The players are not individually identified.','action'],
  ['1978-05-30-Globe.png','paulQuarter','Two in the quarterfinal','Boston Globe · May 30, 1978','Paul and Dave MacMillan scored two goals apiece.'],
  ['1978-06-04-Globe.png','paulFinal','The championship box score','Boston Sunday Globe · June 4, 1978','The scoring summary credits Paul with a third-quarter assist and the final goal.'],
  ['1978-06-04-Springfield.png','paulSeconds','The view from Springfield','Sunday Republican · June 4, 1978','The second column gives the time remaining when Paul scored.'],
  ['1979-04-09-Guidon.jpg','paulRoad','The spring trip to Virginia','Norwich Guidon · April 9, 1979','John Major described Paul’s two five-goal performances.'],
  ['1979-04-21-Argus.png','paulArgus','A breakaway against St. Michael’s','The Times Argus · April 21, 1979','Giff Slater described Paul’s first two goals.'],
  ['1979-05-03-Guidon.jpg','paulOpen','A goal in fifteen seconds','Norwich Guidon · May 3, 1979','The game account is below the picture on the right. The photograph has no names.'],
  ['1980-05-04-Burlington.png','paulBates','Four goals and an assist','Burlington Free Press · May 4, 1980','Paul led the Norwich attack against Bates at Lewiston, Maine.'],
  ['1980-05-10-Guidon.jpg','paulAttack','Paul’s sophomore season','Norwich Guidon · May 10, 1980','The reports on the left and lower right describe Paul’s position and scoring.'],
  ['1981-Norwich-Roster.jpg','paulCollege','Reed and Orabona at Norwich','War Whoop · 1981','Both names appear in the right column. The photos do not have individual captions.','yearbook'],
  ['1981-Norwich-Season.jpg','paulSeason','A 9–3 season','War Whoop · 1981','Team results and action photographs. Individual players are not identified.','action'],
  ['1982-04-18-Argus.png','paulCaptain','Four players from Sudbury','The Times Argus · April 18, 1982','The first column names Paul as captain. The final column identifies his hometown.'],
  ['1982-04-23-Burlington.png','paulBreak','The third-quarter lead','Burlington Free Press · April 23, 1982','Paul scored twice against New Hampshire College.'],
  ['1982-05-02-Burlington.png','paulCast','Six points against Castleton','Burlington Free Press · May 2, 1982','Four goals and two assists in a 13–10 win.']
 ])item(paul,file,source,title,when,caption,kind)
 return items
})()

const queensFiles210='photos/research/queens-maroney/'
const queensRecords210=(()=>{
 const {adele,martin,matthew,della,james}=queens210
 const items=[]
 for(const [id,also,year,source,title,caption] of [
  [adele,[matthew,della],'1904','marBirth210','Della Elizabeth Maroney’s birth certificate','Brooklyn certificate 26399 names Matthew Francis Maroney and Della Maria Fallon. The handwritten date reads November 17.'],
  [adele,[matthew,della],'1925','mar25_210','Adele’s work as a bookkeeper','Line 38 lists Adele, age 20, in the Maroney household at 1911 Ralph Street.'],
  [adele,[matthew,della,martin,james],'1930','mar30_210','The Maroneys and Hennesseys','Households 273 and 274 appear at the same address. James is listed beneath his mother, Adele.'],
  [martin,[adele],'1942','mar42_210','Francis Martin Hennessey’s draft card','Line 7 identifies Mrs. Adele Hennessey as his wife. Francis signed at the bottom. Telephone numbers are obscured.']
 ]){
  const item={id,also,source,title,caption,when:year,key:album.length,contextOnly:true,file:queensFiles210+year+'.jpg',pdf:queensFiles210+'Adele-Maroney.pdf'}
  album.push(item);items.push(item)
 }
 return items
})()

const johnFolder211='photos/research/john-joseph/'
const johnPDF211=johnFolder211+'John-Joseph-Hennessy.pdf'
const johnRecords211=(()=>{
 const items=[]
 function item(id,also,file,source,title,when,caption,photo=false){
  const a={key:album.length,id,also,file:johnFolder211+file,source,title,when,caption,pdf:johnPDF211,
   ...(photo?{faceBox:[442,96,96,1518,1132]}:{contextOnly:true,namedInRecord:[id,...also]})}
  album.push(a)
  items.push(a)
  return a
 }
 const harlem=item(2,[],'Harlem.png','jjHarlem211','John at the food distribution in Harlem','Nov. 22, 1930','The New York Age identifies John J. Hennessy as the third man from the left behind the counter, in a light hat with a dark band. The police distributed groceries at P.S. 136 on 135th Street and St. Nicholas Avenue. Photograph by World Wide Photos.',true)
 portrait20(2,harlem,490,144,96,1518,1132)
 item(2,[],'Defense.png','jjDefense211','A rooftop demonstration in Manhattan','June 25, 1942','The Amherst Bee places John at lower right in the Empire State Building photograph. The dark print makes it difficult to distinguish the men on that side. The story below describes his volunteer work as the building’s air-raid director.')
 item(2,[],'Command.png','jjCommand211','A new commander for the Bronx','Dec. 27, 1933','The Brooklyn Daily Eagle reports the change of command at midnight. The paragraph on John is in the lower half of the column.')
 item(2,[],'Schenley.png','jjSchenley211','From the police department to Schenley','Dec. 27, 1933','The Times Union reports John’s new appointment. The last paragraph describes his role in revising the police rule book.')
 item(2,[5,1,488],'Notice.png','jjObit211','John’s obituary in the Daily News','June 8, 1951','The notice identifies the retired deputy chief inspector, his wife and both sons. He died the previous day.')
 item(2,[5,3,4,6,7],'mar0.jpg','fxMarriage','John and Norah’s marriage certificate','April 22, 1901','Manhattan certificate 8745 names both sets of parents and gives New Jersey as John’s birthplace.')
 item(2,[5],'mar1.jpg','fxMarriage','The couple and their witnesses sign','April 22, 1901','The reverse of Manhattan marriage certificate 8745 preserves the signatures.')
 item(2,[4,5,1,488,6],'families.jpg','jjCensus211','The Hennessy households on Washington Avenue','1910','Lines 88–98 of the federal census show Catherine’s family and John’s family in consecutive households.')
 item(2,[5],'ww1.jpg','jjFirst211','John’s World War I draft card','1918','John gave his wife’s name and his occupation as a police officer. The signature appears at the bottom.')
 item(2,[],'ww1b.jpg','jjFirst211','The registrar’s description','1918','The reverse of the registration card records John’s eye and hair color.')
 item(2,[4,5,1,488,529],'1920.jpg','jjHome211','Three generations in the Bronx','1920','The household includes a police sergeant and a lawyer, both sons of Catherine Hennessy.')
 item(2,[1],'ww2.jpg','jjSecond211','John’s World War II draft card','1942','The card names his son John F. and his employer, Schenley Distillers. The telephone number is covered.')
 item(3,[4,2,529],'heirs.jpg','jjHeirs211','The elder John’s widow and five children','March 17, 1887','The probate register gives March 14 as the date of death. His mother Margaret also appears among the family members.')
 item(3,[4],'will.jpg','jjWill211','John Hennessy’s will','July 15, 1886','John made provision for his mother and named his wife executrix. The Surrogate’s Court recorded the will the following March.')
 return items
})()

// A photo's archive owner may be connected to it without appearing in it.
// Captions confirmed Janis in Jake's photo and Adam with his brother Kevin.
const photoTags=new Map(),taggedIndex=new Map(),relatedIndex=new Map()
const contextOnly=new Set([12,68,69,89,98,99,100,101,108])
const additionalSubjects={gates:[46],brothersP:[197]}
function indexPhoto(index,i,a){
 if(!index.has(i))index.set(i,[])
 index.get(i).push(a)
}
for(const a of album){
 const ids=[...new Set([a.id,...a.also||[],...additionalSubjects[a.source]||[]])]
 const context=a.contextOnly||contextOnly.has(a.key)
 photoTags.set(a,context?[]:ids)
 for(const id of ids)indexPhoto(context?relatedIndex:taggedIndex,id,a)
 for(const id of a.related||[])if(!ids.includes(id))indexPhoto(relatedIndex,id,a)
}
const photoPeople=a=>photoTags.get(a)||[]
const taggedPhotos=i=>taggedIndex.get(i)||[]
const relatedPhotos=i=>relatedIndex.get(i)||[]
const photoName=i=>people[i].name.split(' ')[0]
const photoCount=n=>n+' photo'+(n===1?'':'s')
const groupFilter53=categories['Group photographs']
categories['Group photographs']=a=>photoPeople(a).length>1||groupFilter53(a)
