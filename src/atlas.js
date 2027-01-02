// The archive and its original links share one family graph.
const atlasRoute=(()=>{
 let center=45,screen='tree',whole=true,depth=20,focus=null,places=[],zoomBy,reset,zoom=1,artifact=null,returnPan=null,fit
 const modes=['Tree','Artifacts','Timeline','Places','Summary']
 const name=i=>people[i].name
 const tiny=i=>name(i).replace(/,? (Jr\.?|Sr\.?|III|II)$/,'').split(/ +/).filter((w,j,l)=>!j||j===l.length-1).join(' ')
 const subtitle=i=>years(people[i]).replace('Dates unknown','').replace('Year unknown','')
 const direct=(url,label)=>'<a class="alink" href="'+url+'" target="_blank" rel="noopener noreferrer">'+label+' ↗</a>'
 function storySources78(e){
  const primary=e.refs[0]
  if(/^jj.*211$/.test(primary)||(primary==='fxMarriage'&&e.date==='22 Apr 1901')){
   const items=johnRecords211.filter(a=>a.source===primary||(primary==='jjCommand211'&&a.source==='jjSchenley211'))
   return items.map(a=>btn('photo:'+a.key,'Open · '+a.title,'class="alink"')+'<br>').join('')+refs(e)
  }
  if(/^mar.*210$/.test(primary)){
   const item=queensRecords210.find(a=>a.source===primary)
   return (item?btn('photo:'+item.key,'Open · '+item.title,'class="alink"')+'<br>':'')+refs(e)
  }
  if(/^(?:deb|paul).*207$/.test(primary)){
   const items=reedPhotos207.filter(a=>e.refs.includes(a.source)&&e.ids.includes(a.id))
   return items.map(a=>btn('photo:'+a.key,'Open · '+a.title,'class="alink"')+'<br>').join('')+refs(e)
  }
  if(/^(?:anne|gene|maureen).*205$|^(?:burke|thoreen).*(?:201|203)$/.test(primary)){
   const items=[...familyPhotos205,...burkeAviation203,...burkeRecords201].filter(a=>
    a.source===primary||(primary==='burkeBase203'&&a.source==='burkeDistrict203'))
   return items.map(a=>btn('photo:'+a.key,'Open · '+a.title,'class="alink"')).join('<br>')+refs(e)
  }
  if(e.refs.includes('burkeColumn199'))return btn('photo:'+campusStory199.key,'Read the Worcester Telegram clipping','class="alink"')+refs(e)
  if(e.refs.includes('lisaIndex199'))return btn('photo:'+lisaPage199.key,'Open Lisa’s yearbook page','class="alink"')+refs(e)
  if(e.refs.includes('brianGlobe198'))return btn('photo:'+brianAd198.key,'View the Classic Shine ad','class="alink"')+refs(e)
  if(e.refs.some(k=>/^brooks.*194$/.test(k))){
   const items=brooksRecords194.filter(a=>e.refs.includes(a.source))
   return items.map(a=>btn('photo:'+a.key,'Open · '+a.title,'class="alink"')).join('<br>')+refs(e)
  }
  if(e.refs.some(k=>/^andrew.*192$/.test(k))){
   const items=andrewPhotos192.filter(a=>e.refs.includes(a.source))
   return items.map(a=>btn('photo:'+a.key,'Open · '+a.title,'class="alink"')+'<br>').join('')+refs(e)
  }
  if(e.refs.includes('nedTeam191'))return tagGrid(nedPhotos191)+refs(e)
  if(e.refs.includes("shelleyCleanup189"))return refs(e)
  if(e.refs.some(k=>/^jr.*190$/.test(k))){
   const scans=jrPhotos190.filter(a=>e.refs.includes(a.source))
   return scans.map(a=>btn('photo:'+a.key,'Open · '+a.title,'class="alink"')+'<br>').join('')+refs(e)
  }
  if(e.refs.some(k=>/^tif.*189$/.test(k))){
   const items=tifPhotos189.filter(a=>e.refs.includes(a.source))
   return items.map(a=>btn('photo:'+a.key,'Open · '+a.title,'class="alink"')+'<br>').join('')+refs(e)
  }
  if(e.refs.some(k=>/^tim.*188$/.test(k))){
   const items=timPhotos188.filter(a=>e.refs.includes(a.source))
   return items.map(a=>btn('photo:'+a.key,'Open · '+a.title,'class="alink"')+'<br>').join('')+refs(e)
  }
  if(e.refs.some(k=>/^mary.*187$/.test(k))){
   const primary=e.refs[0]
   if(primary==='larson12')return refs(e)
   const group=['maryBirth187','maryBride187','mary43187'].includes(primary)
   const scans=maryPhotos187.filter(a=>group?e.refs.includes(a.source):a.source===primary)
   return scans.map(a=>btn('photo:'+a.key,'Open · '+a.title,'class="alink"')+'<br>').join('')+refs(e)
  }
  if(e.refs.some(k=>/^pat[A-Z].*179$/.test(k))){
   const clips=patPhotos179.filter(a=>a.source===e.refs[0] || (e.refs[0]==='patGreen179'&&a.source==='patScores179'))
   return clips.map(a=>btn('photo:'+a.key,'Open clipping · '+a.title,'class="alink"')).join('<br>')+(clips.length?'<br>':'')+refs(e)
  }
  const roadshow=elaineRoadshow176.filter(a=>e.refs.includes(a.source))
  if(roadshow.length)return '<div class="roadClips176">'+roadshow.map(a=>
   btn('photo:'+a.key,'<img loading="lazy" src="'+a.file+'" alt="'+a.title+'"><span>Enlarge '+a.when.split(' · ')[1].toLowerCase()+'</span>','class="bcProcession122"')
  ).join('')+'</div>'+refs(e)
  if(e.refs.includes('jrVA175')||e.refs.includes('jrChart175'))return refs(e)
  if(e.refs.some(k=>/173$/.test(k))){
   const scans=Object.values(john173).filter(a=>e.refs.includes(a.source) && (a!==john173.barbara || e.refs[0]===a.source))
   return scans.map(a=>btn('photo:'+a.key,'Open scan · '+a.title,'class="alink"')).join('')+refs(e)
  }
  if(e.refs.some(k=>typeof k==='string'&&k.endsWith('170')))return refs(e)
  if(e.refs.some(k=>/^(barb|jim).*169$/.test(k)))return refs(e)
  if(e.refs.some(k=>/16[678]$/.test(k)||k==='philipExam155'))return refs(e)
  if(e.refs.some(k=>/^karen.*14[45]$/.test(k)))return refs(e)
  if(e.refs.some(k=>/^(mc|crawf).*142$/.test(k)))return refs(e)
  if(e.refs.some(k=>/^(?:brothers|goal|staples|hoops|king|kingPost|kingNews|citizen|peterGoal|peterPress|peterAssist|peterTeam)160$/.test(k)))return e.refs.map(k=>direct(library[k][1],library[k][0])).join('<br>')
  if(e.refs.includes('nqGrad'))return btn('photo:'+nqRoster.key,'<img loading="lazy" style="object-fit:contain" src="'+nqRoster.file+'" alt="North Quincy graduates"><span>Enlarge the graduation list</span>','class="bcProcession122"')+refs(e)
  if(e.refs.includes(bridal129.source))return btn('photo:'+bridal129.key,'<img loading="lazy" style="object-fit:contain" src="'+bridal129.file+'" alt="Eleanor McGuire in her bridal gown"><span>Enlarge portrait and caption</span>','class="bcProcession122"')+refs(e)
  if(e.refs.includes('marciaHospital136'))return btn('photo:'+marciaHospital136.key,'<img loading="lazy" style="object-fit:contain" src="'+marciaHospital136.file+'" alt="Marcia Ryan, second from left, at Quincy City Hospital"><span>Enlarge the photograph and caption</span>','class="bcProcession122"')+direct(library.marciaHospital136[1],library.marciaHospital136[0])
  if(e.refs.includes('billSun135'))return e.refs.map(k=>direct(library[k][1],library[k][0])).join('<br>')
  const sunItems=[...sunClips127,...sisterClips132].filter(a=>e.refs.includes(a.source))
  if(sunItems.length){
   // The graduation entries compare the two school years. Show each scan with its own news story.
   if(e.refs.includes('quincySun127_1516')&&e.refs.includes('quincySun127_900'))return refs(e)
   return sunItems.map(a=>btn('photo:'+a.key,'<img loading="lazy" alt="'+a.title+'" src="'+a.file+'"><span>Enlarge clipping · '+a.when+'</span>','class="bcProcession122"')).join('')+refs(e)
  }
  if(e.refs.includes('billPatriot126')){
   const clip=billRecords125[3]
   return btn('photo:'+clip.key,'<img loading="lazy" style="object-fit:contain" src="'+clip.file+'" alt="Charlestown Police Line, four reports"><span>Enlarge the four reports</span>','class="bcProcession122"')+refs(e)
  }
  // The commendation also cites the funeral. Show each clipping with its own event.
  const policeClip=billPolice177.find(a=>a.source===e.refs[0])
  if(policeClip)return btn('photo:'+policeClip.key,'<img loading="lazy" src="'+policeClip.file+'" alt="'+policeClip.title+'"><span>Enlarge clipping · '+policeClip.when+'</span>','class="bcProcession122 policeClip177"')+refs(e)
  if(e.refs.includes('billWagon134'))return e.refs.map(k=>direct(library[k][1],library[k][0])).join('<br>')
  if(e.refs.some(k=>k==='billRyan'||/^bill.*_125$/.test(k)))return refs(e)
  if(e.refs.some(k=>/123$/.test(k)&&typeof k==='string'))return refs(e)
  if(e.refs.includes('erinBC122'))return btn('photo:'+bcProcession122.key,'<img loading="lazy" alt="Boston College graduates on the stairs of Gasson Hall" src="'+bcProcession122.file+'"><span>Class procession · Erin is not individually identified</span>','class="bcProcession122"')+refs(e)
  if(e.refs.some(k=>/^erin.*122$/.test(k)))return refs(e)
  if(e.refs.some(k=>/^kay.*121$/.test(k)))return refs(e)
  if(e.refs.some(k=>['kellyMidd120','svcs2014'].includes(k)||String(k).endsWith('118')))return refs(e)
  if(e.refs.some(k=>/88$/.test(k)&&library[k]&&/^(ali|jackie|foxWed|tim)/.test(k)))return e.refs.map(k=>direct(library[k][1],library[k][0])).join('<br>')
  if(e.refs.some(k=>String(k).endsWith('Ht90')))return e.refs.map(k=>direct(library[k][1],library[k][0])).join('<br>')
  if(e.refs.some(k=>String(k).endsWith('RIS89')))return e.refs.map(k=>direct(library[k][1],library[k][0])).join('<br>')
  if(e.refs.includes('jack40')||e.refs.includes('jack50'))return direct(book93+'#page=2','See the census entries')
  if(e.refs.includes('gonzaga93'))return direct(library.gonzaga93[1],'Open the Gonzaga yearbook')
  if(e.refs.some(k=>['pat76sv','pat78sv','patLaw96','patBio96','patSchool96','patDenver96'].includes(k))||e.title==='A Manhattan wedding')return e.refs.map(k=>direct(library[k][1],library[k][0])).join('<br>')
  if(e.refs.some(k=>/^darby.*98$/.test(k)))return e.refs.map(k=>direct(library[k][1],library[k][0])).join('<br>')
  if(e.refs.some(k=>/^mc.*102$/.test(k)))return e.refs.map(k=>direct(library[k][1],library[k][0])).join('<br>')
  if(e.refs.some(k=>/114$/.test(String(k))||/^nilda.*112$/.test(k)))return e.refs.map(k=>direct(library[k][1],library[k][0])).join('<br>')
  if(e.refs.some(k=>/^eddieSI/.test(k)))return e.refs.map(k=>direct(library[k][1],library[k][0])).join('<br>')
  if(e.refs.some(k=>/^steph.*106$/.test(k)))return e.refs.map(k=>direct(library[k][1],library[k][0])).join('<br>')
  if(e.refs.some(k=>/^rick.*(?:10[078]|111)$/.test(k)))return e.refs.map(k=>direct(library[k][1],library[k][0])).join('<br>')
  if(e.refs.includes('hailey94'))return '<a href="photos/hailey-officers-1955.png" target="_blank" rel="noopener noreferrer"><img style="display:block;width:100%;max-width:245px;height:auto;margin:14px 0 8px" loading="lazy" width="635" height="970" src="photos/hailey-officers-1955.png" alt="Officers Selected for Four Classes. The first paragraph names Jack Brown as senior class vice president."></a>'+direct(library.hailey94[1],library.hailey94[0])
  if(e.refs.some(k=>['levy94','cost94','water94','river94'].includes(k)))return e.refs.map(k=>direct(library[k][1],library[k][0])).join('<br>')
  if(e.refs.includes('sarah92'))return direct(library.sarah92[1],'Sarah’s memorial and family video')
  if(e.title==='Richard in Rifle, Colorado')return direct(library.savinoFamily[1],'Read the 1984 clipping')
  if(e.refs.includes('sekretaPilot86'))return direct(library.sekretaPilot86[1],'99 News · September–October, page 23')
  if(e.refs.some(k=>/^fran.*186$/.test(k))){
   const scans=[...franPhotos186,...franWedding186].filter(a=>e.refs.includes(a.source))
   return scans.map(a=>btn('photo:'+a.key,'Open · '+a.title,'class="alink"')).join('<br>')+refs(e)
  }
  if(e.refs.some(k=>/^alice.*185$/.test(k))){
   const scans=alicePhotos185.filter(a=>e.refs.includes(a.source))
   return scans.map(a=>btn('photo:'+a.key,'Open · '+a.title,'class="alink"')).join('<br>')+refs(e)
  }
  if(e.refs.some(k=>/^revi.*183$|^lisa.*184$/.test(k))||e.refs[0]==='bariniMemorial'&&e.ids.length===1){
   const scans=(e.ids.includes(390)?reviPhotos183:lisaPhotos184).filter(a=>e.refs.includes(a.source)&&
    (a.source!=='bariniMemorial'||e.refs.length===1))
   return scans.map(a=>btn('photo:'+a.key,'Open · '+a.title,'class="alink"')).join('<br>')+refs(e)
  }
  if(e.refs.some(k=>/^finn.*182$/.test(k))){
   const scans=finnPhotos182.filter(a=>e.refs.includes(a.source))
   return scans.map(a=>btn('photo:'+a.key,'Open · '+a.title,'class="alink"')).join('<br>')+refs(e)
  }
  if(e.refs.some(k=>/^kerry.*181$/.test(k))){
   const scans=kerryPhotos181.filter(a=>e.refs.includes(a.source))
   return scans.map(a=>btn('photo:'+a.key,'Open · '+a.title,'class="alink"')).join('<br>')+refs(e)
  }
  if(e.refs.some(k=>/^jones.*180$/.test(k))){
   const scans=jonesPhotos180.filter(a=>e.refs.includes(a.source))
   return scans.map(a=>btn('photo:'+a.key,'Open · '+a.title,'class="alink"')).join('<br>')+refs(e)
  }
  if(e.refs.includes('jonesEye87')&&e.date==='1991')return direct(library.jonesEye87[1],'Read how they met')
  if(e.refs.includes('jonesAward87'))return direct(library.jonesAward87[1],'Read the university tribute')
  if(e.refs.includes('sekreta5029'))return direct(library.sekreta5261[1],'Check the 1966 index')
  if(e.refs.includes('sekreta13401'))return direct(library.sekreta13143[1],'Open her senior page')+'<br>'+direct(library.sekreta13401[1],'See all three index entries')
  if(e.refs.includes('hannahFresh85'))return direct(library.hannahFresh85[1],'Find Hannah on page 24')+'<br>'+direct(library.hannahSenior85[1],'See the 2012 senior list')
  if(e.refs.includes('hannahSport85'))return direct(library.hannahSport85[1],'Read the game report on page C-2')
  if(e.refs.includes('hannahPaper85'))return direct(library.hannahPaper85[1],'Read Hannah’s review')+'<br>'+direct(library.hannahData85[1],'Explore her research data')
  if(e.refs.includes('marciaEssay84'))return direct(library.marciaEssay84[1],'View the essay’s catalog entry')
  if(e.refs.includes('marciaHill84')&&e.date==='1985')return direct(library.marciaHill84[1],'Read the Class of 1985 update')
  if(e.refs.includes('marciaProject84'))return direct(library.marciaProject84[1],'Read about the workshop')
  if(e.refs.includes('jackieMidd83'))return direct(library.jackieMidd83[1],'See the transfer students on page 21')
  if(e.refs.includes('paulBook'))return direct(library.paulBook[1],'Explore the book')
  if(e.refs.includes('paul95tape'))return direct(library.paul95tape[1],'Oral history catalog')+'<br>'+direct(library.paul89film[1],'1989 video catalog')+'<br>'+direct(library.paul92film[1],'1992 video catalog')
  if(e.refs.includes('paulTampa'))return direct(library.paulTampa[1],'Open the original photo key')
  if(e.refs.includes('chapter81')){
   const end=library.chapter81[1]
   return '<figure style="margin:14px 0 6px"><img src="photos/research/elaine-byline.jpg" alt="The closing lines of the UCLA report signed Elaine Landucci" style="display:block;width:100%;max-width:345px;height:auto"><figcaption style="margin-top:6px">The Crescent · Summer 1981</figcaption></figure><div style="display:flex;flex-wrap:wrap;column-gap:15px">'+direct(end.replace('#page=26','#page=25'),'Start on p. 25')+direct(end,'Read Elaine’s report on p. 26')+'</div>'
  }
  if(e.refs.includes('willEssay78')&&e.date==='2025')return direct(library.willEssay78[1],'Read Will’s essay')
  if(e.refs.includes('willStuco78'))return direct(library.willStuco78[1],'Read the student update')
  return ''
 }
 function photosOf(i){
  const all=taggedPhotos(i)
  const first=[portraits[i],...(i===15?[barbara169.group,barbara169.senior,wedding164,...barbaraSchool.slice(0,4)]:[])].filter(a=>all.includes(a))
  return [...new Set([...first,...all])]
 }
 const face=i=>portraits[i]?avatar(people[i],true):'<span class="avatar mini serif">'+tiny(i).split(' ').map(w=>w[0]).join('')+'</span>'
 const btn=(act,body,extra='')=>'<button type="button" data-a="'+act+'" '+extra+'>'+body+'</button>'
 const act=(id,body,extra='')=>btn('person:'+id,body,extra)
 const pill=(i,role='')=>act(i,face(i)+'<span>'+name(i)+'<small>'+[role,subtitle(i)].filter(Boolean).join(' · ')+'</small></span><b>›</b>','class="arow"')
 const bar=(list,active)=>list.map(([id,label])=>btn(id,label,id===active?'aria-pressed="true"':'')).join('')
 const film=a=>btn('photo:'+a.key,'<img loading="lazy" src="'+(a.thumb||a.file)+'" alt="'+a.title.replaceAll('"','&quot;')+'">','class="afilm"')
 const menu=(id,options)=>'<div class="apop" id="'+id+'" hidden>'+options+'</div>'
 const glyph=(id,label)=>btn(id,icon(id==='reset'?'fit':id),'aria-label="'+label+'" title="'+label+'"')
 const go=target=>{if(location.hash==='#'+target)route(target);else location.hash=target}
 const chartLink=()=> (whole?'kinfan-':'fan-')+center
 const close=()=>{focus=null;$('#adraw').hidden=true;$('#adraw').innerHTML='';$('#astage').classList.remove('withPanel')}
 const hideMenus=()=>main.querySelectorAll('.apop').forEach(d=>d.hidden=true)
 function panel(html){
  hideMenus()
  const d=$('#adraw');d.hidden=false
  d.innerHTML=btn('close',icon('close'),'class="ax" aria-label="Close panel"')+html
  d.scrollTop=0
  $('#astage').classList.add('withPanel')
 }
 const cleanDate=d=>year(d)==='?'?9999:+year(d)
 const familyShots=list=>list.filter(a=>photoPeople(a).length>1)
 function tagTile(a){
  const n=photoPeople(a).length
  const label=(a.title+' · '+a.when).replaceAll('"','&quot;')
  if(a.faceBox){
   const [x,y,size,w,h]=a.faceBox
   return btn('photo:'+a.key,'<img loading="lazy" src="'+(a.thumb||a.file)+'" alt="" style="width:'+100*w/size+'%;height:'+100*h/size+'%;max-width:none;left:'+(-100*x/size)+'%;top:'+(-100*y/size)+'%">','class="tagTile" title="'+label+'" aria-label="'+label+'"')
  }
  if(a.groupRecord || a.namedInRecord || billPolice177.includes(a) || a===john173.home || jrService175.scans.includes(a))return btn('photo:'+a.key,'<img loading="lazy" src="'+(a.thumb||a.file)+'" alt="">','class="tagTile tagWide" title="'+label+'" aria-label="'+label+'"')
  return btn('photo:'+a.key,'<img loading="lazy" src="'+(a.thumb||a.file)+'" alt="">'+(n>1?'<span class="tagNumber">'+icon('people')+n+'</span>':''),'class="tagTile'+((burkePapers170.includes(a)||voyage168.includes(a)||[barbara169.home,barbara169.student,barbara169.news,barbara169.group].includes(a)||a.draftCard||a.yearbookPage||a===nqChildPhoto||a===nqRoster||billRecords125.includes(a)||sunClips127.includes(a)||sisterClips132.includes(a)||a===marciaHospital136||categories['Group photographs'](a))?' tagWide':'')+'" title="'+label+'" aria-label="'+label+(n>1?', '+n+' people tagged':'')+'"')
 }
 function tagGrid(list){return '<div class="tagGrid">'+list.map(tagTile).join('')+'</div>'}
 function riverstoneTeams(i){
  const photos=otters89.filter(a=>a.id===i&&a.contextOnly)
  if(!photos.length)return ''
  return '<div class="tagRelated riverstoneTeams"><h3>Team photos</h3>'+tagGrid(photos)+'<a class="alink" target="_blank" rel="noreferrer" href="'+photos[0].pdf+'">Leah and Cait’s Riverstone album (PDF)</a></div>'
 }
 function mcAlbum102(i){
  if(i===15){
   const b=barbara169
   return '<section class="tagRelated"><h3>Barbara’s records</h3>'+tagGrid([b.home,b.student,b.news])+'<p>From left to right, the McDonnell household in 1940, Barbara’s student entry in 1950 and her wedding notice in 1953.</p><a class="alink" href="'+b.pdf+'" target="_blank" rel="noreferrer">Manhattanville yearbook · Four pages (PDF)</a></section>'
  }
  if(i===land.steph)return stephSchool107()
  if(i===land.rick)return rickStats107()
  if(i===land.eddie)return '<div class="tagRelated"><a class="alink" target="_blank" rel="noreferrer" href="'+eddieSI105[0].pdf+'">Eddie’s St. Ignatius photos, 1959–1962 (PDF)</a></div>'
  const yearbooks=i===land.philMc?'<div class="tagRelated"><a class="alink" target="_blank" rel="noreferrer" href="'+philSI103[0].pdf+'">Philip’s four St. Ignatius portraits, 1994–1997 (PDF)</a></div>':''
  return [land.philMc,land.kristen].includes(i)?yearbooks+'<div class="tagRelated"><a class="alink" target="_blank" rel="noreferrer" href="'+kristenPortrait102.pdf+'">Philip and Kristen’s family album (PDF)</a></div>':''
 }
 function johnServiceGallery(full){
  const [card,...reports]=johnWar174
  const rows=reports.map(a=>btn('photo:'+a.key,'<img loading="lazy" src="'+a.thumb+'" alt=""><span><small>'+a.when+'</small>'+a.title+'</span>')).join('')
  return '<section class="tagRelated army174"><h3>Army Air Forces · 1943–46</h3>'+
   btn('photo:'+card.key,'<img src="'+card.file+'" alt=""><span><small>10 Sep 1946</small>Legion of Merit<br>O-909203</span>','class="award174"')+
   '<div class="serviceLinks174">'+(full?'':btn('tab:Photos','View all '+reports.length+' reports','class="tagOpen"'))+
   '<a class="alink" href="'+card.pdf+'" target="_blank" rel="noreferrer">Printable collection (PDF) ↗</a></div>'+
   (full?'<h3>Morning reports · '+reports.length+'</h3><p>Washington, D.C. · Air Services Division<br>Dates follow the report headings. Open a scan for the entry and its source.</p><div class="reports174">'+rows+'</div>':'')+'</section>'
 }
 function jrServicePanel175(){
  const {scans,pdf}=jrService175
  return '<section class="tagRelated jrService175"><h3>U.S. Air Force · Korean War era</h3>'+
   '<p>Two columns from the engagement announcement and the wedding report that names John’s command.</p>'+tagGrid(scans.slice(0,3))+
   '<p>Command chart · April 1952<br>John is not pictured in the chart.</p>'+tagGrid(scans.slice(3))+
   '<a class="alink" href="'+pdf+'" target="_blank" rel="noreferrer">Service records and clippings (PDF) ↗</a></section>'
 }
 function taggedPanel(i,pics,family){
  const teams=riverstoneTeams(i)
  const together=familyShots(pics),other=relatedPhotos(i).filter(a=>!jrService175.scans.includes(a)&&!johnWar174.includes(a)&&!otters89.includes(a)&&a!==nqScenes[0]&&a!==nqScenes[1])
  const filters=together.length&&together.length<pics.length?'<div class="tagFilters">'+bar([['tagList:all','All · '+pics.length],['tagList:family','With family · '+together.length]],family?'tagList:family':'tagList:all')+'</div>':''
  const heading='<div class="tagHead"><h3>Photos of '+photoName(i)+'</h3>'+(pics.length?btn('album:'+i,'Open album','class="tagOpen"'):'')+'</div>'
  const grid=pics.length?filters+tagGrid(family?together:pics):'<p>No photos tagged for '+name(i)+' yet.</p>'
  return (teams&&!pics.length?'':heading+grid)+teams+(i===0?jrServicePanel175():i===1?johnServiceGallery(true):'')+(other.length?'<div class="tagRelated"><h3>Related items</h3>'+tagGrid(other)+'</div>':'')
 }
 function familyRecords114(i){
  if(i===0)return '<section class="tagRelated jrService175"><h3>U.S. Air Force · Korean War era</h3><p>John’s VA record gives January 6, 1952, as his entry date. His wedding notice names the Air Research and Development Command.</p>'+btn('tab:Photos','View the clippings','class="tagOpen"')+' <a class="alink" target="_blank" rel="noreferrer" href="'+jrService175.pdf+'">Service records (PDF) ↗</a></section>'
  if(i===1)return johnServiceGallery(false)
  if(i===51)return '<div class="nqRecord">'+btn('photo:'+nqChildPhoto.key,'<img src="'+nqChildPhoto.file+'" alt="Eleanor McGuire as a child, number 37">','class="nqDetail"')+'<div><img class="nqKey" src="photos/research/eleanor-nq-key.jpg" alt="37. Eleanor McGuire"><p>At the far right of the childhood page, below number 31.</p>'+btn('photo:'+nqPages[0].key,'See full page and names','class="alink"')+'</div></div><a class="alink" target="_blank" rel="noreferrer" href="'+nqBook+'">North Quincy album, 1946–1948 (PDF)</a><div class="tagRelated"><h3>North Quincy · Class of 1948</h3>'+tagGrid([nqPages[1],nqScenes[1],nqScenes[0]])+'<p>Senior portraits, class snapshots and the drill team. Eleanor is named on the portrait page.</p><a class="alink" href="'+nqClass+'" target="_blank" rel="noreferrer">All 34 senior pages (PDF)</a></div>'
  if([46,66].includes(i))return '<div class="tagRelated"><a class="alink" href="'+sunAlbum127+'" target="_blank" rel="noreferrer">Janis and Marcia in The Quincy Sun, 1978–1981 (PDF)</a></div>'
  if(i===534){
   const list=['burke40','thoreen40','thoreen50'].map(k=>relatedPhotos(i).find(a=>a.source===k)).filter(Boolean)
   return '<div class="tagRelated"><h3>His parents in Worcester</h3><p>These census pages show Robert’s parents before he was born.</p>'+tagGrid(list)+'<a class="alink" href="photos/research/Robert-Burke-Jr-Family-Records.pdf" target="_blank" rel="noreferrer">The Burkes and Thoreens (PDF)</a></div>'
  }
  if([land.nilda,land.leo,land.maria,land.maryL].includes(i))return '<div class="tagRelated"><a class="alink" href="photos/research/Landucci-Green-Street-Family.pdf" target="_blank" rel="noreferrer">The Landuccis of Green Street · Five directory clippings and the census (PDF)</a></div>'
  return ''
 }
 function tagPreview(i,pics){
  if(i===2){
   const [harlem,defense]=johnRecords211
   return '<div class="tagHead"><h3>Harlem · 1930</h3>'+btn('tab:Photos','All photos and records','class="tagOpen"')+'</div>'+
    btn('photo:'+harlem.key,'<img src="'+harlem.file+'" style="display:block;width:100%;height:auto;border-radius:8px" alt="John J. Hennessy, third from the left behind the counter at P.S. 136 in Harlem">','style="display:block;width:100%;padding:0"')+
    '<p>John is third from the left behind the counter, wearing a light hat with a dark band. The New York Age printed this photograph on its front page on November 22, 1930.</p>'+
    '<div class="tagRelated">'+btn('photo:'+defense.key,'View the 1942 Empire State Building photograph','class="alink"')+'<br>'+direct(johnPDF211,'John Joseph Hennessy and his father (PDF)')+'</div>'
  }
  if(i===edmundBurke170){
   const a=burkeYearbook170
   return '<div class="tagHead"><h3>Edmund · Class of 1978</h3>'+btn('tab:Photos','All records','class="tagOpen"')+'</div>'+
    btn('photo:'+a.key,'<img src="'+a.file+'" alt="Dennis-Yarmouth senior page with Edmond Burke at middle left"><span>Open page 176 · Dennis-Yarmouth Regional High School</span>','class="bcProcession122"')+
    btn('photo:'+burkePapers170[1].key,'Read Robert B. Burke’s obituary','class="alink"')
  }
  if(i===535){
   return '<div class="tagHead"><h3>Shelley in the papers</h3>'+btn('tab:Photos','All records','class="tagOpen"')+'</div>'+
    '<div class="seniorPages122" style="grid-template-columns:repeat(2,minmax(0,1fr))">'+[burkePapers170[0],campusStory199,burkePapers170[1]].map(a=>btn('photo:'+a.key,'<img src="'+a.file+'" alt="'+a.title+'"><span>'+a.title+'<br>'+a.when+'</span>')).join('')+'</div>'
  }
  if(i===15){
   const b=barbara169
   return '<div class="tagHead"><h3>Manhattanville · 1953</h3>'+btn('tab:Photos','All photos and records','class="tagOpen"')+'</div>'+
    btn('photo:'+b.group.key,'<img src="'+b.group.file+'" style="display:block;width:100%;height:auto;border-radius:8px" alt="Barbara McDonnell with the Welfare Council, seated second from the left">','style="display:block;width:100%;padding:0"')+
    '<p>Barbara chaired the Welfare Council. She sits second from the left in the front row, wearing a light dress and a dark belt.</p>'+
    btn('photo:'+b.key.key,'Read the original caption','class="alink"')+
    '<div class="tagHead"><h3>Senior year and wedding</h3></div>'+tagGrid([portraits[15],b.senior,wedding164])
  }
  if(i===land.linda)return '<div class="tagHead"><h3>UC Santa Barbara, 1967–69</h3>'+btn('tab:Photos','Photos','class="tagOpen"')+'</div>'+tagGrid(linda155.groups)+'<p>Linda chaired Coventry Hall in 1967. Two years later, the yearbook lists her as assistant head resident.</p><a class="alink" target="_blank" rel="noreferrer" href="'+linda155.pdf+'">Yearbooks, wedding and newspapers (PDF) ↗</a><div class="tagRelated">'+btn('photo:'+linda155.record.key,'View the 1974 marriage entry','class="alink"')+'</div>'
  if(i===land.mary)return '<div class="tagHead"><h3>1971 yearbook · possible match</h3>'+btn('tab:Photos','Photos','class="tagOpen"')+'</div><p>Campbell Union High School names this student Mary Guerra. The family identification is tentative.</p>'+tagGrid([camp153.portrait,school154.commission])+'<p>The Photo Commission caption lists Mary third in the front row, at the right with a camera.</p>'+btn('photo:'+camp153.page.key,'See the original portrait page','class="alink"')
  if(i===land.dennis)return '<div class="tagHead"><h3>Two graduations</h3>'+btn('tab:Photos','Photos','class="tagOpen"')+'</div>'+tagGrid([school154.bell,school154.senior])+'<p>Bellarmine in 1962 and Creighton in 1966. Both yearbooks give Dennis’s hometown as Fremont, California.</p><a class="alink" target="_blank" rel="noreferrer" href="'+school154.pdf+'">Both portraits and school entries (PDF) ↗</a><div class="tagRelated"><h3>The Bluejay, 1966</h3>'+tagGrid([school154.page,school154.register])+'</div>'
  if(i===land.paul)return '<div class="tagHead"><h3>St. Ignatius, Class of 1971</h3>'+btn('tab:Photos','All photos and records','class="tagOpen"')+'</div><a target="_blank" rel="noreferrer" href="'+paul152.strip+'"><img style="width:100%;height:auto;display:block;margin:10px 0 12px" src="'+paul152.strip+'" alt="Paul as a freshman in 1968, sophomore in 1969 and senior in 1971"></a>'+tagGrid([paul152.first,brothers26[1],paul152.senior])+'<div class="tagRelated"><a class="alink" target="_blank" rel="noreferrer" href="'+paul152.pdf+'">Open the four-page yearbook album (PDF) ↗</a></div>'+btn('photo:'+reunion18.key,'Norma’s 90th birthday · 2012','class="alink"')
  if(i===153)return '<div class="tagHead"><h3>John with Bill Ryan</h3>'+btn('tab:Photos','All photos and records','class="tagOpen"')+'</div>'+'<figure style="margin:12px 0"><a href="photos/research/Bill-Ryan-John-Rynne-Seabees.jpg" target="_blank" rel="noreferrer"><img style="width:100%;max-width:375px;display:block" src="photos/research/Bill-Ryan-John-Rynne-Seabees.jpg" alt="Detail of the front row with Bill Ryan at left and John Rynne at right"></a><figcaption style="margin:8px 0 14px;line-height:1.45">Bill Ryan, left, and John Rynne, right. In the full photograph below, they are third and fourth from the left among the six men on the floor.</figcaption><a class="alink" href="photos/research/John-Francis-Rynne-Seabees.jpg" target="_blank" rel="noreferrer">Open John’s portrait ↗</a></figure>'+tagGrid([navy149.front])+'<a class="alink" target="_blank" rel="noreferrer" href="'+navy149.pdf+'">Find Bill and John in the Navy album (PDF) ↗</a><div class="tagRelated"><h3>Cambridge in 1940 and 1950</h3>'+tagGrid([navy149.oak,navy149.family])+'</div>'
  if(i===50)return '<div class="tagHead"><h3>Bill Ryan</h3>'+btn('tab:Photos','All photos and records','class="tagOpen"')+'</div>'+tagGrid(pics.filter(a=>a!==navy149.front&&a!==navy149.middle))+'<div class="tagRelated"><h3>Bill with the 33rd Seabees</h3>'+tagGrid([navy149.front,navy149.middle])+'<a class="alink" target="_blank" rel="noreferrer" href="'+navy149.pdf+'">Find Bill in both photos and see the roster (PDF) ↗</a></div><div class="tagRelated"><h3>Boston and Quincy records</h3>'+tagGrid(billRecords125)+'<a class="alink" target="_blank" rel="noreferrer" href="'+billRecords125[0].pdf+'">Open Bill’s four-page family record (PDF)</a></div>'
  if(i===156)return '<div class="tagRelated"><h3>Her husband, Mickey Gillis</h3>'+tagGrid([portraits[gillis123.mickey]])+btn('tab:Photos','See related records','class="alink"')+'</div>'
  if(i===rynne124.michelle)return '<div class="tagRelated"><h3>Her father, Marty O’Brien</h3>'+tagGrid([marty124])+'</div>'
  if(i===155)return '<div class="tagRelated"><h3>Boston directory · 1974–75</h3>'+tagGrid([rynneDir123])+'</div>'
  if(seniorPages122[i]){
   const items=[portraits[i],...seniorPages122[i]]
   return '<div class="tagHead"><h3>Sun Valley Community School</h3>'+btn('tab:Photos','All photos','class="tagOpen"')+'</div><div class="seniorPages122">'+items.map((a,j)=>btn('photo:'+a.key,'<img src="'+a.file+'" alt="'+a.title+'"><span>'+['Senior portrait','Class page','Senior collage'][j]+'</span>')).join('')+'</div>'+(i===42?'<div>'+btn('photo:'+kellyTalk120.key,'<img loading="lazy" alt="Kelly’s Middlebury interview portrait" src="'+kellyTalk120.file+'">','class="bcProcession122"')+'<a class="alink" href="'+library.kellyWatch120[1]+'" target="_blank" rel="noreferrer">Watch Kelly’s interview · 28 minutes</a></div>':'')
  }
  if(i===152)return '<div class="tagRelated"><h3>The Ryan family in 1940</h3>'+tagGrid(ryanCensus121)+'<a class="alink" target="_blank" rel="noreferrer" href="'+kayRecord121+'">Read Kay’s census, city records and obituary summary (PDF)</a></div>'
  if(i===387){
   return '<section class="tagRelated"><h3>Michael at the microphone</h3><p>New York · April 21, 2015</p><audio controls preload="none" aria-label="Michael introduces himself and names Citigroup" style="display:block;width:100%;margin:0 0 12px" src="photos/research/purcell-intro.mp3"></audio><a class="alink" target="_blank" rel="noreferrer" href="'+library.audio118[1]+'">Hear the full question at 7:21</a><p>In the Reserve Bank of Australia recording, Michael introduces himself and asks about interest rates. Glenn Stevens replies at 7:47.</p><div class="tagHead"><h3>Luncheon photos</h3>'+btn('tab:Photos','View all '+lunchPhotos118.length,'class="tagOpen"')+'</div>'+tagGrid(lunchPhotos118.slice(0,3))+'<p>The photographs show the event. Michael has yet to be identified in them.</p></section>'
  }
  if(i===land.nilda&&!pics.length)return '<div class="tagRelated"><h3>Family records</h3>'+btn('photo:'+greenStreet112.key,'<img src="'+greenStreet112.file+'" alt="Read Nilda’s family record and the 1950 census excerpts" style="display:block;width:100%;height:auto">','style="width:100%;padding:0"')+'<a class="alink" target="_blank" rel="noreferrer" href="'+greenStreet112.pdf+'">Nilda’s family record (PDF)</a><br><a class="alink" target="_blank" rel="noreferrer" href="'+library.nildaCensus112[1]+'">Original census · Lines 24–27</a></div>'
  if(i===rick92.rich)return '<div class="tagHead"><h3>Rick at Caldwell High</h3>'+btn('tab:Photos','View photos','class="tagOpen"')+'</div>'+tagGrid(pics)+'<div class="tagRelated"><h3>Family records</h3>'+tagGrid([savinoNotice92,sandyAlbum62['uberuaga-home']])+'</div>'
  if(otters89.some(a=>a.id===i))return (pics.length?'<div class="tagHead"><h3>Photos of '+photoName(i)+'</h3>'+btn('tab:Photos','View photos','class="tagOpen"')+'</div>'+tagGrid(pics):'')+riverstoneTeams(i)
  if(!pics.length)return relatedPhotos(i).length?btn('tab:Photos','Related items · '+relatedPhotos(i).length,'class="alink"'):''
  const highlights={
   0:[wedding164,john173.deke],
   531:francis163.slice(0,2),
   31:[siblings162.john,johnAlbum75.portrait,johnAlbum75.swing],
   32:[siblings162.kath,siblings162.ribbon,kath79],
   34:[schoolPhotos160.peter],
   35:[schoolPhotos160.face,schoolPhotos160.page],
   37:[brianTennis159[0],brianTennis159[2],brianTennis159[1]],
   40:andrewPhotos192.slice(0,3),
   [land.rick]:[rickSchool158[0],rickSchool158[2]]
  }
  const first=[...new Set([...(highlights[i]||[]),pics[0],...familyShots(pics),...pics])].slice(0,3)
  return '<div class="tagHead"><h3>Photos of '+photoName(i)+'</h3>'+btn('tab:Photos',pics.length>1?'See all '+pics.length:'View photos','class="tagOpen"')+'</div>'+tagGrid(first)
 }
 function person(i,tab='Story',family=false){
  focus=i
  const p=people[i],pics=photosOf(i),path=kinPath(center,i)
  const leads=factsFor(i).filter(e=>issues.includes(e)&&e.showInStory)
  const folio=factsFor(i).filter(e=>!issues.includes(e)).sort((a,b)=>cleanDate(a.date)-cleanDate(b.date))
  const sources=[...new Set([p.source,i,...(i===1?johnWar174.map(a=>a.source):[]),...(draftCards166.get(i)||[]).map(a=>a.source),...folio.flatMap(e=>e.refs),...leads.flatMap(e=>e.refs)].filter(k=>library[k]?.[1]?.startsWith('https:')||library[k]?.[1]?.startsWith(kayRecord121)))]
  const title='<div class="aperson">'+face(i)+'<div><h2>'+name(i)+'</h2><small>'+[subtitle(i),p.bp?.split(',')[0]].filter(Boolean).join(' · ')+'</small></div></div>'
  const actions='<div class="aactions">'+btn('center:'+i,icon('tree')+' Show in tree')+btn('classic:'+i,'Full profile')+btn('share:'+i,icon('share'),'aria-label="Copy profile link" title="Copy profile link"')+'</div>'
  let content=''
  if(tab==='Photos'){
   content=(i===51?familyRecords114(i):'')+taggedPanel(i,pics,family)+mcAlbum102(i)
  }else if(tab==='Family'){
   const all=new Map([...connections[i],...sibsOf(i).map(k=>[k,'Sibling'])])
   content=[...all].map(([k,r])=>pill(k,recordRole66(i,k,r))).join('')+btn('route:'+i,'Trace a connection','class="alink"')
  }else if(tab==='Sources'){
   content=sources.length?refs({refs:sources}):'See the full profile for record details.'
  }else if(tab==='Notes'){
   content='<p>These notes stay in this browser. Only you can read them here.</p><textarea id="anote" placeholder="Write a family memory…" aria-label="Family memory"></textarea>'+btn('save','Save note','class="asave"')+'<small role="status" id="asaved"></small>'
  }else{
   const bio=[p.bp||p.b?'<p><b>Born</b> '+[p.living?year(p.b):p.b,p.bp].filter(Boolean).join(' · ')+'</p>':'',p.dp||p.d?'<p><b>Died</b> '+[p.d,p.dp].filter(Boolean).join(' · ')+'</p>':''].join('')
   content=(i!==center&&path.length?btn('path',icon('cousins')+' Connection to '+people[center].first+' <b>›</b>','class="apath"'):'')+
    (i!==center&&path.length?'<div id="apathRows" hidden>'+path.map((id,j)=>pill(id,j?connections[path[j-1]].get(id):'Starting person')).join('')+'</div>':'')+
    (i===8?'<div class="tagHead"><h3>Family records</h3>'+btn('tab:Photos','View all records','class="tagOpen"')+'</div>'+tagGrid([records68.birth68,records68.wedding68,records68.home68])+'<div class="tagRelated"><a class="alink" href="'+records68.birth68.pdf+'" target="_blank" rel="noreferrer">Open Dorothy’s records (PDF) ↗</a></div>':'')+
    (i===3?'<div class="tagRelated"><h3>Will and probate records</h3>'+tagGrid(johnRecords211.filter(a=>a.id===3))+direct(johnPDF211+'#page=8','John and his five children (PDF)')+'</div>':'')+
    ([489,queens210.martin,queens210.matthew,queens210.della].includes(i)?'<div class="tagRelated"><h3>Brooklyn and Queens records</h3>'+tagGrid(queensRecords210.filter(a=>a.id===i||a.also.includes(i)))+direct(queensFiles210+'Adele-Maroney.pdf','Adele and her family (PDF)')+'</div>':'')+
    ([491,dorothy68.g].includes(i)?'<div class="tagRelated">'+direct(queensFiles210+'Francis-Gordon.pdf','Francis J. Gordon and Maureen · Queens records (PDF)')+'</div>':'')+
    ([491,dorothy68.g].includes(i)?'<div class="tagRelated">'+btn('photo:'+records68.gordon68.key,'1958 license · Francis J. Gordon','class="alink"')+'</div>':'')+
    (relatedPhotos(i).includes(twoJames67)?'<div class="tagRelated">'+btn('photo:'+twoJames67.key,'Compare the two James households','class="alink"')+'</div>':'')+
    ([491,kennedy66].includes(i)?'<div class="tagRelated">'+btn('photo:'+license66.key,'1960 license · Eugene T. Kennedy','class="alink"')+'</div>':'')+
    (i===uber62.s?tagPreview(i,pics)+'<div class="tagHead"><h3>Family records</h3>'+btn('tab:Photos','View all '+relatedPhotos(i).length,'class="tagOpen"')+'</div>'+tagGrid(['sandy-meridian','sandy-wedding','savino-service'].map(k=>sandyAlbum62[k])):tagPreview(i,pics))+mcAlbum102(i)+familyRecords114(i)+
    ([50,152,23,clan.cath,clan.julia].includes(i)?'<div class="tagRelated"><h3>'+(i===50?'Bill’s registration card':i===152?'Boston birth index':'The Cedric passenger list')+'</h3>'+tagGrid(i===50?[access148.card,access148.back]:[i===152?access148.kay:access148.ship])+'</div>':'')+
    ([373,598,599,600,601,605,606,609,610].includes(i)?'<div class="tagRelated">'+(i===373?tagGrid([irishPair93]):'')+'<a class="alink" target="_blank" rel="noreferrer" href="'+book93+'">Jack’s family album and census records (PDF) ↗</a></div>':'')+
    ([388,heaton90.ken,heaton90.joan,heaton90.kenneth].includes(i)?'<div class="tagRelated"><a class="alink" target="_blank" rel="noreferrer" href="'+heatonPhotos90[0].pdf+'">Anthony Heaton and his family (PDF)</a></div>':'')+
    ([381,382,383].includes(i)?'<div class="tagRelated"><a class="alink" target="_blank" rel="noreferrer" href="'+fox88[0].pdf+'">Ali, Jacqueline and Timothy’s photographs (PDF)</a></div>':'')+
    (i===patricia179.i?'<div class="tagRelated"><a class="alink" target="_blank" rel="noreferrer" href="'+gagerAlbum179+'">Patricia’s golf photographs and bank appointment (PDF)</a></div>':'')+
    (i===39?'<div class="tagRelated"><h3>Brooks at Brunswick</h3>'+tagGrid(brooksRecords194)+direct(brooksBook194,'Cross-country, wrestling and graduation (PDF)')+'</div>':'')+
    (i===40?'<div class="tagRelated"><h3>Andrew’s fieldwork and thesis</h3>'+tagGrid([andrewPhotos192[4],andrewPhotos192[5],andrewPhotos192[6]])+direct(andrewBook192,'Brunswick and Wesleyan · Illustrated album (PDF)')+'</div>':'')+
    ([535,edmundBurke170].includes(i)?'<div class="tagRelated"><h3>'+(i===535?'Shelley’s brother Ned · 1978':'Boys’ gymnastics · 1978')+'</h3>'+tagGrid([nedPhotos191[0],nedPhotos191[2]])+direct(shelleyBook191,'Shelley Burke Gallagher and family (PDF)')+'</div>':'')+
    ([154,153,rynne124.michelle,rynne124.martin].includes(i)?'<div class="tagRelated"><h3>Rynne and O’Brien records</h3>'+direct(jrAlbum190,'John J. Rynne and his family (PDF)')+'</div>':'')+
    (i===151?'<div class="tagRelated"><h3>Tiffany’s album</h3>'+direct(tifAlbum189,'From Haverhill High to Fitchburg State (PDF)')+'</div>':'')+
    ([349,350].includes(i)?'<div class="tagRelated"><h3>Tim’s album</h3>'+direct(timAlbum188,'Hockey and lacrosse at Lincoln-Sudbury (PDF)')+'</div>':'')+
    ([148,149].includes(i)?'<div class="tagRelated"><h3>Mary’s album</h3>'+direct(maryAlbum187,'The Ryans and Larsons (PDF)')+'</div>':'')+
    ([155,rynne124.deborah].includes(i)?'<div class="tagRelated"><h3>Fran’s album</h3>'+direct(franAlbum186,'From English High to Canton (PDF)')+'</div>':'')+
    (i===12?'<div class="tagRelated"><h3>Alice’s album</h3>'+direct(aliceAlbum185,'Highland, Port Jervis and Manhattan (PDF)')+'</div>':'')+
    (i===390?'<div class="tagRelated"><h3>Reverie’s album</h3>'+direct(reviAlbum183,'Boise, Wesleyan and Utah (PDF)')+'</div>':'')+
    (i===brownFamily.lisa?'<div class="tagRelated"><h3>Lisa’s album</h3>'+direct(lisaAlbum184,'From New York to Twin Falls (PDF)')+'</div>':'')+
    (i===389?'<div class="tagRelated"><h3>Finn’s albums</h3><a class="alink" target="_blank" rel="noreferrer" href="'+finnAlbum182+'">Boise, Harvard and Aqua Voice (PDF)</a><br><a class="alink" target="_blank" rel="noreferrer" href="'+finnPages182+'">Family obituary, debate results and thesis register (PDF)</a></div>':'')+
    (i===38?'<div class="tagRelated"><h3>Kerry’s albums</h3><a class="alink" target="_blank" rel="noreferrer" href="'+kerryDesign181+'">From Bentley to the Emmy Awards (PDF)</a><br><a class="alink" target="_blank" rel="noreferrer" href="'+kerryCMU181+'">Carnegie Mellon stage designs (PDF)</a></div>':'')+
    (i===385?'<div class="tagRelated"><a class="alink" target="_blank" rel="noreferrer" href="'+jonesAlbum180+'">Jeralyn’s Dallas yearbooks and Boise newspaper clippings (PDF)</a></div>':'')+
    ([385,375].includes(i)?'<div class="tagRelated"><a class="alink" target="_blank" rel="noreferrer" href="'+jones87[0].pdf+'">Jeralyn and Steven’s photographs (PDF)</a></div>':'')+
    (i===432?'<div class="tagRelated"><a class="alink" target="_blank" rel="noreferrer" href="'+sekreta86[0].pdf+'">Kathleen’s seven USF photographs (PDF)</a></div>':'')+
    (i===41?'<div class="tagRelated"><a class="alink" target="_blank" rel="noreferrer" href="'+hannah85[0].pdf+'">Hannah’s school photographs and family album (PDF)</a></div>':'')+
    (i===66?'<div class="tagRelated"><a class="alink" target="_blank" rel="noreferrer" href="'+marciaPhoto84.pdf+'">Marcia Ryan’s college records (PDF)</a></div>':'')+
    (i===49?'<div class="tagRelated">'+btn('photo:'+jackieAZ84.key,'Yuma Hall, Arizona · Possible match','class="alink"')+'</div>':'')+
    (i===377?'<div class="tagRelated"><a class="alink" target="_blank" rel="noreferrer" href="'+darbyMidd98[0].pdf+'">Darby’s Middlebury portraits and newspaper clippings (PDF)</a></div>':'')+
    (i===49?'<div class="tagRelated"><a class="alink" target="_blank" rel="noreferrer" href="'+jackieMidd83.pdf+'">Jackie Brown’s school photographs (PDF)</a></div>':'')+
    (i===46?'<div class="tagRelated"><a class="alink" target="_blank" rel="noreferrer" href="'+janisPdf81+'">Janis Ryan Hennessy’s New Canaan photo album (PDF)</a></div>':'')+
    (i===paulPhoto80.id?'<div class="tagRelated"><a class="alink" target="_blank" rel="noreferrer" href="'+paulPhoto80.pdf+'">Brother Paul’s photographs and recording guide (PDF)</a></div>':'')+
    (i===35?'<div class="tagRelated"><a class="alink" target="_blank" rel="noreferrer" href="'+davePdf79+'">Dave’s Middlebury and Vail album (PDF)</a></div>':'')+
    (i===45?'<div class="tagRelated"><a class="alink" target="_blank" rel="noreferrer" href="'+willPdf78+'?v=79">Will’s photo album (PDF)</a></div>':'')+
    (i===47?'<div class="tagRelated"><a class="alink" target="_blank" rel="noreferrer" href="'+elainePdf77+'">Elaine’s UCLA and tennis album (PDF)</a></div>':'')+
    (i===30?'<div class="tagRelated"><a class="alink" target="_blank" rel="noreferrer" href="'+jimAlbum76+'">Find Jim in three Exchange Club photos (PDF)</a></div>':'')+
    (i===31?'<div class="tagRelated"><a class="alink" target="_blank" rel="noreferrer" href="'+johnAlbum75.portrait.pdf+'">John’s Kenyon and engineering album (PDF)</a></div>':'')+
    (i===33?'<div class="tagRelated"><a class="alink" target="_blank" rel="noreferrer" href="'+kevinCollege74.pdf+'">Kevin’s Hobart portrait and directories (PDF)</a></div>':'')+
    (i===48?'<div class="tagRelated"><h3>Colby-Sawyer College</h3>'+tagGrid([lisaCollege.burpee,lisaCollege.hockey])+'<a class="alink" target="_blank" rel="noreferrer" href="'+lisaCollege.burke.pdf+'">Open Lisa’s college album (PDF)</a></div>':'')+
    (i===34?'<div class="tagRelated"><h3>Kenyon soccer</h3>'+tagGrid([peterAlbum69.team,peterAlbum69.leaders])+'</div>':'')+
    (i===brownFamily.tim||i===brownFamily.matt?'<div class="tagRelated">'+(i===brownFamily.tim?btn('photo:'+brownAlbum59.waverly.key,'Waverly at the Kindercup · 2002','class="alink"'):btn('photo:'+brownAlbum59.marla.key,'Marla’s Middlebury portrait · 1988','class="alink"'))+'</div>':'')+
    (i===brownFamily.tim?'<div class="clip35"><small>Photography by Tim Brown · Sun Valley Magazine</small><a href="'+library.home58[1]+'" target="_blank" rel="noreferrer">A Sun Valley Solar House ↗</a><a href="'+library.dream58[1]+'" target="_blank" rel="noreferrer">Dream Homes ↗</a></div>':'')+
    ([brownFamily.matt,brownFamily.pair1].includes(i)?'<div class="tagRelated">'+btn('photo:'+festival58.key,'View the 2020 festival program excerpts','class="alink"')+'</div>':'')+
    (relatedPhotos(i).includes(grantPhoto57)?'<div class="tagRelated">'+btn('photo:'+grantPhoto57.key,'Read the 1950 Grant Avenue census','class="alink"')+'</div>':'')+
    (i===land.rick?'<div class="tagRelated"><h3>Novara reunion</h3>'+tagGrid([reunion111])+'</div>':'')+
    (i===land.philip?'<section class="tagRelated"><h3>Philip aboard USS Europa</h3>'+voyage168.map((a,j)=>btn('photo:'+a.key,'<img style="display:block;margin:0 auto 6px;width:100%;max-width:'+(j?350:314)+'px;height:auto" src="'+a.file+'" alt="'+a.title+'"><span>'+(j?'September 11, 1945 · Ship photograph':'October 31, 1945 · Newspaper clipping')+'</span>','class="alink" style="display:block;width:100%;margin:12px 0;white-space:normal"')).join('')+'<p>The paper names Philip. The ship photograph shows the departure without identifying individual passengers.</p></section>':'')+
    ([land.maryL,land.angeloG].includes(i)?'<section class="tagRelated"><h3>Mary and Angelo at Holy Cross</h3>'+btn('photo:'+goriStone167.key,'<img src="'+goriStone167.file+'" alt="Memorial for Mary and Angelo Gori" style="display:block;width:100%;max-width:250px;height:auto;margin:0 auto 6px">Enlarge the memorial ↗','class="alink" style="width:100%"')+'</section>':'')+
    (draftCards166.has(i)?'<section class="tagRelated"><h3>Draft registration · '+draftCards166.get(i)[0].when+'</h3><p>'+draftCards166.get(i)[0].caption.split(' Contact details')[0]+'</p><div style="display:grid;grid-template-columns:1fr 1fr;gap:12px">'+draftCards166.get(i).map((a,j)=>btn('photo:'+a.key,'<img style="display:block;width:100%;height:115px;object-fit:contain;margin-bottom:5px" src="'+a.file+'" alt="'+a.title+'">'+(j?'Reverse':'Front')+' ↗','class="alink" style="min-width:0"')).join('')+'</div></section>':'')+
    watch35(i)+((bio||folio.length)?'<h3>Life events</h3>'+bio:'')+
    folio.map(e=>'<div class="astory"><small>'+e.date+'</small><h4>'+e.title+'</h4><p>'+e.body+'</p>'+storySources78(e)+'</div>').join('')+
    leads.map(e=>'<details class="astory"'+(e.expanded?' open':'')+'><summary>Open research · '+e.title+'</summary><p>'+e.body+'</p>'+refs(e)+'</details>').join('')+
    '<h3>Family</h3>'+[...new Map([...connections[i],...sibsOf(i).map(k=>[k,'Sibling'])])].slice(0,8).map(([k,r])=>pill(k,recordRole66(i,k,r))).join('')+btn('tab:Family','View all family connections','class="alink"')
  }
  panel(title+actions+'<div class="atabs">'+bar(['Story','Photos','Family','Sources','Notes'].map(k=>['tab:'+k,k]),'tab:'+tab)+'</div>'+content)
  if(tab==='Notes')$('#anote').value=notes['memory-'+i]?.note||''
 }
 function pickBig(){
  hideMenus();close()
  pickTreePerson('Find a person',i=>{modal.close();focusOn(i)})
 }
 function find(){
  focus=null;panel('<h2>Search</h2><input id="afind" type="search" aria-label="Search the archive" placeholder="Name, maiden name, place or topic"><div id="ahits"></div>')
  const f=$('#afind')
  f.oninput=()=>{
   const q=f.value.trim(),ids=q?treeSearch(q):[center,...linksOf(center,'Parent'),...sibsOf(center)]
   const arts=q?album.filter(a=>normalize(a.title+' '+a.caption+' '+photoPeople(a).map(name).join(' ')).includes(normalize(q))):[]
   $('#ahits').innerHTML=(q?'':'<h3>Start here</h3>'+btn('pick','Choose a new center','class="alink"'))+
   (arts.length?'<div class="afilmstrip">'+arts.slice(0,8).map(film).join('')+'</div>':'')+
   (ids.length?ids.map(i=>pill(i)).join(''):arts.length?'':'<p>No matches. Try another spelling.</p>')+(q?'':'<h3>Everyone</h3>'+people.map(p=>p.i).sort(byLast).map(i=>pill(i)).join(''))
  }
  f.onkeydown=e=>{if(e.key==='Enter')$('#ahits .arow')?.click()}
  f.oninput();f.focus()
 }
 // One sector per known ancestor. The all-relatives option lays out
 // one shortest path per person and never promotes a cousin to a parent.
 function branches(){
  const seen=new Set([center]),levels=[],root={id:center,kids:[],n:0}
  let layer=[root]
  while(layer.length){
   levels.push(layer)
   const next=[]
   for(const item of layer){
    const ids=whole?[...connections[item.id].keys()]:people[item.id].parents
    ids.forEach((id,j)=>{
     if(whole&&seen.has(id))return
     seen.add(id)
     const child={id,j:item.kids.length,kids:[],n:item.n+1}
     item.kids.push(child);next.push(child)
    })
   }
   layer=next
  }
  for(const level of levels.slice().reverse())for(const c of level)c.weight=Math.max(1,c.kids.reduce((v,k)=>v+k.weight,0))
  return {root,levels}
 }
 function fan(){
  if(!people[center].parents.length)whole=true
  const {root,levels}=branches(),n=Math.min(depth,levels.length),base=whole?173:105,w=153,R=base+w*(n-1)
  const colors=['#d1c5b3','#bad8b6','#b3cbd8','#dbbfbd','#cec2d9','#e3ceac']
  const point=(r,a)=>[r*Math.sin(a),-r*Math.cos(a)]
  const sector=(a,b,r,t)=>'M'+point(r,a)+' A'+r+' '+r+' 0 '+(b-a>Math.PI?1:0)+' 1 '+point(r,b)+' L'+point(t,b)+' A'+t+' '+t+' 0 '+(b-a>Math.PI?1:0)+' 0 '+point(t,a)+'Z'
  let art='',count=1,x1=0,x2=0,y1=0,y2=0
  function draw(p,lo,hi,hue){
   if(p.n>=n-1)return
   let a=lo
   for(const k of p.kids){
    const blend=p.n===0?.36:p.n<4?.13:0
    const fraction=whole?(1-blend)*k.weight/p.weight+blend/p.kids.length:1/p.kids.length
    const b=a+(hi-lo)*fraction,m=(a+b)/2
    const h=whole?(p.n===0?[0,2,3,4,5,1][k.j%6]:p.n===1&&p.kids.length>1&&k.j<2&&hi-lo>.47?(hue+k.j)%6:hi-lo>2.25&&p.kids.length>1?(hue+k.j)%6:hue):(p.n===0?2*k.j:p.n===1?hue+k.j:hue)
    const r=base+p.n*w,t=r+w,l=(r+w/2)*(b-a),[x,y]=point(r+w/2,m)
    for(const angle of [a,b,0,Math.PI/2,-Math.PI/2]){
     if(angle<a||angle>b)continue
     const [X,Y]=point(t,angle)
     x1=Math.min(x1,X);x2=Math.max(x2,X);y1=Math.min(y1,Y);y2=Math.max(y2,Y)
    }
    let degrees=m*180/Math.PI
    const radial=l<w*0.88
    if(radial)degrees+=degrees>0?-90:90
    if(degrees>90)degrees-=180
    if(degrees< -90)degrees+=180
    const size=Math.min(p.n<2?(whole?36:26):21,l*.32),label=tiny(k.id),dates=subtitle(k.id)
    const maxLen=radial?w-12:Math.min(l*.83,250)
    const fitSize=Math.min(size,maxLen/(label.length*.48))
    art+='<g data-a="person:'+k.id+'" data-tip="'+name(k.id)+(whole?' · '+connections[p.id].get(k.id)+' of '+tiny(p.id):'')+'" class="aslice layer'+p.n+'" role="button" tabindex="0" aria-label="'+name(k.id)+'"><path d="'+sector(a,b,r,t)+'" fill="'+colors[h]+'" fill-opacity="'+Math.max(.48,1-p.n*.053)+'"/>'+
     (size>2?'<text transform="translate('+x+' '+y+') rotate('+degrees+')" font-size="'+fitSize+'" y="'+(dates?-fitSize*.08:fitSize*.3)+'">'+label+(dates?'<tspan x="0" dy="1.28em" font-size="'+fitSize*.7+'">'+dates+'</tspan>':'')+'</text>':'')+'</g>'
    count++;draw(k,a,b,h);a=b
   }
  }
  draw(root,-1.796,1.796,0)
  const box=$('#aboard')
  if(!whole){x1=-R;x2=R;y1=-R;y2=.23*R}
  box.innerHTML='<div id="aplane"><svg class="afan" viewBox="'+[-R,-R,2*R,2*R].join(' ')+'" aria-label="Family fan chart">'+art+'</svg></div>'+act(center,face(center)+'<strong>'+tiny(center)+'</strong><small>'+count+' people</small>','id="acenter"')
  $('#adepth').innerHTML=menu('rings',Array.from({length:levels.length-1},(_,j)=>btn('depth:'+(j+2),(j+2)+(whole?' rings':' generations'))).join(''))+btn('menu:rings',icon('tree')+n+(whole?' rings':' generations')+' ﹀')
  const opt=$('#aview');opt.innerHTML=menu('charts',btn('big','Full tree · '+people.length)+(people[center].parents.length?btn('anc','Ancestor fan'):'')+btn('all','All relatives · '+people.length)+btn('house','Household tree')+btn('pick','Choose a new center')+'<small>In All relatives, each ring adds one family link, including marriages and cousins.</small>')+btn('menu:charts',(whole?'All relatives':'Fan chart')+' ﹀')
  box.insertAdjacentHTML('beforeend','<div id="ahint">'+btn('pick',icon('tree')+' Change starting person')+'<small>Pinch to zoom or tap a name</small></div>')
  const plane=$('#aplane')
  plane.style.cssText='width:'+2*R+'px;height:'+2*R+'px;left:'+(-R)+'px;top:'+(-R)+'px'
  pan(box,()=>{const w=box.clientWidth,h=box.clientHeight,s=Math.min((w-36)/(x2-x1),(h-34)/(y2-y1));return [w/2-(x1+x2)*s/2,h/2-(y1+y2)*s/2,s]},(x,y,s)=>{
   plane.style.transform='translate('+(x+R-s*R)+'px,'+(y+R-s*R)+'px) scale('+s+')'
   const c=$('#acenter');c.style.left=x+'px';c.style.top=y+'px';c.style.setProperty('--faceSize',Math.max(26,Math.min(76,s*base*.91))+'px')
   c.classList.toggle('tight',s*base<50)
   box.classList.toggle('overview',zoom<=1)
   plane.classList.toggle('sparse',whole&&zoom<1.3)
  })
 }
 function pan(el,home,paint,opts={}){
  let x,y,s,start,previous,pinch,moved=false,pts=new Map(),block=false
  const view=()=>{if(opts.bound)[x,y]=opts.bound(x,y,s);paint(x,y,s);const z=$(artifact===null?'#apercent':'#apicpercent');if(z)z.textContent=Math.round(zoom*100)+'%'}
  reset=()=>{[x,y,s]=home();zoom=1;view()};reset()
  zoomBy=(factor,X=el.clientWidth/2,Y=el.clientHeight/2)=>{
   const k=Math.max(opts.minScale?opts.minScale()*zoom/s:.5,Math.min(opts.bound?3.8:screen==='places'?180:40,zoom*factor))/zoom
   zoom*=k;x=X+(x-X)*k;y=Y+(y-Y)*k;s*=k;view()
  }
  const pos=e=>{const r=el.getBoundingClientRect();return [e.clientX-r.left,e.clientY-r.top]}
  const dist=()=>{let [a,b]=pts.values();return Math.hypot(a[0]-b[0],a[1]-b[1])}
  el.onwheel=e=>{e.preventDefault();zoomBy(Math.exp(-Math.max(-280,Math.min(280,e.deltaY))*(e.ctrlKey?.009:.002)),...pos(e)) }
  el.onpointerdown=e=>{
   if(e.button!==0||e.target.closest('#ahint,#bwide'))return
   block=false;const cur=pos(e);pts.set(e.pointerId,cur);previous=cur
   if(pts.size===1){start=cur;moved=false}else{pinch=dist();moved=true}
  }
  el.onpointermove=e=>{
   const tip=$('#atip')
   if(!pts.has(e.pointerId)){
    if(tip&&e.pointerType==='mouse'){
     const label=e.target.closest('[data-tip]')?.dataset.tip
     tip.hidden=!label
     if(label){tip.textContent=label;tip.style.left=Math.min(innerWidth-160,Math.max(160,e.clientX))+'px';tip.style.top=Math.max(8,e.clientY-72)+'px'}
    }
    return
   }
   if(tip)tip.hidden=true
   const cur=pos(e);pts.set(e.pointerId,cur)
   if(!moved&&Math.hypot(cur[0]-start[0],cur[1]-start[1])>5)moved=true
   if(!moved)return
   el.setPointerCapture(e.pointerId)
   if(pts.size===2){
    const [a,b]=pts.values(),d=dist()
    if(pinch)zoomBy(d/pinch,(a[0]+b[0])/2,(a[1]+b[1])/2)
    pinch=d
   }else{x+=cur[0]-previous[0];y+=cur[1]-previous[1];view()}
   previous=cur
  }
  el.onpointercancel=el.onpointerup=e=>{pts.delete(e.pointerId);previous=[...pts.values()][0];block=moved}
  el.onpointerleave=e=>{if($('#atip'))$('#atip').hidden=true;if(!el.hasPointerCapture(e.pointerId))pts.delete(e.pointerId)}
  el.addEventListener('click',e=>{if(block&&e.detail){e.stopPropagation();block=false}},true)
  fit=reset
  return (xx,yy,ss)=>{zoom*=ss/s;x=xx;y=yy;s=ss;view()}
 }
 const schoolPhotos=[...barbaraSchool.slice(0,4),...[...yearbookPhotos].filter(a=>!barbaraSchool.includes(a)).reverse(),...barbaraSchool.slice(4)]
 let selection=album,previousSelection=null
 function gallery(mode='gallery',who=null){
  const index=mode==='index',books=mode==='yearbooks'
  const personal=mode==='album'
  selection=personal?photosOf(who):books?schoolPhotos:album
  $('#aseg').innerHTML=bar([['gallery','Gallery'],['yearbooks','Yearbooks'],['index','Index'],['films','Videos']],mode)
  $('#apaper').innerHTML=(personal?'<div class="albumTitle">'+btn('bio:'+who,face(who)+'<span>'+name(who)+'<small>'+photoCount(selection.length)+' · View profile</small></span>')+'</div>':'')+(personal&&!selection.length?'<p class="tagEmpty">No photos tagged yet.</p>':'')+'<div id="agallery" class="'+(index?'alist':books||personal?'ayearbooks':'')+'">'+selection.map(a=>btn('photo:'+a.key,'<img loading="lazy" src="'+(a.thumb||a.file)+'" alt=""><span>'+a.title+'<small>'+a.when+'</small></span>','title="'+a.title.replaceAll('"','&quot;')+'"')).join('')+'</div>'
  $('#apaper').scrollTop=0
 }
 function advancePhoto(step){
  const pos=selection.indexOf(album[artifact])
  light(selection[(pos+step+selection.length)%selection.length].key)
 }
 function showPhoto(i,b){
  previousSelection=selection
  if(b.closest('#adraw')&&focus!==null){
   const full=photosOf(focus)
   selection=focus===2&&johnRecords211.includes(album[i])?johnRecords211.filter(a=>a.id===2||a.also.includes(2)):elaineRoadshow176.includes(album[i])?elaineRoadshow176:jrService175.scans.includes(album[i])?jrService175.scans:johnWar174.includes(album[i])?johnWar174:b.closest('.riverstoneTeams')?otters89.filter(a=>a.id===focus&&a.contextOnly):(b.closest('.tagRelated')||album[i].contextOnly)?relatedPhotos(focus).filter(a=>!otters89.includes(a)&&!johnWar174.includes(a)&&!jrService175.scans.includes(a)&&!elaineRoadshow176.includes(a)):$('#adraw [data-a="tagList:family"][aria-pressed="true"]')?familyShots(full):full
   if(!selection.includes(album[i]))selection=[album[i]]
  }
  light(i)
 }
 function namesInPhoto(a){
  if(a.namedInRecord)return '<h3>Named in this record</h3>'+a.namedInRecord.map(i=>pill(i)).join('')
  const ids=photoPeople(a)
  if(!ids.length)return '<h3>Related profile</h3>'+pill(a.id)
  return '<h3>In this photo</h3>'+ids.map(i=>btn('tagged:'+i,face(i)+'<span>'+name(i)+'<small>'+photoCount(taggedPhotos(i).length)+'</small></span>','class="arow"')).join('')
 }
 function light(i){
  if(artifact===null)returnPan=[zoomBy,reset,zoom,fit]
  if(!selection.includes(album[i]))selection=album
  artifact=i
  const a=album[artifact],src=library[a.source]
  $('#astage').inert=true;$('#adraw').inert=true;$('#alight').hidden=false
  $('#alight').innerHTML='<div class="aline"><span>'+String(selection.indexOf(a)+1).padStart(3,'0')+'　/　'+selection.length+'</span>'+(a.pdf?'<a href="'+a.pdf+'" target="_blank" rel="noreferrer">Open PDF ↗</a>':'')+'<a href="'+a.file+'" target="_blank" rel="noreferrer">Full size ↗</a>'+btn('unlight',icon('close'),'aria-label="Close artifact"')+'</div><div id="aviewer"><img alt="" draggable="false" src="'+a.file+'"></div><div class="acaption">'+btn('prev','‹','aria-label="Previous artifact"')+'<h2>'+a.title+'<small>'+a.when+'</small></h2>'+btn('next','›','aria-label="Next artifact"')+'<div class="apill">'+glyph('minus','Zoom out')+btn('reset','100%','id="apicpercent"')+glyph('plus','Zoom in')+'</div></div><div class="ainfo"><p>'+a.caption+'</p>'+namesInPhoto(a)+(src?.[1]?'<a rel="noreferrer" target="_blank" href="'+src[1]+'">'+src[0]+' ↗</a>':a.credit||'')+'</div>'
  if(selection.length<2)$('#alight').querySelectorAll('.acaption>button').forEach(b=>b.hidden=true)
  const v=$('#aviewer')
  v.firstChild.alt=a.title
  pan(v,()=>[0,0,1],(x,y,s)=>v.firstChild.style.transform='translate('+x+'px,'+y+'px) scale('+s+')')
 }
 function unlight(){
  if(previousSelection){selection=previousSelection;previousSelection=null}
  $('#astage').inert=false;$('#adraw').inert=false;artifact=null;$('#alight').hidden=true;$('#alight').innerHTML=''
  if(returnPan){[zoomBy,reset,zoom,fit]=returnPan;returnPan=null}
 }
 function timeline(all){
  const stories=entries.filter(e=>cleanDate(e.date)<9999&&!issues.includes(e))
  const used=new Set()
  if(all)for(const p of people)for(const type of ['b','d'])if(cleanDate(p[type])<9999)stories.push({ids:[p.i],date:p[type],title:(type==='b'?'Birth of ':'Death of ')+p.name,body:p[type+'p']||''})
  $('#aseg').innerHTML=bar([['stories','Stories'],['events','All events']],all?'events':'stories')
  $('#apaper').innerHTML='<div id="ayears">'+stories.sort((a,b)=>cleanDate(a.date)-cleanDate(b.date)).map(e=>{
   const choices=album.filter(a=>e.ids.includes(a.id))
   const a=choices.find(a=>!used.has(a.key)&&e.refs?.includes(a.source))||choices.find(a=>!used.has(a.key))||(all&&choices[0])
   if(!all&&!a)return ''
   if(a)used.add(a.key)
   return '<article><time>'+year(e.date)+'</time><div>'+(a?film(a)+'<small class="acap">'+a.title+(a.when?' · '+a.when:'')+'</small>':face(e.ids[0]))+'</div><div><h2>'+e.title+'</h2><p>'+e.body+'</p>'+e.ids.slice(0,4).map(i=>act(i,tiny(i),'class="achip"')).join('')+(e.ids.length>4?act(e.ids[0],'+'+(e.ids.length-4),'class="achip"'):'')+'</div></article>'
  }).join('')+'</div>'
  $('#apaper').scrollTop=0
 }
 const coords={
  'Far Rockaway':[-73.75,40.6],Manhattan:[-73.97,40.76],Nassau:[-77.35,25.05],Marion:[-74.08,40.74],Wickapogue:[-72.37,40.89],Bronx:[-73.86,40.85],Ireland:[-8,53.25],'New York':[-75,43],'Westhampton Beach':[-72.65,40.81],Cork:[-8.48,51.9],England:[-1,52],Highland:[-74.84,41.52],Ballylongford:[-9.47,52.54],Yulan:[-74.93,41.52],'County Limerick':[-8.68,52.53],Norwalk:[-73.41,41.12],Tipperary:[-8.15,52.47],Drumlish:[-7.76,53.82],'Breanrisk townland':[-7.76,53.8],Albany:[-73.75,42.65],'County Wexford':[-6.53,52.44],Brooklyn:[-73.96,40.66],Londonderry:[-7.31,55],Stamford:[-73.54,41.05],'Contra Costa':[-121.95,37.93],Boston:[-71.06,42.36],Quincy:[-71,42.25],Milton:[-71.06,42.25],Pawtucket:[-71.38,41.88],'Newfoundland and Labrador':[-57.6,49],Woburn:[-71.15,42.48],Somerville:[-71.1,42.39],Albion:[-98,41.69],
  'North Salem':[-73.59,41.33],'Harwich Port':[-70.08,41.67],Holden:[-71.86,42.35],Worcester:[-71.8,42.26],Greenwich:[-73.62,41.03],Haarlem:[4.65,52.38],Portland:[-122.67,45.52],'San Francisco':[-122.43,37.77],Adelaida:[-120.86,35.65],'Dobbs Ferry':[-73.87,41.01]
 }
 function map(){
  const records=[]
  function push(place,i,event){if(coords[place])records.push({place,i,event})}
  for(const p of people)for(const k of ['b','d'])if(p[k+'p'])push(p[k+'p'].split(',')[0],p.i,(k==='b'?'Birth':'Death')+' · '+year(p[k]))
  for(const [place,i,text] of [['North Salem',48,'Stony Creek Horse Farm · 2014'],['Harwich Port',48,'Renovation project · 2012'],['Worcester',burke.maggie,'Elementary school teacher'],['Holden',burke.greg,'Childhood'],['Dobbs Ferry',burke.mary,'The Masters School'],['Greenwich',39,'Town championship · 2017'],['Greenwich',40,'Town championship · 2017'],['Haarlem',land.rick,'European Championship · 1977'],['Portland',land.mike,'Caffe Mingo'],['San Francisco',land.mike,'St. Ignatius · 1963'],['Adelaida',land.alex,'General store']])push(place,i,text)
  const el=$('#aboard')
  el.innerHTML='<div id="aworld"><svg viewBox="0 0 36000 17000"><path d="'+earth36+'"/></svg></div><div id="apins"></div><small class="acredit">Natural Earth · Approximate places</small>'
  const landmass=$('#aworld')
  pan(el,()=>{const s=Math.min(el.clientWidth/270,el.clientHeight/125);return [el.clientWidth/2+37*s,el.clientHeight/2+28*s,s]},(x,y,s)=>{
   landmass.style.transform='translate('+(x-180*s)+'px,'+(y-85*s)+'px) scale('+s+')'
   places=[]
   for(const e of records){
    const [lon,lat]=coords[e.place],X=x+lon*s,Y=y-lat*s
    if(X< -30||Y< -30||X>el.clientWidth+30||Y>el.clientHeight+30)continue
    let group=places.find(g=>Math.hypot(g.X-X,g.Y-Y)<52)
    if(!group){group={X,Y,list:[]};places.push(group)}
    group.list.push(e)
   }
   $('#apins').innerHTML=places.map(({X,Y,list},j)=>btn('places:'+j,list.length+'<small>'+(new Set(list.map(r=>r.place)).size>1?new Set(list.map(r=>r.place)).size+' places':list[0].place.replace('Newfoundland and Labrador','NL'))+'</small>','style="left:'+X+'px;top:'+Y+'px"')).join('')
  })
 }
 function locationPanel(j){
  const rows=places[j].list,labels=new Set(rows.map(e=>e.place))
  focus=null
  panel('<h2>'+(labels.size===1?rows[0].place:labels.size+' nearby places')+'</h2><p>'+new Set(rows.map(e=>e.i)).size+' people · '+rows.length+' events</p><input type="search" id="aplace" placeholder="Filter by name, year or event" aria-label="Filter events"><div id="aplaces"></div>')
  const q=$('#aplace')
  q.oninput=()=>$('#aplaces').innerHTML=rows.filter(r=>normalize(name(r.i)+' '+r.event+' '+r.place).includes(normalize(q.value))).sort((a,b)=>a.place.localeCompare(b.place)).map(r=>pill(r.i,r.place+' · '+r.event)).join('')||none
  q.oninput()
 }
 function summary(){
  const chapters=[
   [24,'The Murray family'],[15,'The McDonnell household'],[0,'John and Barbara'],[50,'The Ryan family'],[51,'The McGuires'],[48,'Lisa and Stony Creek'],[burke.maggie,'Summers on Webster Lake'],[47,'The Landuccis'],[land.mike,'From San Francisco to Portland'],[land.alex,'The store in Adelaida'],[land.rick,'A championship in Haarlem'],[brownFamily.darby??377,'The Brown and Fox families']]
  $('#apaper').innerHTML='<div id="areader"><small>FAMILY HISTORY</small><h1>Our family stories</h1><p>'+people.length+' people · '+surnames.length+' surnames</p>'+chapters.map(([i,t],j)=>{
   const a=portraits[i]||photosOf(i)[0]
   return '<section id="chapter'+j+'"><small>Chapter '+(j+1)+'</small><h2>'+t+'</h2>'+act(i,name(i),'class="alink"')+(a?'<figure>'+film(a)+'<figcaption>'+a.caption+'</figcaption></figure>':'')+factsFor(i).filter(e=>!issues.includes(e)).slice(0,6).map(e=>'<p>'+e.body+'</p>').join('')+'</section>'
  }).join('')+'</div>'
  $('#aseg').innerHTML=btn('menu:toc','Chapters ﹀')+menu('toc',chapters.map(([,t],j)=>btn('chapter:'+j,t)).join(''))
 }
 // A single continuous pedigree. The small map uses the very same coordinates
 // as the cards so that clicking a distant branch is a direct jump.
 let wideSelect,wideFit,wideMove
 let familyMode=false
 const focusOn=i=>go('family-'+i)
 function drawFamily(id){
  const el=$('#aboard'),{nodes,lines,pairs,W,H,step,pitch}=closeFamilyLayout(id)
  const left=Math.min(...nodes.map(n=>n.x))-W/2-12,right=Math.max(...nodes.map(n=>n.x))+W/2+12
  const top=Math.min(...nodes.map(n=>n.y))-H/2-8,bottom=Math.max(...nodes.map(n=>n.y))+H/2+8
  const width=right-left,height=bottom-top
  const wires=lines.map(l=>'<path class="bwedge '+l.kind+'" d="M'+l.x+' '+l.y+'L'+l.u+' '+l.v+'"/>').join('')
  const mates=pairs.map(p=>'<span class="brel" style="left:'+(p.x-left-12)+'px;top:'+(-top)+'px">'+(p.role==='Spouse'?'♡':p.role==='Probable spouse'?'?':'')+'</span>').join('')
  const cards=nodes.map(({i,x,y,role})=>{
   const label=name(i),selected=i===id
   return btn((selected?'bio:':'node:')+i,face(i)+'<strong>'+label+'</strong><small>'+subtitle(i)+'</small><span class="krole">'+(selected?icon('book'):'')+role+'</span>',
    'class="bcard '+(selected?'bchosen':role==='Parent'||role==='Child'?'bnear':'')+'" id="bcard'+i+'" aria-label="'+label.replaceAll('"','&quot;')+'" aria-description="'+(selected?'View profile':role+' · Center family here')+'" style="left:'+(x-left-W/2)+'px;top:'+(y-top-H/2)+'px"')
  }).join('')
  el.innerHTML='<div id="bplane" class="kplane" style="width:'+width+'px;height:'+height+'px"><svg id="bwires" aria-hidden="true" viewBox="'+[left,top,width,height].join(' ')+'">'+wires+'</svg>'+mates+cards+'</div>'
  const plane=$('#bplane')
  el.tabIndex=0
  el.setAttribute('aria-label','Family of '+name(id)+'. Choose a relative to center the tree. Select the center card for a profile.')
  $('#aseg').innerHTML='<strong aria-live="polite">'+name(id)+'</strong>'+btn('bio:'+id,icon('book')+' Profile')+btn('relations:'+id,icon('people')+' Family · '+(nodes.length-1))
  for(const a of plane.querySelectorAll('.bcard strong'))if(a.offsetHeight>39)a.parentElement.classList.add('blong')
  const hint=document.createElement('div')
  hint.className='kpeek'
  hint.textContent='Drag to see more relatives'
  el.append(hint)
  const fitButton=$('[data-a="widefit"]')
  fitButton.title='Fit family';fitButton.setAttribute('aria-label','Fit family')
  let wx,wy,scale
  const frame=s=>[el.clientWidth/2+left*s,el.clientHeight/2+top*s,s]
  const fitScale=()=>Math.min(el.clientWidth/(2*Math.max(-left,right)),el.clientHeight/(2*Math.max(-top,bottom)),1.12)
  const ready=()=>Math.min(1.08,Math.max(.63,Math.min(el.clientWidth/558,el.clientHeight/(2*pitch+H+14))),Math.max(.76,fitScale()))
  const bound=(x,y,s)=>{
   const a=el.clientWidth/2,b=el.clientHeight/2
   return [Math.min(a,Math.max(a-width*s,x)),Math.min(b,Math.max(b-height*s,y))]
  }
  const set=pan(el,()=>frame(ready()),(x,y,s)=>{
   wx=x;wy=y;scale=s
   hint.hidden=el.clientHeight<480||x+12*s>=-1&&x+(width-12)*s<=el.clientWidth+1||y+(height-8)*s>el.clientHeight-34
   plane.style.transform='translate('+x+'px,'+y+'px) scale('+s+')'
  },{bound,minScale:()=>Math.min(fitScale(),.4)})
  wideFit=()=>set(...frame(fitScale()))
  wideMove=(dx,dy)=>set(wx+dx,wy+dy,scale)
  el.onfocusin=e=>{
   const c=e.target.closest('.bcard:focus-visible')
   if(!c)return
   const a=c.getBoundingClientRect(),b=el.getBoundingClientRect()
   if(a.left<b.left||a.right>b.right||a.top<b.top||a.bottom>b.bottom)wideMove((b.left+b.right-a.left-a.right)/2,(b.top+b.bottom-a.top-a.bottom)/2)
  }
 }
 function bigTree(id){
  const el=$("#aboard")
  const ink=i=>({"O'Grady":2,Landucci:1,Ryan:2,McGuire:2,'Brown & Fox':3,Burke:4,Murray:5,Ford:5,Sheridan:5,McDonnell:1})[people[i].branch]||0
  const names=['Hennessy','McDonnell','Ryan','McGuire','Murray','Sullivan','Landucci','Dubost','Brown','Fox','Burke','Mahoney','Ford','Pearce','Hull','Murnane','Sheridan','McMahon','Gignoux','Larson',"O'Grady",'Clancy','Francis Xavier Hennessy','Maroney & Hennessey (Queens)']
  const jumps=[0,16,50,51,24,74,47,454,49,377,48,burke.maggie,323,195,241,129,336,431,182,149,492,494,488,489]
  const jumpList=names.map((title,i)=>[title,jumps[i]]).sort((a,b)=>a[0].localeCompare(b[0]))
  $('#bcommand').innerHTML=menu('branches',btn('pick','Find anyone…')+jumpList.map(([t,i])=>btn('jump:'+i,t)).join(''))+btn('menu:branches',icon('tree')+' Branches ⌄')
  if(familyMode)return drawFamily(id)
  const {point,links,pairs,unknown,W,H,pitch,left,right,height,rows}=panoramaLayout()
  const width=right-left, X=i=>point[i].x-left,Y=i=>point[i].y
  const edge=(d,ids,extra='')=>'<path data-members=" '+ids.join(' ')+' " class="bwedge '+extra+'" d="'+d+'"/>'
  let wires=''
  for(const l of links){
   const x=l.x-left,y=l.row*pitch+H,t=(l.row+1)*pitch,m=l.y
   const start=l.dash&&l.ids.every(i=>Y(i)<l.row*pitch)?y-42:l.ids.length===2?y-H/2+12:y
   const end=l.dash&&l.kids.every(i=>Y(i)>t)?t+42:t
   let d='M'+x+' '+start+'V'+m+'M'+(l.low-left)+' '+m+'H'+(l.high-left)
   for(const o of l.ends)d+='M'+(o-left)+' '+m+'V'+end
   wires+=edge(d,[...l.ids,...l.kids],l.dash?'gap37':'')
  }
  const cross=[[16,297,15,'Sibling'],[heaton90.joan,heaton90.michael,12,'Sibling'],[heaton90.joan,heaton90.anthony,20,'Sibling'],[48,440,15,'Cousin'],[48,443,26,'Likely cousin']]
  for(const [a,b,delta,role] of cross){
   const x=X(a)+W*.29,u=X(b)-W*.29,y=Y(a)
   wires+=edge('M'+x+' '+y+'v-'+delta+'H'+u+'V'+y,[a,b],'gap37')
  }
  const relation=pairs.map(({a,b,role})=>'<span class="brel" data-tip="'+role+'" style="left:'+(X(a)+W/2)+'px;top:'+(Y(a)+H/2)+'px">'+(role==='Spouse'?'♡':role==='Probable spouse'?'?':role==='Former spouse'||role==='Earlier marriage'?'∕':role==='Listed together'||role==='Paired in memorial'?'⋯':'')+'</span>').join('')
  const gaps=unknown.map(g=>'<div class="bmissing" style="left:'+(g.x-left-W/2)+'px;top:'+(g.y+42)+'px">Parent unknown</div>').join('')
  const cards=people.map(p=>{
   const i=p.i
   const label=name(i)
   return btn('node:'+i,face(i)+'<strong>'+label+'</strong><small>'+(subtitle(i)||'')+'</small>','class="bcard tint'+ink(i)+'" id="bcard'+i+'" aria-label="'+label.replaceAll('"','&quot;')+'" data-tip="'+label.replaceAll('"','&quot;')+'" style="left:'+(X(i)-W/2)+'px;top:'+Y(i)+'px"')
  }).join('')
  el.innerHTML='<div id="bplane" style="width:'+width+'px;height:'+height+'px"><svg id="bwires" aria-hidden="true" viewBox="0 0 '+width+' '+height+'">'+wires+'</svg>'+relation+gaps+cards+'</div>'
  el.tabIndex=0
  el.setAttribute('aria-label','Full family tree. Use arrow keys to pan, plus and minus to zoom, or search to find a person.')
  const plane=$('#bplane')
  const overview=document.createElement('div')
  overview.id='bwide';overview.hidden=true
  const guide=[['Dubost',454],['Landucci',47],['Ryan',50],['Hennessy',0],["O'Grady",492],['Brown',373],['Connelly',599],['McDevitt',602],['Fox',381],['Heaton',388],['Burke',443],['Sullivan',74],['McDonnell',81],['Ford',323],['Pearce',195],['Hull',241],['Cooley',352],['Murnane',129],['Murray',286]]
  overview.innerHTML='<h2>' + rows.length + ' generations</h2><p>Select a person or family name to zoom in.</p><div>'+guide.map(([label,i])=>btn('jump:'+i,label)).join('')+'</div>'
  el.append(overview)
  for(const el of plane.querySelectorAll('.bcard strong'))if(el.offsetHeight>40)el.parentElement.classList.add('blong')

  $('#aseg').innerHTML='<div class="bname"><strong>Full tree</strong><small>'+people.length+' people · ' + rows.length + ' generations</small></div><div id="bmap" role="slider" tabindex="0" aria-label="Pan across all branches" aria-valuemin="0" aria-valuemax="100"><svg preserveAspectRatio="none" viewBox="0 0 '+width+' '+height+'">'+people.map(p=>'<rect x="'+(X(p.i)-W/2)+'" y="'+Y(p.i)+'" width="'+W+'" height="'+H+'" rx="25"/>').join('')+'</svg><i></i></div>'
  const map=$('#bmap'),box=map.querySelector('i')
  let selected=id,worldX=0,worldY=0,scale=1
  function highlight(i){
   selected=i
   const ids=new Set([i,...connections[i].keys(),...sibsOf(i)])
   for(const c of plane.querySelectorAll('.bnear,.bchosen,.btrace'))c.classList.remove('bnear','bchosen','btrace')
   for(const k of ids)$('#bcard'+k).classList.add(k===i?'bchosen':'bnear')
   for(const c of plane.querySelectorAll('[data-members~="'+i+'"]'))c.classList.add('btrace')
  }
  const readable=()=>Math.min(1.08,Math.max(.70,Math.min(el.clientHeight/638,el.clientWidth/1630)))
  const frame=(i,s,opening=false)=>{
   const w=el.clientWidth,h=el.clientHeight
   const cy=opening&&i===0?Y(0)+H/2+pitch:Y(i)+H/2
   return [w/2-(X(i)+(opening&&i===0?92:0))*s,h/2-cy*s,s]
  }
  const update=(x,y,s)=>{
   worldX=x;worldY=y;scale=s
   const wide=s<=minScale()*1.02
   overview.hidden=!wide
   if(wide){
    const stretch=Math.min(.31,el.clientHeight*.49/height)
    plane.style.transform='translate('+x+'px,'+((el.clientHeight-height*stretch)/2)+'px) scale('+s+','+stretch+')'
   }else plane.style.transform='translate('+x+'px,'+y+'px) scale('+s+')'
   plane.classList.toggle('bcompressed',wide)
   plane.classList.toggle('bdistant',s<.32)
   const a=Math.max(0,-x/s/width),b=Math.min(1,(el.clientWidth-x)/s/width)
   box.style.left=100*a+'%';box.style.width=Math.max(.8,(b-a)*100)+'%'
   box.style.top=Math.max(0,-y/s/height)*100+'%'
   box.style.bottom=Math.max(0,(s*height+y-el.clientHeight)/s/height)*100+'%'
   map.setAttribute('aria-valuenow',Math.round((a+b)*50))
  }
  const minScale=()=>Math.min((el.clientWidth-30)/width,(el.clientHeight-30)/height)
  const bound=(x,y,s)=>{
   const w=el.clientWidth,h=el.clientHeight
   if(s<=minScale()*1.02)return [(w-width*s)/2,(h-height*s)/2]
   return [Math.min(w/2,Math.max(w/2-width*s,x)),Math.min(h/2,Math.max(h/2-height*s,y))]
  }
  const set=pan(el,()=>frame(selected,readable(),!location.hash||location.hash==='#big'),update,{bound,minScale})
  highlight(id)
  wideSelect=(i,keep=false)=>{
   highlight(i)
   if(!keep)set(...frame(i,Math.max(readable(),Math.min(scale,1.15))))
  }
  wideFit=()=>{const s=minScale();set((el.clientWidth-width*s)/2,(el.clientHeight-height*s)/2,s)}
  wideMove=(dx,dy)=>set(worldX+dx,worldY+dy,scale)
  function seek(e){
   const rect=map.getBoundingClientRect()
   const pos=Math.min(1,Math.max(0,(e.clientX-rect.left)/rect.width))
   const s=scale<.32?readable():scale
   set(el.clientWidth/2-width*s*pos,el.clientHeight/2-(pitch*3.85+H/2)*s,s)
  }
  map.onpointerdown=e=>{map.setPointerCapture(e.pointerId);seek(e)}
  map.onpointermove=e=>{if(map.hasPointerCapture(e.pointerId))seek(e)}
  map.onkeydown=e=>{if(e.key==='Home'||e.key==='End'){e.preventDefault();set(el.clientWidth/2-(e.key==='End'?width:0)*scale,worldY,scale)}}
  el.ondblclick=e=>{if(!e.target.closest('button')){const r=el.getBoundingClientRect();zoomBy(2.5,e.clientX-r.left,e.clientY-r.top)}}
  el.onfocusin=e=>{if(e.target.classList.contains('bcard')&&e.target.matches(':focus-visible'))wideSelect(Number(e.target.dataset.a.split(':')[1]))}
 }
 const route=r=>{
  const hit=r.match(/^(family|big|fan|kinfan|view|tagged|artifacts|album|yearbooks|events|places|summary)(?:-(\d+))?$/)
  if(r&&!hit)return false
  familyMode=hit?.[1]==='family'||hit?.[1]==='tagged'
  if(r==='big')center=0
  else if(hit?.[2]&&people[hit[2]])center=+hit[2]
  else if(!r){center=45;depth=20}
  if(!r)whole=true;else if(hit[1]==='fan'||hit[1]==='view')whole=false
  if(hit?.[1]==='kinfan'||hit?.[1]==='view'&&!people[center].parents.length)whole=true
  screen=({family:'big',tagged:'big',big:'big',events:'timeline',artifacts:'artifacts',yearbooks:'artifacts',album:'artifacts',places:'places',summary:'summary'})[hit?.[1]]||'tree'
  page='atlas';selection=album;previousSelection=null;artifact=null;focus=null;fit=null;modal.close();window.scrollTo(0,0)
  document.body.classList.add('exploring36');main.className='atlas36 '+screen+'36'+(familyMode?' family41':'')
  const zoomable=['tree','places','big'].includes(screen)
  main.innerHTML='<div id="astage">'+(zoomable?'<div id="aboard"></div>':'<div id="apaper"></div>')+
   '<div id="aleft" class="apill">'+btn('menu:tools','Family Tree <small>⌄</small>')+
   menu('tools',btn('family:'+center,'Immediate family')+btn('big','Full tree · '+people.length)+btn('pick','Choose a new center')+btn('all','All relatives · '+people.length)+(people[center].parents.length?btn('anc','Ancestor fan'):'')+btn('house','Household tree')+btn('classicPage:home','Family homepage')+btn('classicPage:people','People & surnames')+btn('classicPage:cousins','Cousins')+btn('classicPage:library','Family library')+btn('classicPage:research','Research')+btn('classicPage:photos','Photo collections')+'<a href="Our-Family-Tree.pdf" download>Download tree PDF</a>')+
   '</div><div id="aseg" class="apill"></div><div id="aright">'+btn('search',icon('search')+'<span>Search</span><small>⌘ K</small>','aria-label="'+(screen==='big'?'Find in full tree':'Search people and artifacts')+'" class="apill"')+btn('add',icon('plus'),'class="apill" aria-label="Add a family note" title="Add a family note"')+'</div>'+
   '<div id="adock" class="apill" role="navigation" aria-label="Family archive">'+bar([['view:0','Fan'],['big','Full tree'],...modes.slice(1).map((label,j)=>['view:'+(j+1),label])],familyMode?'family':screen==='big'?'big':'view:'+modes.indexOf(screen[0].toUpperCase()+screen.slice(1)))+'</div>'+
   '<div id="actrl">'+(screen==='big'?'<div class="apill" id="bcommand"></div>':screen==='tree'?'<div class="apill" id="adepth"></div><div class="apill" id="aview"></div>':'')+
   (zoomable?'<div class="apill">'+glyph('minus','Zoom out')+btn('reset','100%','id="apercent" title="Reset view"')+glyph('plus','Zoom in')+'</div><div class="apill">'+(screen==='big'?btn('widefit',icon('fit'),'aria-label="Fit all people" title="Fit all people"'):glyph('reset','Fit to screen'))+'</div>':screen==='summary'?'<a class="apill" href="Our-Family-Tree.pdf" download>Download tree ↓</a>':'')+
   '</div></div><aside id="adraw" aria-label="Details" hidden></aside><div id="atip" hidden></div><div id="alight" hidden></div>'
  if(screen==='big')bigTree(center)
  if(screen==='tree')fan()
  if(screen==='artifacts')gallery(hit[1]==='album'&&people[hit[2]]?'album':hit[1]==='yearbooks'?'yearbooks':'gallery',center)
  if(screen==='timeline')timeline(false)
  if(screen==='places')map()
  if(screen==='summary')summary()
  if(hit?.[1]==='view')person(center)
  if(hit?.[1]==='tagged')person(center,'Photos')
  window.onresize=()=>{if(fit)fit()}
  return true
 }
 document.addEventListener('click',e=>{
  if(page!=='atlas'||!main.contains(e.target))return
  const b=e.target.closest('[data-a]')
  if(!b){hideMenus();return}
  const [k,v]=b.dataset.a.split(':'),n=Number(v)
  if(k==='menu'){let target=$('#'+v),open=target.hidden;hideMenus();target.hidden=!open;return}
  hideMenus();$('#atip').hidden=true
  switch(k){
   case 'view':go([chartLink(),'artifacts','events','places','summary'][n]);break
   case 'big':depth=20;go('big-'+center);break
   case 'bio':person(n);break
   case 'relations':person(n,'Family');break
   case 'family':focusOn(n);break
   case 'widefit':wideFit();break
   case 'jump':case 'node':focusOn(n);break
   case 'person':
    if(artifact!=null){unlight();person(n)}
    else if(screen==='big'||b.closest('#ahits,.aslice,#acenter,#adraw .arow'))focusOn(n)
    else person(n)
    break
   case 'search':if(screen==='big')pickBig();else find();break
   case 'pick':if(screen==='big'){pickBig();break}pickTreePerson('Center the fan on…',i=>{modal.close();depth=20;go((whole||!people[i].parents.length?'kinfan-':'fan-')+i)});break
   case 'tab':person(focus,v);break
   case 'add':pickTreePerson('Add a note about…',i=>{modal.close();person(i,'Notes')});break
   case 'save':try{const next={...notes,['memory-'+focus]:{note:$('#anote').value.trim()}};localStorage.setItem('lineage-review-v1',JSON.stringify(next));notes=next;$('#asaved').textContent='Saved in this browser'}catch{$('#asaved').textContent='This browser could not save your note.'}break
   case 'close':close();break
   case 'share':shareLink(b,($('#adraw [data-a="tab:Photos"][aria-pressed="true"]')?'#tagged-':'#view-')+n);break
   case 'route':chooseConnection(n);break
   case 'classic':go('person-'+n);break
   case 'classicPage':go(v);break
   case 'house':focusTree(center);break
   case 'path':$('#apathRows').hidden=!$('#apathRows').hidden;break
   case 'center':focusOn(n);break
   case 'anc':depth=20;go('fan-'+center);break
   case 'all':depth=20;go('kinfan-'+center);break
   case 'depth':depth=n;route(chartLink());break
   case 'minus':zoomBy(1/1.42);break
   case 'plus':zoomBy(1.42);break
   case 'reset':reset();break
   case 'photo':showPhoto(n,b);break
   case 'tagList':person(focus,'Photos',v==='family');break
   case 'tagged':unlight();person(n,'Photos');break
   case 'next':advancePhoto(1);break
   case 'prev':advancePhoto(-1);break
   case 'unlight':unlight();break
   case 'places':locationPanel(n);break
   case 'album':go('album-'+n);break
   case 'yearbooks':go('yearbooks');break
   case 'index':case 'gallery':
    if(location.hash==='#yearbooks'||location.hash.startsWith('#album-'))history.replaceState(null,'','#artifacts')
    gallery(k);break
   case 'films':if(location.hash==='#yearbooks'||location.hash.startsWith('#album-'))history.replaceState(null,'','#artifacts');selection=album;$('#apaper').innerHTML='<div id="afilms">'+watch35(null)+'</div>';$('#afilms details').open=true;$('#apaper').scrollTop=0;$('#aseg').querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',x===b));break
   case 'events':case 'stories':timeline(k==='events');break
   case 'chapter':$('#chapter'+v).scrollIntoView({behavior:'smooth'});break
  }
 })
 document.addEventListener('keydown',e=>{
  if(page!=='atlas'||modal.open)return
  if(e.key==='Escape'){if(artifact!=null)unlight();else if(main.querySelector('.apop:not([hidden])'))hideMenus();else close()}
  if(artifact!=null){if(e.key==='ArrowRight')advancePhoto(1);if(e.key==='ArrowLeft')advancePhoto(-1);return}
  if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==='k'){e.preventDefault();if(screen==='big')pickBig();else find();return}
  if(screen==='big'&&!e.target.closest('input,textarea,aside')&&!e.metaKey&&!e.ctrlKey){
   const move={ArrowLeft:[185,0],ArrowRight:[-185,0],ArrowUp:[0,145],ArrowDown:[0,-145]}[e.key]
   if(move){e.preventDefault();wideMove(...move)}
   if(['=','+','-'].includes(e.key)){e.preventDefault();zoomBy(e.key==='-'?.76:1.32)}
   if(e.key==='0')reset()
  }
  if(e.target.matches('.aslice')&&['Enter',' '].includes(e.key)){e.preventDefault();focusOn(+e.target.dataset.a.split(':')[1])}
 })
 return route
})()
launch()
