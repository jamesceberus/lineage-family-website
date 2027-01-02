// Add after the existing Ancestry and book groups to preserve profile and note keys.
const familyIndex={},newReadings=[],newCousins=[]
function discoveries(){
 const x=familyIndex
 Object.assign(library,{
  larson12:['Edward V. Sullivan Funeral Home · Mary (Ryan) Larson, 2020','https://www.sullivanfuneralhome.net/obituaries/mary-larson'],
  reed12:['Doane, Beal & Ames · Theresa Genevieve Reed-Hinckley, 2024','https://www.dignitymemorial.com/obituaries/hyannis-ma/theresa-reed-hinckley-11977386'],
  collins12:['San Francisco Chronicle · Sheila McDonnell Collins, 2008','https://www.legacy.com/us/obituaries/sfgate/name/sheila-collins-obituary?id=23250112'],
  cooley12:['Rye Veterans · Richard Pierce Cooley, service and family memorial','https://www.ryevets.org/product/cooley-richard-p/'],
  sean12:['East Bay Times · Sean Murray Cooley, 2015','https://www.legacy.com/us/obituaries/eastbaytimes/name/sean-cooley-obituary?id=16899514'],
  dick12:['Documentary Media · Biography and autobiography titles','https://www.docbooks.com/client-list/index.shtml'],
  singer12:['The New York Times · Sheila Sullivan, 2016','https://www.legacy.com/us/obituaries/nytimes/name/sheila-sullivan-obituary?id=20841750'],
  chicago12:['Chicago Tribune · Nina Metz interviews David and Jon Singer, via inkl','https://www.inkl.com/news/chicago-tribune-nina-metz-column-a58e95fa-7ff5-4491-b73c-de088f9cf239'],
  festival12:['Cinema/Chicago · 52nd Chicago International Film Festival guests','https://www.chicagofilmfestival.com/guests-at-the-festival/'],
  wick12:['Lyons Press · Wickapogue, publisher’s announcement','https://www.simonandschuster.com/books/Wickapogue/Tom-Murray/9781493096961'],
  revisited12:['Lyons Press · Real Lace Revisited, paperback edition','https://www.simonandschuster.com/books/Real-Lace-Revisited/James-P-MacGuire/9781493037346'],
  abbey12:['Portsmouth Abbey · A Cuddihy Linocut','https://portsmouthabbeymonastery.org/a-cuddihy-linocut'],
  moma12:['Museum of Modern Art · Robert Motherwell Scrapbooks, John Murray Cuddihy','https://www.moma.org/research/archives/finding-aids/Motherwellb.html'],
  allegra12:['Anne Ford · Laughing Allegra','https://www.annefordbooks.com/laughing-allegra'],
  review12:['Publishers Weekly · Laughing Allegra, 2003','https://www.publishersweekly.com/9781557045645'],
  crash12:['Lucy Walker · The Crash Reel, film and photographs','https://lucywalkerfilm.com/The-Crash-Reel'],
  pia12:['Holland Bloorview · An interview with Pia Pearce','https://hollandbloorview.ca/stories-news-events/BLOOM-Blog/after-fall'],
  david12:['Vermont Business Magazine · Kevin and David Pearce, 2013','https://vermontbiz.com/news/2013/october/07/kevin-and-david-pearce-show-crash-reel-vermont-special-olympics-oct-11'],
  andrew12:['Andrew Pearce Bowls · The family workshop','https://andrewpearcebowls.com/pages/about-us'],
  wood12:['Andrew Pearce Bowls · Family history','https://andrewpearcebowls.com/pages/about-andrew-pearce-bowls'],
  george12:['Whitney & Murphy Funeral Home · George Murnane IV','https://www.whitneymurphyfuneralhome.com/obituaries/murnane-iv-george'],
  kit12:['Chicago Tribune · Morgan McDonnell Jr., 2021','https://www.legacy.com/us/obituaries/chicagotribune/name/morgan-mcdonnell-obituary?id=6367150'],
  anne12:['Daily Herald · Anne Ford McDonnell, 2017','https://www.legacy.com/us/obituaries/dailyherald/name/anne-mcdonnell-obituary?id=22001418'],
  film12:['The Genius List · Alessandro Uzielli interview','https://www.thegeniuslist.com/interview/alessandro-uzielli/'],
  board12:['Ford Foundation · Henry Ford III elected trustee, 2019','https://www.fordfoundation.org/news-and-stories/news-and-press/news/ford-foundation-elects-henry-ford-iii-to-board-of-trustees/'],
  elena12:['Ford Authority · Elena Ford and the launch of FordPass, 2018','https://fordauthority.com/2018/10/elena-ford-named-to-new-customer-experience-role-at-ford-motor-company/']
 })
 const addPerson=(key,name,line,kin,source,parents=[],b='',d='')=>{
  const i=people.length,trunk=people[line].trunk
  const p={i,id:'source-'+key,first:name.split(' ')[0],name,kin,line,parents,b,d,dp:'',bp:'',alias:'',children:[],extended:true,source,branch:trunk===50?'Ryan':trunk===15?'McDonnell':'Murray',trunk,living:!d}
  people.push(p);x[key]=i;library[i]=library[source]
  for(const j of parents)people[j].children.push(i)
  if(kin==='Second cousin'){secondCousins.push(i);newCousins.push(i)}
  return i
 }
 const note=(ids,date,title,body,...refs)=>{add(ids,date,title,body,...refs);newReadings.push(entries.at(-1))}
 const once='First cousin once removed',second='Second cousin'
 const mary=rid(1130),terri=rid(1131),tiff=rid(1523),cooley=rid(913),cath=rid(924)
 const replaceStory=(i,title,body,source,ids)=>{
  const e=entries.find(e=>e.ids[0]===i&&e.title.endsWith(' · Ryan family'))
  Object.assign(e,{title,body,ids,type:'Published source',refs:[source,i]})
 }
 // Keep original source links, including the older generation assignment for review.
 // A later partner's shared array must never acquire a previous marriage's children.
 people[rid(921)].children=[]
 const larson=rid(1215)
 Object.assign(people[mary],{b:'29 Aug 1922',bp:'Boston, Massachusetts',d:'21 Jan 2020',dp:'Lexington, Massachusetts',living:false,alias:'Mary Veronica Larson Mary Ryan Larson Mary (Ryan) Larson Mary V. Larson Mary Larson'})
 Object.assign(people[larson],{name:'Godfrey James Larson',first:'Jim',alias:'Godfrey J. Larson Godfrey Larson Jim Larson James Larson Godfrey Jim Larson',b:'1920',bp:'Boston, Massachusetts',d:'12 Oct 2006',living:false})
 people[mary].children=[rid(1522)]
 people[larson].children=[rid(1522)]
 addPerson('beth','Elizabeth Devine',mary,once,'larson12',[mary,larson])
 Object.assign(people[tiff],{name:'Tiffany Purington',alias:'Tiffany Marie Larson Tiffany Larson Tiffany Marie Purington Tiffany M. Purington',kin:second,parents:[rid(1522)],b:'',line:mary})
 secondCousins.push(tiff);newCousins.push(tiff)
 x.tiff=tiff
 x.larsons=['Steven Devine','James Mark Devine','Keith Devine','Christa Larson'].map((name,j)=>addPerson('lar'+j,name,mary,second,'larson12'))
 x.larsons.splice(3,0,tiff)
 for(const [j,i] of x.larsons.entries()){
  const parent=j<3?x.beth:rid(1522)
  people[i].parents=[parent]
  people[parent].children.push(i)
 }
 replaceStory(mary,'Mary Ryan Larson of Burlington','Bill Ryan’s older sister Mary married Godfrey James “Jim” Larson in Boston in 1940. They raised two children, Elizabeth and James. Mary spent more than 25 years in Burlington’s accounting office and later worked for Northeastern University. At home she gardened and made ceramics. With Jim she traveled as far as Japan, Thailand, Morocco and Australia.','larson12',[mary,larson,x.beth,rid(1522),50])
 entries.find(e=>e.title==='Mary Ryan Larson of Burlington').refs.push('maryBride187','maryGroom187','maryTown187')
 note([mary,50,46,45,44,x.beth,rid(1522),...x.larsons],'','Five cousins on the Ryan side','Bill Ryan and Mary Larson were siblings. Bill’s daughter Janis and Mary’s children were first cousins. That makes Mary’s grandchildren Steven, James Mark and Keith Devine, Tiffany Purington and Christa Larson second cousins of Will and Jake. Mary’s notice names the five together. The family confirmed that Elizabeth Devine is the mother of Steven, James Mark and Keith, and James Larson is the father of Tiffany and Christa.','billRyan','larson12')
 note([tiff,mary,rid(1524),rid(1522)],'','The Larson sisters','Mary’s obituary names Tiffany Purington and Christa Larson as granddaughters. The family confirms that they are James Larson’s daughters. Tiffany’s Class of 2002 senior entry thanks Christa and their parents. Her birth year remains unverified.',tiff,'larson12')
 note([mary,larson],'?','When did the Larsons move to Burlington?','The family obituary puts the wedding and the move in 1951. Both marriage entries give Boston in 1940. The 1950 census puts the family in Wilmington, and a 1953 wedding report still describes Bill’s best man, Godfrey J. Larson Jr., as a Wilmington resident. The date of the move remains open.','larson12','maryBride187','maryGroom187','maryHome187','maryWedding187')
 Object.assign(people[terri],{name:'Theresa Genevieve Ryan',alias:'Terri Reed Hinckley Hinkley',b:'03 Sep 1929',d:'05 Sep 2024',living:false})
 Object.assign(people[rid(1214)],{name:'David Hinckley',alias:'David Hinkley',living:false})
 addPerson('reed','Crawford Reed',terri,'First husband','reed12')
 people[x.reed].living=false
 people[x.reed].other=terri
 people[terri].other=x.reed
 people[terri].children=[]
 x.reeds=['Tim','Dave','Paul'].map((n,j)=>addPerson('reed'+j,n+' Reed',terri,once,'reed12',[terri,x.reed]))
 replaceStory(terri,'Three sons in Sudbury','Theresa Ryan married Crawford Reed in 1954. They raised Tim, Dave and Paul in Sudbury and later retired to Cape Cod. After Crawford died, Theresa married David Hinckley. Her obituary names five grandchildren collectively. Their names and parent links remain open.','reed12',[terri,rid(1214),x.reed,...x.reeds])
 note([terri,rid(1129),mary,50],'?','Which Ryan names and dates agree?','Theresa’s memorial gives 1929 and the spelling Hinckley, which this archive uses in place of the tree’s 1926 and Hinkley. The notices refer to the Rynne sister as Kay, Kathleen or Catherine. The Ancestry profile uses Bridget Catherine. The family group agrees across these sources.','billRyan','larson12','reed12',terri,rid(1129))
 addPerson('dick','Richard Pierce Cooley',cooley,'First husband','cooley12',[],'1923','2016')
 people[cooley].other=x.dick;people[x.dick].other=cooley
 people[cooley].children=[]
 x.cooleys=['Leslie A. Cooley','Richard Pierce Cooley Jr.','Sheila M. Cooley','Sean Murray Cooley','Mark Cooley'].map((n,j)=>addPerson('co'+j,n,cooley,once,'collins12',[cooley,x.dick],j===3?'1961':'',j===3?'2015':''))
 x.cg=['Miles Cooley','Katherine Fagan','Dylan Fagan','Charlotte Fagan','Richard Pierce Cooley III','Anne Cooley','Sean Cooley Jr.','Bridget Cooley'].map((n,j)=>addPerson('cg'+j,n,cooley,second,j>=6?'sean12':'cooley12',j>=6?[x.co3]:[]))
 for(const i of x.cg.slice(0,6))people[i].grouped=true
 note([cooley,x.dick,...x.cooleys],'','Sheila’s first marriage','Barbara’s sister Sheila married Richard Pierce Cooley in 1948. They raised five children. Sheila later married Richard Donnell Collins in 1972 and helped run the stables at Pebble Beach. Her notice recalls two holes in one at the same hole at Cypress Point.','collins12','cooley12')
 note([cooley,x.dick,...x.cg],'','The eight Cooley grandchildren','Sheila’s memorial counts eight grandchildren. Richard’s names eight, distinguishing them from his stepgrandchildren. Sean’s own notice confirms that Bridget and Sean Jr. are his children. The other six appear here under their grandparents pending individual parent records.','collins12','cooley12','sean12')
 note([x.co3,x.cg6,x.cg7,cooley],'','Sean’s children in California','Sean Murray Cooley worked on a mixed residential and commercial development in Lafayette. His memorial identifies his mother Sheila McDonnell Collins, his father Richard Cooley, and his two children Bridget and Sean Jr.','sean12')
 note([x.dick,x.co3,cooley],'','Two editions of a banker’s memoir','Richard Cooley, the father of Sheila’s five children, rose to lead Wells Fargo. He wrote Searching Through My Prayer List with Ann Boreson in 2010. The revised memoir, Level Best, appeared in 2017 with Mary Beth Abel. His memorial records the dedication to Sean.','cooley12','dick12')
 x.singers=['David Singer','Jonathan Singer','Luke Singer'].map((n,j)=>addPerson('sing'+j,n,cath,second,'singer12',j<2?[rid(921)]:[]))
 people[x.sing1].alias='Jon Singer';people[x.sing2].grouped=true
 note([cath,rid(920),rid(921),...x.singers],'','Three Singer nephews','Sheila Sullivan’s notice names her sister Maureen Brookman and her nephews David, Jonathan and Luke Singer. A newspaper interview identifies Maureen as David and Jon’s mother. Luke is shown with Catherine’s grandchildren until his parent is confirmed.','singer12','chicago12')
 note([x.sing0,x.sing1],'2016','Two brothers make a Chicago film','David Singer wrote and directed Imperfections, a heist comedy set on Chicago’s Jewelers Row. His younger brother Jon produced it. In an interview the brothers recalled their mother Maureen’s work as a Chicago talent agent. The Chicago International Film Festival lists both brothers in its program.','chicago12','festival12')
 x.cuddies=['John Murray Cuddihy','Robert Cuddihy','Thomas Cuddihy','Michael Cuddihy'].map((n,j)=>addPerson('jack'+j,n,clan.julia,'Barbara’s first cousin','abbey12',[clan.julia,clan.lester],j===0?'1922':'',j===0?'2011':''))
 people[x.jack0].alias='Jack Cuddihy'
 note([clan.julia,clan.lester,clan.mj,...x.cuddies],'','Four brothers at Portsmouth Abbey','Julia Murray Cuddihy was Anna McDonnell’s sister. The abbey identifies four of Julia and Lester’s seven children in its school history. John belonged to the class of 1939, Robert to 1942, Thomas to 1945 and Michael to 1949. The abbey reproduces a winter landscape John cut into linoleum as a student.','abbey12','moma12')
 note([x.jack0,clan.julia],'1928','From a painted portrait to MoMA','Robert Henri painted John Murray Cuddihy as a boy in 1928. As an adult, John assembled five scrapbooks on the artist Robert Motherwell, who sent material himself. The Museum of Modern Art has a finding aid for the collection.','moma12','abbey12')
 note([x.jack0],'','Two books by Jack Cuddihy','Jack turned his Rutgers sociology dissertation into The Ordeal of Civility, published in 1974. Four years later he published No Offense: Civil Religion and Protestant Taste. He taught at several New York colleges and retired from Hunter College in 1997.','moma12','abbey12')
 note([x.jack0,clan.julia,23],'','A second look at Real Lace','James P. MacGuire’s Real Lace Revisited returns to the Murrays and McDonnells. Portsmouth Abbey points readers to page 114, where MacGuire describes the sale of Jack Cuddihy’s carriage house on the Southampton family property.','revisited12','abbey12')
 note([24,23,15],'','Wickapogue, a forthcoming family memoir','Tom Murray writes about his great-grandfather Thomas E. Murray and Wickapogue, the oceanfront home he bought in Southampton in the mid-1920s. Lyons Press lists April 6, 2027 for publication. This entry draws on the publisher’s description. The author’s exact position in the family has yet to be established.','wick12')
}
function cousinFindings(){
 const story=(ids,date,title,body,...refs)=>{add(ids,date,title,body,...refs);newReadings.push(entries.at(-1))}
 const four=[12788344372,12788344373,12788344374,834].map(rid)
 const [andrew,adam,david,kevin]=four
 story([andrew,rid(847),rid(12788344392)],'','Three generations of makers','Andrew Pearce grew up at the family’s glass studio in a Vermont mill. His grandfather Philip worked in clay and his father Simon in glass. After a decade working alongside Simon, Andrew chose wood. He learned to turn bowls and built or adapted much of the machinery in his own shop.','andrew12','wood12')
 story([kevin,adam,david,andrew,rid(847)],'2013','The Pearces on screen','Lucy Walker’s documentary The Crash Reel follows snowboarder Kevin Pearce and his family. It premiered at Sundance. In a separate interview for Holland Bloorview, Pia Pearce talks about her four sons, Andrew, Adam, David and Kevin, in her own words.','crash12','pia12')
 story([david,kevin],'2013','Two brothers take audience questions','Special Olympics Vermont announced a screening of The Crash Reel with Kevin and his brother David, a Special Olympics athlete. Both were scheduled to answer questions after the film.','david12','crash12')
 story([clan.af,clan.allegra],'2003','A book about Allegra','Anne Ford, daughter of Anne McDonnell and Henry Ford II, wrote Laughing Allegra with John-Richard Thompson. The memoir follows her work as a parent and advocate. Allegra has a voice in the introduction, and her mother’s website includes the family’s own account.','allegra12','review12','anneBio')
 story([clan.al,clan.af],'','From movies to the family business','Alessandro Uzielli describes a childhood spent going to the movies in New York. After working in film, he joined Ford’s entertainment division. His work brought Ford cars into the James Bond films Casino Royale and Quantum of Solace.','film12','anneBio')
 story([clan.henry3],'22 Feb 2019','A teacher joins the Ford Foundation','Henry Ford III taught math and history before his work at Ford Motor Company. His election to the Ford Foundation board in 2019 gave the family a seat on it for the first time in more than forty years.','board12','gp18')
 story([clan.elena],'2018','Elena Ford and the dashboard in your pocket','Elena Ford helped launch the FordPass and Lincoln Way apps. In 2018 her work expanded to improving the experience of customers across dealerships, digital services and call centers.','elena12','elenaF')
 story([rid(943),rid(942),rid(400181661168),rid(940)],'','George’s thank-you notes','George Murnane IV earned a master’s in accountancy at Arizona State. His family remembers that he passed all four CPA exams on his first try. They also recall the care he put into thank-you notes and the time he made for his younger brother John. His sister Anna and grandmother Mary are named in the same memorial.','george12','mary')
 story([rid(945),rid(943)],'?','George or Peter Murnane?','George IV’s memorial calls his parents Gretchen and Peter. Mary’s memorial names her son George III and his wife Gretchen. The siblings, grandmother and aunts agree with the tree. The archive keeps George III while the difference in his given name remains open.','george12','mary',rid(945))
 story([rid(914),rid(795),rid(801),rid(967),rid(966)],'','Martha, Kit and a racehorse','Morgan McDonnell Jr.’s family remembered him as a painter and included his favorite racehorse, Are You Dancin’, alongside the names of his wife Kappo and daughters Martha and Kit. His mother’s memorial counts seventeen grandchildren. The seventeen names in this branch come from the tree.','kit12','anne12',rid(801))
}
function sourceProfile(p){
 const relatives=[cousinRows21(p.i),...p.parents.map(i=>row(people[i],'Parent')),...p.children.map(i=>row(people[i],'Child'))]
 if(p.other)relatives.push(row(people[p.other],'Spouse'))
 if(p.partner)relatives.push(row(people[p.partner],connections[p.i].get(p.partner)||'Partner in tree'))
 if(p.line!==undefined&&p.line!==p.i&&!p.parents.includes(p.line)&&p.other!==p.line)relatives.push(row(people[p.line],p.kin==='Second cousin'?'Grandparent':'Branch'))
 const kin=sibsOf(p.i)
 const links=[...new Set(kin)].map(i=>row(people[i],'Sibling')).join('')
 show(`<div class="center">${portraits[p.i]?avatar(p):''}<h2>${p.name}</h2><div class="years">${years(p)}</div></div>
 <div class="actions">${locateButton(p)}<button class="secondary" data-page="library">Family library</button></div>${photoStrip(p)}
 ${familyPaths14(p)}${life(p)}
 <section><h3>Family</h3>${relatives.join('')}${links}</section>`)
}
function readingRoom(){
 const x=familyIndex
 const works=[
 ['revisit','Real Lace Revisited','James P. MacGuire · 2017','A return to the families in Stephen Birmingham’s book. Portsmouth Abbey points to page 114 for the Cuddihy carriage house in Southampton.','revisited12',x.jack0],
 ['wick','Wickapogue','Tom Murray · Forthcoming April 6, 2027','Thomas E. Murray’s great-grandson traces the inventor’s story through the oceanfront home he bought in Southampton in the mid-1920s. The publisher has announced the book and released a description.','wick12',24],
 ['allegra','Laughing Allegra','Anne Ford with John-Richard Thompson · 2003','Anne writes about raising her daughter Allegra, a second cousin of Will and Jake. The author’s mother, Anne McDonnell, was Barbara’s sister.','allegra12',clan.allegra],
 ['film','The Crash Reel','Lucy Walker · Documentary · 2013','The story of Kevin Pearce on and off the snow, including the family that rallied around him. Kevin’s mother Pia is Jim Hennessy’s first cousin.','crash12',rid(834)]
 ]
 const items=['Two books by Jack Cuddihy','Two editions of a banker’s memoir','A second look at Real Lace','From a painted portrait to MoMA','Four brothers at Portsmouth Abbey','Two brothers make a Chicago film','Five cousins on the Ryan side','The eight Cooley grandchildren','Three Singer nephews','A teacher joins the Ford Foundation','From movies to the family business','Elena Ford and the dashboard in your pocket','Martha, Kit and a racehorse','Two brothers take audience questions']
 main.innerHTML=`<div class="wrap directory12"><div class="keyTop"><button data-page="home">Home</button><button data-page="cousins">${icon('cousins')} Find cousins</button></div>
 <h1>The family library</h1><p class="sub">Books, films and original records connected to the people in the family tree.</p>
 <div class="actions"><button class="secondary" data-page="golden">Golden Clan</button><button class="secondary" data-page="lace">Real Lace</button><button class="secondary" data-page="plates">Portrait guide</button></div>
 <div class="shelf12">${works.map(([img,title,by,desc,key,id])=>`<article><a href="${library[key][1]}" target="_blank" rel="noreferrer"><img src="photos/library/${img}.jpg" alt="${title} cover"></a><div><h2>${title}</h2><small>${by}</small><p>${desc}</p><a href="${library[key][1]}" target="_blank" rel="noreferrer">${key==='crash12'?'Film page':key==='allegra12'?'Author’s page':'Publisher’s page'}</a><button data-person="${id}">${people[id].name}</button></div></article>`).join('')}</div>
 <section class="print12" style="grid-template-columns:min(30%,176px) 1fr"><a href="${library.darbyBook[1]}" target="_blank" rel="noreferrer"><img src="photos/teenager.webp" alt="Rethinking Your Teenager book cover"></a><div><div class="kicker">Oxford University Press · 2020</div><h2>Rethinking Your Teenager</h2><p>Jackie Brown’s sister Darby Fox, a child and adolescent family therapist, writes about giving teenagers more independence and helping them take responsibility for their decisions.</p>${refs({refs:['darby','darbyBook']})}<button class="secondary" data-locate="377">Darby on the family tree</button></div></section>
 <figure class="print12"><a href="${library.abbey12[1]}" target="_blank" rel="noreferrer"><img src="photos/library/linocut.jpg" alt="Winter landscape cut in linoleum by John Murray Cuddihy"></a><figcaption><div class="kicker">Portsmouth Abbey · Class of 1939</div><h2>Jack Cuddihy’s winter landscape</h2><p>Barbara’s first cousin Jack made this linocut as a schoolboy. He later assembled five scrapbooks about Robert Motherwell, now held by the Museum of Modern Art. The abbey also points to page 114 of <i>Real Lace Revisited</i> for the story of Jack’s carriage house in Southampton.</p>${refs({refs:['abbey12','moma12']})}<button class="secondary" data-person="${x.jack0}">John Murray Cuddihy</button></figcaption></figure>
 <section class="more12"><h2>Faces and places</h2><div class="bookGallery">${album12.map(a=>`<button data-photo="${a.key}"><img loading="lazy" alt="" src="${a.file}"><span>${a.title}</span><small>${a.when}</small></button>`).join('')}</div></section>
 <section class="more12"><h2>From the records</h2><div class="laceEntries">${items.map(t=>{const e=entries.find(e=>e.title===t);return '<div>'+historyCard(e)+'<button class="secondary" data-story="'+entries.indexOf(e)+'">People in this story</button></div>'}).join('')}</div></section>
 <section class="more12"><p>These reading notes draw on the linked publisher descriptions, interviews, finding aids and memorials. The Cooley memoirs are listed in the publisher’s catalog. The full texts of the new books have yet to be reviewed. Cover art comes from the linked publishers, author and filmmaker.</p></section></div>`
}

// Jackie Brown's family. Keep the Fox children separate from Will's cousin lists.
const brownFamily={}
function brownFindings(){
 const f=brownFamily
 Object.assign(library,{
  rodStart:['The Insurance Chatter · Reghan Brandt interviews Rod Fox','https://www.buzzsprout.com/1931074/episodes/10628981-rod-fox-founder-of-tigerrisk-partners?t=0'],
  rodPhoto:['Advisen · Property Insights Conference, 2016, slide 8','https://www.advisenltd.com/wp-content/uploads/2015/11/property-insights-conference-2016-06-09.pdf#page=8'],
  tiger:['Business Insurance · Howden agrees to buy TigerRisk','https://www.businessinsurance.com/howden-agrees-to-buy-reinsurance-broker-tigerrisk/'],
  howden:['Howden Group · Acquisition announcement, June 2022','https://www.howdengroup.com/news-and-insights/Howden-Group-creates-new-30bn-force-in-global-broking-through-landmark-TigerRisk-deal'],
  rodExit:['The Insurer · Rod Fox steps down, June 2025','https://www.theinsurer.com/ti/news/rod-fox-steps-down-as-howden-re-executive-chairman-succeeded-by-richardson-2025-06-30/'],
  darby:['Darby Fox · Author and therapist biography','https://darbyfox.com/about-darby-fox/'],
  darbyBook:['Darby Fox · Rethinking Your Teenager and author portrait','https://darbyfox.com/'],
  johnFox:['Virginia Athletics · John Fox, 2020–21 roster','https://virginiasports.com/sports/mlax/roster/player/john-fox'],
  uvaCapt:['Virginia Athletics · 2021 lacrosse captains','https://virginiasports.com/news/2021/01/07/tiffany-announces-mens-lacrosse-captains-for-2021']
 })
 function person(key,name,kin,parents=[],source='brown',alias=''){
  const i=people.length
  const p={i,id:'brown-'+key,first:name.split(' ')[0],name,kin,parents,children:[],b:'',d:'',dp:'',bp:'',alias,extended:true,brown:true,branch:'Brown & Fox',living:true,source}
  people.push(p);f[key]=i;library[i]=library[source]
  for(const j of parents)people[j].children.push(i)
  return i
 }
 function pair(a,b,role){people[a].partner=b;people[b].partner=a;people[a].pairRole=people[b].pairRole=role}
 person('jack','John Thomas Brown','Jackie’s father',[],'brown','Jack Brown')
 Object.assign(people[f.jack],{first:'Jack',b:'19 Jan 1937',d:'29 Oct 2023',living:false,bp:'Albion, Nebraska'})
 person('sandy','Sandra Uberuaga Sullivan','Jackie’s mother',[],'brown','Sandy Brown')
 Object.assign(people[f.sandy],{first:'Sandy',female:true})
 pair(f.jack,f.sandy,'Married in 1958')
 const parents=[f.jack,f.sandy]
 person('steven','Steven Brown','Jackie’s brother',parents)
 person('patrick','Patrick Brown','Jackie’s brother',parents)
 person('darby','Darby Brown Fox','Jackie’s sister',parents,'darby','Darby Fox')
 people[f.darby].female=true
 person('tim','Timothy Brown','Jackie’s brother',parents)
 people[49].parents=parents
 for(const i of parents)people[i].children.push(49)
 person('matt','Matthew Brown','Jackie’s brother',parents)
 person('rod','Rod Fox','Darby’s former husband',[],'tiger','Rod Fox TigerRisk')
 pair(f.darby,f.rod,'Former spouse')
 f.foxKids=['Ali','Jacqueline','Timothy','John'].map((n,j)=>person(['ali','jac','timFox','john'][j],n+' Fox','First cousin of Hannah, Kelly and Erin',[f.darby,f.rod],j===3?'johnFox':'brown',['Ali Purcell','Jacqueline Heaton','Tim Fox',''][j]))
 f.pairs=[[f.steven,'Jeralyn Jones'],[f.matt,'Marla Henken'],[f.ali,'Michael Purcell'],[f.jac,'Anthony Heaton']].map(([spouse,n],j)=>{
  const id=person('pair'+j,n,'Listed with '+people[spouse].name)
  pair(spouse,id,'Paired in memorial');return id
 })
 f.others=['Finn Brown','Reverie Brown','Savina Barini-Brown','Julen Barini-Brown','Barrett Brown','Waverly Brown','Leah Brown','Cait Brown'].map((n,j)=>person('grand'+j,n,'Grandchild of Jack Brown'))
 f.all=[...people[f.jack].children,35,41,42,43,f.jack,f.sandy,f.rod,...f.foxKids,...f.pairs,...f.others]
 add([f.jack,f.sandy,...people[f.jack].children],'','Six children in the Wood River Valley','Jack Brown and Sandra “Sandy” Uberuaga Sullivan married in 1958. They raised Steven, Patrick, Darby, Timothy, Jackie and Matthew. Jack’s obituary credits both parents with encouraging their children in school and in sports.','brown')
 add([f.jack],'','From smokejumper to city administrator','Born in Albion, Nebraska, Jack moved west with his mother Veronica after his father died. He raced and patrolled on skis, ran a mule pack train and fought fires as a smokejumper. He later served as chief accountant for the Sun Valley Company and city administrator for Sun Valley.','brown')
 add([f.jack,f.sandy],'1958','Jack and Sandy marry','Jack Brown and Sandy Uberuaga Sullivan married in 1958. Two of their daughters, Jackie and Darby, link the Hennessy and Fox families.','brown')
 add([f.jack,...f.pairs,...f.others,...f.foxKids,41,42,43],'','Fifteen grandchildren','Jack’s obituary lists fifteen grandchildren, including the three Hennessy sisters and the four Fox siblings. It names eight other grandchildren without specifying their parents. The names paired in parentheses reflect the notice as published in 2023.','brown')
 add([49,35,f.darby,f.rod,41,42,43,...f.foxKids],'','Two sisters and seven cousins','Jackie Brown Hennessy and Darby Brown Fox are sisters. Jackie and David Hennessy’s daughters Hannah, Kelly and Erin are first cousins of Ali, Jacqueline, Timothy and John Fox. They share grandparents Jack and Sandy Brown. The family confirmed that Darby and Rod were married, are now divorced and are the parents of all four Fox siblings. Virginia’s roster also names both of John’s parents.','brown','johnFox')
 add(f.rod,'','A chance meeting on horseback','The notes for Reghan Brandt’s interview with Rod trace his first job in reinsurance to a horseback ride. A sophomore in college, Rod found himself riding beside Ted Blanch. That meeting led to an entry-level position at E.W. Blanch. Rod eventually became CEO.','rodStart')
 add(f.rod,'2008','Starting TigerRisk','Rod Fox and Jim Stanard co-founded TigerRisk Partners in 2008. The firm helped insurance companies arrange reinsurance, a way to share the cost of large losses. In 2016 Rod gave the keynote at Advisen’s Property Insights Conference in New York as managing partner and CEO.','tiger','rodPhoto')
 add(f.rod,'9 Jun 2022','TigerRisk joins Howden','Howden announced its acquisition of TigerRisk in June 2022. After the merger in January 2023, Rod served as executive chair of the combined reinsurance business. He stepped down in June 2025.','howden','rodExit')
 add(f.darby,'2020','Rethinking Your Teenager','A child and adolescent family therapist and mother of four, Darby wrote Rethinking Your Teenager, published by Oxford University Press in 2020. The book explores how parents can give teenagers more responsibility while maintaining clear expectations.','darby','darbyBook')
 add(f.john,'7 Jan 2021','A second season as captain','After playing at Brunswick School, John Fox went to the University of Virginia. His lacrosse teammates elected him a captain in 2020 and again in 2021. The midfielder studied inter-American studies and minored in entrepreneurship.','johnFox','uvaCapt')
}
function brownProfile(p){
 const f=brownFamily
 const siblings=new Set(p.parents.flatMap(i=>people[i].children))
 siblings.delete(p.i)
 const list=[...p.parents.map(i=>row(people[i],'Parent')),p.partner!==undefined?row(people[p.partner],p.pairRole):'',...p.children.map(i=>row(people[i],'Child')),...[...siblings].map(i=>row(people[i],'Sibling'))]
 if(f.others.includes(p.i))list.push(row(people[f.jack],'Grandfather'))
 if(f.foxKids.includes(p.i))list.push(...[41,42,43].map(i=>row(people[i],'First cousin')))
 show(`<div class="center">${portraits[p.i]?avatar(p):''}<h2>${p.name}</h2><div class="years">${p.kin}${p.b?' · '+years(p):''}</div></div>
 <div class="actions">${locateButton(p)}</div>
 ${photoStrip(p)}${watch35(p.i)}<section><h3>Family connections</h3>${list.join('')}</section>${life(p)}`)
}
const research14=[], branches14=[], related14={}
function archive14(){
 Object.assign(library,{
 "james14": [
  "Grosse Pointe News · James McDonnell Jr., October 2009",
  "https://digitize.gp.lib.mi.us/history/newspapers/grossePointeNews/year_ranges/2000s/2009/pdf/2009-10-08.pdf#page=16"
 ],
 "fred14": [
  "Daily Progress · Frederick E. Gignoux III, 2020",
  "https://www.legacy.com/us/obituaries/dailyprogress/name/gignoux-e-obituary?id=10499114"
 ],
 "tristan14": [
  "Grosse Pointe News · Tristan’s birth notice, 1995",
  "https://digitize.gp.lib.mi.us/history/newspapers/grossePointeNews/year_ranges/1990s/1995/pdf/1995-03-02.pdf#page=22"
 ],
 "frances14": [
  "Grosse Pointe News · Frances’s birth notice, 1998",
  "https://digitize.gp.lib.mi.us/history/newspapers/grossePointeNews/year_ranges/1990s/1998/pdf/1998-10-01.pdf#page=47"
 ],
 "bill14": [
  "Groce Funeral Home · Dr. William A. Mynatt, 2013",
  "https://grocefuneralhome.com/obits/dr-william-a-mynatt/"
 ],
 "ed14": [
  "Brown-Forward · Edwin John Hull Jr., 2010",
  "https://www.brown-forward.com/obituaries/edwin-hull"
 ],
 "genge14": [
  "Pittsburgh Tribune-Review · William H. Genge, 2005",
  "https://www.legacy.com/us/obituaries/triblive-pittsburgh-tribune-review/name/william-genge-obituary?id=42173316"
 ],
 "secondGenge14": [
  "Legacy · William Genge family notice, 2005",
  "https://www.legacy.com/us/obituaries/legacyremembers/william-genge-obituary?id=26533132"
 ],
 "sally14": [
  "Kendal at Longwood · Sarah North Hillyer, 2022",
  "https://www.kalresweb.org/wp-content/uploads/2022/07/Sarah-North-Hillyer.pdf#page=1"
 ],
 "margot14": [
  "Children’s Healthcare of Atlanta · Margot Murnane Hillyer",
  "https://www.choa.org/doctors/margot-murnane-hillyer"
 ],
 "emory14": [
  "Emory School of Medicine · Quality Improvement and Patient Safety Track",
  "https://med.aws.emory.edu/education/gme/housestaff/residency-tracks/quality-patient-safety.html"
 ],
 "paper14": [
  "PubMed · Margot Hillyer and colleagues, 2024",
  "https://pubmed.ncbi.nlm.nih.gov/38968174/"
 ],
 "chris14": [
  "New York Blood Center Enterprises · Christopher D. Hillyer",
  "https://www.nybce.org/about-us/leadership/christopher-d-hillyer-md/"
 ],
 "lead14": [
  "New York Blood Center Enterprises · Leadership announcement",
  "https://www.nybce.org/news/articles/new-york-blood-center-enterprises-appoints-meghan-delaney-do-mph-as-next-president-chief-executive-officer/"
 ],
 "herb14": [
  "Dodge-Thomas · Herbert L. Smith III, 2019",
  "https://dodgethomas.com/tribute/details/1268"
 ],
 "cy14": [
  "U.S. Department of State · Cyrus Roberts Vance",
  "https://history.state.gov//departmenthistory/people/vance-cyrus-roberts"
 ],
 "vance14": [
  "The New York Times · Cyrus R. Vance, 2002",
  "https://www.legacy.com/us/obituaries/nytimes/name/cyrus-vance-obituary?id=32452613"
 ],
 "grace14": [
  "The New York Times · Grace Sloane Vance, 2008",
  "https://www.legacy.com/us/obituaries/nytimes/name/grace-vance-obituary?id=29199128"
 ],
 "peggy14": [
  "Association of Prosecuting Attorneys · Cyrus R. Vance Jr.",
  "https://prosecutingattorneys.org/board-of-directors/"
 ],
 "harper14": [
  "PXE International · Sam Harper biography",
  "https://pxe.org/people/sam-harper"
 ],
 "ginny14": [
  "The Pink Clutch · Ginny Enstad, in her own words, 2017",
  "https://www.thepinkclutchblog.com/2017/12/introducing-ginnys-orchids.html"
 ],
 "calvin14": [
  "St. Jude · The Detroit gala auction, 2020",
  "https://www.stjude.org/inspire/news/detroit-gala-ford-bronco-auction.html"
 ],
 "stewart14": [
  "Grosse Pointe News · Kristen Hay and Stewart Ford, 2014",
  "https://digitize.gp.lib.mi.us/history/newspapers/grossePointeNews/year_ranges/2010s/2014/pdf/2014-01-30.pdf#page=20"
 ],
 "albert14": [
  "Grosse Pointe News · Anne Smith and Albert Ford, 2021",
  "https://digitize.gp.lib.mi.us/history/newspapers/grossePointeNews/year_ranges/2020s/2021/pdf/2021-04-29.pdf#page=13"
 ],
 "michael14": [
  "Legacy · Michael M. Azarian, 2020",
  "https://www.legacy.com/us/obituaries/legacyremembers/michael-azarian-obituary?id=2252754"
 ],
 "cooper14": [
  "University of Colorado Boulder · 2016–17 commencement, PDF p. 40",
  "https://www.colorado.edu/registrar/media/594#page=40"
 ],
 "monroe14": [
  "University of Colorado Boulder · 2022–23 commencement, PDF p. 45",
  "https://www.colorado.edu/registrar/sites/default/files/attached-files/2022-23_commencement_program.pdf#page=45"
 ]
})
 const story=(topic,ids,date,title,body,...refs)=>{
  add(ids,date,title,body,...refs)
  const e=entries.at(-1)
  e.topic=topic;research14.push(e)
 }
 function person(key,name,kin,source,b='',d='',alias=''){
  const i=people.length
  people.push({i,name,id:'record-'+key,first:name.split(' ')[0],alias,parents:[],children:[],source,kin,extended:true,b,d,bp:'',dp:'',living:!d,branch:'Family records'})
  library[i]=library[source]
  return i
 }
 const katie=person('katie','Katherine McDonnell','Second cousin','james14','','','Katie McDonnell')
 const jimmy=person('jimmy','James McDonnell','Second cousin','james14','','','Jimmy McDonnell')
 for(const i of [katie,jimmy]){
  Object.assign(people[i],{first:i===katie?'Katie':'Jimmy',line:81,trunk:15,branch:'McDonnell',parents:[87,182]})
  for(const j of [87,182])if(!people[j].children.includes(i))people[j].children.push(i)
  secondCousins.push(i);newCousins.push(i)
 }
 function family(parent,label,source,rows){
  const p=people[parent],kids=p.children.slice()
  const ids=rows.map(([key,n,b,d,alias])=>person(key,n,'Parent of '+p.name,source,b,d,alias))
  const family={parent,label,ids,kids,source}
  p.parents=ids.slice()
  for(const i of ids){
   const g=people[i]
   g.children=[parent];g.otherBranch=true;g.branch=label
   if(ids.length===2)g.partner=ids.find(j=>j!==i)
  }
  for(const i of [...ids,parent,...kids])related14[i]=family
  branches14.push(family)
  return ids
 }
 const [fred]=family(182,'Gignoux','fred14',[['fred','Frederick E. Gignoux III','10 Jul 1933','16 Mar 2020','Fred Gignoux']])
 const [cy,grace]=family(212,'Vance','vance14',[['cy','Cyrus Roberts Vance','1917','12 Jan 2002','Cyrus Vance Sr.'],['grace','Grace Sloane Vance','','22 Mar 2008','Gay Vance']])
 const [sally,pete]=family(164,'Hillyer','sally14',[['sally','Sarah North Hillyer','25 Jun 1935','3 Jul 2022','Sally Hillyer'],['pete','Peter Norman Hillyer','','','Pete Hillyer']])
 const [bill]=family(178,'Mynatt','bill14',[['bill','William Atchley Mynatt','7 Apr 1927','25 Apr 2013','Bill Mynatt']])
 const [ed]=family(241,'Hull','ed14',[['ed','Edwin John Hull Jr.','1925','15 Oct 2010','Ed Hull']])
 const [herb]=family(168,'Smith','herb14',[['herb','Herbert L. Smith III','31 Aug 1930','15 Mar 2019','Herb Smith']])
 const [genge]=family(226,'Genge','genge14',[['genge','William H. Genge','','24 Nov 2005']])
 const [mack]=family(187,'MacKethan','frances14',[['mack','Edwin R. MacKethan III','','']])
 library[grace]=library.grace14
 Object.assign(people[258],{d:'29 May 2020',living:false})
 function name(i,n,alias,first){Object.assign(people[i],{name:n,alias,first:first||n.split(' ')[0]})}
 name(188,'Tristan James MacKethan','Tristian James MacKethan')
 name(179,'William Atchley Mynatt III','Wade Atchley Mynatt III Wade Mynatt','Wade')
 name(227,'William Harrison Genge II','William Genge')
 name(228,'Tyler McDonnell Genge','Tyler Genge')
 name(335,'Albert Bishop Ford','Albert Ford')
 for(const [i,n] of [[117,'Ginny Enstad Ginny Bissell'],[165,'Whitney Hillyer Baldwin'],[103,'Peggy McDonnell Peggy Vance'],[112,'Margot Genge'],[132,'Ranna Smith'],[244,'Annie Hull'],[215,'Sam Harper']])people[i].alias+=' '+n
 story('Records',[katie,jimmy,87,182,81,fred],'','Katie and Jimmy, named twice','James Francis McDonnell Jr.’s obituary names Katherine and James among twelve grandchildren. On the other side of the family, Frederick Gignoux’s obituary lists Katie and Jimmy with Hollister McDonnell. The family confirmed that David Randall McDonnell and Hollister Gignoux are their parents. David and Jim Hennessy are first cousins.','james14','fred14',87,182)
 story('Work',[167,164,131],'2024','Margot Hillyer in pediatric critical care','Margot Murnane Hillyer studied medicine at Emory and went on to work in pediatric critical care at Children’s Healthcare of Atlanta. In 2024 she coauthored a study about how long blood cultures take to give a positive result in a pediatric intensive care unit. Her grandmother Sally’s memorial identifies Margot as a physician.','margot14','paper14','sally14')
 story('Family life',[117,252,253,254],'','An orchid in the front seat','Ginny Enstad began selling orchids at the Winter Park farmers’ market with a card table and a Volvo wagon. For her first big installation in an Orlando bank, she took George in a double stroller and put the orchids in front. After Phoebe arrived, the flowers had to fit around two children. Ginny later invited her husband Bob into the business on her fiftieth birthday.','ginny14',117)
 story('Family life',[333,327],'2020','A promise kept on the dance floor','A doctor at St. Jude promised Sarah’s parents he would dance at her wedding. He kept that promise when she married Calvin Ford in 2011. Nine years later the couple donated a blue first-edition Ford Bronco for the hospital’s Detroit gala. The winning bid was $155,000.','calvin14')
 story('Work',[104,215,216,217,218],'','The screenwriter in the Harper family','Henry, Quinn and Eliot Harper are the sons of Anna McDonnell and Sam Harper. Sam reported on business for Advertising Age before moving into film. His first movie was Rookie of the Year. His later screenwriting credits include Cheaper by the Dozen and Rio. In 2017 he and a childhood friend rode their bicycles across the country to raise money for research.','harper14',104)
 story('Family life',[cy,grace,103,212,213,214],'','Simon and Clare’s grandmother Gay','Simon and Clare Vance are grandchildren of Thomas Murray McDonnell on their mother Peggy’s side. Their paternal grandmother, Grace “Gay” Sloane Vance, served as president of the New York Urban League and vice chair of public television station WNET. Both Vance grandparents’ notices name Simon and Clare.','grace14','vance14','peggy14',103)
 story('Work',[cy,grace,212],'1977','Two generations of public service','President Jimmy Carter appointed Cyrus Vance secretary of state in 1977. Vance helped negotiate the Panama Canal treaty and the peace treaty between Egypt and Israel. His son Cyrus Jr., husband of Peggy McDonnell, later served as Manhattan district attorney.','cy14','vance14','peggy14')
 story('Family life',[sally,pete,164,165,166,167],'','Sally North at Eastman Kodak','Whitney, Peter and Margot’s grandmother Sarah, known as Sally, studied economics at Vassar. She forecast economic trends for Eastman Kodak while her husband Pete attended medical school in Rochester. Their family settled in Pennsylvania in 1962. Her memorial lists Whitney as Whitney M. Hillyer Baldwin.','sally14','george12')
 story('Work',[164,165,166,167],'','A family of physicians','The Hillyer family has physicians in three generations. Peter Norman Hillyer and his son Christopher were both doctors, and Christopher’s daughter Margot followed them into medicine. Christopher led New York Blood Center Enterprises from 2009 and edited thirteen textbooks.','sally14','chris14','lead14','margot14')
 story('Records',[mack,187,89,188,189,190],'','Birth announcements three years apart','The Grosse Pointe News announced Tristan’s birth in 1995 and Frances Reece’s in 1998. Both notices name Edwin and Amy McDonnell MacKethan of San Francisco and the McDonnell grandparents in Michigan. Frances’s announcement also identifies Edwin R. MacKethan III. The archive uses Tristan from the birth notice and keeps the tree’s spelling Tristian in search.','tristan14','frances14','james14',188)
 story('Family life',[bill,178,86,179,180,181],'','Three William Atchley Mynatts','Wade appears as William Atchley Mynatt III in his grandfather’s obituary. His father is William Jr. The first William, known as Bill, served aboard USS Hornet in the Pacific and opened a dental practice in Asheville after moving there in 1955. His notice names Wade and his brothers George and Henry together.','bill14','james14',179)
 story('Work',[81,82,87,86,88,89],'','From Wall Street to Detroit','Barbara’s brother James graduated from Georgetown in 1940 and served as an Army Corps of Engineers captain in World War II. He left the family investment firm in New York for Ford’s finance division and later led two automotive suppliers. Neighbors in Grosse Pointe remembered seeing him out walking his dog, Jake.','james14')
 story('Work',[fred,182,katie,jimmy],'','Back to Darden','Katie and Jimmy’s maternal grandfather Fred Gignoux studied at the University of Virginia’s Darden School. He went to New York to work in market analysis for International Paper, then returned to Darden’s Sponsors Office in the late 1970s.','fred14')
 story('Work',[334,327,328],'2014','Stewart Ford in San Francisco','Stewart Ford studied history and film at Miami University. His engagement announcement with Kristen Hay places them in San Francisco in 2014, when Stewart worked in sales for an online automotive marketplace.','stewart14')
 story('Family life',[335,327,328],'2021','Albert and Anne met at Deerfield','Albert Bishop Ford and Anne Donnelley Smith met at Deerfield Academy. Their engagement announcement names his parents, Cynthia and Edsel Ford, and describes his path from studying government at Georgetown to law school at Fordham.','albert14')
 story('Family life',[ed,241,124,242,243,244,245],'','Four Hull grandchildren in Cleveland’s records','Edwin John Hull Jr.’s obituary groups Sheila, Edwin, Annie and Hope as his grandchildren. Their grandfather served in the Army Air Corps during World War II, worked for Gibson-Homans for 38 years and especially enjoyed playing golf with his wife Janet.','ed14',124)
 story('Records',[herb,132,168,169,170,171,172],'','The Smith siblings in two notices','Herbert L. Smith III’s memorial names his son Herbert IV, daughter-in-law Ranna and grandchildren Samantha, Morgan, Herb V and Christopher. Their cousin George Murnane’s memorial uses the family names Harry and C.J. alongside Samantha and Morgan. Their grandfather served in Germany and later worked on Wall Street.','herb14','george12',132)
 story('Records',[genge,112,226,227,228],'','The Genge names across three generations','The Pittsburgh notices distinguish three generations. William H. Genge’s son is William Dean Genge, married to Margot McDonnell. The grandsons are William Harrison Genge II and Tyler McDonnell Genge. Following the family’s assumption, the archive also keeps II for their father, William Dean Genge II, as he appears in the tree. The notices omit his suffix.','genge14','secondGenge14',226)
 story('Work',[138,258,259,260],'','Michael Azarian’s architecture career','Charlotte and Peter’s father Michael studied at Rensselaer and earned a master’s in architecture at Harvard’s Graduate School of Design. His later work focused on healthcare buildings in New York and New Jersey. His 2020 obituary names both children and his wife Sheila Murphy.','michael14',138)
 story('Records',[203,204,100],'','Cooper and Monroe at Colorado Boulder','University of Colorado Boulder commencement programs list Cooper Murray McDonnell in 2016–17 and Monroe Price McDonnell in 2022–23. The family assumes both entries refer to these cousins based on the full names and years. The programs give no parent names.','cooper14','monroe14',100)
}
function familyPaths14(p){
 const b=related14[p.i]
 if(!b)return ''
 const link=(i,caption)=>row(people[i],caption)
 return `<section class="path12"><h3>The ${b.label} connection</h3>
 ${b.ids.includes(p.i)?b.kids.map(i=>link(i,'Grandchild')).join(''):b.kids.includes(p.i)?b.ids.map(i=>link(i,'Grandparent')).join(''):''}
 </section>`
}
const land={}, landStories=[]
function landFindings(){
 Object.assign(library,{
 "mingo18": [
  "San Francisco Chronicle · Dominic Serratto, 2015",
  "https://www.legacy.com/us/obituaries/sfgate/name/dominic-serratto-obituary?id=16967298"
 ],
 "caffe18": [
  "Portland Monthly · Caffe Mingo at 25",
  "https://www.pdxmonthly.com/eat-and-drink/2018/03/caffe-mingo-is-a-portland-restaurant-success-story-25-years-in-the-making"
 ],
 "lauren18": [
  "The Sacramento Bee · Lauren Serratto Luttig, 2025",
  "https://www.legacy.com/us/obituaries/sacbee/name/lauren-luttig-obituary?id=58857117"
 ],
 "den18": [
  "California Obituaries · Dennis Duggan McMahon, September 2010",
  "https://californiaobits.blogspot.com/2010/09/california-obituaries-09132010.html"
 ],
 "ballot18": [
  "California Secretary of State · Certified candidates, p. 2",
  "https://elections.cdn.sos.ca.gov/special-elections/2003-statewide/2003_cert_list_summary.pdf#page=2"
 ],
 "reunion18": [
  "St. Ignatius · Genesis, Fall 2012, p. 20",
  "https://resources.finalsite.net/images/v1646851342/siprep/ifs8du3ma8a5fbgdueby/AnnualReportFall2012.pdf#page=20"
 ],
 "grant18": [
  "Polk’s 1948–49 · Landucci",
  "https://ldsgenealogy.com/CA/books/Polks-Crocker-Langley-San-Francisco-city-directory-1948-49-part-403.htm"
 ],
 "grantS18": [
  "Polk’s 1948–49 · Serratto",
  "https://ldsgenealogy.com/CA/books/Polks-Crocker-Langley-San-Francisco-city-directory-1948-49-part-649.htm"
 ],
 "works18": [
  "Polk’s 1953 · Waterfront Iron Works",
  "https://ldsgenealogy.com/CA/books/Polks-San-Francisco-San-Francisco-County-Calif-city-directory-1953-part-813.htm"
 ],
 "iron18": [
  "Polk’s 1953 · Landucci",
  "https://ldsgenealogy.com/CA/books/Polks-San-Francisco-San-Francisco-County-Calif-city-directory-1953-part-432.htm"
 ]
})
 const f=land
 function person(key,name,kin,source,parents=[],female=false,b='',d='',alias=''){
  const i=people.length
  people.push({i,name,id:'land-'+key,first:name.split(' ')[0],alias,kin,source,parents:[...parents],children:[],female,b,d,bp:'',dp:'',living:!d&&!['stefano','delfina','rose','anne','philip','laura','frank','maryJ'].includes(key),land:true,extended:true,branch:'Landucci'})
  library[i]=library[source]
  for(const a of parents)people[a].children.push(i)
  f[key]=i
 }
 function pair(a,b){people[a].partner=b;people[b].partner=a;return [a,b]}
 person('stefano','Stefano Serratto','Elaine’s grandfather','norma')
 person('delfina','Delfina Serratto','Elaine’s grandmother','norma',[],true)
 const grandparents=pair(f.stefano,f.delfina)
 person('rose','Rose Cronan','Elaine’s aunt','norma',grandparents,true,'','','Rose Serratto Rosie')
 person('anne','Anne Ward','Elaine’s aunt','norma',grandparents,true,'','','Anne Serratto Annie')
 person('mingo','Dominic Serratto','Elaine’s uncle','mingo18',grandparents,false,'7 Jul 1920','14 Mar 2015','Mingo Domenic Serratto')
 person('laura','Laura Serratto','Elaine’s aunt','mingo18',[],true)
 person('norma','Norma Landucci','Elaine’s mother','norma',grandparents,true,'Abt 1922','26 Sep 2020','Norma Serratto Nonni')
 person('philip','Philip P. Landucci','Elaine’s father','iron18')
 person('mike','Michael Cronan','Elaine’s first cousin','reunion18',[f.rose],false,'','','Mike Cronan')
 const auntUncle=pair(f.mingo,f.laura)
 person('lauren','Lauren Serratto Luttig','Elaine’s first cousin','lauren18',auntUncle,true,'12 Nov 1946','14 Jun 2025')
 person('jim','Jim Luttig','Lauren’s husband','lauren18')
 person('chris','Chris Lowe','Elaine’s first cousin','mingo18',auntUncle,true,'','','Chris Serratto')
 person('nick','Nick Lowe','Chris’s husband','lauren18')
 person('john','John Brown','Lauren’s son','lauren18',[f.lauren])
 person('heidi','Heidi','Listed with John Brown','lauren18',[],true)
 pair(f.lauren,f.jim);pair(f.chris,f.nick);pair(f.john,f.heidi)
 const parents=pair(f.philip,f.norma)
 person('linda','Linda Landucci','Elaine’s sister','den18',parents,true,'','','Linda McMahon')
 person('paul','Paul Landucci','Elaine’s brother','norma',parents)
 person('mary','Mary Guerra','Listed with Paul','norma',[],true)
 person('rick','Richard Landucci','Elaine’s brother','norma',parents,false,'','','Rick Landucci')
 person('karen','Karen Lynn Landucci','Listed with Richard','norma',[],true,'','','Karen Landucci Karen L. Landucci Karen Lynn Burkey Karen L. Burkey Karen Burkey Karen Isenburg Karen Lynn Isenburg Karen L. Isenburg Karen Tsitovich Karen L. Tsitovich Karen Lynn Tsitovich')
 pair(f.paul,f.mary);pair(f.rick,f.karen)
 people[47].parents=parents
 for(const a of parents)people[a].children.push(47)
 person('frank','Dr. Frank McMahon','Dennis’s father','den18')
 person('maryJ','Mary Jeanne McMahon','Dennis’s mother','den18',[],true)
 const mc=pair(f.frank,f.maryJ)
 person('dennis','Dennis Duggan McMahon','Elaine’s brother-in-law','den18',mc,false,'16 Nov 1944','11 Sep 2010')
 for(const [key,name] of [['kath','Kathleen Sekreta'],['bill','Bill McMahon'],['mar','Maribeth Hoelmer'],['shan','Shannon McMahon'],['tricia','Tricia McMahon']]){
  person(key,name,key==='bill'?'Dennis’s brother':'Dennis’s sister','den18',mc,key!=='bill')
 }
 const mcPair=pair(f.linda,f.dennis)
 person('steph','Stephanie Landucci McMahon','Elaine’s niece','den18',mcPair,true,'','','Stephanie McMahon Stephanie L. McMahon')
 person('philMc','Philip Landucci McMahon','Elaine’s nephew','den18',mcPair,false,'','','Philip McMahon Phil McMahon Philip L. McMahon')
 person('kristen','Kristen Elaine Van Antwerp','Philip McMahon’s wife','den18',[],true,'','','Kristen Van Antwerp')
 pair(f.philMc,f.kristen)
 people[f.kristen].pairRole='Spouse'
 function story(...args){add(...args);landStories.push(entries.at(-1))}
 story([...grandparents,f.rose,f.anne,f.mingo,f.norma,47],'','From Roccaforte to North Beach','Stefano and Delfina Serratto came to San Francisco from Italy. Rose, Anne and Dominic were born in Italy, and Norma was the first child born in the United States. Dominic’s memorial gives a village name, Roccaforte. His sisters knew him as Mingo.','norma','mingo18')
 story([...grandparents,...auntUncle,...parents],'1948','Three households on Grant Avenue','The 1948–49 San Francisco directory puts Stefano and Delfina on the same block as two of their children and their spouses, Mingo and Laura Serratto and Norma and Philip Landucci. Mingo’s memorial recalls how he and Laura danced around their flat.','grant18','grantS18','mingo18')
 story([...parents],'1953','Waterfront Iron Works','The 1953 city directory lists Philip P. Landucci alongside Peter A. Paladini and Themiotocle Stefani at Waterfront Iron Works. The residential listing pairs Philip with Norma and gives the same business name.','works18','iron18')
 story([...parents,f.linda,f.paul,f.rick,47,37,38],'','Gnocchi at Nonni’s','Norma worked for the Army during World War II, then for a wholesale florist and California’s Department of Agriculture. After Philip died, she raised Linda, Paul, Richard and Elaine. At birthdays and holidays in the Marina district, Nonni made gnocchi and gravy for the family.','norma','den18')
 story([f.norma,f.rose,47],'','A hole in one at 69','Rose had a reputation for her golf game. Her sister Norma played basketball, pitched backyard Wiffle ball games and made a hole in one at 69. At 93 she bowled a 174.','norma','mingo18')
 story([f.mike,f.rose,f.mingo,f.delfina,47],'','Why Portland has a Caffe Mingo','The family identifies Portland restaurateur Mike Cronan as Rose’s son. His uncle Dominic gave Caffe Mingo its name. Mike’s earlier restaurant, Delfina’s, shared a name with his grandmother. For his 70th birthday his staff gave him a Caffe Mingo tattoo.','mingo18','caffe18','reunion18')
 story([f.lauren,f.jim],'1998','A state dinner and a wedding','Lauren Serratto studied English at San Francisco State and worked at the Fairmont before becoming San Francisco’s deputy chief of protocol. In 1998 she planned a dinner for Romania’s president. Jim Luttig, a Secret Service agent, handled security. They married in 2001, and Lauren later held a protocol post for California.','lauren18')
 story([...auntUncle,f.chris,f.nick,f.lauren,f.john,f.heidi],'','Mingo and Laura’s grandchildren','Mingo and Laura had two daughters, Lauren and Chris. Mingo’s memorial names John, Natalie, Lauren and Hannah as his grandchildren. Lauren Luttig’s notice identifies John Brown as her son, lists Heidi with John and names the three women as her nieces. It also names Chris and Nick Lowe.','mingo18','lauren18')
 story([...mc,...people[f.frank].children,f.linda],'','The eldest of six McMahons','Born in Omaha, Dennis grew up in Fremont with five younger siblings. Like his father Frank, he attended Creighton University. He studied philosophy, served in the Navy in Vietnam and met Linda Landucci after returning to the Bay Area.','den18')
 story([...mcPair,f.steph,f.philMc,f.kristen,37,38,47],'','Brian and Kerry’s McMahon cousins','Linda Landucci and Dennis McMahon raised Stephanie and Philip in San Francisco. Dennis’s notice names Philip’s wife Kristen and identifies Elaine Hennessy as Dennis’s sister-in-law. Stephanie and Philip are first cousins of Brian and Kerry through their mothers.','den18','norma',47)
 story([f.dennis],'2003','Uncle Dennis on the California ballot','In California’s 2003 recall election, voters choosing a successor to Governor Gray Davis could pick Dennis Duggan McMahon. The certified list of candidates gives his occupation as banker.','ballot18','den18')
 story([f.norma,f.mike,f.philMc,f.paul],'2012','Three classes at Norma’s 90th','A St. Ignatius photo caption brings together Norma’s nephew Mike Cronan, class of 1963, her son Paul Landucci, class of 1971, and her grandson Philip McMahon, class of 1997. Eddie Dubost appears in the caption too.','reunion18','norma','den18')
 story([f.norma,f.rick,f.karen,f.paul,f.mary,47,33],'26 Sep 2020','Four children, six grandchildren','When Norma died at 98, her family listed Linda with Dennis McMahon, Paul with Mary Guerra, Richard with Karen and Elaine with Kevin Hennessy. They counted six grandchildren and four great-grandchildren. Dennis’s notice uses Rick for Richard.','norma','den18')
}
function landProfile(p){
 const siblings=new Set(p.parents.flatMap(i=>people[i].children))
 siblings.delete(p.i)
 const list=[...p.parents.map(i=>row(people[i],'Parent')),p.partner!==undefined?row(people[p.partner],[land.karen,land.mary,land.heidi,land.rick,land.paul,land.john].includes(p.i)?'Listed together':'Spouse'):'',...p.children.map(i=>row(people[i],'Child')),...[...siblings].map(i=>row(people[i],'Sibling'))]
 if([land.philMc,land.steph].includes(p.i))list.push(...[37,38].map(i=>row(people[i],'First cousin')))
 if([land.mike,land.chris,land.lauren,land.eddie,land.carol].includes(p.i))list.push(row(people[47],'First cousin'))
 show(`<div class="center">${portraits[p.i]?avatar(p):""}<h2>${p.name}</h2><div class="years">${p.kin}${p.b||p.d?' · '+years(p):''}</div></div>
 <div class="actions">${locateButton(p)}</div>
 ${photoStrip(p)}<button data-landalbum class="secondary">${icon("photos")} Landucci &amp; Serratto photos</button><section><h3>Family connections</h3>${list.join('')}</section>${life(p)}`)
}

// Alternative names from the family tree, marriage records and caption keys.
// Preserve the original profile name and never infer a change from a partner alone.
const otherNames20={
 15:['Barbara Hennessy','Barbara McDonnell Hennessy'],27:['Catherine Bradley Murray','Catherine Murray'],
 32:['Kathleen Hennessy','Kathleen M. Hennessy'],38:['Kerry Hennessy'],46:['Janis Hennessy','Janis Ryan Hennessy'],47:['Elaine Hennessy','Elaine Landucci Hennessy'],
 49:['Jackie Hennessy','Jacqueline Hennessy','Jackie Brown Hennessy'],51:['Eleanor Ryan','Eleanor McGuire Ryan'],
 64:['Penney Gacicia'],66:['Marcia Grondin'],73:['Catherine Sullivan','Catherine McDonnell Sullivan'],
 90:['Anne Ford','Anne McDonnell Ford','Anne McDonnell Johnson'],92:['Charlotte Harris','Charlotte McDonnell Harris'],
 99:['Pia Pearce','Patricia Pearce','Patricia McDonnell Pearce'],103:['Peggy McDonnell Vance','Marjorie Vance'],
 115:['Genevieve Bissell','Genevieve McDonnell Bissell'],117:['Ginny Enstad','Genevieve Enstad'],
 126:['Sheila Cooley','Sheila Collins','Sheila McDonnell Collins'],128:['Mary Murnane','Mary McDonnell Murnane'],
 134:['Margie Murphy','Margaret Murphy','Margaret McDonnell Murphy'],
 148:['Mary Larson','Mary Ryan Larson','Mary V. Larson','Mary Veronica Larson','Mary (Ryan) Larson'],149:['Godfrey J. Larson','Jim Larson','James Larson'],157:['Theresa Reed','Theresa Reed-Hinckley'],
 290:['Catherine McQuail','Catherine Murray McQuail'],292:['Julia Cuddihy','Julia Murray Cuddihy'],
 307:['Jeanne Vanderbilt','Jeanne Murray Vanderbilt'],324:['Charlotte Niarchos','Charlotte Ford Niarchos'],
 377:['Darby Brown','Darby Fox','Darby C. Brown','Darby C Brown','Darby Brown Fox'],415:['Norma Serratto Landucci'],418:['Lauren Serratto','Lauren Luttig'],411:['Rose Serratto Cronan'],412:['Anne Serratto Ward']
}
function portraitSources20(){
 Object.assign(library,{
 "aia20": [
  "AIA Westchester + Hudson Valley · 2023 directory, p. 6",
  "https://static1.squarespace.com/static/5d7bb67b57142524b3ecb65e/t/650049f5e75ed1087d2e2d83/1694517749817/AIAWHV2023memberlist.pdf#page=6"
 ],
 "kathleen20": [
  "Westchester Magazine · Dream Home, 2014, printed p. 12",
  "https://bilotta.com/wp-content/uploads/2014/09/WM_2014_09_DreamHome_Final.pdf#page=6"
 ],
 "kerry20": [
  "Kerry Hennessy · Scenic design portfolio",
  "https://kerry-hennessy.squarespace.com/about"
 ],
 "guild20": [
  "Art Directors Guild · Kerry Hennessy",
  "https://adg.org/directory/14256-kerry-hennessy/"
 ],
 "vance20": [
  "Council on Criminal Justice · Cyrus Vance",
  "https://counciloncj.org/ccj-directory/cyrus-vance/"
 ],
 "azarian20": [
  "officeinsight · Michael Azarian at Kimmerle Group",
  "https://officeinsight.com/?p=37146"
 ],
 "henry20": [
  "Ford Motor Company · Leadership",
  "https://corporate.ford.com/about/leadership/"
 ],
 "elena20": [
  "1792 Exchange · Elena Ford profile",
  "https://1792exchange.com/people/elena-ford/"
 ]
})
 for(const [id,names] of Object.entries(otherNames20))people[id].alias=[people[id].alias,...names].filter(Boolean).join(' ')
 add(32,'2014','Kathleen’s work in architecture','Kathleen M. Hennessy founded Hennessy Design after studying architecture at the Rhode Island School of Design. As vice president of design at the Cappelli Organization she helped oversee projects in White Plains, New Rochelle and Stamford. Westchester Magazine pictured her in its feature on a penthouse at the Ritz-Carlton in White Plains.','kathleen20','aia20')
 add(38,'','From stage design to television','Kerry grew up in the East Bay. At Carnegie Mellon she studied scenic design, architecture and business. She went on to work in television as an art director. Her family confirmed the identification in her design portfolio.','kerry20','guild20')
}

// The same surname alone cannot establish how two cousins are related.
const burke={}
let mahoneyFindings
function burkeFindings(){
 Object.assign(library,{
 lisa74:['The Colbyan · 1974, PDF pages 18 and 71','https://archives.colby-sawyer.edu/uncategorized/IO_a8a8933e-18b5-4972-a0e3-f02b825b740f/'],
 lisa73:['The Colbyan · 1973, pages 64–65 and 166–167','https://archives.colby-sawyer.edu/uncategorized/IO_e02a27a6-da68-4111-8e74-15e5570cedd5/'],
 lisa08:['Colby-Sawyer College Magazine · Winter 2008, PDF page 35','https://archives.colby-sawyer.edu/uncategorized/IO_aa58a348-2fb2-4585-b90d-e80f54d79ec9/'],
 lisa18:['Colby-Sawyer College Magazine · Spring 2018, PDF page 56','https://archives.colby-sawyer.edu/uncategorized/IO_cc0295d2-8e8f-4a67-8ae9-c418c40b3cf7/'],
 "csc12B": [
  "Colby-Sawyer College Magazine · Spring 2012, Class of 1974",
  "https://archives.colby-sawyer.edu/uncategorized/IO_d9da1767-8a3a-40f7-a449-8ad9c4948d9b/"
 ],
 "csc16B": [
  "Colby-Sawyer College Magazine · Spring 2016, Class of 1974",
  "https://archives.colby-sawyer.edu/uncategorized/IO_1652bc02-5dff-4d9e-9d6a-7a138559e2c4/"
 ],
 "gardenB": [
  "Bedford Garden Club · 2013–14 yearbook, pp. 19A–20A",
  "https://www.thebgc.org/uploads/1/4/2/7/142770395/2013_bgc_yearbook.pdf#page=47"
 ],
 "tripsB": [
  "Bedford Garden Club · Committee history, pp. 15D–17D",
  "https://www.thebgc.org/uploads/1/4/2/7/142770395/2013_bgc_yearbook.pdf#page=99"
 ],
 "gregB": [
  "McNally & Watson · Gregory P. Burke, obituary and guestbook",
  "https://www.legacy.com/funeral-homes/obituaries/name/name-name-obituary?pid=207772146&v=batesville&view=guestbook"
 ],
 "billyB": [
  "Miles Funeral Home · William H. Burke, 2020",
  "https://www.milesfuneralhome.com/obituaries/william-burke-13"
 ]
})
 Object.assign(library,{
  stony36:['Westchester North · Stony Creek Horse Farm','https://westchesternorth.com/listing/stony-creek-horse-farm/'],
  stable36:['Stony Creek Horse Farm · The farm and its history','https://stonycreekhorsefarm.squarespace.com/'],
  paddock36:['Connecticut Hunter & Jumper Association · 2010 Medal Finals, p. 41','https://www.chja.net/files/191.pdf#page=22'],
  wihs21:['Washington International Horse Show · 2021 directors','https://wihs.org/wp-content/uploads/2021/07/2021-WIHS-Prize-List.pdf#page=12'],
  wihs24:['Washington International Horse Show · 2024 directors','https://horseshowing.com/show_upload/13092/2.pdf#page=15'],
  apcc36:['Association to Preserve Cape Cod · 2019 annual report','https://apcc.org/wp-content/uploads/2020/09/2019-Annual-Report-APCC.pdf#page=20'],
  lan36:['ProPublica · Lanbro Foundation trustee records','https://projects.propublica.org/nonprofits/organizations/356876236'],
  grant36:['Lanbro Foundation · Grants by recipient and year','https://philanthropy.org/990/grants-by/356876236/lanbro-foundation-tr'],
  town36:['Connecticut Post · Andrew’s match and interviews with both twins','https://www.ctpost.com/highschool/article/Brunswick-wrestlers-beat-Greenwich-for-Town-Crown-10912977.php'],
  invite36:['Greenwich Time · Brooks at the Brunswick Invitational','https://www.greenwichtime.com/sports/highschool/article/Brunswick-wins-its-own-wrestling-tournament-10874524.php'],
  maggie36:['Miles Funeral Home · Margaret A. Mahoney Burke, 2015','https://www.milesfuneralhome.com/obituaries/margaret-amahoneyburke-46822'],
  mary36:['Legacy · Mary Mahoney Wood, 2024','https://www.legacy.com/us/obituaries/legacyremembers/mary-wood-obituary?id=55468361'],
  masters36:['The Masters School · Anna Howe Faculty Award','https://www.mastersny.org/alumnaei-awards-and-hall-of-fame']
 })
 const f=burke
 function relativeB(key,name,kin,source,parents=[],b='',d='',alias='',deceased=false){
  const i=people.length
  people.push({i,id:'burke-'+key,name,first:name.split(' ')[0],kin,source,parents:parents.slice(),children:[],b,d,bp:'',dp:'',alias,branch:'Burke',extended:true,burke:true,living:!d&&!deceased})
  library[i]=library[source]
  for(const id of parents)people[id].children.push(i)
  f[key]=i
 }
 function couple(a,b){people[a].partner=b;people[b].partner=a;return [a,b]}
 otherNames20[48]=['Lisa Burke','Lisa Burke Hennessy','Lisa Hennessy','Lisa Franklin Hennessy','Lisa B. Hennessy','Lisa Burke-Hennessy']
 people[48].alias+=' '+otherNames20[48].join(' ')
 relativeB('steph','Stephanie Burke Hendrickson','Lisa’s cousin','csc12B',[],'','','Stephanie Hendrickson Stephanie Burke')
 relativeB('philip','Dr. Philip B. Burke','Gregory’s father','gregB',[],'','','Philip Burke',true)
 relativeB('phyllis','Phyllis Schmidt Burke','Gregory’s mother','billyB',[],'','','Phyllis J. Schmidt Phyllis Burke',true)
 const parents=couple(f.philip,f.phyllis)
 relativeB('greg','Gregory P. Burke','Likely cousin of Lisa','gregB',parents,'29 Aug 1958','10 Sep 2024','Greg Burke Gregory Burke')
 relativeB('bill','William H. Burke III','Gregory’s brother','billyB',parents,'24 Jan 1951','1 Feb 2020','Billy Burke William Burke')
 relativeB('philJr','Philip B. Burke Jr.','Gregory’s brother','gregB',parents,'','','Philip Burke Jr.',true)
 relativeB('carolee','Carolee Dagle','Gregory’s sister','gregB',parents,'','','Carolee Burke')
 relativeB('heidi','Heidi Ferguson','Gregory’s sister','gregB',parents,'','','Heidi Burke')
 relativeB('kim','Kim Bianchi','Gregory’s sister','gregB',parents,'','','Kim Burke Bianchi')
 relativeB('maggie','Margaret Mahoney Burke','William’s wife','maggie36',[],'13 Apr 1951','29 May 2015','Maggie Burke Margaret Mahoney Maggie Mahoney')
 const billPair=couple(f.bill,f.maggie)
 relativeB('ryan','Ryan W. Burke','William’s son','billyB',billPair,'','','Ryan Burke')
 relativeB('brianna','Brianna Burke','William’s daughter','billyB',billPair)
 add([48,34],'2014','Stony Creek Horse Farm','Lisa bought Stony Creek in North Salem in 2014. The property once housed the kennels of the Goldens Bridge Hounds. Lisa handled marketing while Carol Molony ran the barn and trained riders. In 2016 Lisa wrote about the farm in her college class notes.','stony36','csc16B','paddock36')
 add(48,'2019','Seven acres beside Baxter Preserve','The farm took its name from the creek running through the property. Riders could train in the indoor and outdoor arenas or head out on woodland trails. The farm’s history records that Lydia Sarro took over in 2019.','stable36','stony36')
 add(48,'1974','Lisa Burke at Colby-Sawyer','Lisa sits among tall grasses in her senior portrait in The Colbyan. The class directory lists West Dennis, Massachusetts, as her hometown. Years later she wrote to the Class of 1974 as Lisa Burke Hennessy.','lisa74','csc16B')
 add(48,'2008','From publishing to interior decorating','Lisa told classmates she had worked for Institutional Investor in New York City before moving to Bedford. By 2008 she had spent four years in interior decorating and was rebuilding an old house with Peter.','lisa08')
 add(48,'2018','On the Washington International Horse Show board','In 2018 Lisa told classmates she had joined the board while running Stony Creek Horse Farm. The show’s 2021 program lists Lisa Hennessy of Bedford, New York, among its directors. In 2024 the board listed her again, this time under Sheldon, South Carolina. Her family confirmed both entries.','lisa18','wihs21','wihs24')
 add([48,34],'2019','Protecting Cape Cod','Peter and Lisa appear together in the Association to Preserve Cape Cod’s annual list of supporters. Years earlier, Lisa had told classmates about a house she was renovating in Harwich Port.','apcc36','csc12B')
 add(48,'2022','From horse rescue to Harwich','Lisa served as trustee of the Lanbro Foundation. Its grant records include 13 Hands Equine Rescue and the Washington International Horse Show. On Cape Cod, the foundation made three grants to the Harwich Conservation Trust between 2022 and 2024.','lan36','grant36')
 add([39,40],'21 Jan 2017','Hosting the Brunswick Invitational','Brooks reached the final at 132 pounds and Andrew placed fourth at 126 as Brunswick won its home tournament. The newspaper gallery includes Bob Luckey Jr.’s photograph of Brooks wrestling Gene Naoumovsky.','invite36')
 add([39,40],'6 Feb 2017','Back-to-back wins against Greenwich','Andrew won 17–0, then Brooks won 9–0. After the meet, Andrew recalled that the teams had gone into the match tied at seven wins apiece in their rivalry. Brooks was delighted to finish his senior year with a win at Greenwich. The newspaper gallery shows Andrew lifting his opponent off the mat.','town36')
 add([48,f.steph],'2012','Two Burke cousins at Colby-Sawyer','Lisa’s class notes describe a dinner in New York with her cousin Stephanie Burke Hendrickson. Lisa appears in the Class of 1974 column and Stephanie in the Class of 1978. The note also mentions Lisa’s twin sons and her husband’s work at Cassidy Turley.','csc12B','csc16B')
 add([48,34,39,40],'2016','A horse farm and summers on Cape Cod','Lisa Burke Hennessy’s college update names Peter and their twins Andrew and Brooks. The family had a horse farm in North Salem, New York. On the Cape, Lisa caught up with her former roommate Kathryn Roberts McMullen. Four years earlier, Lisa had written about her decorating business in Bedford and a renovation in Harwich Port.','csc16B','csc12B')
 add(48,'2013','The Sundial Garden at John Jay Homestead','The Bedford Garden Club lists Lisa on its summer maintenance teams in 2012 and 2013. Members took turns watering, weeding and removing spent blooms. Lisa had also helped organize garden visits from 2007 to 2009 and club programs from 2009 to 2011.','gardenB','tripsB')
 add([48,f.greg],'2024','A note signed Lisa Burke Hennessy','An October 2024 guestbook entry signed Lisa Burke Hennessy calls Gregory her cousin. The name matches Lisa’s college notes. The archive treats this as a likely identification. The guestbook does not give the degree of relationship.','gregB','csc12B')
 add(f.greg,'','From the Air Force to a Worcester classroom','Gregory grew up in Holden, Massachusetts, and attended St. John’s High School in Shrewsbury. After serving in the Air Force he studied education and went on to teach elementary school in Worcester.','gregB')
 add([...parents,...people[f.philip].children],'','The Burke siblings in Holden','Gregory and William’s obituaries both name Dr. Philip B. Burke and Phyllis Schmidt as their parents. They also name Philip Jr., Carolee, Heidi and Kim as siblings. The tree groups all six as children of Philip and Phyllis on that evidence. Robert Burke’s 1940 census lists a brother with the same first name and middle initial as Gregory’s father.','gregB','billyB')
 add([...billPair,f.ryan,f.brianna],'','Billy and Maggie Burke','Billy’s memorial remembers his 39 years of marriage to Maggie Mahoney, family time at Webster Lake and trips to Delray Beach. Both parents’ memorials name Ryan and Brianna as their children.','billyB','maggie36')
 // Allocate new IDs after all older branches so saved links stay valid.
 mahoneyFindings=()=>{
  relativeB('joe','Joseph F. Mahoney','Maggie’s father','maggie36',[],'','','Joseph Mahoney',true)
  relativeB('arline','Arline M. Molaghan Mahoney','Maggie’s mother','maggie36',[],'','','Arlene Mahoney Arline Mahoney Arline Molaghan',true)
  const pair=couple(f.joe,f.arline)
  people[f.maggie].parents=pair.slice()
  for(const i of pair)people[i].children.push(f.maggie)
  relativeB('mary','Mary T. Mahoney Wood','Maggie’s sister','mary36',pair,'1946','28 Jun 2024','Doatsie Mary Wood Mary Mahoney')
  relativeB('ellen','Ellen M. Mahoney Nagle','Maggie’s sister','mary36',pair,'','','Ellen Mahoney Ellen Nagle')
  relativeB('kathy','Kathleen S. Mahoney Lockhart','Maggie’s sister','mary36',pair,'','','Kathleen Mahoney Kathleen Lockhart',true)
  relativeB('paul','Paul Wood','Mary’s husband','mary36',[],'','','',true)
  const woods=couple(f.paul,f.mary)
  relativeB('michael','Michael Wood','Mary’s son','mary36',woods,'','','',true)
  relativeB('david','David Wood','Mary’s son','mary36',woods)
  relativeB('jessica','Jessica Wood','Mary’s daughter','mary36',woods)
  relativeB('ben','Benjamin Attella','Brianna’s husband','maggie36')
  couple(f.brianna,f.ben)
  for(const [key,forms] of Object.entries({maggie:['Margaret Mahoney','Maggie Mahoney'],arline:['Arline Molaghan','Arlene Mahoney'],mary:['Mary Mahoney'],kathy:['Kathleen Mahoney'],ellen:['Ellen Mahoney'],phyllis:['Phyllis Schmidt']}))otherNames20[f[key]]=forms
  add([...pair,f.maggie,f.mary,f.ellen,f.kathy],'','Four Mahoney sisters','Margaret, Mary, Ellen and Kathleen were sisters. Margaret’s memorial gives their parents’ names as Joseph F. Mahoney and Arline M. Molaghan. Mary’s memorial spells their mother’s first name Arlene.','maggie36','mary36')
  add(f.maggie,'2013','Maggie’s last class in Holden','Maggie studied early childhood education and art at Worcester State. She taught at three Worcester elementary schools before moving into preschool teaching. She spent her final fifteen years at Immanuel Lutheran Nursery School in Holden.','maggie36')
  add(billPair,'1984','Evenings on Webster Lake','Billy and Maggie began spending summers on Webster Lake in 1984. Maggie liked to take a pedal boat out around the islands in the evening.','maggie36','billyB')
  add([f.brianna,f.ben,f.maggie,f.bill],'2015','Brianna and Benjamin','Maggie’s family named Benjamin Attella as Brianna Burke’s husband in 2015. Billy’s memorial names them together again five years later.','maggie36','billyB')
  add(f.mary,'2012','A history teacher called Doatsie','Maggie’s sister Mary taught history at The Masters School in Dobbs Ferry, New York. She developed courses in African American, Latino and Native American studies. In 2012 the school honored her with its Anna Howe Faculty Award.','mary36','masters36')
  add([...woods,f.michael,f.david,f.jessica],'','The Wood family cottage','Mary and Paul Wood gathered friends and relatives at their cottage on Bear Hill Pond. By 2024, the fifth generation was spending summers there. Mary’s memorial names her children Michael, David and Jessica.','mary36')
 }
}
function reunionFindings28(){
 const f=land
 Object.assign(library,{
 "bE28": [
  "Birth index · Edward Leon Dubost",
  "https://www.ancestry.com/search/collections/5247/records/3099852"
 ],
 "bC28": [
  "Birth index · Carol Ann Dubost",
  "https://www.ancestry.com/search/collections/5247/records/3939504"
 ],
 "cE28": [
  "1950 census · Francis and Rose Dubost’s household",
  "https://www.ancestry.com/search/collections/62308/records/265365154"
 ],
 "cRose28": [
  "1930 census · Rose Landucci",
  "https://www.ancestry.com/search/collections/6224/records/92532943"
 ],
 "cPhil28": [
  "1930 census · Philip Landucci",
  "https://www.ancestry.com/search/collections/6224/records/92532948"
 ],
 "cNilda28": [
  "1930 census · Nelda Landucci",
  "https://www.ancestry.com/search/collections/6224/records/92532935"
 ],
 "cMary28": [
  "1930 census · Mary Landucci",
  "https://www.ancestry.com/search/collections/6224/records/92532927"
 ],
 "maryBirth114": ["California Birth Index · Mary Landucci","https://californiabirthindex.org/birth/mary_landucci_born_1925_959266"],
 "bMary28": [
  "Birth index · Mary Landucci",
  "https://www.ancestry.com/search/collections/5247/records/1220489"
 ],
 "bPhil28": [
  "Birth index · Philip P. Landucci",
  "https://www.ancestry.com/search/collections/5247/records/741866"
 ],
 "dLeo28": [
  "Death index · Leonildo Landucci",
  "https://www.ancestry.com/search/collections/5180/records/4125229"
 ],
 "dPhil28": [
  "Death index · Philip P. Landucci",
  "https://www.ancestry.com/search/collections/5180/records/4125252"
 ],
 "dMaria28": [
  "Death index · Maria Landucci",
  "https://www.ancestry.com/search/collections/5180/records/4125237"
 ],
 "dNilda28": [
  "Death index · Nilda T. Landucci",
  "https://www.ancestry.com/search/collections/5180/records/4125246"
 ],
 "dRose28": [
  "Death index · Rose Olga Cronan",
  "https://www.ancestry.com/search/collections/5180/records/1594092"
 ],
 "mBrenk28": [
  "Marriage index · Carol Dubost and Gregory Brenk",
  "https://www.ancestry.com/search/collections/1144/records/5497620"
 ],
 "mLowe28": [
  "Marriage index · Serratto and Lowe",
  "https://www.ancestry.com/search/collections/1144/records/6627535"
 ],
 "bNatalie28": [
  "Birth index · Natalie Serratto Lowe",
  "https://www.ancestry.com/search/collections/5247/records/15096230"
 ],
 "bHannah28": [
  "Birth index · Hannah Christine Lowe",
  "https://www.ancestry.com/search/collections/5247/records/19250971"
 ],
 "bLauren28": [
  "Birth index · Lauren Nicole Lowe",
  "https://www.ancestry.com/search/collections/5247/records/16022161"
 ],
 "bMike28": [
  "Birth index · Michael Stephen Cronan",
  "https://www.ancestry.com/search/collections/5247/records/3270269"
 ],
 "bLinda28": [
  "Birth index · Linda Joan Landucci",
  "https://www.ancestry.com/search/collections/5247/records/3759148"
 ],
 "bPaul28": [
  "Birth index · Paul Philip Landucci",
  "https://www.ancestry.com/search/collections/5247/records/5300162"
 ],
 "bRick28": [
  "Birth index · Richard William Landucci",
  "https://www.ancestry.com/search/collections/5247/records/5910471"
 ],
 "bElaine28": [
  "Birth index · Elaine M. Landucci",
  "https://www.ancestry.com/search/collections/5247/records/7688000"
 ],
 "cNorma28": [
  "1930 census · Norma Serratto",
  "https://www.ancestry.com/search/collections/6224/records/92640202"
 ],
 "cAnnie28": [
  "1930 census · Annie Serratto",
  "https://www.ancestry.com/search/collections/6224/records/92640180"
 ],
 "directory28": [
  "San Francisco directory · 1936",
  "https://ldsgenealogy.com/CA/books/Polks-Crocker-Langley-San-Francisco-city-directory-1936-part-285.htm"
 ],
 "landTree28": [
  "Ancestry member trees · Maria Benetti",
  "https://www.ancestry.com/genealogy/records/maria-benetti-24-4lyrt2"
 ],
 "dubFrank28": [
  "San Francisco Chronicle · Francis Leon Dubost",
  "https://www.sfgate.com/news/article/dubost-francis-leon-2667084.php"
 ],
 "dubRay28": [
  "San Luis Obispo County Tribune · Ray Dubost",
  "https://www.legacy.com/us/obituaries/sanluisobispo/name/ray-dubost-obituary?id=13239930"
 ],
 "dubPhoto28": [
  "Le Souvenir Français USA · July 2024",
  "https://myemail-api.constantcontact.com/Bulletin-mensuel-Souvenir-Fran-ais-USA---Juillet-2024.html?aid=NJhE1AsBlVI&soid=1138346937217"
 ],
 "dubStore28": [
  "Dubost Winery · Alexandrine’s postcard",
  "https://www.dubostwine.com/our-story/story-of-alexandrine/"
 ],
 "dubRanch28": [
  "Edible San Luis Obispo · Dubost Ranch",
  "https://ediblesanluisobispo.com/dubost-winerys-land-in-paso-robles/"
 ],
 "dubA28": [
  "FamilySearch · Auguste Alfred Dubost",
  "https://ancestors.familysearch.org/en/LC7V-DRJ"
 ],
 "dubB28": [
  "FamilySearch · Alfred Auguste Dubost",
  "https://ancestors.familysearch.org/en/LCC7-KC5"
 ],
 "dubNan28": [
  "Nancyann Curtis-Dubost · 2010 memorial",
  "https://www.legacy.com/us/obituaries/name/nancyann-curtis-dubost-obituary?pid=179192168"
 ],
 "cronGrant28": [
  "San Francisco directory · 1969–70",
  "https://ldsgenealogy.com/CA/books/Polks-San-Francisco-San-Francisco-County-Calif-city-directory-1969-70-part-1054.htm"
 ]
})
 const id=k=>typeof k==='number'?k:f[k]
 function names(k,...variants){
  const p=people[id(k)]
  otherNames20[p.i]=[...new Set([...(otherNames20[p.i]||[]),...variants])]
  p.alias=[p.alias,...variants].filter(Boolean).join(' ')
 }
 function node(k,name,kin,src,parents=[],female=false,b='',d='',...variants){
  const i=f[k]=people.length
  const p={i,name,id:'land-'+k,first:name.split(' ')[0],alias:'',kin,source:src,parents:parents.map(id),children:[],female,b,d,bp:'',dp:'',living:!d,land:true,extended:true,branch:'Landucci'}
  people.push(p)
  library[i]=library[src]
  p.parents.forEach(a=>people[a].children.push(i))
  names(k,...variants)
 }
 function couple(k,l){
  people[id(k)].partner=id(l);people[id(l)].partner=id(k)
  return [k,l]
 }
 function story(keys,...args){add(keys.map(id),...args);landStories.push(entries.at(-1))}
 node('leo','Leonildo Landucci','Elaine’s grandfather','directory28',[],false,'1874','1951','Leo Landucci')
 node('maria','Maria Benetti Landucci','Elaine’s grandmother','landTree28',[],true,'1883','1972','Maria Benetti','Mary Benetti','Maria Landucci')
 const elders=couple('leo','maria')
 const phil=people[f.philip]
 phil.parents=elders.map(id);phil.parents.forEach(i=>people[i].children.push(phil.i))
 Object.assign(phil,{b:'16 Aug 1919',d:'4 Feb 1969',bp:'San Francisco, California',dp:'San Francisco, California'});names('philip','Philip Paul Landucci')
 node('roseD','Rose Landucci Dubost','Elaine’s aunt','cRose28',elders,true,'Abt 1915','2011','Rose Landucci','Rose Dubost')
 node('nilda','Nilda T. Landucci','Elaine’s aunt','dNilda28',elders,true,'10 Nov 1917','4 Aug 1961','Nelda Landucci','Nellie Landucci','Nilda Landucci','Nillda Landucci')
 Object.assign(people[f.nilda],{bp:'San Francisco County, California',dp:'San Francisco County, California'})
 node('maryL','Mary E. Landucci Gori','Elaine’s aunt','maryBirth114',elders,true,'15 Apr 1925','23 May 1975','Mary Landucci','Mary Gori','Mary E Gori','Mary Landucci Gori')
 Object.assign(people[f.maryL],{bp:'San Francisco County, California'})
 Object.assign(people[f.leo],{b:'28 Dec 1874',d:'24 Dec 1951',bp:'Italy',dp:'San Francisco County, California'})
 Object.assign(people[f.maria],{b:'20 Jul 1883',d:'30 Oct 1972',bp:'Italy',dp:'San Mateo County, California'})
 node('aug','Auguste Alfred Dubost','Eddie’s great-grandfather','dubA28',[],false,'1848','1917')
 node('pauline','Pauline Duquesne Dubost','Eddie’s great-grandmother','dubA28',[],true,'1861','1941','Pauline Marie Duquesne')
 const old=couple('aug','pauline')
 node('nath','Nathalie Dubost','Eddie’s great-aunt','dubA28',old,true,'1881','1908','Natalie Dubost')
 node('alf','Alfred Auguste Dubost','Eddie’s grandfather','dubB28',old,false,'1883','1952')
 node('frankE','Frank Emil Dubost','Eddie’s great-uncle','dubA28',old,false,'1886','1954')
 node('alex','Alexandrine Lejuez Dubost','Eddie’s grandmother','dubB28',[],true,'1893','1980','Alexandrine Lejuez')
 const store=couple('alf','alex')
 node('frankD','Francis Leon Dubost','Eddie’s father','dubFrank28',store,false,'1912','2004','Frank Dubost')
 node('ray','Raymond William Dubost','Eddie’s uncle','dubRay28',store,false,'1915','2007','Ray Dubost')
 node('anneD','Anne Dubost Thorpe','Eddie’s aunt','dubRay28',store,true,'1918','1994','Anne Marie Dubost','Anne Thorpe')
 node('alfJ','Alfred Jean Dubost','Eddie’s uncle','dubB28',store,false,'1921','1970')
 node('moe','Maurice William Dubost','Eddie’s uncle','dubB28',store,false,'1921','1993','Moe Dubost')
 const dub=couple('roseD','frankD')
 node('eddie','Edward Leon Dubost','Elaine’s first cousin','bE28',dub,false,'','','Eddie Dubost','Ed Dubost')
 node('carol','Carol Dubost Brenk','Elaine’s first cousin','bC28',dub,true,'','','Carol Ann Dubost','Carol Brenk')
 node('greg','Gregory A. Brenk','Carol’s husband','mBrenk28',[],false,'','','Greg Brenk')
 couple('carol','greg')
 node('curt','Curtis Dubost','Eddie’s first cousin','dubRay28',['ray'],false,'','','Curt Dubost')
 node('kate','Kate Dubost','Curt’s wife','dubNan28',[],true)
 couple('curt','kate')
 node('ted','Ted Dubost','Curt’s son','dubNan28',['curt'])
 node('tim','Tim Dubost','Curt’s son','dubNan28',['curt'])
 const lowe=['chris','nick']
 node('natL','Natalie Serratto Lowe','Chris and Nick’s daughter','bNatalie28',lowe,true)
 node('lauL','Lauren Nicole Lowe','Chris and Nick’s daughter','bLauren28',lowe,true)
 node('hanL','Hannah Christine Lowe','Chris and Nick’s daughter','bHannah28',lowe,true)
 names('chris','Chris Serratto','Christin J Serratto');names('nick','Nicholas K Lowe')
 names('linda','Linda Joan Landucci','Linda McMahon');names('rick','Richard William Landucci')
 names('paul','Paul Philip Landucci');names('mike','Michael Stephen Cronan')
 names('rose','Rose Olga Cronan','Rose Serratto','Rosa Serratto')
 people[f.rose].d='1989';names('anne','Annie Serratto')
 const birthday=landStories.find(e=>e.refs.includes('reunion18')&&e.date==='2012')
 birthday.ids.push(f.eddie)
 birthday.title='Four St. Ignatius alumni at Norma’s 90th'
 birthday.body='The school named four guests at Norma’s birthday party. Her son Paul Landucci graduated in 1971 and her grandson Philip McMahon in 1997. Her nephew Mike Cronan, class of 1963, was her sister Rose’s son. Eddie Dubost, class of 1962, was the son of her husband Philip’s sister Rose. The caption gives no seating order.'
 birthday.refs.push('cE28','directory28')
 story(['rose','roseD','philip','norma','mike','eddie',47],'2012','Two cousins, each with a mother named Rose','Mike Cronan and Eddie Dubost came to Norma’s birthday from opposite sides of the family. Mike’s mother was Rose Serratto Cronan, Norma’s sister. Eddie’s mother was Rose Landucci Dubost, the sister of Norma’s husband Philip. Both men are first cousins of Elaine.','reunion18','norma','bMike28','bE28','cE28','directory28')
 story([...elders,'philip','roseD','nilda','maryL'],'1930','Four siblings in San Francisco','The 1930 census index places Philip and Rose in the same sibling group. The family also included Nilda, listed as Nelda, and Mary. The birth index gives Benetti as the mother’s maiden name for Philip and Mary. Mary’s 1975 funeral notice names her sister Rose Dubost.','cRose28','cPhil28','cNilda28','cMary28','bPhil28','bMary28','dNilda28','landTree28','goriNotice167')
 story([...elders,'philip','roseD','nilda'],'1936','Two generations at 335 Bay Street','In 1936, the city directory listed Leonildo Landucci as a blacksmith at 335 Bay Street. At home on Green Street, the directory also listed Mary, Nilda, Philip and Rose. Seventeen years later, Philip’s name appeared under Waterfront Iron Works at the very same shop address.','directory28','works18','iron18')
 story([...elders,'philip','norma'],'1951–1972','Three entries in the California death index','The state recorded Leonildo’s death in 1951 and Philip’s in 1969, both in San Francisco. The 1972 entry for Maria Landucci lists San Mateo County, although the family tree gives San Francisco.','dLeo28','dPhil28','dMaria28','landTree28')
 story(['frankD','roseD','eddie','carol','greg'],'1950','Eddie and Carol in San Francisco','Francis and Rose Dubost lived with their children Edward and Carol in the 1950 census. Both birth records give Landucci as their mother’s maiden name. Carol later married Gregory Brenk. Francis worked as an electrical engineer for Pacific Gas and Electric for more than 40 years.','cE28','bE28','bC28','mBrenk28','dubFrank28')
 story(['rose','mike','mingo','anne','norma'],'1969–70','Mike next door to Mingo','The 1930 census lists Norma’s sisters as Rosa and Annie. Decades later, the city directory lists Michael Cronan next door to Dominic Serratto on Grant Avenue. Mike would later name his Portland restaurant for his uncle Mingo.','cNorma28','cAnnie28','dRose28','bMike28','cronGrant28','caffe18')
 story(['linda','paul','rick',47,'norma','philip'],'','Four San Francisco birth records','The index records Linda Joan, Paul Philip, Richard William and Elaine M. Landucci in San Francisco. Each record gives Serratto as the mother’s maiden name. All four appear together again in Norma’s memorial.','bLinda28','bPaul28','bRick28','bElaine28','norma')
 story([...lowe,'natL','lauL','hanL','lauren','mingo','laura','john',37,38],'','Three Lowe sisters and their cousin John','Dominic’s memorial names four grandchildren. His daughter Lauren’s memorial identifies John Brown as her son and Natalie, Lauren and Hannah as her nieces. Three matching Lowe birth records give Serratto as their mother’s maiden name. The marriage index pairs their parents, Chris Serratto and Nick Lowe. The three sisters and John are second cousins of Brian and Kerry Hennessy.','mingo18','lauren18','mLowe28','bNatalie28','bLauren28','bHannah28')
 story([...old,'nath','alf','frankE'],'c. 1900','A portrait of the Dubost family','Auguste Dubost and Pauline Duquesne married in Cherbourg, France, in 1880. A family portrait taken about twenty years later shows their children Alfred, Nathalie and Frank standing behind them. Alfred was Eddie’s grandfather. The Frank in this picture was Eddie’s great-uncle.','dubPhoto28','dubA28','dubB28')
 story([...store,'frankD','ray','anneD','alfJ','moe','eddie'],'1912','A postcard from Adelaida','Eddie’s grandparents Alfred and Alexandrine ran a general store and post office in Adelaida, California. In 1912 Alexandrine wrote to friends in France about her life there. More than a century later a woman found the postcard in a London antique shop and sent it back to the family. Alfred and Alexandrine’s children included Francis, Ray, Anne, Alfred Jean and Maurice.','dubStore28','dubB28','dubRay28','dubFrank28')
 story(['nath','ray','curt','kate','ted','tim'],'1909–1960','Two long rings and a short one','Curt Dubost recalled that when Nathalie died on her honeymoon in 1908, news reached her family too late. The following year the family started a rural telephone company. Curt still remembered the ring for his house, two long rings and a short one. His father Ray ran the company until 1960. Today the family ranch is home to Dubost Winery.','dubRanch28','dubRay28','dubNan28')
}

// The brothers of John Francis Hennessy and Dorothy O'Grady.
// Tree citations describe the linked profiles. Image IDs are cross-references,
// not independent readings of the handwritten schedules.
const siblings39={}
function siblingsOfParents(){
 const f=siblings39
 const base='https://www.ancestry.com/family-tree/person/tree/31301314/person/'
 Object.assign(library,{
  clancy39:['Fairchild Sons · Maureen Ellin O’Grady Clancy','https://fairchildfuneral.com/service/mrs-maureen-e-clancy'],
  cummin39:['Garden City Patch · Cummin Clancy and family','https://patch.com/new-york/gardencity/cummin-clancy-former-ireland-olympian-garden-city-businessman-dies'],
  jack39:['Newsday · John J. O’Grady III, July 2015','https://www.legacy.com/us/obituaries/newsday/name/john-o-grady-obituary?id=5203517'],
  olympic39:['Team Ireland · Cummin Clancy, London 1948','https://olympics.ie/athletes/cummin-clancy/'],
  results39:['Olympedia · Cummin Clancy','https://www.olympedia.org/athletes/71506'],
  caroline39:['Ancestry · Caroline V. Berrian',base+'12606131061'],
  older39:['Ancestry · Francis Xavier Hennessy, tree date 1889',base+'12418500996']
 })
 const member=(key,name,source,parents,b='',d='',female=false,forms=[])=>{
  const i=people.length,tree=/^\d+$/.test(source)
  const p={i,id:tree?source:'og-'+key,name,first:name.split(' ')[0],source,parents:parents.slice(),children:[],b,d,bp:'',dp:'',female,extended:true,living:!d,kin:'Dates unknown',branch:['francis','adele','james','mureen'].includes(key)?'Hennessy':"O'Grady",alias:forms.join(' ')}
  if(tree)p.url=base+source
  people.push(p)
  if(forms.length)otherNames20[i]=forms
  library[i]=tree?['Ancestry · '+name,p.url]:library[source]
  for(const j of parents)people[j].children=people.filter(q=>q.parents.includes(j)).map(q=>q.i)
  return f[key]=i
 }
 const couple=(a,b)=>{people[a].partner=b;people[b].partner=a;people[a].pairRole=people[b].pairRole='Spouse';return [a,b]}
 member('francis','Francis Xavier Hennessy','12418501150',[2,5],'31 Oct 1907','14 Jun 1957')
 const h=[member('adele','Adele Maroney','12418502175',[],'17 Nov 1904','',true,['Adele Hennessy','Adele Hennessey','Adele R. Maroney','Adele E. Maroney','Della Elizabeth Maroney','Adele Marony'])]
 people[f.adele].living=false
 member('james','James Hennessy','fxQueens',h,'Abt 1928','',false,['James Hennessey'])
 member('mureen','Maureen Adele Hennessey','400194781841',h,'25 Feb 1934','7 Feb 2005',true,['Mureen Hennessy','Maureen Hennessy','Maureen Hennessey','Maureen Kennedy','Maureen A. Kennedy','Maureen Adele Kennedy','Maureen Gordon','Maureen Adele Gordon'])
 const o=couple(member('john',"John Joseph O'Grady Jr.",'12418501009',[9,12],'14 Jan 1904','28 Jun 1972'),member('terese',"Terese Dolores O'Rourke",'400124190089',[],'22 Dec 1903','8 Sep 1978',true,["Terese O'Grady"]))
 const c=couple(member('maureen',"Maureen Ellin O'Grady",'12418501007',o,'5 Apr 1932','31 Dec 2021',true,['Maureen Clancy',"Maureen O'Grady Clancy",'Maureen E. Clancy']),member('cummin','Cummin Clancy','results39',[],'9 Nov 1922','15 Feb 2013'))
 const j=couple(member('jack',"John Joseph O'Grady III",'12418501008',o,'21 Mar 1933','2015',false,["Jack O'Grady","John J. O'Grady III"]),member('molly',"Mary O'Grady",'jack39',[],'','',true,["Molly O'Grady"]))
 for(const [i,bp,dp] of [
  [f.francis,NYC,NYC],[f.adele,BK,''],[f.james,NY,''],[f.mureen,BK,BK],
  [f.john,NYC,'Port Washington, New York, USA'],[f.terese,NYC,'Port Washington, New York, USA'],
  [f.maureen,'Queens, New York, USA','Garden City, New York, USA'],[f.cummin,'Oughterard, Galway, Ireland','Garden City, New York, USA'],[f.jack,'Queens, New York, USA','']
 ])Object.assign(people[i],{bp,dp})
 const cc=['Maura','Sean','Sheila','Brian','Brendan'].map((n,k)=>member('c'+k,n+' Clancy','clancy39',c,'','',k===0||k===2))
 const jj=["Glenn O'Grady",'Ellen Fitzgerald','Carol Costello',"Paul O'Grady"].map((n,k)=>member('j'+k,n,'jack39',[f.jack],'','',k===1||k===2,[]))
 add([1,2,5,f.francis],'1910','John and Francis in the Bronx','John Francis Hennessy was about five years older than his brother Francis Xavier. Both sons and their father have references to the same Bronx census sheet in 1910 (4450082_01163) and again in 1920 (4313489-00741). The family tree names Norah McCarthy as their mother. The image references come from the tree. The original pages still need review.',1,f.francis,2,5)
 add([f.adele,f.james,f.mureen],'14 Apr 1940','School days in Ridgewood','In April 1940, six-year-old Maureen and her eleven-year-old brother James lived with Francis and Adele on Menahan Street. The census marks both children as attending school. The family tree uses the spelling Mureen.','fxQueens',f.adele,f.mureen)
 add([f.francis],'?','Can Frank’s birth be confirmed?','A birth return from the Bronx names the right parents and records a second child. A baptism or another record giving Francis Xavier’s full name and birth date could confirm the match.','fxBronx','fxManhattan',f.francis)
 add([8,9,12,f.john],'1910','Dorothy and her younger brother','Dorothy and John Joseph O’Grady Jr. grew up in Manhattan. Their tree profiles link to consecutive entries on the same 1910 census sheet in Ward 12 (4449902_01034). They also share a 1915 state census reference. Dorothy was fourteen and John thirteen when their mother Alice died in 1917.',8,f.john,12)
 add([...o,f.maureen,f.jack],'29 Jun 1931','A Queens marriage license','John and Terese’s profiles give the same date for their Queens license. Their daughter Maureen was born the next spring and their son John, known as Jack, followed in 1933. Both parents’ profiles place their deaths in Port Washington on Long Island.',...o,f.maureen,f.jack)
 add([0,147,8,f.john,f.maureen,f.jack],'','The O’Grady cousins','Dorothy’s sons John and Paul Hennessy were first cousins of Maureen and Jack O’Grady. Dorothy was the sister of Maureen and Jack’s father, John Joseph O’Grady Jr. Maureen and Jack each appear in the other’s obituary.',8,f.john,'jack39','clancy39')
 add([f.cummin],'1948','From a Galway farm to the London Olympics','Cummin got his start returning a discus to champion Ned Tobin, who trained on the Clancy farm in Oughterard. In 1948 Cummin won the AAA title and represented Ireland in London. A track and field scholarship took him to Villanova.','olympic39','results39')
 add([...c,...cc],'19 Jun 1954','The Clancys of Garden City','Maureen met Cummin while she was studying at Rosemont and he was at Villanova. They married in 1954 and started their insurance brokerage two years later. Their five children are Maura, Sean, Sheila, Brian and Brendan.','clancy39','cummin39')
 add(f.maureen,'','A first for Garden City','Maureen was the first woman to serve on the village board of trustees and the first to serve as deputy mayor. She also became the first woman to join and later lead the Mineola–Garden City Rotary Club.','clancy39')
 add([...j,...jj],'','Jack and Molly’s family','Jack studied at Holy Cross and Harvard Law School. He became a partner at Cadwalader in 1966. His obituary names his wife Mary, known as Molly, and four children, Glenn, Ellen Fitzgerald, Carol Costello and Paul.','jack39')
 add(f.jack,'?','Two dates in July','The family tree gives July 7, 2015. The notice in Newsday gives July 10. Only the year appears here pending a death record.',f.jack,'jack39')
 add([9,10,11],'?','Siblings in the Newburgh records','The family tree lists David, Henry, Kate, William E. and Thomas as siblings of Dorothy’s father John. Kate and John share the 1880 census image reference 4243444-00524. The tree gives 1871 for both David and Henry. Their birth records could help distinguish the two entries.',9,10,11)
 add([2,3,4],'?','Checking the older Hennessy household','The marriage records now support Francis Xavier as John Joseph’s brother. The tree also lists Margaret R., Marion A. and Joanna. The dates of the younger children conflict with the recorded death of their father and need separate verification.',2,3,4,'fxMarriage','fxLawyer','fxDeath')
 const [maura,sean,sheila,brian,brendan]=cc
 const book42='https://dt403wuago4bn.cloudfront.net/wp-content/uploads/2024/03/Meet-the-Clancys-pt-2-compressed.pdf#page='
 Object.assign(library,{
  clan42:['Sister Phyl Clancy · Meet the Clancys, p. 59 (1997)',book42+4],
  family42:['Meet the Clancys · Garden City, p. 57',book42+2],
  couple42:['Meet the Clancys · Two generations, p. 58',book42+3],
  maura42:['Insurance Federation of New York · Maura T. Clancy','https://ifny.org/maura-t-clancy/'],
  ball42:['RotaCare · 2024 Caregivers Ball, p. 5','https://static1.squarespace.com/static/56b118e22fe131bd5e230927/t/663feba9ba4e1317ebf176dd/1715465155949/2024%2BCaregivers%2BBall%2BJournal#page=5'],
  rms42:['Insurance Journal · Clancy & Clancy, October 2023','https://www.insurancejournal.com/news/east/2023/10/26/745836.htm'],
  amherst42:['Amherst College · 2006 Gameday, p. 39','https://www.amherst.edu/system/files/media/Telecast%20Program_0.pdf#page=39'],
  nfl42:['NFL · Sean Clancy, linebacker','https://www.nfl.com/players/sean-clancy/'],
  dina42:['Amherst Magazine · The Luckiest Man, Fall 2024','https://www.amherst.edu/news/magazine/issues/2024_fall/the-luckiest-man'],
  waugh42:['The Boston Globe · Seth Waugh and Sheila Clancy at Amherst','https://www.boston.com/sports/untagged/2012/08/30/seth-waugh-is-driving-force-of-pga-in-boston/'],
  smu42:['SMU Athletics · Clancy Waugh','https://smumustangs.com/sports/mens-golf/roster/clancy-waugh/7058'],
  wake42:['Wake Forest Athletics · Clancy Waugh','https://godeacs.com/sports/mens-golf/roster/clancy-waugh/2175'],
  class42:['Amherst Magazine · Summer 2015 class notes, PDF p. 36','https://www.amherst.edu/system/files/media/2015_summer-magazine_classes.pdf#page=36']
 })
 for(const [i,forms] of [[maura,['Maura T. Clancy']],[sean,['Seán Clancy']],[sheila,['Sheila Waugh','Sheila Clancy Waugh']]]){
  people[i].alias=forms.join(' ')
  otherNames20[i]=forms
 }
 const parents42=couple(sean,member('dina','Dina Cellini','dina42',[],'','',true))
 const cole=member('cole','Cole Clancy','dina42',parents42)
 const columbia=member('columbia','Columbia Clancy','dina42',parents42,'','',true)
 const seth=member('seth','Seth Waugh','waugh42',[])
 people[sheila].partner=seth
 people[seth].partner=sheila
 const golfer=member('golfer','James Clancy Waugh','smu42',[sheila,seth],'','',false,['Clancy Waugh'])
 add([...c,...cc],'1997','Five athletes in Garden City','In Meet the Clancys, Sister Phyl Clancy recalls how all five children of the Irish Olympic discus thrower took up sports. Maura and Sheila played basketball. Sean and his younger twin brothers, Brian and Brendan, all played college football. The book also records that all five helped with their parents’ insurance business.','clan42','clancy39')
 add([maura,...c],'2024','Maura takes the reins','Maura T. Clancy, the eldest daughter, managed Clancy & Clancy for three decades. Her parents had opened the brokerage in Garden City in 1956. RMS acquired it in 2023, and the following spring RotaCare honored Maura at its Caregivers Ball.','ball42','rms42','maura42')
 add(sean,'1978–79','From Amherst to the NFL','The family history remembers Sean as Amherst’s football captain. Miami picked the Amherst senior in the eighth round of the 1978 NFL draft. He played linebacker in all 16 regular-season games for the Dolphins that year and joined the St. Louis Cardinals in 1979.','amherst42','nfl42','clan42')
 add([...parents42,cole,columbia],'1975','Two generations at Amherst','Dina Cellini was a student at Mount Holyoke when she met Sean at a party at Amherst. She became a trial lawyer and he went into finance after football. Amherst Magazine tells their story with their son Cole and daughter Columbia, who graduated from Amherst in 2015.','dina42','clancy39')
 add(sean,'2024','A different jersey','Sean spent months asking baseball teams to put their players in Lou Gehrig’s number 4. On Lou Gehrig Day his own family wore matching Gehrig jerseys to a Miami Marlins game on the site of the old Orange Bowl, where Sean once played for the Dolphins.','dina42')
 add([sheila,seth],'','The basketball captain and the baseball player','Sheila Clancy captained the women’s basketball team at Amherst. There she met Seth Waugh, a player on the college baseball team. The Boston Globe recounted how they met in a 2012 profile of Seth, just before their 29th wedding anniversary.','waugh42','clan42')
 add([sheila,seth,golfer],'2014','A first win at Mobile Bay','Sheila and Seth’s son James Clancy Waugh competed as Clancy Waugh. As a Wake Forest freshman he shot 68, 74 and 68 to win the Mobile Bay Intercollegiate at six under par. He later played for Southern Methodist University.','smu42','wake42')
 add([brian,brendan],'1997','The Clancy twins','Sister Phyl identifies Brian and Brendan as twins and records that both played college football. She leaves their schools unnamed.','clan42')
 add([brian,sheila],'2015','A family connection in the class notes','Amherst’s alumni notes mention Sheila under her married name, Sheila Clancy Waugh, and identify Brian Clancy as her brother.','class42')
 add(brendan,'2021','Brendan and Jenny','Maureen’s family paired Brendan with Jenny in her memorial notice. The notice gives only Jenny’s first name.','clancy39')
}
