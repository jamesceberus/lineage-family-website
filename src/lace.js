// The page numbers refer to the 2015 Open Road Kindle edition.
const laceURL='https://read.amazon.com/?asin=B017APD5P4'
const laceStories=[]
function laceHistory(){
 const c=clan
 for(const p of ['9–10','16, 21','21–22','37','97–98','98','232–234','287','302–303','302–304']){
  library['rl'+p]=['Stephen Birmingham · Real Lace, '+(/^[0-9]+$/.test(p)?'p. ':'pp. ')+p,laceURL]
 }
 Object.assign(library,{
  ski11:['New York State Legislature · Windham’s 50th anniversary','https://www.nysenate.gov/legislation/resolutions/2011/k25'],
  sher11:['Windham Journal · Thomas I. Sheridan Jr., 28 February 2008 (transcription)','https://www.tapatalk.com/groups/campyskakel/thomas-i-sheridan-jr-obituary-february-23-2008-t3954.html'],
  signing11:['National Archives · Eisenhower Library, 72-1031-1 via Wikimedia Commons','https://commons.wikimedia.org/wiki/File:EisenhowerAtomicEnergyAct.jpg']
 })
 const record=(ids,date,title,body,...sources)=>{
  add(ids,date,title,body,...sources)
  const story=entries[entries.length-1]
  story.lace=true
  laceStories.push(story)
 }
 record([15,rid(909),c.anne,c.henry],'13 Jul 1940','Barbara and Sean gather the petals','When Anne McDonnell married Henry Ford II in Southampton, two of her younger siblings had a job of their own. Stephen Birmingham describes Barbara and Sean picking up the rose petals scattered for the couple. Bert Morgan’s photograph shows petals falling around the newlyweds and Anna. The photograph’s caption identifies the adults only.','rl97–98','petals9','south9')
 record([c.anne,c.mj,c.henry],'13 Jul 1940','A waltz and a wedding bouquet','In the picture from Golden Clan, Anne dances with her husband’s grandfather, Henry Ford. Birmingham says the musicians played Tales from the Vienna Woods by Johann Strauss and that Anne’s cousin Mary Jane Cuddihy caught the bouquet.','rl98','bookplates')
 record([15,c.t6,c.sher,c.t3],'','Barbara and the Windham Mountain Club','Jane Murray Sheridan and Barbara McDonnell Hennessy were first cousins. Jane’s father Tom and Barbara’s mother Anna were siblings. Birmingham lists Barbara among the founding members of Windham Mountain Club, along with Jane’s brother, the Jesuit priest D. Bradley Murray. The New York legislature’s history names Tom and Bob Sheridan in the ski area’s early years.','rl232–234','ski11')
 record([c.t6,c.sher,...sheridanKeys.map(k=>c[k])],'','The Sheridan family','Birmingham identifies Jane Murray as Thomas Sheridan’s wife. A transcription of Thomas’s 2008 obituary names six children, Thomas, Jane Morales, Marie O’Connor, Sheila Sheridan, Dina Grant and Suzanne Giuffrida. The tree links them to Thomas. The notice does not identify their mother.','rl232–234','sher11')
 record([c.brady],'','An eightieth birthday at Windham','Birmingham describes a birthday gathering at the mountain for the woman the family called Auntie Marie Murray. The identification with Marie Brady, Tom’s wife, is tentative. He reports that more than a hundred of her grandchildren attended. The count comes from his telling of the celebration.','rl287')
 record([15,31,24,c.joe,c.tom],'','Two Hennessys in a Brooklyn court notice','The appendix reproduces a 1956 notice about trusts set up under Thomas E. Murray’s will. Barbara appears under her married name. A little farther down is John F. Hennessy III, born the previous November. The list offers a rare glimpse of mother and son in the same document when John was still a baby.','rl302–304','johnIII','barbara')
 record([15,rid(906),rid(911),rid(909),c.anne,c.charlotte],'24 Feb 1956','Fourteen names in the same record','The notice lists all fourteen McDonnell siblings, including Gerard and Margaret Mary. Those spellings help connect two names in the Golden Clan portrait captions, Gerald and Marjorie, to the likely family profiles. The hearing was set for April 30 in Kings County. The notice lists those summoned. Attendance remains unknown.','rl302–304','bookplates','margie9')
 record([16,23,15],'','From Dublin to Drumlish','Birmingham tells of James and Anna taking their children to Ireland in the 1940s. After staying at Dublin’s Gresham Hotel, they headed for Drumlish in County Longford. In the village the children stopped at a grocery for lemon squash while neighbors sang and danced.','rl9–10')
 record([17,16],'','Peter’s work in Manhattan','Birmingham associates Peter McDonnell with Drumlish and describes a Manhattan directory entry for a railroad and steamship agent. Both Birmingham and John Corry say he worked as a bondsman. The account strengthens the connection to Longford, but the tree’s Tipperary birthplace still needs a baptismal record.','rl16, 21','gc11',17)
 record([16],'1900','From Fordham to the trading floor','Birmingham places James Francis McDonnell in Fordham’s class of 1900. Within five years, he says, James and a partner had opened Byrne & McDonnell in a small booth on the floor of the New York Stock Exchange.','rl21–22',16)
 record([16,23,24,27],'','White with a touch of pink','At Our Lady of Victory in Brooklyn, Anna Murray wore white with accents of pink. Birmingham describes a church filled with flowers, followed by breakfast at the Murray house on St. Mark’s Avenue. He points to the Brooklyn Eagle’s society coverage of the wedding.','rl21–22')
 record([16,23],'?','Which day did Anna and James marry?','Real Lace gives May 24, 1916. The family profiles give May 25, and James’s profile has a license entry dated May 26. A marriage certificate, the parish register or the original Brooklyn Eagle report could distinguish the ceremony date from the paperwork.','rl21–22',16,23)
 record([24,23,c.tom],'','Five gold pieces on a birthday','Thomas E. Murray gave each child a small bag of five twenty-dollar gold pieces on birthdays. After the presentation, he took the coins back and put the money in the child’s bank account. Birmingham says he carried the custom on with his grandchildren.','rl37')
 record([c.tom],'30 Aug 1954','Anna’s brother at the White House','Thomas E. Murray Jr., the brother of Anna McDonnell and father of Jane Sheridan, served on the Atomic Energy Commission. He stands at the far right of the back row as President Eisenhower signs the Atomic Energy Act of 1954.','signing11','senate50')
}
function lacePage(){
 const pictures=lacePhotos.concat(readerPhotos.get(12))
 const block=(title,indices)=>`<section><h2>${title}</h2><div class="laceEntries">${indices.map(i=>historyCard(laceStories[i])).join('')}</div></section>`
 main.innerHTML=`<div class="wrap goldPage lacePage">
 <div class="keyTop"><button data-page="library">${icon('book')} Family library</button><button data-page="golden">Golden Clan</button></div>
 <div class="goldIntro">
 <div><div class="eyebrow">Stephen Birmingham · 1973</div><h1>Real Lace</h1>
 <p>At Anne’s wedding, Barbara and Sean gathered the rose petals. Years later, Barbara became a founding member of a ski club with her Murray cousins in the Catskills.</p>
 <div class="actions"><button class="primary" data-person="15">Barbara’s profile</button><a class="secondary" href="${laceURL}" rel="noreferrer" target="_blank">Read in Kindle</a></div></div>
 <figure><button data-photo="${lacePhotos[0].key}" aria-label="View the wedding departure"><img src="${lacePhotos[0].file}" alt="Anna and the newlyweds beside the car as petals fall"></button><figcaption>Anna, Henry and Anne · Southampton, July 1940<br>Bert Morgan Archive / Getty Images</figcaption></figure></div>
 <div class="lacePeople">${[15,rid(909),clan.anne,23,16,31,clan.tom,clan.t6,clan.sher].map(i=>`<button data-person="${i}">${people[i].name}</button>`).join('')}</div>
 <section><h2>Photographs from the stories</h2><p>The first three pictures come from the Bert Morgan Archive and the Eisenhower Library. The wedding dance appears in <i>Golden Clan</i>.</p><div class="bookGallery">${pictures.map(a=>`<button data-photo="${a.key}"><img src="${a.file}" alt=""><span>${a.title}</span><small>${a.when}</small></button>`).join('')}</div></section>
 ${block('Anne’s wedding in Southampton',[0,1])}
 ${block('The Windham connection',[2,4,3,13])}
 <div class="actions"><button class="secondary" data-locate="${clan.sher}">Find the Sheridans on the tree</button></div>
 ${block('The names in the appendix',[5,6])}
 <div class="actions"><button class="secondary" data-page="plates">Compare the McDonnell portraits</button></div>
 ${block('Between Longford and New York',[7,8,9,12,10,11])}
 <section class="laceSource"><img src="photos/lace/cover.jpg" alt="Real Lace cover detail"><div><h2>Reading the sources</h2><p>Page references follow the 2015 Open Road Kindle edition of Stephen Birmingham’s <i>Real Lace: America’s Irish Rich</i>. The links open the book. Use the page numbers beside each story to find the passage. The court notice is Birmingham’s reproduction. Family recollections and guest counts are attributed to the storyteller.</p><p>Detail of the Kindle cover, designed by Angela Goddard. The edition does not name the people in the cover photograph.</p></div></section></div>`
}
