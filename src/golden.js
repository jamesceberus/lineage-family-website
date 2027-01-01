// Stable local keys for people identified outside the original Ancestry export.
const sheridanChildren=['Thomas Sheridan','Jane Morales','Marie O’Connor','Sheila Sheridan','Dina Grant','Suzanne Giuffrida']
const sheridanKeys=sheridanChildren.map((_,i)=>'sher'+i)
const clan={anne:relative(908).i,jim:relative(915).i,murray:relative(895).i,charlotte:relative(907).i}
function addClan(){
 const c=clan
 function person(key,name,kin,b='',d='',alias=''){
  const i=people.length
  people.push({i,name,id:'book-'+key,first:name.split(' ')[0],alias,b,d,bp:'',dp:'',kin,parents:[],children:[],book:true,extended:true,branch:'Murray',living:!d&&(!b||+b>1910)})
  c[key]=i
 }
 const sibling='Anna’s sibling',spouse='Related by marriage',cousin='Barbara’s first cousin'
 person('dan','Daniel Bradley Murray',sibling)
 person('tom','Thomas E. Murray Jr.',sibling,'1891','1961','Thomas Edward Murray Jr')
 person('brady','Marie Brady',spouse,'','','Mary Brady')
 person('joe','Joseph Bradley Murray',sibling,'','','Joseph B. Murray Jo Bo')
 person('theresa','Theresa Farrell',spouse)
 person('cath','Catherine Murray',sibling,'','','Katherine Bradley Murray')
 person('ennis','John Ennis McQuail',spouse)
 person('julia','Julia Bradley Murray',sibling,'1896','1976')
 person('lester','Herbert Lester Cuddihy',spouse,'','','Lester Cuddihy')
 person('jack','John Francis Murray',sibling,'','','Jack Murray')
 person('durand','Jeanne Lourdes Durand',spouse)
 person('marie','Marie Murray',sibling,'1903','1984','Mary Bradley Murray Lufkin')
 person('john','John Vincent McDonnell','James Sr.’s brother')
 person('elgood','Elgood Lufkin',spouse,'1902','1957')
 person('maisie','Marie Murray Lufkin',cousin,'1932','2015','Sister Marie Lufkin Maisie RSCJ')
 person('rose','Rosamund Murray',cousin)
 person('byers','Buckley Byers',spouse)
 person('mj','Mary Jane Cuddihy',cousin)
 person('james','James MacGuire',spouse)
 person('pat','Patricia Murray',cousin,'1920','2018','Patricia Wood Ney')
 person('roche','James Jeffrey Roche',spouse)
 person('con','Constance Murray',cousin)
 person('jeanne','Jeanne Murray',cousin,'1919','2012','Jeanne Vanderbilt')
 person('alf','Alfred Gwynne Vanderbilt Jr.',spouse)
 person('heidi','Heidi Vanderbilt','Jim’s second cousin')
 person('agv','Alfred G. Vanderbilt III','Jim’s second cousin')
 person('basil','Basil Harris Jr.',spouse)
 const names=['Thomas E. Murray','Marie Murray','James B. Murray','D. Bradley Murray','Paul B. Murray','Anne Murray','Jane Murray','Francis B. Murray','Joseph G. Murray','Peter D. Murray','Margot Murray']
 names.forEach((name,i)=>person('t'+i,name,cousin,'','',i===1?'Marie Harris':i===7?'Frank Murray':''))
 person('henry','Henry Ford II','Anne McDonnell’s first husband','1917','1987')
 const fordKin='Jim’s first cousin'
 person('cf','Charlotte Ford',fordKin,'1941')
 person('stav','Stavros Niarchos',spouse)
 person('af','Anne Ford',fordKin,'1943')
 person('ed','Edsel Bryant Ford II',fordKin,'1948','','Edsel Ford II')
 person('cyn','Cynthia Neskow',spouse)
 const descendants={elena:'Elena Ford',al:'Alessandro Uzielli',allegra:'Allegra Ford Thomas',henry3:'Henry Ford III',calvin:'Calvin Ford',stewart:'Stewart Ford',albert:'Albert Ford'}
 for(const [key,name] of Object.entries(descendants)){
  person(key,name,'Second cousin')
  people[c[key]].line=c.anne
  secondCousins.push(c[key])
 }
 for(const p of people.slice(c.henry))p.branch='Ford'
 person('sher','Thomas I. Sheridan Jr.','Jane Murray’s husband','','2008','Tom Sheridan')
 people[c.t6].alias='Jane Murray Sheridan'
 sheridanKeys.forEach((k,i)=>person(k,sheridanChildren[i],'Thomas’s child','','',sheridanChildren[i].split(' ')[0]+' Sheridan'))
 for(const k of ['sher',...sheridanKeys]){
  people[c[k]].branch='Sheridan'
  people[c[k]].sheridan=true
 }
 function family(parents,children){
  const ids=parents.map(k=>typeof k==='number'?k:c[k])
  for(const id of ids){
   const p=people[id]
   if(ids.length===2&&p.partner===undefined)p.partner=ids.find(a=>a!==id)
   p.children=[...(p.children||[p.child]),...children.map(k=>c[k])]
  }
  for(const k of children)people[c[k]].parents=ids
 }
 family([24,27],['dan','tom','joe','cath','julia','jack','marie'])
 family(['tom','brady'],names.map((_,i)=>'t'+i))
 family(['t1','basil'],[])
 family(['t6','sher'],[])
 family(['sher'],sheridanKeys)
 family(['joe','theresa'],['rose'])
 family(['rose','byers'],[])
 family(['cath','ennis'],[])
 family(['julia','lester'],['mj'])
 family(['mj','james'],[])
 family(['jack','durand'],['pat','con','jeanne'])
 family(['pat','roche'],[])
 family(['jeanne','alf'],['heidi','agv'])
 family(['elgood','marie'],['maisie'])
 family(['henry','anne'],['cf','af','ed'])
 family(['cf','stav'],['elena'])
 family(['af'],['al','allegra'])
 family(['ed','cyn'],['henry3','calvin','stewart','albert'])
 people[c.anne].other=c.henry
 people[c.marie].other=c.john
 people[c.john].other=c.marie
 people[c.john].sibling=16
 people[16].sibling=c.john
}
function clanHistory(){
 const start=entries.length
 const c=clan
 const pub='https://www.simonandschuster.com/books/Golden-Clan/John-Corry/9781493086924'
 for(const [n,title] of Object.entries({1:'The Patriarch',3:'Tom’s Children',5:'Southampton: Days of Grace',7:'Aristocrats at Last',9:'Rites of Passage',11:'Profit and Loss'}))
  library['gc'+n]=['John Corry · Golden Clan, ch. '+n+' · '+title,pub]
 Object.assign(library,{
  senate50:['Congressional Record · Senate, 1950, p. 4357','https://www.govinfo.gov/content/pkg/GPO-CRECB-1950-pt4/pdf/GPO-CRECB-1950-pt4-2-1.pdf#page=3'],
  house61:['Congressional Record · House, 1961, p. 9687','https://www.govinfo.gov/content/pkg/GPO-CRECB-1961-pt7/pdf/GPO-CRECB-1961-pt7-13.pdf#page=28'],
  fsMarie:['FamilySearch · Marie Murray McDonnell Lufkin, shared tree','https://ancestors.familysearch.org/en/LCF2-M7B/marie-murray-mcdonnell-lufkin-1903-1984'],
  maisie:['Society of the Sacred Heart · Marie Lufkin, RSCJ','https://rscj.org/memoriam/marie-lufkin-rscj/'],
  juliaM:['Ancestry · Julia Bradley Murray, member tree summary','https://www.ancestry.com/genealogy/records/julia-bradley-murray-24-14m71b'],
  patNey:['Palm Beach Daily News · Patricia Ney, 2018','https://www.legacy.com/us/obituaries/palmbeachdailynews/name/patricia-ney-obituary?id=9447606'],
  vander:['New York Times · Jeanne Vanderbilt, 2012','https://www.legacy.com/us/obituaries/nytimes/name/jeanne-vanderbilt-obituary?id=24821192'],
  vbio:['Jeanne Murray Vanderbilt · biographical lead','https://en.wikipedia.org/wiki/Jeanne_Murray_Vanderbilt'],
  detroit:['Detroit Historical Society · Henry Ford II','https://www.detroithistorical.org/learn/online-research/encyclopedia-of-detroit/ford-ii-henry'],
  gp87:['Grosse Pointe News · October 1, 1987','https://digitize.gp.lib.mi.us/history/newspapers/grossePointeNews/year_ranges/1980s/1987/pdf/1987-10-01.pdf#page=1'],
  gp18:['Grosse Pointe News · Helen Neskow, 2018','https://digitize.gp.lib.mi.us/history/newspapers/grossePointeNews/year_ranges/2010s/2018/pdf/2018-02-08.pdf#page=17'],
  edbio:['Edsel Ford II · family overview','https://en.wikipedia.org/wiki/Edsel_Ford_II'],
  anneBio:['Anne Ford · Author biography and family portrait','https://www.annefordbooks.com/bio'],
  alBio:['Town & Country · Alessandro Uzielli','https://www.townandcountrymag.com/society/tradition/a1160/alessandro-uzielli/'],
  elenaF:['Family Business Magazine · Elena Ford','https://www.familybusinessmagazine.com/uncategorized/ford-names-its-first-female-family-executive/'],
  trio:['Thomas Edison National Historical Park · NPS via Wikimedia Commons','https://commons.wikimedia.org/wiki/File:Thomas_E._Murray,_Thomas_Edison,_and_Walter_Chrysler._(e05ec65024a94b23ac3eb377e4928837).jpg']
 })
 for(const [key,id] of Object.entries({thf117707:114793,thf98445:151967,thf98451:116076,thf610093:499623}))
  library[key]=['The Henry Ford · '+key.toUpperCase(),'https://www.thehenryford.org/collections/explore/artifact/'+id]
 const a=(ids,date,title,detail,...refs)=>add(ids.map(i=>typeof i==='string'?c[i]:i),date,title,detail,...refs)
 a([25,26,24],'','Songs in Albany','Thomas remembered his mother Anastasia singing Irish tunes in the evenings and on Sunday afternoons. His father John worked as a carpenter. Corry also mentions another son named John, a clue for finding the household in Albany records.','gc1','archive')
 a([17],'','Helping immigrants reach New York','In the family’s telling, Peter was a travel agent. Corry describes a more specific job. As a bondsman he arranged guarantees for arriving immigrants and recruited workers in Ireland for jobs in America.','gc11')
 a([17],'?','Did Peter leave from Longford or grow up there?','The family tree lists Tipperary as Peter’s birthplace. Corry says he came to America from County Longford during the famine. Both could be true. Look for a baptism naming his parents and a passenger record giving his last residence.','gc11',17,18,19)
 a([24,27,23,'dan','tom','joe','cath','jack','julia','marie'],'','Anna and her seven siblings','Thomas and Catherine raised Daniel, Thomas, Joseph, Catherine, Anna, Julia, John and Marie. Corry describes Sunday dinners at their Brooklyn house. The children returned after church, bringing their growing families, and the meal was always roast beef.','gc3','archive','fsMarie')
 a(['dan'],'','From Brooklyn to Georgetown','Corry remembers Daniel as the child who waved to everyone. His father chose Georgetown for his education. Daniel stayed on to study law.','gc3')
 a([16,23],'1915','A summer in Allenhurst','Anna Murray met James McDonnell at the New Jersey shore. He was already a partner at a brokerage firm. Corry even describes the monogram on James’s silk shirts. The following spring they married in Brooklyn.','gc3',23,16)
 a([16,'murray'],'1958','A son takes over the brokerage','James had opened McDonnell & Company in 1917. He built the business around trading rights to buy additional shares. After his death in 1958, his son T. Murray McDonnell took charge.','gc3','gc11',16)
 a([23,'jim'],'','The chauffeur’s interview','When Tom Langtree walked up the drive in Rye to apply for a job, young Jim McDonnell turned a garden hose on him. Tom turned it straight back. By Corry’s account, Anna decided she had seen enough to hire him. He stayed for years.','gc3')
 a([15,16,23],'','Seven upstairs, seven downstairs','In the family’s Fifth Avenue apartment the fourteen McDonnell children split into two groups of seven. The younger children lived downstairs, with a kitchen of their own. When an older child left home, someone downstairs earned a move up. Barbara was the twelfth child.','gc3','barbara')
 a([24,16,23,'tom','joe','julia'],'1927','Neighbors by the ocean','Thomas bought Wickapogue, a shingled house on the ocean in Southampton. Anna and James took a house next door. Her brother Tom bought on Gin Lane, while Joseph and the Cuddihys settled in nearby Water Mill.','gc5')
 a([15,23,'jack','tom'],'','Thirty-two children by the beach','Between them, Anna McDonnell and her brothers Tom and Jack had fourteen, eleven and seven children. Their neighboring properties grew to include two pools and a small lake. Jack called his place Lighthouse Farm.','gc5','barbara')
 a([23,'charlotte'],'','The morning trip to Bohack’s','Even with a large household staff, Anna planned the menus and decided how to use leftovers. By nine she was driving her station wagon to Bohack’s for provisions. Her daughter Charlotte later recalled how the sisters used to sit in a row outside the beach club.','gc5')
 a(['tom','brady'],'04 Jan 1917','Across the street on St. Mark’s Avenue','Marie Brady knew the Murrays as a girl in Brooklyn. She and Tom became engaged after the summer of 1916 at Allenhurst. As newlyweds they settled across the street from his parents and visited in the evenings. The congressional biography calls her Marie, while the Brooklyn finding aid uses Mary.','gc3','senate50','archive')
 a(['tom','brady',...Array.from({length:11},(_,i)=>'t'+i)],'','The eleven children of Tom and Marie','A 1950 Senate biography and a 1961 tribute together identify Thomas, Marie, James, Bradley, Paul, Anne, Jane, Francis, Joseph, Peter and Margot. The first document calls Francis “Frank.” Corry identifies Marie as the daughter who married Basil Harris Jr.','senate50','house61','gc7')
 a(['tom'],'1950','From engineering to Washington','After studying engineering at Yale, Tom worked for New York Edison and eventually took charge of his father’s Metropolitan Engineering Company. President Truman appointed him to the Atomic Energy Commission in 1950. He served until 1957.','archive','senate50')
 a(['t4'],'1988','Paul saves the family papers','Paul B. Murray donated the family papers to the Brooklyn Historical Society. The collection includes a signed photograph from Edison, two memorial albums for Paul’s grandfather and a transcript of an interview with Paul himself.','archive')
 a(['t1','basil'],'','Marie Murray and Basil Harris Jr.','Marie was the daughter of Thomas Murray Jr. and Marie Brady. She and Basil were among the cousins and their spouses whose weddings Corry recounts after Anne McDonnell’s marriage.','gc7','house61')
 a(['t3','con','maisie'],'','Three cousins in religious life','Corry identifies Bradley as a Jesuit and names Constance among the cousins who entered religious life. Marie Lufkin, known as Maisie, joined the Society of the Sacred Heart after college.','gc7','maisie')
 a(['joe','theresa','rose','byers'],'','The address on Atlantic Avenue','Joseph and Theresa Farrell made their home in Brooklyn. Corry tells how a deliveryman misread Joseph’s looping initials, J. B., and the family nickname “Jo Bo” stuck. Their daughter Rosamund married Buckley Byers, a Yale crew coxswain.','gc3','gc7')
 a(['cath','ennis'],'','The name Ennis','Catherine married John Ennis McQuail, who went by his middle name. The congressional tribute to her brother Tom lists her as Mrs. Ennis McQuail. The shared FamilySearch tree spells her given name Katherine.','gc3','house61','fsMarie')
 a(['julia','lester','jack'],'Jun 1918','A proposal on the run','Julia announced her engagement to Lester Cuddihy in June. Her brother Jack had accompanied her into Manhattan to see him. When Lester approached Thomas to ask for Julia’s hand, he had to hurry after his future father-in-law on his way to church.','gc3','juliaM')
 a(['julia','lester','mj','james'],'','The Cuddihy family','Julia and Lester spent summers in Water Mill. A shared tree lists Mary Jane among their children. Corry describes her marriage to James MacGuire, whose grandfather James Butler helped establish Marymount School. Julia’s years come from that shared tree.','gc5','gc7','juliaM')
 a([16,23,'marie','john'],'1924','Two sisters married two brothers','Anna’s younger sister Marie married John McDonnell, the brother of Anna’s husband James. The wedding year and John’s middle name come from the shared FamilySearch tree.','gc3','fsMarie')
 a(['marie','elgood','maisie'],'1932','Another Marie in the family','Marie Murray later married Elgood Lufkin. Their daughter Marie was born in New York in 1932. Her religious community remembers her as Maisie. Her parents’ years come from the shared FamilySearch tree.','maisie','fsMarie','house61')
 a(['maisie'],'1961','A music teacher moves to Greenwich','Maisie studied history at Manhattanville and began teaching and directing music in Albany. In 1961 she moved to the Convent of the Sacred Heart in Greenwich, Connecticut. She made her final vows in 1964.','maisie')
 a(['jack','durand'],'1918','A wedding in Hoboken','Jack and Jeanne met on a blind date that went badly. They met again at a party a year later. They married in Hoboken and waited several months to tell Jack’s parents. The couple raised seven children.','gc3','gc5','patNey')
 a(['pat','roche','durand','jack'],'','A family of riders','Patricia grew up riding horses with her six siblings during summers in Southampton. Her father John served as a Port of New York Authority commissioner. Her first husband was the writer James Jeffrey Roche.','patNey','gc7')
 a(['jeanne','alf','heidi','agv'],'','The Vanderbilt connection','Jeanne Murray married Alfred Gwynne Vanderbilt Jr. in 1945. Her death notice names their children Heidi and Alfred. Corry places Jeanne in Jack’s household, but the notice names a different father. The link to Jack follows Corry provisionally.','gc7','vander','vbio')
 a(['jeanne'],'?','Which Murray household raised Jeanne?','Corry calls Jeanne a daughter of Jack and Jeanne Murray. Her 2012 death notice calls her father Thomas. Check the original marriage record and the 1930 census before relying on this branch. The sources also disagree about the wedding day, so the archive uses only the year.','gc7','vander','vbio')
 a(['anne','henry',16,23],'1940','Standing room for the bridesmaids','When Anne McDonnell married Henry Ford II in Southampton, the family hired buses so the bridesmaids could stand all the way to church and keep their dresses smooth. Corry puts the reception crowd at about a thousand guests at the McDonnells’ summer house.','gc7','anne')
 a(['anne','henry','cf','af','ed'],'','Three children in Grosse Pointe','Anne McDonnell and Henry Ford II raised Charlotte, Anne and Edsel Bryant Ford II in Michigan. Their daughters also spent summers with the cousins in Southampton. The children’s birth years appear in the local newspaper’s account of Henry’s life.','gc9','gp87','detroit')
 a(['anne','henry','cf'],'22 Apr 1943','Three generations in a photograph','Anne holds Charlotte beside Henry in his Navy uniform and his parents, Eleanor and Edsel. The photograph was taken a month before Edsel died. Henry then returned from the Navy to help run the company.','thf117707')
 a(['anne','henry','cf','af'],'21 Dec 1944','Out into the snow','Two photographs from the same day follow the family from the doorstep onto the snowy drive. Charlotte walks alongside her little sister Anne’s carriage.','thf98445','thf98451')
 a(['anne'],'','Music in Detroit','Barbara’s sister Anne helped bring the Metropolitan Opera to Detroit for regular visits. She later married Deane Johnson. Her Ford descendants appear separately from that marriage on the fifth sheet of the tree.','anne','gc11',c.anne)
 a(['cf','stav','elena'],'','Charlotte’s daughter Elena','Charlotte Ford and Stavros Niarchos had a daughter, Elena Ford. In 2013 Elena became the first woman in the Ford family to be elected a vice president at Ford Motor Company.','gc9','elenaF')
 a(['af','al','allegra'],'','Anne and her children','Author Anne Ford identifies her children as Alessandro Uzielli and Allegra Ford Thomas in the caption to their family photograph. Her mother Anne McDonnell was Barbara Hennessy’s sister.','anneBio','alBio','gc9')
 a(['ed','cyn','henry3','calvin','stewart','albert'],'','Four Ford brothers','The Grosse Pointe News lists Henry, Calvin, Stewart and Albert Ford among Helen Neskow’s grandchildren. Their parents are Helen’s daughter Cynthia and Edsel Ford II, Anne McDonnell’s son.','gp18','edbio','detroit')
 a([24],'1923','An inventor in the company of Edison and Chrysler','The National Park Service preserves a photograph of Thomas E. Murray with Thomas Edison and Walter Chrysler. The image comes from the collection at Thomas Edison National Historical Park.','trio')
 for(const e of entries.slice(start))e.golden=true
}

function bookProfile(p){
 const showRows=(ids,role)=>ids.filter(Number.isInteger).map(i=>row(people[i],role)).join('')
 const kin=p.parents.flatMap(i=>people[i].children).filter(i=>i!==p.i)
 const uncertain=[clan.jeanne,clan.heidi,clan.agv].includes(p.i)
 show(`<div class="center">${portraits[p.i]?avatar(p):''}<h2>${p.name}</h2><div class="years">${years(p)}</div></div>
 <div class="actions">${locateButton(p)}${p.sheridan?'':'<button class="secondary" data-page="golden">Golden Clan</button>'}${factsFor(p.i).some(e=>e.lace)?'<button class="secondary" data-page="lace">Real Lace</button>':''}</div>
 ${photoStrip(p)}
 ${uncertain?'<p class="dim">Jeanne’s link to Jack Murray is provisional. The book and her published death notice disagree about her father.</p>':''}

 ${life(p)}<section><h3>Family</h3>
 ${showRows(p.parents,'Parent')}${showRows([p.other,p.partner],'Spouse')}${showRows(p.children,'Child')}
 ${showRows([...new Set(kin.concat(p.sibling))],'Sibling')}</section>
 <section><h3>Sources</h3><p class="dim">This profile draws on the accounts cited above. Only documented relatives are listed. Dates from shared trees are leads for further research.</p>
 <button class="secondary" data-task="audit-${p.i}">Review sources</button></section>`)
}
function goldenPage(){
 const records=entries.filter(e=>e.golden)
 const sets=[
  ['At home','Seven upstairs, seven downstairs','A summer in Allenhurst','The chauffeur’s interview','Neighbors by the ocean','Thirty-two children by the beach','The morning trip to Bohack’s'],
  ['Murray families','Anna and her seven siblings','Across the street on St. Mark’s Avenue','The eleven children of Tom and Marie','Two sisters married two brothers','Another Marie in the family','The Vanderbilt connection'],
  ['The Fords','Standing room for the bridesmaids','Three generations in a photograph','Out into the snow','Charlotte’s daughter Elena','Anne and her children','Four Ford brothers'],
  ['All entries',...records.map(e=>e.title)]
 ]
 main.innerHTML=`<div class="goldPage"><div class="goldIntro">
 <div><div class="eyebrow">The family library</div><h1>Golden Clan</h1>
 <p>Barbara Hennessy was the twelfth of Anna Murray and James McDonnell’s fourteen children. In John Corry’s account, the younger seven lived downstairs and waited their turn to move up.</p>
 <div class="actions"><button class="primary" data-booktree="1">${icon('tree')} View this branch</button><button class="secondary" data-page="cousins">Find cousins</button></div></div>
 <figure><button data-photo="${goldenPhotos[1].key}"><img alt="Anne McDonnell Ford with Charlotte and the Ford family" src="photos/thf117707.jpg"></button><figcaption>Barbara’s sister Anne with Charlotte, Henry Ford II and his parents · 1943</figcaption></figure>
 </div>
 <section class="path8" aria-label="Family line">${[24,23,15,30].map(i=>`<button data-person="${i}">${avatar(people[i],true)}<span>${shortName(people[i])}</span></button>`).join('')}</section>
 <button class="bookGuide" data-page="plates">${avatar(people[15])}<span><small>Illustration guide · 20 photographs</small><strong>Where’s Barbara?</strong><span>Find Barbara and her siblings in two family portraits, from 1936 and the late 1960s.</span></span><b>Compare portraits</b></button>
 <section><h2>Stories and records</h2><div class="bookswitch">${sets.map(([name],i)=>`<button data-shelf="${i}">${name}${i===3?' ('+records.length+')':''}</button>`).join('')}</div><div id="bookStories"></div></section>
 <section><h2>From the albums</h2><div class="bookGallery">${goldenPhotos.map(a=>`<button data-photo="${a.key}"><img src="${a.file}" loading="lazy" alt=""><span>${a.title}</span><small>${a.when}</small></button>`).join('')}</div></section>
 <button class="bookGuide" data-page="lace"><span><small>Also in the family library</small><strong>Real Lace</strong><span>Barbara, the Sheridan family and a wedding in Southampton</span></span></button><section><h2>About the sources</h2><p>These stories draw on <a href="${library.gc3[1]}" target="_blank" rel="noreferrer">John Corry’s <i>Golden Clan</i></a> and the records linked in each entry. Chapter references follow the family’s digital copy. The book records recollections, including dialogue and household routines. The album includes 16 family photographs captured from the illustrated edition in Glassboxx. Each image links to its source. The other photographs come from museum, newspaper and family collections.</p><p>Two questions remain open. Peter McDonnell’s birthplace may differ from his county of departure, and accounts disagree about Jeanne Murray’s father.</p><button class="secondary" data-questions="1">Review the evidence</button></section></div>`
 function shelf(n){
  document.querySelectorAll('[data-shelf]').forEach(el=>el.setAttribute('aria-pressed',+el.dataset.shelf===n))
  $('#bookStories').innerHTML=sets[n].slice(1).map(t=>{
   const e=records.find(r=>r.title===t)
   return `<button data-story="${entries.indexOf(e)}"><small>${e.date||people[e.ids[0]].name}</small><strong>${t}</strong><span>${e.body}</span><b>People and sources</b></button>`
  }).join('')
 }
 shelf(0)
 $('.bookswitch').onclick=e=>{const b=e.target.closest('[data-shelf]');if(b)shelf(+b.dataset.shelf)}
 $('[data-questions]').onclick=()=>{tab='questions';goPage('research')}
}
