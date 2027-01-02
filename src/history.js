// A citation keyed by profile number is a transcription from the tree, not a claim
// that the underlying document has been inspected. Other keys link to external works.
const library={
  georgetown49:['Georgetown University · Ye Domesday Booke, 1949, printed page 59 (scan 63)','https://repository.digital.georgetown.edu/handle/10822/559461'],
  barbara:['Raymond Funeral Home · Barbara McDonnell Hennessy, 2011','https://www.raymond.care/obituaries/barbara-m-mcdonnell-hennessy'],
  john:['Prabook · John Francis Hennessy, consulting engineer','https://prabook.com/web/john_francis.hennessy/463103'],
  syska36:['Syska Hennessy · Connections, Fall 2018, p. 36 · Father and son','https://web.archive.org/web/20240616104756id_/https://syska.com/wp-content/uploads/2019/01/Connections_Magazine_Issue_01_Web.pdf#page=36'],
  syska38:['Syska Hennessy · Connections, Fall 2018, p. 38 · John Hennessy II','https://web.archive.org/web/20240616104756id_/https://syska.com/wp-content/uploads/2019/01/Connections_Magazine_Issue_01_Web.pdf#page=38'],
  syska46:['John F. Hennessy Sr. · The Frick Collection, 1962 · Reprinted in Connections, pp. 46–49','https://web.archive.org/web/20240616104756id_/https://syska.com/wp-content/uploads/2019/01/Connections_Magazine_Issue_01_Web.pdf#page=46'],
  syska:['Syska Hennessy · Connections, 90th anniversary issue, “Who Were Syska and Hennessy?”','https://web.archive.org/web/20240616104756id_/https://syska.com/wp-content/uploads/2019/01/Connections_Magazine_Issue_01_Web.pdf#page=35'],
  battery:['Battery Park City Authority · Letter of August 16, 1977, p. 10','https://www.nyc.gov/assets/planning/download/pdf/about/cpc/770385.pdf#page=10'],
  mary:['Dodge-Thomas · Mary McDonnell Murnane, 2025','https://dodgethomas.com/tribute/details/2230'],
  morgan:['Daily Herald · Morgan Francis McDonnell, 2003','https://www.legacy.com/us/obituaries/dailyherald/name/morgan-mcdonnell-obituary?id=9565242'],
  anne:['Los Angeles Times · Anne Johnson, April 3, 1996','https://www.latimes.com/archives/la-xpm-1996-04-03-me-54433-story.html'],
  archive:['Center for Brooklyn History · Thomas E. Murray family papers, ARC.064','https://findingaids.library.nyu.edu/cbh/arc_064_murray/'],
  invent:['National Inventors Hall of Fame · Thomas E. Murray','https://www.invent.org/inductees/thomas-e-murray'],
  fuse:['US patent 920,613 · Electric safety-fuse, 1909','https://patents.google.com/patent/US920613A/en'],
  tm:['Prabook · Thomas Edward Murray, family and career','https://prabook.com/web/thomas.murray/1849013'],
  brooklyn:['Brownstoner · Thomas E. Murray, part 1','https://www.brownstoner.com/history/walkabout-thomas-e-murray-brooklyns-most-important-forgotten-inventor/'],
  legislature:['New York State Legislative Souvenir · Daniel Bradley, Fifth District','https://upload.wikimedia.org/wikipedia/commons/0/0a/New_York_State_legislative_souvenir_%28IA_cu31924072650975%29.pdf#page=16'],
  dan:['Wikipedia · Daniel Bradley, biographical lead','https://en.wikipedia.org/wiki/Daniel_Bradley_(politician)'],
  yulan:['Archdiocese of New York · A Sunday in June','https://www.archny.org/posts/a-sunday-in-june']
}
people.filter(p=>!p.book).forEach(p=>library[p.i]=['Ancestry · '+p.name+(p.b?' ('+p.b+')':''),p.url])
const entries=[]
function add(who,date,title,body,...refs){
 const ids=Array.isArray(who)?who:[who]
 const type=date==='?'?'Check needed':refs.some(r=>typeof r==='string')?'Published source':'Family tree'
 entries.push({ids,date:date==='?'?'':date,title,body,refs,type})
}
add(15,'','Growing up in a family of fourteen','Barbara grew up in Manhattan, the twelfth of fourteen children. She attended the Convent of the Sacred Heart and Manhattanville College. Her sister Mary, the eleventh child, also spent part of her childhood in Southampton.','barbara','mary')
Object.assign(library,{
 wedding164:['New York Daily News · October 25, 1953, p. 6, photograph by Hank Olen','https://www.newspapers.com/image/453779697/?terms=Hennessy'],
 engagement164:['The Detroit News · July 7, 1953, p. 26','https://www.newspapers.com/image/1409742565/?terms=Hennessy'],
 student164:['National Archives · John’s registration card, July 19, 1946','https://www.ancestry.com/search/collections/2238/records/194936397'],
 flight164:['New York passenger records · Pan American flight 115, June 10, 1960','https://www.ancestry.com/search/collections/1277/records/6993540'],
 globe164:['The Boston Globe · January 12, 1989, p. 43','https://www.newspapers.com/image/438620683/?terms=Hennessy']
})
add(0,'19 Jul 1946','Mail for Georgetown','The day after he turned eighteen, John registered for the draft. His card names a Washington, D.C., board and bears a later New York County stamp. He gave his birthplace as Far Rockaway, named his father as his contact and asked that his mail go to Georgetown University in Washington, D.C.','student164','jr68','georgetown49')
add([0,15],'7 Jul 1953','An engagement announced in New York','The Detroit News reported Barbara McDonnell’s engagement to Lt. John F. Hennessy Jr. Its readers knew Barbara’s sister Anne as Mrs. Henry Ford II.','engagement164','wedding164')
Object.assign(library,{
 jrVA175:['Department of Veterans Affairs · BIRLS death file, John F. Hennessy, record 6553911','https://www.ancestry.com/search/collections/2441/records/6553911/'],
 jrBirls175:['Reclaim The Records · VA BIRLS index, John F. Hennessy Jr.','https://www.birls.org/'],
 jrChart175:['Air Force Magazine · May 1952, p. 40, command headquarters','https://www.airandspaceforces.com/app/uploads/2025/11/0552_May1952_LR.pdf#page=41'],
 jrCenters175:['Air Force Magazine · May 1952, p. 41, research centers','https://www.airandspaceforces.com/app/uploads/2025/11/0552_May1952_LR.pdf#page=43']
})
add(0,'6 Jan 1952','Entering military service at twenty-three','The Department of Veterans Affairs recorded January 6, 1952, as John’s entry date. His birth and death dates match the family record. A later biography gives 1951–52 for his Air Force service. The VA index leaves the release date blank.','jrVA175','jrBirls175','john')
add(0,'1953','Lieutenant Hennessy','When Barbara McDonnell and John announced their engagement, The Detroit News introduced him as Lt. John F. Hennessy Jr. The New York Daily News later identified his command as the U.S. Air Force’s Air Research and Development Command. Neither account gives his base or establishes that he served in Korea.','engagement164','wedding164','jrChart175','jrCenters175')
add([0,15],'24 Oct 1953','John and Barbara marry','At eleven on Saturday morning, John and Barbara married at St. Ignatius Loyola on Park Avenue in Manhattan. Barbara carried her mother’s prayer book. Her sister Mary was maid of honor and her sister Margaret Mary was a bridesmaid. The family gathered at her parents’ home before a planned honeymoon in Panama and Jamaica. The next morning’s Daily News printed a photograph of the couple leaving church. The Manhattan marriage license index lists them under number 25669.','wedding164','barbLicense169','john','barbara')
add([0,15],'1960','At home in New Canaan','After the birth of their first child, the couple moved to Norwalk and later to New Canaan, where they raised six children. On June 10, 1960, John arrived in New York on Pan American flight 115 from Brussels. His arrival card already gives New Canaan as his permanent home.','flight164','barbara')
add(0,'9 Jan 1989','Remembered by his family','John died in New York City at sixty. The Boston Globe notice named John III, Kathleen, James, Kevin, Peter and David and his brother, Brother George Paul K. Hennessy, C.F.C. It announced a funeral Mass at the Church of Our Savior in Manhattan and burial at Gate of Heaven Cemetery.','globe164','jr68')
add(15,'1974','Back to school','After years spent raising her family, Barbara returned to school to study social work.','barbara')
add(15,'1977','A second career in social work','The year her eldest son John graduated from Kenyon, Barbara earned her master’s in social work. She opened a private practice soon afterward.','barbara','barbKenyon169')
add(15,'1996','Dr. Hennessy','Barbara earned a doctorate. Her family remembered how much she liked being called Dr. Hennessy.','barbara')
add(0,'1949','Physics at Georgetown','John graduated from Georgetown University with a bachelor’s degree in physics. His senior entry lists the Physics Club, New York Club, Pathfinders, Sodality and intramural sports. The Pathfinders invited speakers to monthly dinners for seniors. The same yearbook carries an advertisement for Syska & Hennessy, his father’s firm.','john','georgetown49','georgetown173')
add(0,'1951','From MIT to the family firm','John completed an engineering degree at MIT and joined Syska & Hennessy in New York, the engineering practice his father had helped start in 1928. The family identifies him in the front row of the Delta Kappa Epsilon photograph on page 124 of MIT’s 1951 yearbook. The 1950 roster lists a John R. Hennessy Jr. under 1953. That entry remains unresolved.','john','syska','johnDke173','johnDkeRoll173','wedding164')
add(0,'1967','President of Syska & Hennessy','On January 5 the Daily News reported that John had been chosen as president of Syska & Hennessy. He had served as executive vice president. His biographical entry dates his appointment as chairman and chief executive to 1973.','john','johnPresident173')
add(0,'24 Feb 1976','Governor Carey’s appointment','Governor Hugh Carey appointed John to the Battery Park City Authority at age 47. The next day’s report said Senate confirmation was pending. The authority listed him on its letter about Pier A in August 1977, and the Daily News still named him on the board in October 1980.','johnCarey173','battery','johnBoard173')
add(1,'1924','From the shipyard to MIT','A summer at Todd Shipyards convinced John that he preferred designing machinery to manual work. He earned his mechanical engineering degree at MIT and joined Clyde R. Place’s consulting office the following year.','syska')
add([1,8],'30 Apr 1927','A wedding on Lexington Avenue','The family records Dorothy and John’s April 30 wedding at St. Vincent Ferrer Church on Lexington Avenue in Manhattan. The city index supplies the earlier license date.',1,8)
add(1,'1928','Six drafting tables above Manhattan','John and Adolph G. Syska had met while working for Clyde R. Place. They opened their own office on the Graybar Building’s 29th floor in New York City. Their first room held six drafting tables.','syska')
// Army Air Forces, Air Services Division. NARA groups frames in blocks of 1,000.
const johnReports174=[
 ["1943-10-23", "23 Oct 1943", 494, 1111, 453655848, "New York duty", "The October 23 report lists John F. Hennessy as a lieutenant colonel at Army Air Forces headquarters in Washington. He left for temporary duty in New York on October 22."],
 ["1943-10-26", "26 Oct 1943", 494, 1122, 453655848, "Back from New York", "John returned to regular duty after the New York assignment. Both reports cite the headquarters letter order of October 21."],
 ["1943-11-05", "5 Nov 1943", 470, 1485, 456468147, "The original entry", "The November 5 report groups John with an entry for Chicago on November 4. The next morning’s report corrects his destination to New York."],
 ["1943-11-06", "6 Nov 1943", 470, 1486, 456468147, "New York, after all", "The clerk corrected the previous report. Lt. Col. J. F. Hennessy went to New York and other stops. The Chicago entry was an error."],
 ["1943-11-08", "8 Nov 1943", 470, 1494, 456468147, "The corrected trip ends", "The return entry for J. F. Hennessy confirms New York and cites a November 3 headquarters order. The same officer number appears on all three reports."],
 ["1943-11-25", "25 Nov 1943", 470, 1551, 456468147, "Three days of leave", "John’s line records three days of leave under Special Orders No. 274. The report gives no destination."],
 ["1943-11-29", "29 Nov 1943", 470, 1558, 456468147, "Back on duty", "The November 29 report records John’s return to duty on November 28 following three days of leave."],
 ["1943-12-02", "2 Dec 1943", 478, 1653, 459173555, "New York in December", "John left for temporary duty in New York and other stops on December 1. Headquarters issued the travel order that day."],
 ["1943-12-07", "7 Dec 1943", 478, 1666, 459173555, "Return on December 5", "The Air Services Division recorded John’s return from New York on December 5 in its December 7 report."],
 ["1943-12-20", "20 Dec 1943", 478, 1695, 459173555, "December travel orders", "John appears on a second December assignment to New York and other stops. The entry cites a December 17 headquarters order."],
 ["1943-12-27", "27 Dec 1943", 478, 1710, 459173555, "December 26 return", "John returned from New York on December 26. The next line changes his status to “SIQ,” the Army’s abbreviation for sick in quarters."],
 ["1943-12-31", "31 Dec 1943", 478, 1721, 459173555, "The last report of 1943", "The report lists John’s return to regular duty on December 30. The clerk wrote “SIQ to D” below his name."],
 ["1944-01-05", "5 Jan 1944", 476, 1633, 461569102, "Orders for St. Louis", "John and Lt. Col. Axel E. Johnson appear together under a January 3 headquarters order. They left for St. Louis and other stops on January 4."],
 ["1944-01-15", "15 Jan 1944", 476, 1643, 461569102, "Return from St. Louis", "The report records John’s return to regular duty on January 14. His name and officer number are on the line above the clerk’s correction."],
 ["1944-01-29", "29 Jan 1944", 476, 1658, 461569102, "Two days of leave", "John took two days of leave under a January 27 special order. The branch assignment just above his line belongs to Capt. Valentine G. O’Connell."],
 ["1944-02-01", "1 Feb 1944", 416, 1567, 463854075, "The January leave ends", "John returned to duty on January 31. The February 1 report cites the same January 27 special order that authorized his leave."],
 ["1944-03-16", "16 Mar 1944", 465, 1985, 466174162, "March orders for New York", "The March 16 report lists John for temporary duty in New York under a March 13 headquarters letter order."],
 ["1944-03-20", "20 Mar 1944", 465, 1995, 466174162, "Back at headquarters", "The Air Services Division lists his return from New York under the same March 13 order."],
 ["1944-04-06", "6 Apr 1944", 450, 297, 468701464, "Orders for Philadelphia", "John went on temporary duty to Philadelphia and other stops under an April 3 headquarters order."],
 ["1944-04-10", "10 Apr 1944", 450, 305, 468701464, "Return from Philadelphia", "The April 10 report lists his return from Philadelphia. His officer number and the April 3 order connect the two entries."],
 ["1944-05-18", "18 May 1944", 451, 1990, 474100589, "Philadelphia again", "Another travel order, dated May 15, sent John to Philadelphia and other stops. His name is the final entry on the page."],
 ["1944-05-22", "22 May 1944", 451, 1999, 474100589, "The second trip ends", "John returned from the Philadelphia assignment. The report cites the May 15 order."],
 ["1944-05-26", "26 May 1944", 451, 2008, 474101590, "Houston orders", "John and Col. David G. Lingle are listed on separate lines for temporary duty to Houston, Texas, and other stops on May 25. Both entries cite a May 20 order."],
 ["1944-06-12", "12 Jun 1944", 408, 1901, 477584324, "Return from Houston", "The middle initial is difficult to read. The name Hennessy, number O-909203 and May 20 order connect this return to John’s Houston assignment."],
 ["1944-06-23", "23 Jun 1944", 408, 1937, 477584324, "Ashland, Kentucky", "The Washington report lists John F. Hennessy leaving on June 22 for temporary duty in Ashland, Kentucky, and other stops."],
 ["1944-06-26", "26 Jun 1944", 408, 1946, 477584324, "Return from Ashland", "The June 26 report lists the return from Ashland on its second page. The middle initial looks like E, but the officer number, rank and destination match the June 23 report."]
].map(([date,when,roll,frame,naid,title,caption])=>{
 const source='aaf-'+date
 library[source]=['National Archives · Morning report, '+when+' · Roll '+roll+', frame '+frame,'https://catalog.archives.gov/id/'+naid+'?objectPage='+((frame-1)%1000+1)]
 return {source,date,when,title,caption}
})
Object.assign(library,{
 johnVA174:['Department of Veterans Affairs · John F. Hennessy, BIRLS death file','https://www.ancestry.com/search/collections/2441/records/7432156'],
 johnLegion174:['National Archives · Legion of Merit index card, image 203','https://catalog.archives.gov/id/148215070?objectPage=203'],
 johnStar174:['The Standard-Star · November 24, 1956, p. 11','https://www.newspapers.com/image/926008738/'],
 johnFuel174:['Federal Records of World War II · Vol. II, §292, Air Services Division','https://www.ibiblio.org/hyperwar/ATO/FRWW2-II/FRWW2-2.html#:~:text=The%20third%20branch%20of%20the%20Air%20Services%20Division'],
 johnLingle174:['Air Force Historical Study No. 106 · Petroleum subcommittee, p. 65','https://www.ibiblio.org/hyperwar/AAF/AAFHS/AAFHS-106.pdf#page=136']
})
add(1,'17 Jun 1942','From his engineering office to the Army','Three days after turning forty, John entered military service. He joined the Army Air Forces as a major and headed a Rubber Reserve construction office that helped oversee nearly $600 million in construction. Adolph Syska ran their firm while John served.','johnVA174','syska')
add(1,'23 Oct 1943','A lieutenant colonel in Washington','The Air Services Division recorded John’s trip to New York under officer number O-909203. Its morning reports track his departures, returns and days of leave. In November a clerk listed Chicago as his destination. The next morning the division corrected the entry to New York.','aaf-1943-10-23','aaf-1943-11-05','aaf-1943-11-06')
add(1,'25 May 1944','Orders for Houston','John and Col. David G. Lingle left on temporary duty to Houston under the same May 20 order. An Air Force history identifies Lingle as a chairman of the petroleum subcommittee. The report does not say what the two men did in Texas.','aaf-1944-05-26','aaf-1944-06-12','johnLingle174')
add(1,'10 Sep 1946','The Legion of Merit','John’s firm credited his work in the Aviation Petroleum Branch, which helped plan fuel supplies for military aircraft. His award card cites General Orders No. 96 of Army Air Forces headquarters. The clerk spelled his name Hennessey, but the rank and officer number O-909203 match the wartime reports under Hennessy.','johnLegion174','aaf-1943-10-23','syska','johnFuel174','johnStar174')
add(1,'1962','Keeping the Frick’s paintings cool','When John wrote about his work at the Frick Collection, he remembered a problem from the 1930s. Chilled air would drop straight to the floor. His team hid specially designed nozzles behind the gallery grilles to carry the air across the room.','syska46')
add(1,'1963','An engineering honor','The New York Association of Consulting Engineers awarded John its first founders medal. His firm also credits him with helping to develop New York City’s building code.','syska')
add([8,9,12],'1910','The O’Gradys in Manhattan','Dorothy, seven, and John, six, appear below Alice on East 111th Street. Columns 10 and 11 of her census entry record three children born and two living. This suggests a third child who died before the census, but no name or dates have been confirmed.','alice1910185')
add([2,5],'22 Apr 1901','John and Norah marry in Manhattan','The marriage return names John Hennessy and Catherine Murphy as the groom’s parents, and John McCarthy and Mary Foley as the bride’s. Turn the record over to see the couple’s own signatures.','fxMarriage',2,5)
add([2,5,1],'1905','A family in the Bronx','John, Norah and their son John Francis have Bronx residence entries for 1905 and again for 1910. All three profiles list the New York state census for 1905.',2,5,1)
add(3,'22 Jul 1853','A Jersey City baptism entry','The elder John Joseph Hennessy’s profile places a baptism at St. Peter’s Catholic Church in Jersey City and lists the New Jersey births and christenings index.',3)
add([3,4],'1880','New York City residence','John Joseph Hennessy and Catherine Murphy both have a New York City residence entry for 1880. The city matches, but the entries alone do not identify a shared address.',3,4)
add([3,4],'?','Where was the 1878 wedding?','Both profiles list Manhattan and Philadelphia. The Philadelphia entries have source links, but the couple’s names on the original license should be checked before choosing a city.',3,4)
add(4,'?','Cork or New York?','The attached Buttevant baptism is dated December 1848, over six years before Catherine’s stated birth in New York. It may belong to another Catherine Murphy.',4)
add([6,7,5],'1880','The McCarthy family in Manhattan','John A. McCarthy, Mary Foley and young Norah McCarthy each have an 1880 Manhattan residence entry. The same federal census collection appears on all three profiles.',6,7,5)
add(6,'?','A possible namesake in Yorkshire','John’s profile puts him in Manhattan in 1880 and in Gate Fulford, England, in 1881. Compare birthplaces, occupation and family members before inferring a trip to England.',6)
add([10,11,9],'01 Jun 1875','Newburgh’s Fourth Ward','James O’Grady, Catherine Dowling and John Joseph O’Grady each appear in the tree in Newburgh’s Fourth Ward. The profiles cite the 1875 state census and place all three in Newburgh again in 1880.',10,11,9)
add(10,'02 Mar 1914','A burial at St. Patrick’s','James’s profile records burial at St. Patrick’s Cemetery four days after his death. It does not specify the cemetery’s town in the burial entry.',10)
add([13,14,12],'1870','The Kinnellys in Sullivan County','Michael farmed in Highland and Ellen kept house. Alice was one year old. The family appears as Kennelly in 1870, Kinley in 1875 and Kinnelly in 1880, when Alice was attending school.','alice1870185','alice1875185','alice1880185')
add([13,14],'?','Two possible marriage years','The profiles list Scranton, Pennsylvania, in 1862 and a second entry in 1867. Arrival years of 1820 and 1823 predate their births and have been excluded. Compare the original marriage record with the dates reported in later censuses.',13,14)
add([13,14],'?','A clue from Yulan','The Archdiocese of New York credits a John Kinnelly with providing land for a church in Yulan. Michael and Ellen both died in that community. Check the deed and parish records before assuming John was a relative.','yulan',13,14)
add(16,'1897','School in Lower Manhattan','James’s education entries name Xavier High School in 1897 and Fordham University in 1900. They do not specify degrees.',16)
add([23,clan.cath,clan.julia],'19 Sep 1913','Three Murrays aboard the Cedric','The Cedric sailed from Queenstown, now Cobh, on September 11 and reached New York eight days later. The passenger list puts Anna, 18, between Katherine, 20, and Julia, 17, on lines 2–4. All three gave Albany as their birthplace and the same Brooklyn address. Anna’s December 3 birthday matches the family tree, though the manifest gives 1894 and the tree gives 1893.','cedric148',23)
add([16,23],'25 May 1916','The McDonnell and Murray families join','James and Anna’s profiles both date their wedding to May 25 in Brooklyn. James’s profile separately lists a marriage license on May 26. The order of the dates warrants checking the original documents.',16,23)
add([16,23],'','Fourteen children in the McDonnell family','Their daughter Mary’s obituary recalls growing up in Manhattan and Southampton. Three siblings’ obituaries put Morgan ninth, Mary eleventh and Barbara twelfth among James and Anna’s fourteen children.','mary','morgan','barbara')
add([16,23,15],'1940','A connection to the Ford family','Anne McDonnell, one of the fourteen children of James F. McDonnell, married Henry Ford II in 1940. Anne was Barbara’s sister.','anne','mary','barbara')
add(16,'1951','A Chicago branch of McDonnell & Co.','James worked in finance. His son Morgan’s obituary describes McDonnell & Co. as the family firm and recalls Morgan moving to Chicago to open a branch there.','morgan')
add(23,'','Anna’s family of inventors','Her son Morgan’s obituary names Anna Murray McDonnell as a daughter of inventor Thomas E. Murray. The family papers describe how Thomas’s son and namesake, Anna’s brother, became president of the Metropolitan Engineering Company.','morgan','archive')
add([17,20],'11 Jul 1876','St. Michael’s in Manhattan','Peter McDonnell and Charlotte Casey share a wedding entry at St. Michael’s Roman Catholic Church in Manhattan. The parish register may also name their parents and witnesses.',17,20)
add([17,20,16],'1880','The McDonnells in New York City','Peter and Charlotte’s profiles both list Manhattan. Their son James, born the preceding November, has a New York City residence entry for the same census year.',17,20,16)
add(17,'25 Sep 1907','Probate in Manhattan','The tree dates a probate entry to September 25, just over a month after Peter’s reported death. His linked collections include New York wills and probate records.',17)
add(20,'1910','Charlotte in Ward 22','Charlotte and her son James both have residence entries in Manhattan’s 22nd Ward in 1910. Later entries for Charlotte in 1920 and 1924 postdate her reported death and are excluded.',20,16)
add([18,19],'?','Marriage entries after James’s death','The tree dates James McDonnell’s death to 1855. It also associates this couple with a Glasgow wedding in 1861 and another marriage entry in 1862. Neither can fit the stated lifespan. Look first for a record of Peter’s baptism naming both parents.',18,19,17)
add(21,'?','Hughbert or Hubert?','Hughbert’s profile lists no supporting collection. Look for both spellings in the parental details of Charlotte’s July 1876 marriage at St. Michael’s in Manhattan. Confirm the name there before using New York death indexes.',21,20)
add(22,'?','Was Casey Anne’s birth surname?','Anne’s profile gives April 1830 in Ireland and no supporting collection. Charlotte’s 1876 church marriage entry is a starting point. Compare the name of the bride’s mother there with a baptismal entry for Charlotte around February 1857.',22,20)
add([25,26],'21 Oct 1860','John and Anastasia in Albany','The Center for Brooklyn History identifies John and Anastasia Murray as the parents of Thomas Edward Murray, born in Albany. The finding aid gives her married name only. It does not establish the surname McGrath.','archive')
add(25,'1865','Albany residence','John’s profile places him in Albany in 1860 and again in 1865. His 1860 entries specify the Seventh Ward. Later census links extend beyond his reported death and need individual review.',25)
add([25,24],'Abt 1869','Thomas leaves school at nine','Two biographies recount that John’s death led nine-year-old Thomas to leave school and help support the family. The approximate year follows from Thomas’s birth date and the tree. Neither account establishes an exact death date.','archive','invent',25)
add(26,'?','Albany and Brooklyn in 1870','Anastasia’s tree includes an Albany Seventh Ward census entry in the same year it reports her death in Brooklyn. Check the original schedule and the death notice for family names. A 1900 census link falls decades after her reported death.',26)
add(24,'1875','An apprentice in Albany','Thomas began an apprenticeship at Albany Iron and Machine Works. The family archive describes his night classes and early work in local drafting rooms.','invent','archive')
add(24,'1881','At the Albany Waterworks','Thomas became an operating engineer at the pumping plant. Six years later he took charge of the Municipal Gas Company’s power station in Albany.','archive')
add([24,27],'1887','Thomas Murray and Catherine Bradley marry','The family archive and a published biography agree on 1887. The tree gives two different days and boroughs, so only the year is shown. The couple raised eight children.','archive','tm',24,27)
add([24,27],'1895','A move to Brooklyn','The family moved from Albany to Brooklyn for Thomas’s work with the Edison Electric Illuminating Company. He eventually managed the company and oversaw construction of New York power stations, including the East River station.','archive')
add([24,27,23],'1900','Brooklyn’s 24th Ward','Thomas, Catherine and their daughter Anna all have residence entries in Brooklyn’s 24th Ward in 1900 and 1910. The parents’ profiles also have Manhattan entries for 1900, so the precise address remains open.',24,27,23)
add(24,'04 May 1909','A safer electrical fuse','Thomas filed his application on July 18, 1907. His patent describes a way to prevent the casing from bursting when a fuse blows. The patent includes drawings of the design.','fuse')
add(24,'1910','Recognition for electrical safety','The Franklin Institute awarded Thomas the Longstreth Medal for devices that made wiring inside buildings safer. The National Inventors Hall of Fame later inducted him in 2011 for a separate invention, the electric fuse box.','invent')
add(27,'','Fundraising in Brooklyn','Brooklyn historian Suzanne Spellen describes Catherine raising funds for Catholic charities. She and Thomas supported hospitals, orphanages and homes for older people.','brooklyn')
add(27,'?','Did Catherine outlive Thomas?','The tree puts Catherine’s death in 1927. The archive says a wife survived Thomas in 1929, without naming her. A notice for each death and Thomas’s probate file could distinguish an error from a later marriage.',27,'archive')
add(28,'?','Was Catherine’s father Senator Bradley?','A Brooklyn history identifies Catherine’s father as a state senator. The legislative directory describes Daniel Bradley as a widowed real estate and insurance agent from Londonderry, born on March 17, 1833. The tree gives March 7 and a death in 1896. A later account reports 1908. Keep the dates separate until an obituary or certificate confirms his family.','brooklyn','legislature','dan',28)
add(29,'?','Dwane or Duane?','A biography of Senator Bradley names his wife as Julia Duane and their daughter as Catherine, wife of Thomas Murray. The tree uses Dwane. Its 1870 entries put Julia in New Haven and Daniel in Brooklyn. Compare their marriage notice and Catherine’s baptism before changing the spelling.','dan',29,28)
Object.assign(library,{
 letter:['Jim Hennessy · Letter to the New Canaanite, November 27, 2023','https://newcanaanite.com/letters-to-the-editor-90-8900653'],
 club2019:['Exchange Club of New Canaan · Gallery, June 2019','https://newcanaanexchangeclub.com/wp-content/uploads/2020/05/2019-06-18-19-55-17_orig-1.jpg'],
 club2026:['Exchange Club of New Canaan · Board, 2026–27','https://newcanaanexchangeclub.com/about-us/board-2026-2027/'],
 club:['Exchange Club of New Canaan · Board, 2025–26','https://newcanaanexchangeclub.com/about-us/board-2025-2026/'],
 lot:['Exchange Club of New Canaan · Christmas tree and wreath sale','https://newcanaanexchangeclub.com/christmas-tree-and-wreath-sale/'],
 cert:['New Canaan CERT · Board members','https://newcanaancert.org/personnel/'],
 rescue:['Food Rescue US · Volunteer program','https://foodrescue.us/'],
 johnIII:['Ruggiero & Sons · John F. Hennessy III, 1955–2021','https://www.tributearchive.com/obituaries/23108080/john-f.-hennessy-iii'],
 engineer:['Engineering News-Record · Nadine M. Post on John F. Hennessy III','https://www.enr.com/articles/51279-mechanical-engineer-john-f-hennessy-iii-who-grew-syska-hennessy-dies-at-65'],
 acec:['American Council of Engineering Companies · Engineering Inc., Winter 2021','https://engineeringinc.acec.org/app/uploads/2025/09/ACEC_2021_Winter.pdf#page=30'],
 building:['New York Building Congress · 1997 Industry Recognition Gala','https://buildingcongress.com/past-event-honorees/'],
 kenyon74:['Kenyon College · Reveille 1974, p. 61','https://digital.kenyon.edu/reveille/20/'],
 kenyon75:['Kenyon College · Reveille 1975, p. 66','https://digital.kenyon.edu/reveille/21/'],
 kenyon76:['Kenyon College · Reveille 1976, p. 156','https://digital.kenyon.edu/reveille/22/'],
 kenyon77:['Kenyon College · Reveille 1977, pp. 64, 78, 114 and 200','https://digital.kenyon.edu/reveille/23/'],
 acecOregon08:['ACEC Oregon · Fall 2008 newsletter, p. 2','https://www.acecoregon.org/files/Fall08_nwsltr.pdf#page=2'],
 golf:['Kenyon College · Men’s golf captains','https://athletics.kenyon.edu/sports/2012/7/19/GOLF_0719121053.aspx?id=133'],
 soccer:['Kenyon College · Men’s soccer letterwinners','https://athletics.kenyon.edu/sports/2012/12/4/MSOC_Letter.aspx?id=683'],
 peter:['LEADERS · Interview with Peter Hennessy, October 2013','https://leadersmag.com/issues/2013.4_Oct/New%20York%20City/LEADERS-Peter-Hennessy-Cassidy-Turley.html'],
 lacrosse:['Middlebury College · 1985 men’s lacrosse roster','https://s3.us-east-2.amazonaws.com/sidearm.nextgen.sites/athletics.middlebury.edu/documents/sports/mlax/1984-85/files/85_roster.pdf#page=1'],
 company:['Hennessy Company · Dave Hennessy, founder','https://www.hennessyco.com/who-we-are'],
 ltn:['Lacrosse the Nations · Dave Hennessy’s board biography','https://www.lacrossethenations.org/board-of-directors'],
 quigley:['Quigley Farm · Project team','https://quigley-farm.com/the-team/']
})
add(30,'27 Nov 2023','The Christmas tree that got away','At the Exchange Club sale in Kiwanis Park, a customer bought greenery and a large tree. Only after he drove away did he realize the volunteers had missed the tree on his bill. He came back and insisted on paying. In a letter to the local paper, Jim explained why he loved living in a town where people would argue that they owed you more. The sale supported grants to local charities.','letter','lot')
add(30,'','Jim and Janis','In the family tree he is James Michael Hennessy. His mother’s obituary calls him James M., while his brother John’s calls him Jim. Both name Janis alongside him. The family tree records their marriage at a church on Park Avenue in Manhattan.',30,'barbara','johnIII')
add(30,'','Technology on the trading floor','Jim recalls studying at NYU’s Stern School of Business, working at Milestone and helping build a trading system for a New York bank. A former Capco colleague recalls Jim helping a client organize the people and processes behind a global project.')
add(30,'2012','Preparing for emergencies in New Canaan','Jim dates his volunteer work with New Canaan’s Community Emergency Response Team to 2012. The organization also lists him on its board.','cert')
add(30,'Mar 2019','A new website for the Exchange Club','Jim began working on external communications for the Exchange Club of New Canaan. He led the redesign of its website and helped with security cameras for its biggest fundraiser, the Christmas tree sale. In a photograph from June, Jim stands at the far right of the group.','lot','club2019')
add(30,'Mar 2020','Getting food to local organizations','Jim began volunteering with Food Rescue US. His part was the drive between a business with food to donate and a local organization that could get it to people who needed it.','rescue')
add(30,'2025','On the Exchange Club board','The Exchange Club lists Jim as director of IT and website management for both 2025–26 and 2026–27. In the second board photo he’s just visible in the back row, behind the man in a blue shirt.','club','club2026')
add([31,32,30,33,34,35],'','Six children, two family accounts','John and Barbara settled in New Canaan, Connecticut, after time in Norwalk. Barbara’s obituary names all six children. Ten years later, John III’s memorial names his five siblings in the same order.','barbara','johnIII',31,32,30,33,34,35)
add(31,'1973','From New Canaan to Kenyon','John graduated from St. Luke’s School in New Canaan before heading to Kenyon College in Ohio.','johnIII')
add(31,'1974–1977','Four years on the same steps','The Kenyon Reveille shows John with Alpha Delta Phi each year, starting with a snowy group portrait in 1974. Family identified him in the 1976 group after the editors lost the names. In 1977, the sketch labels him number 20, fourth from the left in the front row. The senior index connects the caption’s Hennessey spelling to J. F. Hennessy.','kenyon74','kenyon75','kenyon76','kenyon77')
add(31,'1977','Physics and the golf team','John completed a physics degree at Kenyon. The college lists John Hennessy as its men’s golf captain that same year. Two photos on page 64 of the yearbook show him on the course. His senior portrait is on page 114. His family remembered him playing golf around the world.','kenyon77','golf','engineer','johnIII')
add(31,'1978','A start in mechanical engineering','After studying mechanical engineering at Rensselaer Polytechnic Institute, John joined Syska Hennessy. His projects included New York’s Jacob Javits Convention Center. He also worked in Los Angeles and San Francisco.','johnIII','engineer')
add(31,'1988','Management at MIT','John earned a master’s degree in management at MIT’s Sloan School. Both his father and his grandfather had also studied at MIT, each in engineering.','johnIII','engineer','john','syska')
add([31,0],'1989','Three generations at Syska Hennessy','At 33, John III succeeded his father as chief executive of the firm his grandfather co-founded. He led it until 2004 as the practice expanded in the United States and abroad.','engineer','syska')
add(31,'1997','Honored by the building industry','The New York Building Congress named John III a guest of honor at its annual industry gala, recognizing him as chairman and CEO of Syska Hennessy.','building')
add(1,'1951','President of the consulting engineers’ association','The American Council of Engineering Companies credits John with serving as president of the New York Association of Consulting Engineers. His son would hold the same office eight years later.','acec')
add(0,'1959','Following his father as president','The American Council of Engineering Companies records John Jr. as the 1959 president of the New York Association of Consulting Engineers, the same office John Sr. held in 1951.','acec')
add(31,'2000','Three generations of engineering leadership','John III was the first statewide chair of ACEC New York in 2000–01 and chaired its Metro Region from 2002 to 2004. The association’s tribute also records his father’s service as president of its predecessor in 1959 and his grandfather’s in 1951.','acec')
add(31,'2008','National chair of ACEC','John served as national chair of the American Council of Engineering Companies for the 2008–09 term. At the fall conference in Montréal, John presented a National PAC Award to Alison Davis and Ken Wightman. His family also remembered 31 years of involvement with the Salvation Army.','acec','acecOregon08','johnIII')
Object.assign(library,{
 stl79:['St. Lawrence University · The Gridiron, 1979, senior portrait on p. 163','https://nyheritage.contentdm.oclc.org/digital/collection/stlawu/id/16050/rec/90'],
 risd79:['Rhode Island School of Design · Portfolio, 1985, senior directory, scan 332','https://digitalcommons.risd.edu/archives_yearbooks/77/']
})
for(const [y,n] of [[1982,130],[1983,164],[1984,173],[1985,179]]){
 library['midd79year'+y]=['Middlebury · The Kaleidoscope, '+y+', p. '+(n-4),'https://archive.org/download/middlebury_kaleidoscope_'+y+'/s9.2_kaleidoscope_'+y+'.pdf#page='+n]
}
for(const y of [83,84]){
 library['midd79roster'+y]=['Middlebury · Men’s lacrosse roster, 19'+y,'https://s3.us-east-2.amazonaws.com/sidearm.nextgen.sites/athletics.middlebury.edu/documents/sports/mlax/19'+(y-1)+'-'+y+'/files/'+y+'_roster.pdf#page=1']
}
for(const y of [2002,2006,2007,2008,2009,2010]){
 library['vail79year'+y]=['Middlebury Alumni Lacrosse Club · Vail '+y,'https://www.westnet.com/~sidelir/lacrosse/'+y+'_files/'+y+'.htm']
}
add(32,'1979','Kathleen at St. Lawrence','The Gridiron lists Kathleen Hennessy of New Canaan as a sociology major and a member of Delta Delta Delta. Her entry appears on page 162. Her senior portrait is on the next page, third down in the left column.','stl79')
add(32,'1985','The Rhode Island School of Design','Kathleen Hennessy appears in the directory of RISD’s 1985 yearbook, Portfolio. Westchester Magazine later described her architectural training at RISD in a profile of her design work.','risd79','kathleen20')
add(35,'1984','Number 8 under pressure','In the 1984 yearbook Dave protects his stick as a defender reaches over his shoulder. A year later, the lacrosse spread shows the ball in the pocket of his stick. Middlebury’s 1983, 1984 and 1985 rosters all list Dave as number 8 on attack.','midd79year1984','midd79year1985','midd79roster83','midd79roster84','lacrosse')
add([35,380],'2002','Back on the same field in Vail','Seventeen years after their senior season, Dave Hennessy and Rod Fox played for Middlebury’s alumni team in Colorado. They finished third in the Masters division. Their family recognized both men in the team photograph.','vail79year2002')
add([35,380],'2006–10','The Vail Supermasters','The alumni club lists Dave and Rod together on five consecutive Supermasters rosters. They won the consolation title in 2006 and again in 2009. By 2008 Dave wore number 11 and Rod still wore his college number, 26.','vail79year2006','vail79year2007','vail79year2008','vail79year2009','vail79year2010')
add(32,'','The McDonnell name in the next generation','Kathleen is the only daughter among the six siblings. Her middle name, McDonnell, is her mother Barbara’s family name. Her brother’s memorial calls her Kathleen and her mother’s notice uses the initial M.',32,15,'johnIII','barbara')
add(33,'','Kevin and Elaine in San Francisco','The family tree records Kevin’s marriage in San Francisco. His mother’s 2011 obituary and his brother’s 2021 memorial both pair Kevin with Elaine. Two San Francisco wedding entries appear on his profile. They are treated as one event here.',33,'johnIII','barbara')
add(34,'','Peter and Lisa in Manhattan','Peter’s family profile places his wedding at St. James’ Episcopal Church in Manhattan. Both family memorials name Lisa alongside him.',34,'johnIII','barbara')
add(34,'1979','Soccer at Kenyon','Kenyon College lists Peter as a men’s soccer letterwinner from 1979 through 1981. His older brother John had captained the golf team at the same college in 1977.','soccer','golf','peter')
add(34,'2010','Leading a regional real estate practice','Peter took charge of Cassidy Turley’s New York tri-state region. He had previously led the Staubach Company’s New York region and served as an international director at Jones Lang LaSalle.','peter')
add(34,'Oct 2013','Peter on New York real estate','In a LEADERS interview Peter discussed running a real estate business in New York. The profile names clients ranging from the National Football League to Disney and ESPN. It also records his graduate studies at New York University.','peter')
add(35,'','David and Jackie in Sun Valley','The tree places David’s wedding in Sun Valley, Idaho. His mother’s and brother’s memorials both name Jackie alongside him. His professional biography connects his work in New York with the move west.',35,'johnIII','barbara','company')
add(35,'1985','Number 8 at Middlebury','David co-captained the Middlebury men’s lacrosse team with Doug Price. The roster lists him at attack, wearing number 8. His company biography recalls that he earned All-American honors.','lacrosse','company')
add(35,'2002','Building in the Wood River Valley','Dave founded Hennessy Company after managing construction and real estate projects in New York City and the Sun Valley area. His firm went on to manage development at Quigley Farm in Hailey, Idaho.','company','quigley')
add([35,41,42,43],'','A Christmas gift that led to volunteer work','Dave’s daughters Hannah, Kelly and Erin gave him a trip to La Chureca for Christmas. His Lacrosse the Nations biography traces his involvement with the organization to that trip. He also helped the Wood River Community YMCA develop its facility.','ltn','company','brown')

Object.assign(library,{
 squash:['Dickinson Athletics · Season opener against Denison','https://dickinsonathletics.com/news/2024/11/10/mens-squash-red-devils-get-first-win-of-the-new-season-over-big-red.aspx'],
 commencement:['Dickinson College · 2025 commencement program, PDF p. 13','https://www.dickinson.edu/download/downloads/id/16567/dickinson_commencement_program_2025.pdf#page=13'],
 thesis:['UCLA · Brian Philip Hennessy, master’s thesis and dedication','https://escholarship.org/uc/item/9b01b7nv.pdf#page=4'],
 norma:['San Francisco Chronicle · Norma Landucci’s obituary','https://www.legacy.com/us/obituaries/sfgate/name/norma-landucci-obituary?id=7410820'],
 western:['Greenwich Time · Brunswick’s record team score','https://www.greenwichtime.com/sports/article/High-School-roundup-Brunswick-wrestling-wins-10926200.php'],
 twins:['Connecticut Post · The Brunswick wrestling team remembers its graduates','https://www.ctpost.com/highschool/article/Aspirations-high-for-Brunswick-wrestling-team-12405374.php'],
 brooks:['Greenwich Time · Western New England championships, 2015','https://www.greenwichtime.com/sports/article/Brunswick-wrestling-team-captures-Western-New-6082116.php'],
 wesleyan:['Wesleyan University · 2017–18 wrestling roster','https://athletics.wesleyan.edu/sports/wrestling/roster/2017-18'],
 brown:['Wood River Weekly · Jack Brown’s obituary, December 13, 2023, p. 7','https://woodriverweekly.com/downloads/2023-12-13.pdf#page=7']
})
add(36,'9 Nov 2024','The match that decided the season opener','Playing at No. 9 against Denison, Bradley dropped his first game 9–11. He came back to take the next three 11–5, 11–9 and 11–6. His 37 minutes on the squash court gave Dickinson a 5–4 victory.','squash')
add(36,'2025','Environmental studies at Dickinson','Dickinson College lists Bradley John Hennessy in its 2025 commencement program for a Bachelor of Arts in environmental studies.','commencement')
add(37,'2014','A thesis dedicated to his parents','Brian dedicated his UCLA master’s thesis in chemical engineering to his parents for a lifetime of support. He studied a proposed way to split water, calculating how changes in temperature, pressure and the starting mixture would affect three reactions.','thesis')
add([37,38],'','From Italy to North Beach','Brian and Kerry’s mother, Elaine Landucci, grew up in a family with roots in Italy. Their grandmother Norma was the first in her family born in the United States. She grew up in San Francisco’s North Beach and stayed active for decades. She hit a hole in one at 69 and bowled a 174 at 93.',37,38,'norma')
add(39,'14 Feb 2015','A second chance on the mat','As a sophomore at Brunswick, Brooks won the 106-pound Western New England title. In the final he faced the wrestler who had handed him his only loss of the season. Brooks pinned Matt Cuomo in 3:31 to finish the tournament at 22–1. He won all three of his matches by pin.','brooks','brooksBracket194')
add([39,40],'11 Feb 2017','Twin brothers, two titles','Andrew and Brooks were two of Brunswick’s three wrestling captains. At the Western New England championships, Andrew won at 126 pounds and Brooks at 132. Brunswick won the team title with the highest point total in tournament history.','western','twins')
add(40,'2017','From Brunswick to Wesleyan','Wesleyan University’s 2017–18 roster lists Andrew as a first-year wrestler at 125 pounds and identifies Brunswick as his previous school.','wesleyan')
add([39,40],'','Family surnames in the middle','Brooks shares his middle name, McDonnell, with his grandmother Barbara’s birth surname. Andrew’s middle name, Burke, is the birth surname of their mother, Lisa Franklin Burke.',39,40,15,34)
add([41,42,43],'','Their grandfather helped build a park','Hannah, Kelly and Erin appear together in the obituary of their maternal grandfather, Jack Brown, father of Jackie Brown Hennessy. In Ketchum, Idaho, Jack helped raise money for Atkinson’s Park and worked on the construction himself.','brown')
add([0,15,30],'','Ten grandchildren','Barbara’s obituary names ten grandchildren. The same ten appear as nieces and nephews in John III’s memorial. Jim’s sons Jake and Will have eight first cousins here. Bradley is Kathleen’s son, Brian and Kerry are Kevin’s children, Brooks and Andrew are Peter’s sons, and Hannah, Kelly and Erin are David’s daughters.','barbara','johnIII',30,32,33,34,35)

Object.assign(library,{
 scholarship:['New Canaan High School Scholarship Foundation · Hennessy Family Endowed Scholarship','https://www.nchs-sf.org/hennessy-family-endowed-scholarship'],
 billRyan:['Keohane Funeral Home · William J. Ryan, 2020','https://www.keohane.com/obituaries/william-j-ryan'],
 eleanorRyan:['Keohane Funeral Home · Eleanor L. Ryan, 2023','https://www.keohane.com/obituaries/eleanor-l-ryan'],
 janis:['Janis Hennessy · New Canaan biography','https://janishennessyrealestate.com/about'],
 trinity:['Trinity College · Lily Gacicia, women’s ice hockey','https://bantamsports.com/sports/womens-ice-hockey/roster/lily-gacicia/4480'],
 seniorDay:['Dickinson College · Squash Senior Day','https://dickinsonathletics.com/news/2025/2/23/mens-squash-27-devils-celebrate-senior-day-with-split-of-diplomats-and-fords.aspx']
})
add([30,46,44,45],'','The two Hennessy brothers','Jim and Janis raised two sons in New Canaan. James Ryan goes by Jake and William John by Will. The brothers appear together in the family notices on both sides of the family.',30,46,'barbara','eleanorRyan','scholarship')
add([44,45,36],'','Three graduates, one scholarship','The Hennessy family endowed a scholarship for a New Canaan High School student who helped make the community more inclusive. The foundation remembers three graduates in the family. Jake played in the band, Will served as student body president and Bradley went on to play college squash.','scholarship')
add(44,'2011','From the school band to California orchestras','Jake graduated from New Canaan High School in 2011. The scholarship foundation describes how the music he played in the school band continued in local orchestras in California.','scholarship')
Object.assign(library,{
 willSchool78:['New Canaan High School Courant · Summer jobs, September 2011','https://nchscourant.com/students-work-for-array-of-summer-jobs/'],
 willProm78:['CT Insider · New Canaan junior prom, May 2012, photos by Savannah Shepard','https://www.ctinsider.com/news/article/NCHS-Junior-Prom-2012-3518162.php'],
 willPres78:['Daily Voice · Interview with William Hennessy, October 2012','https://dailyvoice.com/article/new-canaan-highs-hennessy-embracing-presidency/'],
 willStuco78:['New Canaan High School Courant · Will Hennessy and Molly James, December 2012','https://nchscourant.com/stuco-update/'],
 willTeam78:['CT Insider · New Canaan Odyssey of the Mind teams, 2013','https://www.ctinsider.com/news/article/new-canaan-odyssey-of-the-mind-teams-heading-to-4447739.php'],
 willBC78:['Boston College · Carroll School of Management, Will Hennessy','https://www.bc.edu/bc-web/schools/carroll-school/faculty-research/part-time-faculty.html'],
 willHbs78:['Harvard Business School · Will Hennessy, MBA Class of 2026','https://www.hbs.edu/mba/blog/in-our-own-words-hbs-pride'],
 willEssay78:['The Harbus · The Legacy We Inherit, by Will Hennessy, September 2025','https://www.harbus.org/post/the-legacy-we-inherit']
})
add(45,'2011','A summer teaching in Tanzania','As a junior at New Canaan High School, Will told the school paper how he had spent the summer teaching English at Himo School in Moshi. He also helped build a covered kitchen so the students could eat when it rained.','willSchool78')
add(45,'2012','Student body president','Will helped welcome freshmen and design the senior class T-shirts. In December he and vice president Molly James reported that the student coalition’s annual Turkey Drive had raised $1,830 for the Lower Fairfield County Food Bank.','willPres78','willStuco78','willProm78')
add(45,'2013','A musical about missing cereal characters','Will’s Odyssey of the Mind team won first and second place in two state events. For their musical, they built a cathedral with a fountain that supplied milk to a world of cereal characters. When it ran dry, the search for Snap, Crackle and Pop began.','willTeam78')
add(45,'2013','A school assembly and a future at TED','Will graduated from New Canaan High School in 2013. The family scholarship page traces his later work at TED to a poetry assembly he attended as a senior.','scholarship')
add(45,'2024','From Boston College to TED','Will graduated from Boston College’s Carroll School of Management with a concentration in computer science. In seven years at TED he helped launch the TED Audio Collective, a network of podcasts, and became director of special projects. Ryan Lash photographed him at TED in Vancouver in April 2024.','willBC78','willEssay78','willHbs78')
add(45,'2025','The Legacy We Inherit','Writing for Harvard Business School, Will reflected on the traditions he wanted to pass on to the next class. The Harbus published his essay in September and identified him as a member of the MBA Class of 2026.','willEssay78','willHbs78')
Object.assign(library,{
 janisPortrait:['Jamie Bannon · Portrait on Janis Hennessy’s website','https://janishennessyrealestate.com/'],
 janisSigns:['NewCanaanite · A six-month experiment with real estate signs, June 4, 2018','https://newcanaanite.com/new-canaan-to-ban-real-estate-signs-for-six-month-trial-starting-in-july-69739'],
 janisFund:['NewCanaanite · The Warm Up Fund, December 13, 2018','https://newcanaanite.com/did-you-hear-191-404491'],
 janisAward:['NewCanaanite · Janis Hennessy and Alice Jennings, December 12, 2019','https://newcanaanite.com/did-you-hear-237-2227387'],
 janisMusic:['Bedford & New Canaan Magazine · Ravestock, photo 1, November–December 2025','https://www.bedfordnewcanaanmag.com/blog-posts/out-amp-about-1'],
 janisArt:['NewCanaanite · Art in the Windows, May 28, 2026','https://newcanaanite.com/did-you-hear-525-14831256']
})
add(46,'2016','A civic role in New Canaan','Janis chaired the town’s tax appeals board from 2016 through 2019. In 2018 and 2019 she also served as president of the New Canaan Board of Realtors and its multiple listing service.','janis','janisAward')
add(46,'2018','Six months without “For Sale” signs','Janis announced an experiment for New Canaan’s real estate agents. Starting in July, they would take down their lawn signs for six months. With so many people looking for homes online, she thought buyers could still find the houses.','janisSigns')
add(46,'2018','Keeping homes warm','In December, Janis joined Lori Kelly and Carol McDonald for a photograph marking a donation from the Realtors to the Warm Up Fund. The town used the fund to help families pay winter heating and utility bills.','janisFund')
add(46,'2019','An evening at the Carriage Barn','At the board’s December 3 holiday party, Janis stood beside Alice Jennings as Alice held her Realtor Citizen of the Year award.','janisAward')
add(46,'2025','A concert for cancer research','Andrea Ceraso photographed Janis with five other guests at Ravestock, a night of live music that the William Raveis Charitable Fund hosted to support cancer research.','janisMusic')
add(46,'2026','Art in the Windows','Janis and Janet Forte represented the Board of Realtors in the launch photograph for the downtown exhibition. Organizers planned to display more than 100 works in 70 storefronts and invited shoppers to vote for a favorite for the first time.','janisArt')
add([33,47,37,38],'','Elaine and Kevin’s family','The family tree links Elaine Landucci and Kevin Hennessy to Brian and Kerry. Norma Landucci’s obituary names Elaine and Kevin together.',33,47,'norma')
add([34,48,39,40],'','The Burke and Hennessy families','The tree lists Lisa Franklin Burke and Peter Hennessy as the parents of Brooks and Andrew. Both brothers captained the Brunswick wrestling team.',34,48,'western')
add([35,49,41,42,43],'','Jackie and her three daughters','Jack Brown’s memorial names his daughter Jackie and her husband David. It lists their daughters Hannah, Kelly and Erin together among his grandchildren.',49,'brown')
add([50,51,46,64,66],'','Three daughters and seven grandchildren','Bill and Eleanor raised Penney, Janis and Marcia. Their memorials name the same seven grandchildren, Sam, Ben, Lily, Jake, Will, Jack and Ellie.','billRyan','eleanorRyan')
Object.assign(library,{
 bill45_148:['National Archives · William John Ryan, 1945 registration card, images 787–788','https://www.ancestry.com/search/collections/2238/records/195695994'],
 bill48_148:['Ancestry · William John Ryan, September 1948 registration index','https://www.ancestry.com/search/collections/62234/records/9813266'],
 billVA148:['Department of Veterans Affairs · William J. Ryan, BIRLS index','https://www.ancestry.com/search/collections/2441/records/15183267'],
 billBirth148:['Massachusetts birth index · William John Ryan, Boston, 1925, vol. 1, p. 127','https://www.ancestry.com/search/collections/3928/records/2348335'],
 navy33_148:['U.S. Navy Seabee Museum · History of the 33rd Naval Construction Battalion','https://www.history.navy.mil/content/history/museums/seabee/explore/seabee-unit-histories/ncb/33rd-Naval-Construction-Battalion.html'],
 navyBook148:['U.S. Navy Seabee Museum · Select the 33rd Naval Construction Battalion, 1943–1945','https://www.history.navy.mil/content/history/museums/seabee/explore/wwii-cruisebooks/cruisebooks-ncb.html'],
 kayBirth148:['Massachusetts birth index · Bridget Catherine Ryan, 1923, vol. 2, p. 106','https://www.ancestry.com/search/collections/3928/records/2351493'],
 cedric148:['National Archives · Cedric passenger list, lines 2–4','https://www.ancestry.com/search/collections/7488/records/4012914835'],
 sandyPortrait148:['Saint Teresa’s Academy · Junior class, 1958, image 30','https://www.ancestry.com/search/collections/1265/records/477672292'],
 sandyOfficers148:['Saint Teresa’s Academy · Junior class officers, 1958, image 26','https://www.ancestry.com/search/collections/1265/records/769638129']
})
add(50,'20 Sep 1942','Bill joins the Seabees','At 17, Bill began active duty in the U.S. Navy. His 1948 registration lists the 33rd Seabee Battalion and gives his discharge date as December 21, 1945. The Navy’s history of the 33rd Naval Construction Battalion covers Guadalcanal and Peleliu, both places his family remembered. His memorial lists the Presidential Unit Citation, Navy Unit Citation and Asiatic-Pacific Medal.','bill48_148','navy33_148','navyBook148','billRyan')
add(50,'27 Dec 1945','Bill signs his card in Boston','Six days after the discharge date he gave in 1948, Bill registered with Boston’s Local Board 27. He was 20, living on Sharon Street, and named his mother Catherine as his contact. The registrar described him as 5 feet 11 inches tall, with brown hair and blue eyes. Bill signed at the bottom right.','bill45_148','bill48_148','billBirth148')
add(50,'7 Sep 1948','Working for the Boston Transit Department','Bill’s second registration records a job as a laborer with the Boston Transit Department. The city list for the same year describes him as a student. His registration also gives the dates and unit of his earlier Navy service. The veterans index agrees on the months, but lists the first day of each month.','bill48_148','bill1948_125','billVA148')
add(50,'','A detective in Charlestown','Bill spent 32 years with the Boston Police Department, including 20 as a detective in Charlestown. He also served with the MIT campus police. His family recalled that he led Communications for Rights and Protection of Police Officers as its president.','billRyan')
add(51,'2023','A lunch in Eleanor’s memory','Eleanor’s family suggested a simple way to remember her. They asked friends to take someone to lunch in her honor.','eleanorRyan')
add([52,53,50],'1925','A son born in Boston','The family tree records William John Ryan’s birth in Boston to Cornelius John Ryan and Mary Catherine Penney. Bill’s obituary gives his mother’s names in the reverse order, Catherine Mary.',50,52,53,'billRyan')
add([54,55,51],'?','Eleanor’s birthplace in 1930','Eleanor’s memorial gives Boston as her birthplace. The family tree gives Quincy, where she went to school. Both identify her parents as Francis (Frank) McGuire and Ellen Clinton. A birth record would settle the place.',51,54,55,'eleanorRyan')
add([56,57,52],'1878','The Ryans in Rhode Island','The family tree names William J. Ryan and Bridget Heslin as the parents of Cornelius, born in Pawtucket. The death dates of William and Bridget have yet to be documented here.',52,56,57)
add([58,59,53],'1889','The Penney line in Newfoundland','The tree places Mary Catherine’s birth in Newfoundland and identifies her parents as Patrick J. Penney and Ellen Moore.',53,58,59)
add([60,61,54],'1887','Two spellings of Maguire','The biological parents listed on Francis’s profile are Dionysium Dennis Maguire and Catherine M. Gormley. The tree spells their son’s surname McGuire. Both forms are preserved here.',54,60,61)
add([62,63,55],'1893','Ellen’s Boston roots','The tree records Ellen Rebecca Clinton’s birth in Boston to Hugh William Clinton and Catherine T. Flemming.',55,62,63)
add([64,65,68,69,70],'','The Gacicia family','The family tree names Sam, Ben and Lily as the children of Penney and Peter. Trinity College also names both parents in Lily’s hockey biography.',64,65,'trinity')
add(70,'2014','Number 17 for Trinity','Trinity’s 2014–15 women’s ice hockey roster lists Lily as number 17. Her player biography records her studies in political science and Spanish.','trinity')
people[66].alias+=' Marcia Ryan Marcia Ryan Grondin Marcia Ann Grondin'
people[66].pairRole=people[67].pairRole='Former spouse'
Object.assign(library,{
 marciaHill84:['Albertus Magnus College · From the Hill, April 2010, page 9','https://www.albertus.edu/policy-reports/advancement-publications/documents/from-the-hill-archive-apr-2010.pdf#page=9'],
 marciaBio84:['Boston College · The Show @ 6, 2020 speaker biography (summary in family records)','photos/research/marcia-college.pdf'],
 marciaStaff84:['Boston College · Supervised Ministry','https://www.bc.edu/bc-web/schools/stm/academics/supervised-ministry.html'],
 marciaProject84:['Boston College · Reconciliation training in Uganda, 2019','https://www.bc.edu/content/bc-web/schools/stm/news/2019-news-archive/stm-and-jrs-develop-reconciliation-training-in-uganda.html'],
 marciaPanel84:['Boston College · Jesuit Refugee Service panel, July 3, 2020','https://events.bc.edu/event/jesuit_refugee_service'],
 marciaEssay84:['John J. Burns Library · Marcia Ryan’s essay, April 2020, file 164148','https://findingaids.bc.edu/repositories/2/archival_objects/164148'],
 jackieAZ84:['University of Arizona · The Desert, 1985, page 372 (scan 399)','https://repository.arizona.edu/server/api/core/bitstreams/698bf6ff-59ee-4132-af14-589d6ca61746/content#page=399']
})
add([66,67,71,72],'','The Ryan and Grondin families','Marcia Ryan and John Grondin are the parents of Jack and Ellie. A 2010 class note identifies her as Marcia Ryan Grondin and names both children. Their grandparents Bill and Eleanor Ryan also named Jack and Ellie in their memorials.','marciaHill84','billRyan','eleanorRyan',66,67)
add(66,'1985','Albertus Magnus College','Albertus Magnus College in New Haven lists Marcia with the Class of 1985. Her update for the class’s 25th reunion described her work advocating against human trafficking.','marciaHill84')
add(66,'2011','From investments to ministry','Working with international investments sparked Marcia’s interest in world affairs. She earned an MBA at Suffolk University and a second master’s degree in theology and pastoral ministry at Boston College. Her 2010 class note anticipated graduation that spring. Boston College lists her with the MA class of 2011.','marciaPanel84','marciaHill84','marciaBio84')
add(66,'2019','A workshop in northern Uganda','Marcia coordinated logistics with Jesuit Refugee Service for a five-day workshop in Adjumani. Fifty-five young adults took part, exploring how listening to each other’s stories could help people rebuild trust after conflict.','marciaProject84')
add([66,50],'Apr 2020','Marcia remembers her father','Bill Ryan died on March 29, 2020. The following month, Marcia wrote about losing her father during the pandemic. Boston College’s Burns Library lists her essay in its collection of staff and student experiences.','marciaEssay84','billRyan')
add(66,'3 Jul 2020','A conversation about refugee work','Boston College listed Marcia as a panelist for a public discussion of Jesuit Refugee Service. Her work at the college connects students with community organizations where they practice ministry under supervision.','marciaPanel84','marciaStaff84')
add(36,'22 Feb 2025','The final home matches','Dickinson honored three seniors, Bradley Hennessy, Omar Ali and Aidan Ray, and graduate student Sam Knipp at the end of the squash team’s home schedule.','seniorDay')

library.gates=['CT Insider · Connecticut Association of Realtors scholarship, 2011','https://www.ctinsider.com/news/article/connecticut-association-of-realtors-presents-2076933.php']
add([44,46],'19 Jul 2011','A scholarship for Jake','The Connecticut Association of Realtors named Jake one of 44 recipients of its Raymond F. Gates Jr. Memorial Scholarship. A local report pictured Jake and his mother Janis together and described his plans to study mathematics and secondary education at the University of Miami.','gates')
Object.assign(library,{
 paulH:['Tribute Archive · Brother Paul Kevin Hennessy, CFC','https://www.tributearchive.com/obituaries/15076874/br.-paul-kevin-hennessy-cfc'],
 simonP:['Life Stories · Interview with Simon Pearce','https://lifestories.org/index/people/simon-pearce'],
 brothersP:['LoveYourBrain · Founders Kevin and Adam Pearce','https://www.loveyourbrain.com/press'],
 adamP:['LoveYourBrain · Adam Pearce named a CNN Hero','https://www.loveyourbrain.com/cnn-hero-pr'],
 pearceFamily:['Kevin Pearce · Family and siblings','https://en.wikipedia.org/wiki/Kevin_Pearce_(snowboarder)']
})
for(const i of extendedRoots){
 const a=people[i],b=people[a.trunk],parents=a.parents.map(x=>people[x].name).join(' and ')
 const ids=[i,a.partner,...a.children].filter(Number.isInteger)
 add(ids,'',a.name+' · '+a.branch+' family',a.name+' and '+b.name+' share parents, '+parents+'.'+(a.partner!==undefined?' Ancestry lists '+people[a.partner].name+' alongside '+a.name+'.':'')+(a.children.length?' Their family group includes '+a.children.map(j=>people[j].name).join(', ')+'.':''),i,...a.parents)
 for(const j of a.children){
  const q=people[j]
  if(q.partner===undefined)continue
  add([j,q.partner,...q.children],'',q.name+' and '+people[q.partner].name,'The family tree connects '+q.name+' to '+a.name+', a sibling of '+b.name+'.'+(q.children.length?' The children in this branch are Jake and Will’s second cousins through '+parents+'.':''),i,j,q.partner)
 }
}
add(relative(940).i,'1957','Mary and George in Locust Valley','Mary McDonnell and George Murnane married on May 2, 1957 in Manhattan. Their four children grew up in Locust Valley. Mary later became an enthusiastic golfer who often played with her grandchildren.','mary')
add(relative(940).i,'?','Why do Mary’s death dates differ?','The family tree lists 1990. Her funeral notice gives August 15, 2025 and matches both parents, her husband and all four children. This archive uses the notice’s date while keeping the discrepancy open for certificate review.',relative(940).i,'mary')
add(relative(914).i,'','A move to Chicago','Morgan, the ninth of the fourteen McDonnell children, served in the Navy and returned to Georgetown. In 1951 he moved to Chicago to open an office of the family brokerage.','morgan')
Object.assign(library,{
 paul92:['The Criterion · Paul’s presidential address, September 4, 1992, p. 20','https://www.criteriononline.com/files/1992/pdfs/19920904.pdf#page=20'],
 paul89film:['Notre Dame Archives · Louisville panel, 1989, VHS ALCW 78207-VH','https://archives.nd.edu/findaids/ead/index/retired/LCW053.HTM#94'],
 paul92film:['Notre Dame Archives · Greensboro presidential addresses, VHS ALCW 78229-VH','https://archives.nd.edu/findaids/ead/index/retired/LCW054.HTM#19'],
 paul95tape:['Notre Dame Archives · Brother Paul Hennessy, oral history, AMSM 23450','https://archives.nd.edu/findaids/ead/index/retired/MSM030.HTM#22'],
 paulBook:['Paul Kevin Hennessy, editor · A Concert of Charisms, Paulist Press, 1997','https://books.google.com/books/about/A_Concert_of_Charisms.html?id=JyoWfyMNkPgC'],
 paulRice:['The Florida Catholic · Graduation at Epiphany Cathedral, May 24, 2001, pp. A1 and A8','https://ufdcimages.uflib.ufl.edu/AA/00/08/22/62/00803/05-24-2001.pdf#page=1'],
 paulTampa:['Edmund Rice Christian Brothers North America · Province Newsletter, January 2013, p. 5','https://ercbna.org/atimo_s/publications/ERCBNA/201301.pdf#page=5'],
 paulCommunity:['Edmund Rice Christian Brothers North America · Province Newsletter, July 2020, p. 9','https://ercbna.org/atimo_s/publications/ERCBNA/202007.pdf#page=9']
})
{
 const paul=relative(1014)
 Object.assign(paul,{b:'19 May 1932',bp:'Far Rockaway, New York',d:'14 Jun 2020',dp:'Dobbs Ferry, New York',alias:'Brother Paul'})
 const event=(...args)=>add(paul.i,...args)
 event('11 Sep 1949','Joining the Christian Brothers','Paul was seventeen when he entered the Congregation of Christian Brothers, the order whose initials follow his name. He had attended All Hallows Elementary School and Cardinal Farley Military Academy in Rhinecliff, New York. He later returned to Cardinal Farley as principal and superior.','paulH')
 event('27 Jun 1958','Final vows and a life in education','Paul made his final vows in 1958. He earned a bachelor’s degree in English at Iona College, a master’s in theology at St. John’s University and a doctorate in theology at the Catholic University of America. At Iona he later taught religious studies and chaired the board of trustees.','paulH')
 event('1992','A first for the national conference','Paul was the first non-clerical president of the Conference of Major Superiors of Men. In Greensboro, North Carolina, he spoke about making room for contemplation in daily life. Notre Dame holds a video of the presidential addresses by Paul and Sister Donna Markham.','paul92','paul92film')
 event('c. 1995','Paul’s voice in the archives','Notre Dame lists an oral history with Brother Paul on digital audio tape, catalog number AMSM 23450. Its video collection also includes his 1989 panel in Louisville and his 1992 address in Greensboro. The catalog entries provide references for the recordings.','paul95tape','paul89film','paul92film')
 event('1997','A Concert of Charisms','Paul edited A Concert of Charisms, a collection of essays about how members of religious orders balance parish work with the missions of their own communities. Paulist Press published the book in 1997.','paulBook')
 event('20 May 2001','Nine graduates in Venice, Florida','Paul founded the Blessed Edmund Rice School for Pastoral Ministry in the Diocese of Venice. As its president, he addressed nine graduates at Epiphany Cathedral. They had spent three to five years studying part time, many while working in their parishes.','paulH','paulRice')
 event('2 Feb 2013','A gathering in Tampa','The Christian Brothers gathered in Tampa for a regional meeting. Their newsletter places Paul at the far right of the back row, beside Kevin Griffith. The issue is dated January, but the caption gives February 2 as the meeting date.','paulTampa')
 event('14 Jun 2020','Remembering Brother Paul','Paul died at age 88 in Dobbs Ferry. His memorial names his parents, John F. Hennessy and Dorothy O’Grady, his older brother John and sister-in-law Barbara, and all six of their children. Kathleen was his niece. John, Kevin, Peter, James and Dave were his nephews.','paulH','paulCommunity')
}
add([847,12788344392,12788344372,12788344373,12788344374,834].map(x=>relative(x).i),'','Four brothers in the Pearce family','Ancestry lists Patricia McDonnell and Simon Pearce with their four sons Andrew, Adam, David and Kevin. Published accounts call their mother Pia. The brothers descend from Thomas Murray McDonnell, Barbara’s brother.',relative(847).i,'pearceFamily','simonP')
add([834,12788344373].map(x=>relative(x).i),'2014','Brothers start LoveYourBrain','Kevin and Adam Pearce founded LoveYourBrain together in 2014. Adam took charge of daily operations and later received recognition as a CNN Hero.','brothersP','adamP')
addClan();clanHistory();makeKeys();plateHistory();laceHistory();discoveries();cousinFindings();brownFindings();archive14();landFindings();portraitSources20();burkeFindings();reunionFindings28();mahoneyFindings()
Object.assign(library,{
 kevin02:['Walnut Creek Racquet Club · The Court Reporter, December 2002, p. 6','https://www.wcrc.net/application/files/4015/8707/8563/wcrc-newsletter-200212.pdf#page=6'],
 kevin03:['Walnut Creek Racquet Club · The Court Reporter, March 2003, p. 6','https://www.wcrc.net/application/files/7015/8707/8564/wcrc-newsletter-200303.pdf#page=6'],
 kevin22:['Bay Area Senior Games · 2022 tennis results, p. 1','https://www.bayareaseniorgames.encoregames.org/pdf/2022/results-tennis.pdf#page=1'],
 kevin25:['Walnut Creek Racquet Club · The Court Reporter, June 2025, p. 3','https://www.wcrc.net/application/files/4117/4922/9341/wcrc-newsletter-202506.pdf#page=3']
})
add(33,'Nov 2002','Serving for the national title','Rain squeezed the entire championship into one Sunday. Walnut Creek played five times that day. In the final against Texas, Patti May and Kevin Hennessy broke serve at 2–2. Kevin then served out the match to give the club its first USTA national title. The club’s next report on Kevin records a singles title in Vacaville in January 2003.','kevin02','kevin03')
add([33,47],'2022','Kevin and Elaine take gold','The Bay Area Senior Games list Kevin and Elaine Hennessy as gold medalists in the 60s mixed doubles tennis event.','kevin22')
add(33,'Jun 2025','A close finish at sectionals','Walnut Creek’s men’s 65+ team lost just once during the season and swept its playoff 3–0. The team came within a tiebreak of the sectional final. Kevin appears fourth from the left in the club photograph.','kevin25')
Object.assign(library,{
 elainePhoto:['Eagle River Pickleball Association · Tournament Action','https://eagleriverpickleball.org/gallery/#tourney-gallery'],
 elaine18:['Huntsman World Senior Games · 2018 women’s pickleball doubles','https://seniorgames.net/results/2018/pickleball/doubles-women'],
 elaine24:['Huntsman World Senior Games · 2024 women’s pickleball doubles','https://seniorgames.net/results/2024/pickleball/doubles-women']
})
Object.assign(library,{
 ucla80:['UCLA · Southern Campus 1980, pp. 230–231','https://upload.wikimedia.org/wikipedia/commons/2/23/Southern_campus_%28IA_southerncampus1980univ%29.pdf#page=234'],
 ucla81:['UCLA · Southern Campus 1981, pp. 238–239','https://archive.org/details/southerncampus1981univ/page/n241/mode/2up'],
 ucla82:['UCLA · 1982 senior portraits, p. 331','https://archive.org/details/southerncampus1982univ/page/n334/mode/2up'],
 chapter81:['Gamma Phi Beta · The Crescent, Summer 1981, pp. 25–26','https://www.gpbarchives.org/wp-content/uploads/2017/08/1981_Summer.pdf#page=26'],
 chapter86:['Gamma Phi Beta · The Crescent, Fall 1986, p. 15','https://www.gpbarchives.org/wp-content/uploads/2017/08/1986_Fall.pdf#page=15'],
 wcDistrict09:['Walnut Creek Racquet Club · The Court Reporter, September 2009, pp. 6 and 8','https://www.wcrc.net/application/files/8015/8707/8724/wcrc-newsletter-200909.pdf#page=8'],
 wcCarmel09:['Walnut Creek Racquet Club · The Court Reporter, October 2009, p. 6','https://www.wcrc.net/application/files/8215/8707/8726/wcrc-newsletter-200910.pdf#page=6'],
 wcBenefit26:['Walnut Creek Racquet Club · The Court Reporter, August 2026, pp. 7, 11, 14 and 15','https://www.wcrc.net/application/files/6917/8560/9608/wcrc-newsletter-2026.08.pdf#page=7']
})
add(47,'1981','Elaine writes from UCLA','Writing in the summer issue of The Crescent, Elaine Landucci described a January formal aboard the Queen Mary and her UCLA chapter’s adoption of a koala at the Los Angeles Zoo. Her report begins at the bottom right of page 25 and ends with her byline at the top right of page 26. She appears in the chapter portraits in two UCLA yearbooks. The 1986 Alpha Iota list gives her married name, Elaine Landucci Hennessy.','chapter81','ucla80','ucla81','chapter86')
add(47,'1982','Communication Studies at UCLA','UCLA’s senior yearbook lists Elaine M. Landucci with a BA in Communication Studies. Her portrait appears on page 331, fourth down in the fifth column.','ucla82')
add(47,'2009','One word for her teammates','When captain Marianne Dundon told the Walnut Creek women’s 4.5 team to have fun, Elaine added “Smile.” The team swept all three district matches and finished second at sectionals in Carmel Valley, two sets short of nationals.','wcDistrict09','wcCarmel09')
add(47,'2026','The Longest Tennis Rally','Elaine and Scott Judy won Flight B at a tennis benefit for the Alzheimer’s Association. The tournament raised $14,596. The Walnut Creek newsletter spells her surname Hennesey in the results. Family confirmed her in three photographs from the event.','wcBenefit26')
add(47,'2024','Back on the podium with Denny Erardi','Elaine Hennessy and Denny Erardi took silver in women’s pickleball doubles at the 2018 Huntsman World Senior Games. Six years later the same pair won gold in the 4.0 division.','elaine18','elaine24')
Object.assign(library,{
 paulSchool26:['St. Ignatius · 1969 yearbook, p. 121','https://library.sfgenealogy.org/yearbook/St_Ignatius_College_Preparatory_School_1969_ia.pdf#page=121'],
 paulTeam26:['St. Ignatius · Cross-country, p. 99','https://library.sfgenealogy.org/yearbook/St_Ignatius_College_Preparatory_School_1969_ia.pdf#page=99'],
 rickPhoto26:['Panathlon Club Novara · Baseball flash, p. 126','https://www.panathlon-novara.it/50/126.pdf'],
 rickClub26:['Panathlon Club Novara · Beppe Guilizzoni, p. 129','https://www.panathlon-novara.it/50/129.pdf'],
 rickFinal26:['Riccardo Schiroli · The 1977 European final','https://riccardoschiroli.com/?p=4118'],
 rickScores26:['Batsweb · Italy’s national team, 1977–80','https://www.batsweb.org/Sport/Baseball/Nazionale/italia1977.htm']
})
add(land.paul,'1969','Paul’s school portrait in San Francisco','Two years before graduation, Paul sat for his St. Ignatius yearbook portrait in a jacket and tie. The school later identified him as a member of the class of 1971 in a photograph from his mother Norma’s 90th birthday.','paulSchool26','reunion18')
add([land.rick,47],'1977','Seven hitless innings in Haarlem','A blister forced Mike Romano out of the deciding game of the European Championship. Elaine’s brother Rick pitched seven hitless innings to finish their combined no-hitter and earn Italy a 1–0 win over the Netherlands. He also hit three home runs in the European tournament, tying Ted Alfieri for the team lead. In club play that year, Rick batted .440 for Novara and allowed just seven earned runs in 72 innings.','rickFinal26','rickPhoto26','rickEuro100','rickScores26','rickStats100')
add(land.rick,'1978','A 13–1 season for the Italian champions','Rick moved from Novara to Fortitudo Bologna. The team finished 31–5 and clinched the title against Parma in the last game. Rick threw six shutouts and struck out 96 batters in 126 innings. He also had 50 hits, his highest single-season total in Italy.','rickStats100','rickFort100','rickBibl100','rickTeam107')
const school35='https://library.sfgenealogy.org/yearbook/St_Ignatius_College_Preparatory_School_1963_ia.pdf#page='
Object.assign(library,{
 mikeSenior35:['St. Ignatius · 1963 senior portraits',school35+49],
 football35:['St. Ignatius · 1963 football roster',school35+96],
 basketball35:['St. Ignatius · 1963 basketball roster',school35+105],
 captain35:['St. Ignatius · Captain Mike Cronan',school35+108],
 basketGame35:['St. Ignatius · The Mission game',school35+106],
 trophy35:['Hans Peters / Anefo · Nationaal Archief, 929-2883','https://picryl.com/media/ek-honkbal-in-haarlem-italie-tegen-nederland-1-0-italiaanse-spelers-met-beker-fbc623'],
 talkOne35:['Templeton Historical Museum Society · Part 1','https://www.youtube.com/watch?v=Kb_jCgeQeZU'],
 talkTwo35:['Templeton Historical Museum Society · Part 2','https://www.youtube.com/watch?v=bPakyEear4k'],
 kate35:['Forgotten Grapes · Kate Dubost and Zach Raines','https://www.youtube.com/watch?v=J9OTiNc66RM'],
 kgw35:['KGW News · Caffe Mingo','https://www.youtube.com/watch?v=aNVPLg0mCMo'],
 fox35:['FOX 12 Oregon · Caffe Mingo and Barba Mingo','https://www.youtube.com/watch?v=blMh-Q1wcD4']
})
add(land.mike,'1963','Four seconds left against Mission','Mike Cronan played football and captained the St. Ignatius basketball team in San Francisco. In the game against Mission he sank a twisting jump shot with four seconds left to give the Wildcats the win. The school yearbook caught him in his number 10 jersey.','mikeSenior35','captain35','basketGame35','football35')
add(land.mike,'2024','Outside Caffe Mingo after the fire','Two Portland news crews spoke with Mike after a fire damaged Caffe Mingo and Barba Mingo. Mike talked about the 35 people who worked at the two restaurants and the support that poured in from their neighbors.','kgw35','fox35')
add([land.curt,land.eddie,land.carol,land.frankD,land.ray],'27 Oct 2022','Curt remembers his cousins Ed and Carol','At the Templeton Historical Museum Society, Curt Dubost walked through the family tree. He described his uncle Francis moving to San Francisco, named his cousins Carol and Ed, and recalled his father Ray’s life on the ranch. In the second recording he points out the brothers in a 1925 school photograph.','talkOne35','talkTwo35','dubFrank28')
add([land.curt,land.kate],'Sep 2026','Kate tells the winery’s story','In a conversation with Chris Kern, Kate Dubost and her son Zach Raines look back at the first years of winemaking on the family ranch.','kate35','dubRanch28')
siblingsOfParents()
// Append these two profiles after the established branches so all previous URLs keep their IDs.
function linkBrownPortraits(){
 const f=brownFamily
 Object.assign(library,{
  savinoFamily:['Basque Museum · Savino’s obituary, 1984','https://basquemuseum.eus/content/uploads/2018/04/Uberuaga20Savino20John201.jpg'],
  savinoFootball:['Basque Museum · Boise High football portrait, PDF page 94','https://www.euskadi.eus/contenidos/informacion/v2_publicaciones/es_publicac/adjuntos/legadoperdura.pdf#page=94'],
  bariniMemorial:['Idaho State Bar · The Advocate, September 2018, page 49','https://turtletalk.blog/wp-content/uploads/2018/10/current-issue-of-the-advocate.pdf#page=49']
 })
 function relative(key,name,kin,source,b,d,alias){
  const i=people.length
  people.push({i,id:'brown-'+key,first:name.split(' ')[0],name,kin,parents:[],children:[],b,d,bp:'',dp:'',alias,extended:true,brown:true,branch:'Brown & Fox',living:false,source})
  f.all.push(i)
  library[i]=library[source]
  f[key]=i
  return i
 }
 const sav=relative('savino','Savino John Uberuaga','Sandy’s father','savinoFamily','1917','1984','Sav Uberuaga')
 const lisa=relative('lisa','Lisa Antonia Barini-García','Savina and Julen’s mother','bariniMemorial','1960','2018','Lisa Barini-Garcia')
 function parent(child,id){people[child].parents.push(id);people[id].children.push(child)}
 parent(f.sandy,sav)
 Object.assign(people[lisa],{female:true,partner:f.patrick,pairRole:'Former spouse'})
 Object.assign(people[f.patrick],{partner:lisa,pairRole:'Former spouse'})
 for(const id of [f.grand2,f.grand3]){
  parent(id,f.patrick)
  parent(id,lisa)
 }
 // Their parents are known, so they no longer need the placeholder grandparent links.
 f.others=f.others.filter(i=>!people[i].parents.length)
 people[f.grand2].alias='Savina Barini'
 add([sav,f.sandy],'','Savino at Boise High','Sandy’s father Savino played football for Boise High in the 1930s. His obituary names Sandra Brown of Ketchum among his four children.','savinoFootball','savinoFamily')
 add([lisa,f.patrick,f.grand2,f.grand3],'','The Barini-Brown family','Lisa worked as a deputy public defender in Twin Falls, Idaho. The Idaho State Bar’s memorial names Patrick David Brown and their children, Savina and Julen.','bariniMemorial')
}
linkBrownPortraits()

// Yearbook scans use the one-based PDF page, including the front matter.
for(const [source,year,scan,printed] of [
 ['towerBoard42',1942,13],['tower43',1943,62,56],['towerForum50',1950,147],
 ['towerNotices52',1952,137,133],['towerChairs52',1952,167,163],
 ['barbCouncil169',1953,131,127],['barbKey169',1953,130,126],['tower53',1953,75,71],['towerCouncil53',1953,109],['tower55',1955,83,79],
 ['middSenior85',1985,277,273],['middTeam85',1985,181,177]
]){
 const midd=year===1985
 const book=midd?'Middlebury College · The Kaleidoscope':'Manhattanville College · Tower'
 const item=midd?'middlebury_kaleidoscope_1985':'mvilleyearbook'+year
 const pdf=midd?'s9.2_kaleidoscope_1985':item
 library[source]=[book+', '+year+(printed?', p. '+printed:'')+' (scan '+scan+')','https://archive.org/download/'+item+'/'+pdf+'.pdf#page='+scan]
}
add(92,'1942–43','On both sides of the yearbook','Charlotte helped run the business side of Tower as a junior. A year later, the editors devoted a page to the English major who rode in Central Park, wrote sonnets and organized the college’s nurses’ aides.','towerBoard42','tower43')
add(15,'1950–53','From Freshman Forum to Senior Class Council','Barbara served as a Freshman Forum officer at Manhattanville. By senior year she sat on the class council and headed the student Welfare committee. She majored in philosophy and minored in chemistry. Her classmates remembered her laugh and her love of dancing and tennis.','towerForum50','towerCouncil53','tower53')
add(134,'1955','Margie on the tennis team','Margaret Mary, known at Manhattanville as Margie, played varsity tennis and studied English and history. Her classmates remembered her quick wit and called her the last McDonnell to come through the college.','tower55')
add([35,380],'1985','Together on the Middlebury lacrosse team','Rod Fox wore number 26 at midfield. David Hennessy wore number 8 on attack and co-captained the team with Doug Price. Middlebury beat Trinity and Amherst to win the ECAC tournament. The yearbook shows Rod and David four places apart in the middle row.','middTeam85','lacrosse')

library.towerIndex50=['Manhattanville College · Tower, 1950, freshman index (scan 202)','https://archive.org/download/mvilleyearbook1950/mvilleyearbook1950.pdf#page=202']
add(15,'1950','Three teams on one page','Barbara played field hockey, basketball and lacrosse for her freshman class. All three team pictures appear together in Tower. In the lacrosse photograph she and T. Cadden kneel facing one another, their sticks crossed in front of the team. The captions use B. McDonnell. The freshman index and the Freshman Forum photograph give her full name.','tower1950scan134','towerIndex50','towerForum50')
add(15,'1950–53','Four years on the class council','Barbara appears in the class council photograph in each of her four Manhattanville yearbooks. In the first she sits at the far right of the front row. By senior year she is second from the left.','tower1950scan132','tower1951scan123','tower1952scan120','towerCouncil53')

// Ryan, Reed and Gacicia family records. Preserve the existing person IDs.
function addRyanRecords(){
 Object.assign(library,{
  janisStudy:['Realty.com · Janis Hennessy, education and interests','https://www.realty.com/real-estate-agents/31565/janis-hennessy'],
  janisBoard:['New Canaan Board of Realtors · Leadership','https://newcanaanbor.com/about/leadership/'],
  quincyList:['City of Quincy · Adult residents, 1950','https://archive.org/details/cityofquincyadul1950quin'],
  peterQuincy:['The Patriot Ledger · Peter P. Gacicia, 2015','https://www.legacy.com/us/obituaries/southofboston-ledger/name/peter-gacicia-obituary?id=17054891'],
  normaQuincy:['The Hingham Journal · Norma Gacicia, 2016','https://www.legacy.com/us/obituaries/wickedlocal-hingham/name/norma-gacicia-obituary?id=16811369'],
  lilyFinal:['Trinity Athletics · NESCAC championship, March 8, 2015','https://bantamsports.com/news/2015/3/8/3_8_2015_5582.aspx'],
  lilyColby:['Trinity Athletics · Colby game, January 30, 2015','https://bantamsports.com/news/2015/1/30/1_30_2015_5549.aspx']
 })
 for(const [book,year,item,pages] of [
  ['North Quincy High School · The Manet',1948,'manet1948nort',{nqSenior:41,nqChild:54}],
  ['College of the Holy Cross · Purple Patcher',1977,'purplepatcher1977coll',{hcPenney:161,hcLayout:211,hcCheer:222,hcKey:236,hcIndex:387}],
  ['Wilmington High School · The Oracle',1947,'wilmingtonhighsc1947unse',{whNurse:47}],
  ['Wilmington High School · The Oracle',1948,'wilmingtonhighsc1948unse',{whRyan:23,whCheer:41,whCouncil:46,whStaff:47,whCamera:50}],
  ...[[1944,{qhNorma:16,qhVote:51}],[1969,{qhSusan:53,qhCheer:128}],[1972,{qhPeter:64,qhState:98,qhStage:126,qhFootball:130}],[1976,{qhAlan:73,qhSoccer:142}]].map(([y,p])=>['Quincy High School · Goldenrod',y,'goldenrod'+y+'quin',p])
 ])for(const [key,scan] of Object.entries(pages))library[key]=[book+', '+year+' (scan '+scan+')','https://archive.org/download/'+item+'/'+item+'.pdf#page='+scan]
 function names(i,forms){
  otherNames20[i]=[...new Set([...(otherNames20[i]||[]),...forms])]
  people[i].alias=[people[i].alias,...forms].filter(Boolean).join(' ')
 }
 function relative(key,name,source,female,kin,forms=[],b='',d=''){
  const i=people.length
  people.push({i,id:'ryan-'+key,first:name.split(' ')[0],name,source,parents:[],children:[],b,d,bp:'',dp:'',female,extended:true,living:!d,kin,branch:'Ryan'})
  names(i,forms)
  library[i]=library[source]
 }
 function pair(a,b,children=[]){
  people[a].partner=b;people[b].partner=a
  people[a].pairRole=people[b].pairRole='Spouse'
  for(const i of children){
   people[i].parents=[a,b]
   for(const j of [a,b])people[j].children.push(i)
  }
 }
 relative('peter-p','Peter P. Gacicia','peterQuincy',false,'Father of Peter III',[],'11 Dec 1924','30 Nov 2015')
 relative('norma','Norma Ann DiTullio','normaQuincy',true,'Mother of Peter III',['Norma Gacicia','Norma Di Tullio','Norma Ann Di Tullio'],'25 Feb 1927','01 Mar 2016')
 relative('peter','Peter Gacicia','peterQuincy',false,'Grandfather of Peter III')
 relative('anna','Anna Rinella','peterQuincy',true,'Grandmother of Peter III',['Anna Gacicia'])
 relative('erminto','Erminto DiTullio','normaQuincy',false,'Grandfather of Peter III')
 relative('sue','Sue DiSalvo','normaQuincy',true,'Grandmother of Peter III',['Sue DiTullio'])
 relative('susan','Susan Gacicia','normaQuincy',true,'Sister of Peter III',['Susan A. Gacicia','Susan Wilbur'])
 relative('calvin','Calvin Wilbur','normaQuincy',false,'Susan’s husband')
 relative('alan','Alan P. Gacicia','peterQuincy',false,'Brother of Peter III',['Alan Gacicia'])
 relative('terese','Terese Gacicia','normaQuincy',true,'Alan’s wife')
 relative('jeannette','Jeannette Matarazzo','normaQuincy',true,'Norma’s sister')
 relative('eleanor','Eleanor Giacomozzi','normaQuincy',true,'Norma’s sister')
 relative('lin','Lin Reed','reed12',true,'Tim’s wife')
 relative('diane','Diane Reed','reed12',true,'Dave’s wife')
 relative('debbie','Debbie Reed','reed12',true,'Paul’s wife')
 for(const i of [516,517,518,519,525])people[i].living=false
 for(const i of [514,515])people[i].bp='Quincy, Massachusetts'
 for(const i of [524,525])people[i].sibling=515
 pair(516,517,[514]);pair(518,519,[515]);pair(514,515,[520,65,522])
 pair(64,65);pair(520,521);pair(522,523)
 pair(349,526);pair(350,527);pair(351,528)
 names(64,['Penny E. Ryan','Penny Ryan','Penney Ryan','Penny Gacicia'])
 names(157,['Terry Ryan','Terri Ryan','Terri Reed'])
 names(51,['Eleanor McGuire','Eleanor Ryan','Eleanor McGuire Ryan'])
 names(54,['Frank J. McGuire'])
 add(46,'','From Vermont to Connecticut','Janis earned a bachelor’s degree in business at Trinity College of Vermont. She also earned a paralegal certificate from the University of Connecticut.','janisStudy')
 add(46,'','A favorite walk in New Canaan','Janis likes to explore New Canaan’s parks and land trusts on foot. She also plays paddle tennis at Waveny and pickleball at Mead Park.','janis','janisBoard')
 add([51,54,55],'1948','The McGuires in North Quincy','The address beside Eleanor’s senior portrait matches the home of Frank J. and Ellen R. McGuire in Quincy’s register. The same yearbook pairs the graduating class with childhood pictures. Eleanor is number 37.','nqSenior','nqChild','quincyList')
 add(51,'1948','From the chorus to the tennis court','Eleanor sang in the chorus and glee club at North Quincy High. Her senior entry also lists riding, tennis and the Nurses’ Career Club.','nqSenior')
 add(51,'','Twenty years in the courts','After North Quincy High, Eleanor graduated from the Katherine Gibbs School in Boston. She held a Massachusetts insurance broker’s license and spent twenty years working for the state court system. She belonged to the Quincy Historical Society and supported the Boston Symphony.','eleanorRyan')
 add(64,'1977','French, cheerleading and the yearbook','Penney studied French at Holy Cross, chaired Purple Key and joined the cheerleaders. She helped lay out the very yearbook that gives her name two spellings. The photo caption says Penny E. Ryan, while the senior directory lists Penney E. Ryan of Quincy and her membership in Phi Sigma Iota.','hcIndex','hcLayout','hcPenney')
 add(157,'1947–48','Terry kept scrapbooks','Theresa’s Wilmington High entry gives her nickname as Terry. She liked making scrapbooks and wanted to travel. She joined the camera club, worked on The Oracle and served as student council secretary.','whRyan','whCamera','whStaff','whCouncil')
 add([157,349,350,351,526,527,528],'','Three sons and their families','Theresa loved to host dinner parties and worked in a specialty kitchen shop. Her memorial names Tim and Lin, Dave and Diane, and Paul and Debbie. By 2024 the family included five grandchildren and ten great-grandchildren.','reed12')
 add([514,516,517],'1924','One of twelve','Peter and Anna Rinella Gacicia raised a family of twelve children. Their son Peter grew up in Quincy, served in the Navy during World War II and went on to study business at Boston University.','peterQuincy')
 add([515,518,519,524,525],'','Norma and her sisters','Norma’s parents were Erminto DiTullio and Sue DiSalvo. Her memorial names her sisters Jeannette Matarazzo and Eleanor Giacomozzi.','normaQuincy')
 add(515,'1944','The dependable advertising manager','Norma managed advertising for Goldenrod at Quincy High School. Her classmates voted her most dependable. She went on to work for Lauria Real Estate in Braintree for more than thirty years and served on the board of Quincy City Hospital.','qhNorma','qhVote','normaQuincy')
 add([514,515],'','A family project on telethon nights','Peter worked as an independent insurance agent in Quincy. He and Norma helped organize the Jerry Lewis telethons that raised money for muscular dystrophy.','peterQuincy','normaQuincy')
 add([514,515,520,521,65,64,522,523,68,69,70],'','Peter and Norma’s three children','Peter and Norma’s family notices name their children and spouses together. Susan married Calvin Wilbur, Peter III married Penney Ryan and Alan married Terese. The grandchildren named in the notices include Penney and Peter’s children Sam, Ben and Lily.','peterQuincy','normaQuincy','trinity')
 add(520,'1969','Leading the Quincy cheerleaders','Susan served as co-head cheerleader and treasurer of the French Club. She was also a student council delegate and helped plan the senior prom.','qhSusan','qhCheer')
 add(65,'1972','On stage and on the field','Peter played football and tennis and wrestled at Quincy High. He also joined the science and French clubs. Goldenrod pictures him with the Page and Stage group and with two classmates selected for Boys State.','qhPeter','qhState','qhStage','qhFootball')
 add(522,'1976','Soccer and swimming','Alan played three years of soccer at Quincy High and joined the swim team in his senior year. His soccer teammates posed in front of the school for Goldenrod.','qhAlan','qhSoccer')
 add(70,'30 Jan 2015','Eighteen seconds later','Colby took the lead against Trinity. Just eighteen seconds later, Lily tied the game.','lilyColby')
 add(70,'8 Mar 2015','A first championship for Trinity','Lily captained Trinity’s women’s hockey team and assisted on the opening goal against Middlebury. Trinity won in overtime to bring home the program’s first NESCAC championship.','lilyFinal','trinity')
}
addRyanRecords()

// The Bronx lawyer and the Queens salesman share a name. Keep the couples separate.
function francisRecords(){
 const city='https://a860-historicalvitalrecords.nyc.gov/view/'
 const ww='https://worldwartwoveterans.org/wp-content/uploads/2022/01/On-the-way-a-historical-narrative-of-the-Twothirtieth-230-Field-Artillery-Battalion-Thirtieth-Infantry-Division-16-February-1942-to-8-May-1945.pdf'
 Object.assign(library,{
  fxMarriage:['NYC Municipal Archives · John and Norah, Manhattan marriage 8745, both sides',city+'8343609'],
  fxJohn:['NYC Municipal Archives · John, Manhattan birth 25624, 1902',city+'1364944'],
  fxBronx:['NYC Municipal Archives · Frank Hennessey, Bronx birth 6699, 1907',city+'1900767'],
  fxManhattan:['NYC Municipal Archives · Frances Hennessy, Manhattan birth 57351, 1907',city+'1900782'],
  fxLawyer:['NYC Municipal Archives · Hennessy and Berrian, Bronx license 5128, 1920',city+'12085542'],
  fxDeath:['NYC Municipal Archives · Francis X. Hennessy, Bronx death 6954, 1948',city+'7415879'],
  fxQueens:['National Archives · 1940 Queens census, sheet 15B, lines 58–61','https://nara-1940-census.s3.us-east-2.amazonaws.com/population-schedules/ny/queens-county/ed/41-383/m-t0627-02728-00376.jpg'],
  fxWar:['On the Way · Battery historians, scan 9',ww+'#page=9'],
  fxRoster:['On the Way · 230th Field Artillery Battalion roster, scan 134',ww+'#page=134']
 })
 function person(name,source,b,d,female,parents,kin,alias){
  const i=people.length
  people.push({i,id:'fx-'+i,name,first:name.split(' ')[0],source,parents:[...parents],children:[],b,d,bp:'',dp:'',female,extended:true,living:false,kin,branch:'Hennessy',alias:alias.join(' ')})
  for(const k of parents)people[k].children=people.filter(q=>q.parents.includes(k)).map(q=>q.i)
  library[i]=library[source];otherNames20[i]=alias
  return i
 }
 const uncle=person('Francis Xavier Hennessy','fxDeath','Abt 1887','06 Jul 1948',false,[3,4],'John Joseph’s brother',['Francis X. Hennessy','Francis Hennessy Sr.'])
 Object.assign(people[uncle],{bp:'New York City',dp:'Bronx, New York',pairRole:'Spouse'})
 const caroline=person('Caroline V. Berrian','caroline39','1891','1965',true,[],'Francis’s wife',['Caroline Hennessy','Caroline Berrian'])
 people[caroline].partner=uncle;people[uncle].partner=caroline
 const junior=person('Francis X. Hennessy Jr.','fxRoster','1922','1981',false,[uncle,caroline],'Francis and Caroline’s son',['Francis Hennessy Jr.'])
 for(const [i,forms] of [[488,['Frank Hennessey','Frank Hennessy','Francis X. Hennessy']],[491,['Maureen Hennessy']],[5,['Nora McCarthy','Nora Hennessey']],[2,['John Hennessey']]]){
  otherNames20[i]=[...new Set([...(otherNames20[i]||[]),...forms])]
  people[i].alias=[people[i].alias,...forms].filter(Boolean).join(' ')
 }
 // Keep the family transcription in the narrative until the full name can be verified.
 Object.assign(people[488],{b:'1907',bp:'New York City'})
 add([488,2,5],'10 Sep 1907','A Bronx birth recorded as Frank','Bronx certificate 6699 records Frank Hennessey, son of John Hennessey and Nora McCarthy. His father was a policeman. The return says Nora had one previous child and two children living. The parents and birth order make this the strongest match for John Francis’s younger brother. The certificate gives only the name Frank.','fxBronx','fxMarriage',488)
 add(488,'1907','Why the October date is uncertain','The family tree gives October 31 in Manhattan. Certificate 57351 for that date belongs to Frances Hennessy, a girl with different parents. The September Bronx record remains a likely identification.','fxManhattan','fxBronx',488)
 add([1,2,5],'14 Jun 1902','John’s middle name on the birth return','A Manhattan return for the birthday in the family tree names John and Nora McCarthy and records their first child. The handwritten name reads John Anthony. Later records in this family use John Francis. The middle name remains an open question.','fxJohn',1)
 add([489,490,491],'1935','A move from Massachusetts','When the census taker visited Ridgewood in 1940, all four members of the Hennessy household gave Winthrop in Suffolk County, Massachusetts, as their home five years earlier.','fxQueens')
 add([489,490,491],'1940','Selling gas and oil in Queens','Francis worked as a salesman in the gas and oil business. The census records one year of college and 52 weeks of work in 1939. Francis and Adele rented their Menahan Street home for $35 a month.','fxQueens')
 add([488,uncle,caroline],'7 Sep 1920','The lawyer who married Caroline','Two men in this family shared the name Francis Xavier Hennessy. The Bronx license for Caroline Berrian identifies her groom as a 33-year-old lawyer, the older Francis. His nephew, John Francis’s brother, was still a boy.','fxLawyer','fxDeath','fxBronx')
 add([uncle,2,3,4],'1920','The brothers’ marriage records','John Joseph’s 1901 marriage return and Francis Xavier’s 1920 license both name John Hennessy and Catherine Murphy as the groom’s parents. The family tree identifies the men as brothers.','fxMarriage','fxLawyer','older39',2)
 add([uncle,caroline],'6 Jul 1948','Caroline signed his death certificate','Francis practiced law in New York and served in the First World War. His wife Caroline gave the information for his death certificate. It records his burial at Gate of Heaven Cemetery on July 9. It gives January 24, 1887 as his birth date. His age on the marriage license also points to 1887, while the family tree gives January 27, 1889.','fxDeath','fxLawyer','older39')
 add([junior,uncle,caroline],'1922','Another Francis in the Bronx','The family tree names Francis X. Hennessy Jr. as the son of Francis and Caroline. His battalion roster lists the same Crosby Avenue home as his father’s death certificate.','older39','caroline39','fxRoster','fxDeath')
 add(junior,'1945','Writing the history of Battery A','The history of the 230th Field Artillery Battalion, On the Way, credits Corporal Francis X. Hennessy as the historian for Able Battery. The roster identifies Francis X. Hennessy Jr. in Battery A.','fxWar','fxRoster')
}
francisRecords()

// Lisa's family. Family-tree statements are distinguished from the two Worcester households.
function worcesterRecords(){
 const base='https://www.ancestry.com/family-tree/person/tree/31301314/person/'
 const ma='https://nara-1940-census.s3.us-east-2.amazonaws.com/population-schedules/ma/worcester-county/ed/'
 Object.assign(library,{
  robert56:['Ancestry · Robert Brendan Burke',base+'12418501276/facts'],
  cynthia56:['Ancestry · Cynthia Thoreen',base+'12418501275/facts'],
  william56:['Ancestry · William Herbert Burke',base+'26664446790/facts'],
  clara56:['Ancestry · Lydia Clara L. Moore',base+'26661446869/facts'],
  memorial56:['Doane, Beal & Ames · Cynthia Burke, West Harwich, 2016','https://www.dignitymemorial.com/obituaries/west-harwich-ma/cynthia-burke-7171886'],
  burke40:['National Archives · Worcester, 1940, district 23-211, sheet 6B, lines 55–63',ma+'23-211/m-t0627-01719-00725.jpg'],
  thoreen40:['National Archives · Worcester, 1940, district 23-7, sheet 4B, lines 44–48',ma+'23-7/m-t0627-01712-00164.jpg'],
  thoreen50:['National Archives · Worcester, 1950, district 30-343, sheet 21, lines 23–28','https://nara-1950-census.s3.us-east-2.amazonaws.com/1950census/43290879-Massachusetts/43290879-Massachusetts-120698/43290879-Massachusetts-120698-0022.jpg'],
  leeBU:['Boston University · Alumni listing, Lee F. Burke, scan 24','https://open.bu.edu/server/api/core/bitstreams/023cbc7b-086a-450b-989a-e6311ec976e6/content#page=24']
 })
 function relative(key,name,source,kin,female=false,b='',d='',forms=[],branch='Burke'){
  const i=people.length
  people.push({i,id:'worcester-'+key,name,first:name.split(' ')[0],source,kin,parents:[],children:[],b,d,bp:'',dp:'',female,extended:true,branch,living:!d&&!['clara','lee','mary'].includes(key),alias:forms.join(' ')})
  library[i]=library[source]
  if(forms.length)otherNames20[i]=forms
  return i
 }
 const rob=relative('robert','Robert Brendan Burke','robert56','Lisa’s father',false,'27 Aug 1917','2 Apr 1993',['Robert B. Burke','Robert Burke'])
 const cyn=relative('cynthia','Cynthia Thoreen','cynthia56','Lisa’s mother',true,'7 May 1927','14 Nov 2016',['Cynthia Burke','Cynthia Thoreen Burke','Cynthia T. Burke'],'Thoreen')
 library.robertJr172=['Ancestry · Robert Brendan Burke Jr., family tree',base+'26661445159/facts']
 const jr=relative('robert-jr','Robert Brendan Burke Jr.','robertJr172','Lisa’s brother',false,'1953','',['Robert Burke Jr.','Robert B. Burke Jr.','Robert B Burke Jr','Rob Burke'])
 people[jr].bp='Worcester, Massachusetts'
 library.shelley170=['Ancestry · Shelley Burke, family tree',base+'400051124061/facts']
 const shelley=relative('shelley','Shelley Burke','shelley170','Lisa’s sister',true,'1958','',['Michelle Burke Gallagher','Michelle Gallagher','Shelley Gallagher','Shelly Burke'])
 const will=relative('william','William Herbert Burke','william56','Robert’s father',false,'1883','1957',['William H. Burke'])
 const clara=relative('clara','Lydia Clara L. Moore','clara56','Robert’s mother',true,'1888','',['Clara M. Burke','Clara Burke','Lydia Burke','Lydia Clara Burke'])
 const carl=relative('carl','Carl F. Thoreen','cynthia56','Cynthia’s father',false,'1905','1954',['Carl Thoreen'],'Thoreen')
 const con=relative('constance','Constance E. Perry','cynthia56','Cynthia’s mother',true,'1907','2001',['Constance Thoreen','Constance Perry','Constance P. Thoreen'],'Thoreen')
 library.patNotice179=['Telegram & Gazette · Patricia Thoreen Gager, April 7, 2010, p. 14','https://www.newspapers.com/image/1361811518/']
 const pat=relative('patricia','Patricia Thoreen','patNotice179','Cynthia’s sister',true,'2 Feb 1930','1 Apr 2010',['Patricia Thoreen Gager','Patricia T. Gager','Patricia Gager','Pat Gager','Patti Gager','P.T. Gager','Mrs. John Gager'],'Thoreen')
 const carol=relative('carol','Carol M. Thoreen','thoreen40','Cynthia’s sister',true,'','',['Carol Thoreen'],'Thoreen')
 const chris=relative('christine','Christine Thoreen','thoreen50','Cynthia’s sister',true,'','',[],'Thoreen')
 const lee=relative('lee','Lee F. Burke','burke40','Robert’s brother',false,'1916','',['Lee Burke'])
 const mary=relative('mary','Mary Burke','burke40','Robert’s sister',true)
 const ann=relative('ann','Ann V. Burke','burke40','Robert’s sister',true,'','',['Ann Burke'])
 const james=relative('james','James M. Burke','burke40','Robert’s brother',false,'','',['James Burke'])
 const claire=relative('claire','Claire L. Burke','burke40','Robert’s sister',true,'','',['Claire Burke'])
 function household(a,b,children){
  people[a].partner=b;people[b].partner=a;people[a].pairRole=people[b].pairRole='Spouse'
  for(const p of [a,b])people[p].children=children.slice()
  for(const c of children)people[c].parents=[a,b]
 }
 household(rob,cyn,[jr,48,shelley])
 household(will,clara,[lee,rob,mary,ann,james,claire])
 household(carl,con,[cyn,pat,carol,chris])
 Object.assign(people[rob],{bp:'Worcester, Massachusetts',dp:'West Dennis, Massachusetts'})
 people[cyn].dp='Harwich Port, Massachusetts'
 people[48].bp='Hyannis, Massachusetts'
 Object.assign(people[will],{bp:'County Kerry, Ireland',dp:'Worcester, Massachusetts'})
 people[clara].bp='Fitchburg, Massachusetts'
 add([48,rob,cyn,jr],'1954','The Burkes on Cape Cod','Robert Brendan Burke and Cynthia Thoreen both grew up in Worcester. The family tree places their daughter Lisa’s birth in Hyannis.','robert56','cynthia56',48,'thoreen40','burke40')
 add(jr,'1953','Robert Brendan Burke Jr. in Worcester','The Massachusetts birth index lists Robert Brendan Burke Jr. in Worcester in 1953 and points to volume 205, page 282. His full name, including Jr., appears in the index. The family tree estimates 1952.','burkeBirth172','robertJr172')
 add(jr,'1940','His parents in two Worcester households','Robert Jr.’s father was 22 and had completed two years of college. He lived with his parents, William and Clara, and six siblings on Pleasant Street. Elsewhere in Worcester, his future wife Cynthia Thoreen was 12 and had completed seventh grade.','burke40','thoreen40')
 add(jr,'1950','His mother and aunt in banking','Before Robert began his banking career, his mother Cynthia and her sister Patricia each reported a 40-hour week at a bank. The census lists Cynthia in a stenographic department and Patricia in an office. Their father Carl sold cars.','thoreen50')
 add([48,cyn,pat,carol,carl,con],'1940','Cynthia and her sisters in Worcester','Cynthia was twelve when the census taker visited Carl and Constance Thoreen in April. She was in school, as were her sisters Patricia, ten, and Carol, seven. Carl sold automobiles.','thoreen40')
 add([48,cyn,pat,carol,chris,carl,con],'1950','Two sisters in banking','Ten years later, the census lists four Thoreen daughters. Cynthia, 22, worked in a bank’s stenographic department and Patricia, 20, in a bank office. Each reported a 40-hour week. Carol was 17 and the youngest, Christine, was still a baby. The record does not name the banks.','thoreen50')
 add([48,cyn,rob],'2016','Harwich Port and West Dennis','Robert’s family profile places him in West Dennis at his death in 1993. Cynthia’s places her in Harwich Port. Her West Harwich funeral notice gives May 7, 1927 and November 14, 2016, matching both dates on the family profile. Lisa wrote to her classmates about renovating a house in Harwich Port.','robert56','cynthia56','memorial56','csc12B')
 add([48,rob,will,clara,lee,mary,ann,james,claire],'1940','Seven children on Pleasant Street','William and Clara Burke shared their Worcester home with Lee, Robert, Philip, Mary, Ann, James and Claire. William and Lee both practiced law. The census calls Robert’s mother Clara M. Burke. The family tree gives her longer name as Lydia Clara L. Moore.','burke40','robert56','clara56')
 add([rob,lee,will],'1940','Two lawyers in one household','William practiced privately and Lee worked in a law office. Boston University lists Lee F. Burke with the same Pleasant Street address as the census, next to the class designations B37 and L39.','burke40','leeBU')
 add([48,rob,burke.philip,burke.greg],'1940','A clue to the Holden cousins','Robert’s brother Philip B. Burke appears directly below him on the Worcester census, aged 20. Gregory Burke’s father was Dr. Philip B. Burke. Lisa called Gregory her cousin in his guestbook. These records suggest a connection, but a record naming the doctor’s parents would settle it.','burke40','gregB','billyB')
}
worcesterRecords()

// Grant Avenue households, family memorials and the Omaha lead.
function grantAvenue57(){
 const f=land
 Object.assign(library,{
  grant57:['National Archives · San Francisco, April 14, 1950, district 38-8, sheet 30, lines 14–24','https://nara-1950-census.s3.us-east-2.amazonaws.com/1950census/43290879-California/43290879-California-127862/43290879-California-127862-0031.jpg'],
  widow57:['Polk’s 1948–49 · Laura Etcheberry, widow of Mark','https://ldsgenealogy.com/CA/books/Polks-Crocker-Langley-San-Francisco-city-directory-1948-49-part-223.htm'],
  laura57:['Polk’s 1958 · Laura Etcheberry on Grant Avenue','https://ldsgenealogy.com/CA/books/Polks-San-Francisco-San-Francisco-County-Calif-city-directory-1958-part-310.htm'],
  mark57:['Valente, Marini, Perata & Co. · Mortuary index, page 85','https://www.cagenweb.org/sanmateo/Mortuary%20File_smcgs.pdf#page=85'],
  vote57:['California Secretary of State · Official statement of vote, page 3','https://elections.cdn.sos.ca.gov/sov/2003-special/sum.pdf#page=3'],
  heart57:['Society of the Sacred Heart · 2016–17 annual report, page 52','https://rscj.org/system/files/publications/attachments/rscj_usc_annual_report_2016-17.pdf#page=52'],
  marriage57:['Omaha Area Marriages & Anniversaries · Duggan, entry 100760','https://omahamarriages.wordpress.com/dr-dz/'],
  births57:['California Birth Index · Mary Beth McMahon and related index entries','https://californiabirthindex.org/birth/mary_beth_mcmahon_born_1951_4442518']
 })
 function relative(key,name,kin,female,source){
  const i=people.length
  people.push({i,id:'land-'+key,name,first:name.split(' ')[0],female,kin,source,land:true,extended:true,branch:'Etcheberry',parents:[],children:[],b:'',d:'',bp:'',dp:'',living:false,alias:''})
  f[key]=i;library[i]=library[source];return i
 }
 const elder=relative('lauraE','Laura Etcheberry','Laura Serratto’s mother',true,'grant57')
 const mark=relative('markE','Mark Etcheberry','Laura Etcheberry’s husband',false,'widow57')
 Object.assign(people[elder],{partner:mark,bp:'Spain',children:[f.laura]})
 people[mark].partner=elder
 people[f.laura].parents=[elder]
 people[f.shan].kin='Dennis’s sibling'
 people[f.linda].alias+=' Linda Landucci McMahon Linda J. Landucci'
 otherNames20[f.linda]=[...new Set([...(otherNames20[f.linda]||[]),'Linda Landucci McMahon','Linda J. Landucci'])]
 const home=[f.linda,f.philip,f.norma,f.stefano,f.delfina,f.anne,f.mingo,f.laura,f.lauren,elder]
 add([...home,47,f.steph,f.philMc],'14 Apr 1950','Two little cousins on Grant Avenue','On April 14 the census taker recorded three families in a row. Three-year-old Lauren lived with Dominic and Laura Serratto. The next household included the girls’ grandparents and their aunt Ann. Then came Philip and Norma Landucci and their two-year-old daughter Linda. Look for Lauren on line 16 and Linda on line 24.','grant57','grant18','grantS18','norma')
 add([f.linda,f.philip,f.norma,f.anne,47,f.rick,f.paul],'1950','Work in the family','The census calls Linda’s father Philip the proprietor of an ironworks. Six lines above Linda’s name is her grandfather Stephen, listed as Stefano in the city directory. Her aunt Ann worked as a Dictaphone operator for a gas and electric company.','grant57','iron18','works18')
 add([elder,mark,f.laura,f.mingo,f.lauren,f.chris],'1948–1958','Two generations named Laura','The 1950 census names Laura Etcheberry, 61, as Dominic Serratto’s mother-in-law. Born in Spain, she lived with her daughter Laura, Dominic and little Lauren. The 1948–49 directory calls her Mark’s widow. The 1958 directory still lists her at the same Grant Avenue address.','grant57','widow57','laura57')
 add([mark,elder],'?','A possible Holy Cross burial','A San Francisco mortuary index lists a Mark Etcheberry, aged 53, on November 4, 1944 and names Holy Cross. The index gives no spouse. The original mortuary file in volume 14, page 493 could help identify him.','mark57','widow57')
 entries.at(-1).showInStory=true
 add([f.linda,f.dennis,f.steph,f.philMc],'2010','Cheering on local teams','Dennis’s family recalled how he and Linda followed local high school and college teams. At St. Cecilia’s in San Francisco he trained altar servers. His family remembered his stories about everything from golf to politics.','den18')
 const election=entries.find(e=>e.refs.includes('ballot18')&&e.ids.includes(f.dennis))
 election.ids.push(f.linda,f.steph,f.philMc)
 election.title='Dennis runs for governor'
 election.body='In California’s 2003 recall election, Linda’s husband Dennis ran to succeed Governor Gray Davis. Voters saw his occupation listed as banker. The final state tally gives Dennis Duggan McMahon 591 votes.'
 election.refs.push('vote57')
 add([f.linda,f.dennis],'2016–17','A family remembrance','The Society of the Sacred Heart lists Linda Landucci McMahon and her family among those remembering Colleen A. McMahon and Sister Mary McMahon. The report does not specify how the families knew each other.','heart57')
 add([f.maryJ,f.frank,f.dennis,f.linda,f.steph,f.philMc],'?','Where did the name Duggan come from?','An Omaha marriage index pairs Mary J. Duggan and Francis H. McMahon in December 1943. Dennis Duggan McMahon was born in Omaha the following year. His family named his parents as Mary Jeanne and Dr. Frank McMahon. California birth records also pair McMahon and Duggan for four names that fit his siblings. The marriage record itself could confirm the couple’s identities.','marriage57','den18','births57')
 entries.at(-1).showInStory=true
}
grantAvenue57()

// Brown siblings and the Henken family. Keep the existing profile IDs stable.
function brownBrothers58(){
 const f=brownFamily
 Object.assign(library,{
  tim58:['Wood River Valley Artist Studio Tour · Tim Brown','https://artiststudiotour.com/tim-brown-2/'],
  home58:['Sun Valley Magazine · A Sun Valley Solar House, photographs by Tim Brown','https://sunvalleymag.com/articles/a-sun-valley-solar-house/'],
  dream58:['Sun Valley Magazine · Dream Homes, photographs by Tim Brown','https://sunvalleymag.com/articles/dream-homes-2/'],
  calendar58:['Idaho Mountain Express · Sun Valley Exposed, August 2003','https://archives.mtexpress.com/2003/03-08-20/03-08-20svexposed.htm'],
  cup58:['Idaho Mountain Express · 2002 Kindercup results','https://archives.mtexpress.com/2002/02-03-06/02-03-06kindercup.htm'],
  start58:['Idaho Mountain Express · Waverly at the start, photo by Willy Cook','https://archives.mtexpress.com/2002/02-03-06/index.htm'],
  race58:['Idaho Mountain Express · 2003 Kindercup results','https://archives.mtexpress.com/2003/03-03-12/03-03-12kindercup.htm'],
  henken58:['The Washington Post · Dr. E. Marvin Henken, 2007','https://www.legacy.com/us/obituaries/washingtonpost/name/e-henken-obituary?id=5605655'],
  covel58:['The Emanuel Synagogue · Eleanor Henken, May 2024, page 5','https://emanuelsynagogue.org/wp-content/uploads/2024/04/Emanuel-News-May2492219.pdf#page=5'],
  stage58:['Idaho Shakespeare Festival · 2020 annual giving, PDF pages 86 and 88','https://idahoshakespeare.org/wp-content/uploads/2020/07/20-0724-2020-Program-fnl.pdf#page=86'],
  board58:['Idaho Shakespeare Festival · Advisory board, 2020, PDF page 18','https://idahoshakespeare.org/wp-content/uploads/2020/07/20-0724-2020-Program-fnl.pdf#page=18'],
  marla58:['Martindale · Marla Sari Henken, education and law practice','https://www.martindale.com/attorney/marla-sari-henken-896093/']
 })
 function person(name,kin,female,living=false,source='henken58'){
  const i=people.length
  people.push({i,id:'henken-'+i,name,kin,female,first:name.replace(/^Dr\. /,'').split(' ')[0],parents:[],children:[],b:'',d:'',bp:'',dp:'',living,source,alias:'',branch:'Henken',extended:true,brown:true})
  f.all.push(i);library[i]=library[source];return i
 }
 function pair(a,b){
  people[a].partner=b;people[b].partner=a
  people[a].pairRole=people[b].pairRole='Spouse'
 }
 function family(ids,...parents){
  for(const i of ids){
   for(const p of parents){
    if(!people[i].parents.includes(p))people[i].parents.push(p)
    if(!people[p].children.includes(i))people[p].children.push(i)
   }
  }
 }
 function names(i,...aliases){
  otherNames20[i]=[...new Set([...(otherNames20[i]||[]),...aliases])]
  people[i].alias=[people[i].alias,...aliases].join(' ').trim()
 }
 const {tim,matt,pair1:marla,grand4:barrett,grand5:waverly,grand6:leah,grand7:cait}=f
 const marvin=person('Dr. E. Marvin Henken','Marla’s father',false)
 const eleanor=person('Dr. Eleanor Covel Henken','Marla’s mother',true,false,'covel58')
 const samuel=person('Samuel Henken','Marvin’s father',false)
 const rose=person('Rose Henken','Marvin’s mother',true)
 const deb=person('Dr. Deborah B. Henken','Marla’s sister',true,true)
 const david=person('H. David Henken','Marla’s brother',false,true)
 people[marvin].d='13 Dec 2007'
 Object.assign(people[tim],{b:'1963',bp:'Sun Valley, Idaho'})
 Object.assign(people[marla],{kin:'Matthew’s wife',female:true})
 pair(marvin,eleanor);pair(matt,marla)
 people[samuel].partner=rose;people[rose].partner=samuel;people[samuel].pairRole=people[rose].pairRole="Co-parent"
 family([marvin],samuel,rose)
 family([deb,david,marla],marvin,eleanor)
 family([barrett,waverly],tim)
 family([leah,cait],matt,marla)
 Object.assign(people[f.pair0],{female:true,kin:'Steven’s wife'})
 pair(f.steven,f.pair0)
 family([f.grand0,f.grand1],f.steven,f.pair0)
 names(f.pair0,'Jeralyn J. Jones','Dr. Jeralyn Jones','Jeralyn Jones MD')
 f.others=f.others.filter(i=>!people[i].parents.length)
 names(f.steven,'Steve Brown')
 names(tim,'Tim Brown','Tim Brown Media');names(matt,'Matt Brown')
 names(marla,'Marla S. Henken','Marla Sari Henken')
 names(cait,'Caitlin Brown');names(eleanor,'Eleanor Henken','Eleanor Covel')
 names(marvin,'E. Marvin Henken','Marvin Henken')
 for(const i of [barrett,waverly,leah,cait])people[i].female=true
 add([tim,barrett,waverly],'1963','From Sun Valley to the camera','Tim was born at Sun Valley Hospital. He studied fine art photography at the University of Arizona and earned a Bachelor of Fine Arts at Brooks Institute of Photography in Santa Barbara. His work in photography and video has taken him from Sports Illustrated and Patagonia to CNN and The New York Times.','tim58')
 add([tim],'2003','Photographing for local history','Tim was one of the photographers who volunteered for Sun Valley Exposed, a calendar project to raise money for the Ketchum-Sun Valley Historical Society. The organizers wanted scenes of local people doing the things they loved, from mountain biking to playing piano.','calendar58')
 add([tim],'','Inside two Idaho homes','For Sun Valley Magazine, Tim photographed a solar house in Trail Creek Valley designed by Arne Bystrom. His photographs for Dream Homes show a second project, a home by Michael Doty in the Lower Broadford area of Bellevue.','home58','dream58')
 add([tim,barrett,waverly,f.steven,f.pair0,f.grand0,f.grand1],'','Two sets of Brown cousins','The family confirms that Steven Brown and Jeralyn Jones are the parents of Finn and Reverie Brown. Their cousins Barrett and Waverly are Tim’s daughters. Their grandfather Jack’s memorial lists all four among his fifteen grandchildren.','brown')
 add([tim,barrett,waverly,42],'?','Did Barrett and Kelly race that day too?','The 2002 Kindercup results list Barrett Brown first among eight-year-old girls and Kelly Hennessy third in the girls’ nine-and-under snowboard race. The family confirmed Waverly’s photograph from that day. The results do not identify Barrett’s or Kelly’s parents, so those two matches remain tentative. Both Brown names appear again in 2003.','cup58','start58','race58')
 entries.at(-1).showInStory=true
 add([matt,marla,leah,cait,marvin,eleanor],'2007','Leah and Cait’s two grandfathers','Marvin Henken’s memorial names his daughter Marla and her husband Matthew Brown of Boise, and lists Leah and Caitlin Brown among his grandchildren. Sixteen years later Jack Brown’s memorial names the same couple and calls the girls Leah and Cait. The two notices connect the sisters to both sides of the family.','henken58','brown')
 add([matt,marla,leah,cait],'2020','A family connection to the stage','The Idaho Shakespeare Festival listed Matthew Brown and Marla Henken together among its supporters in the 2020 season program. Marla also served on the festival’s advisory board.','stage58','board58')
 add([matt,marla],'1988','Marla at Middlebury','Marla earned her bachelor’s degree at Middlebury College in 1988. Her professional directory entry later lists her as a lawyer in Boise.','marla58')
 add([matt,marla,deb,david,eleanor,marvin,samuel,rose,leah,cait],'2007','The Henkens in New England','Marla’s father, Dr. E. Marvin Henken, chaired the department of diagnostic imaging and therapeutics at the University of Connecticut Health Center and Medical School. His parents were Samuel and Rose Henken of Everett, Massachusetts. His memorial and the 2024 notice for Dr. Eleanor Henken name their three children, Deborah, David and Marla.','henken58','covel58')
}
brownBrothers58()

function brownPhotos59(){
 const book='https://archive.org/download/middlebury_kaleidoscope_1988/s9.2_kaleidoscope_1988.pdf#page='
 Object.assign(library,{
  marla59:['Middlebury College · The Kaleidoscope, 1988, printed page 167 (scan 171)',book+171],
  editors59:['Middlebury College · The Kaleidoscope, 1988, editorial credits',book+6],
  darkroom59:['Middlebury College · The Kaleidoscope, 1988, printed page 273',book+277],
  deb59:['National Institute of Child Health and Human Development · Deborah B. Henken, Ph.D.','https://www.nichd.nih.gov/about/org/der/branches/dbcab/henken'],
  wellness59:['The NIH Catalyst · September–October 2019, page 6','https://irp.nih.gov/system/files/media/file/2022-01/v27i5-NIH-Catalyst_SEPT-OCT%202019.pdf#page=6']
 })
 const f=brownFamily
 add([f.tim,f.grand5],'2 Mar 2002','Waverly at the starting line','Wearing bib number 6, Waverly set off down Dollar Mountain in the Kindercup’s four-and-under division. Willy Cook photographed her at the start. The Idaho Mountain Express named her in the caption, and the family confirmed the identification.','start58','cup58')
 add([f.pair1,f.matt],'1988','Marla in the darkroom','Marla was photography editor of Middlebury’s 1988 yearbook. The staff recalled late nights developing black-and-white film and teased Marla about how much more color film they could have used. Her own senior portrait shows her sitting among the fallen leaves by a bicycle rack.','editors59','darkroom59','marla59')
 add([554],'2019','Deborah at NIH','Dr. Deborah B. Henken joined the institute’s developmental biology branch in 1996. At a 2019 staff event she and Linda Kiefer asked colleagues about the resources available to people caring for older relatives and other adults.','deb59','wellness59')
}
brownPhotos59()

library.sunvalley1982=["Sun Valley Community School · 1982 yearbook, printed page 20","https://www.flipsnack.com/9FCAA5AD75E/the-community-school-1982.html"]
add([378],"1982","Tim’s senior portrait at The Community School","Tim Brown wore a Rolling Stones shirt for his senior portrait at The Community School in Sun Valley. His sister Jackie appeared in the next year’s senior class.","sunvalley1982")
library.jackieMidd83=['Middlebury College Special Collections · New Faces, 1984, p. 21 (scan 23)','https://archive.org/download/mcht_a10_newfaces_1984/a10_newfaces_1984.pdf#page=23']
add(49,'1985','From Arizona to Middlebury','Jackie transferred to Middlebury College in Vermont for the spring 1985 term. The college’s New Faces directory lists her as Jacqueline A. Brown of Sun Valley, Idaho, and names the University of Arizona as her previous school. Her portrait is third from the left in the top row of page 21.','jackieMidd83')
Object.assign(library,{
 hannahFresh85:['Middlebury College · New Faces, 2008–09, p. 24','https://archive.org/download/mcht_a10_newfaces_2008/a10_newfaces_2008.pdf#page=26'],
 hannahSenior85:['Middlebury College · The Kaleidoscope, 2012, p. 180','https://archive.org/download/middlebury_kaleidoscope_2012/s9.2_kaleidoscope_2012.pdf#page=184'],
 hannahSport85:['Twin Falls Times-News · October 16, 2005, p. C-2','https://tfpl.sfo2.digitaloceanspaces.com/Newspapers/Times-News_TN671/PDF/2005_10_16.pdf#page=26'],
 hannahSchool85:['The Community School · 2008, pp. 133 and 161','https://www.flipsnack.com/9FCAA5AD75E/the-community-school-2008/full-view.html'],
 hannahPaper85:['Gates Open Research · AI governance frameworks for prediction models in healthcare, version 1','https://gatesopenresearch.org/articles/10-84'],
 hannahData85:['Hannah Hennessy · Data Extracted from Literature, Figshare','https://doi.org/10.6084/m9.figshare.30382972.v1'],
 hannahHSE85:['Irish Journal of Medical Science · 2026 NCHD Conference, HSE Mid West','https://link.springer.com/article/10.1007/s11845-026-04712-5']
})
add(41,'Oct 2005','Two goals in seven minutes','Three minutes into the second half, Hannah scored for the Community School on a pass from Rian Evans. Seven minutes later she scored again. The Cutthroats beat Wendell 5–0 in the first round of the soccer tournament in Sun Valley.','hannahSport85')
add(41,'2008','Hannah at Sun Valley Community School','Hannah’s senior portrait appears at the top left of page 133 in the 2008 yearbook of Sun Valley Community School in Idaho. Turn to page 161 for her collage of childhood photos, friends and teammates. In the lower right, five players stand shoulder to shoulder in Cutthroat Soccer shirts.','hannahSchool85')
add(41,'Feb 2009','A February start at Middlebury','Middlebury College featured two generations of the family in its New Faces yearbooks. Jackie Brown arrived as a transfer student in spring 1985, the year Dave Hennessy appeared in the senior yearbook. Twenty-four years later, the February first-year section lists Hannah Kathleen Hennessy of Ketchum, Idaho, alongside her Community School background. The 2012 yearbook lists her among the seniors without portraits.','hannahFresh85','hannahSenior85','jackieMidd83','middSenior85')
add(41,'15 Dec 2026','How do hospitals oversee medical AI?','Hannah trained as a physician in Ireland, according to her family. She and Fiona Murphy were the corresponding authors of a review from the University of Limerick School of Medicine. The team screened research on AI tools that predict health outcomes and included 15 papers. All came from high-income countries, leaving a question about how well those approaches travel. The first version appeared in Gates Open Research awaiting peer review.','hannahPaper85','hannahData85','hannahHSE85')
const usf86='https://digitalcollections.usfca.edu/digital/collection/p15129coll4/id/'
for(const [id,year,page] of [[5029,1966,146],[5261,1966,378],[5456,1967,180],[5557,1967,281],[5575,1967,299],[5689,1967,413],[13143,1968,148],[13299,1968,304],[13302,1968,307],[13322,1968,327],[13401,1968,'index'],[5156,1966,273]]){
 library['sekreta'+id]=['University of San Francisco · The Don, '+year+', '+(page==='index'?'McMahon index':'p. '+page),usf86+id]
}
Object.assign(library,{
 sekretaPilot86:['Museum of Women Pilots · 99 News, September–October 1997, p. 23','https://www.museumofwomenpilots.org/ninety-nines-magazine.htm?year=1997'],
 sekretaTheatre14:['Village Theatre · Annual report, 2013–14','https://villagetheatre.org/wp-content/uploads/2020/05/Annual-Report-2013-2014.pdf#page=10'],
 sekretaTheatre17:['Village Theatre · Annual report, 2016–17','https://villagetheatre.org/wp-content/uploads/2020/05/VT_2016-17AnnualReport.pdf#page=6'],
 sekretaTheatre22:['Village Theatre · Individual donors, 2021–22','https://villagetheatre.org/wp-content/uploads/2022/11/Individuals-21-22.pdf#page=17']
})
const sekretaAliases86=['Kathleen Rose McMahon','Kathleen McMahon','Kathleen R. McMahon','Cathy McMahon','Kathleen Rose Sekreta','Kathleen McMahon Sekreta','Kathleen Rose McMahon Sekreta']
people[432].alias+=' '+sekretaAliases86.join(' ')
otherNames20[432]=[...new Set([...(otherNames20[432]||[]),...sekretaAliases86])]
add(432,'','Kathleen’s place in the family','Kathleen is one of six children of Dr. Frank and Mary Jeanne McMahon. Her brother Dennis married Linda Landucci, Elaine Hennessy’s sister. That makes Kathleen an aunt to Stephanie and Philip McMahon. Dennis’s family notice names her as Kathleen Sekreta.','den18')
add(432,'1966','One wrong letter','The University of San Francisco yearbook printed “Kathleen McMuhon” below a Basic Nursing portrait. The index spells her name McMahon and points to that same page. A year later, her nursing portrait carries the correct spelling.','sekreta5029','sekreta5261','sekreta5456')
add(432,'1967','Concerts and campus service','Kathleen joined Tri Gamma, a service and social group for nursing students. She also helped organize campus events. Her committee’s yearbook page shows two other students vacuuming the stage for a Righteous Brothers concert.','sekreta5557','sekreta5575','sekreta5689','sekreta13322')
add(432,'1968','Cathy in the captions','The senior portrait names Kathleen Rose McMahon of Fremont and lists nursing as her major. It also records her work with the Student Western Addition Project, a neighborhood volunteer program. Two committee pictures call her Cathy. The yearbook index ties both to her senior portrait.','sekreta13143','sekreta5156','sekreta13299','sekreta13302','sekreta13401')
add(432,'2013–2022','A connection to the stage','Decades after the Special Events Committee photo, Kathleen Sekreta’s name appears in the donor lists of Washington’s Village Theatre for the 2013–14, 2016–17 and 2021–22 seasons.','sekretaTheatre14','sekretaTheatre17','sekretaTheatre22')
add(432,'Sep 1997','Flying with the Ninety-Nines','Kathleen Rose Sekreta appears among the 74 women pilots welcomed in the September–October issue of 99 News. The magazine lists her with the Greater Seattle chapter of the Ninety-Nines. Her family confirmed that the entry is hers.','sekretaPilot86')
Object.assign(library,{
 jonesEye87:['Eye on Sun Valley · New Psychiatrist Joins St. Luke’s, June 13, 2021','https://eyeonsunvalley.com/Story_Reader/8444/New-Psychiatrist-Joins-St.-Luke%E2%80%99s/'],
 jonesUW87:['University of Washington Boise Psychiatry Residency · Jeralyn Jones, MD','https://www.uwboisepsychiatryresidency.info/faculty/jeralyn-jones-md/'],
 steveUW87:['University of Washington Boise Psychiatry Residency · Steve Brown, PhD','https://www.uwboisepsychiatryresidency.info/faculty/steve-brown-phd/'],
 jonesSt87:['St. Luke’s · Jeralyn J. Jones, MD','https://stlukesonline.org/en/get-care/providers/jones-jeralyn/'],
 jonesBoise87:['Family Medicine Residency of Idaho · 2005 annual report, p. 10','https://www.fullcircleidaho.org/administration/wp-content/uploads/sites/4/2023/04/FMRI-Annual-Report-2005.pdf#page=12'],
 jonesTrack87:['University of Washington · Psychiatry newsletter, January 2015, p. 8','https://psychiatry.uw.edu/wp-content/uploads/2020/03/January2015Newsletter2.pdf#page=8'],
 jonesAward87:['University of Washington · Idaho program leadership, September 30, 2015','https://psychiatry.uw.edu/who-we-are/news-events/news/psychiatry-residency-idaho-track-program-director-transition/']
})
add([385,375],'1991','Two paths to San Francisco','Jeralyn Jones and Steven Brown met during their training in San Francisco. Both faculty biographies list California Pacific Medical Center. Jeralyn completed her psychiatry residency in 1991, the same year Steven earned his doctorate in psychology. He had graduated from Harvard in 1982.','jonesEye87','jonesUW87','steveUW87')
add(385,'1983–1987','From North Texas to medical school','Jeralyn earned a bachelor’s degree at North Texas in 1983 and a medical degree at the University of Texas Southwestern Medical School in 1987. She later served as medical director of UCSF’s Citywide Case Management program.','jonesUW87')
add(385,'1999','Teaching family doctors','The Family Medicine Residency of Idaho hired Jeralyn as its first psychiatrist on the teaching faculty. She helped family doctors learn to care for patients with mental health needs. The program’s 2005 anniversary report lists her among the Boise faculty.','jonesEye87','jonesBoise87')
add([385,375],'2007','Training psychiatrists in Idaho','Jeralyn helped launch a University of Washington program to bring more psychiatrists to Idaho. Residents spent two years in Seattle and two in Idaho. Steven taught psychotherapy in the Boise program and helped recruit supervisors for the residents.','jonesTrack87','jonesSt87','steveUW87')
add(385,'2013','Two honors for teaching and service','The Ada County Medical Society named Jeralyn Physician of the Year. The Idaho Statesman also reported that she received the University of Washington’s Outstanding Psychiatry Faculty award. When she stepped down as director in September 2015, the University of Washington credited her with securing state funding and recruiting residents.','jonesHonors180','jonesAward87','jonesSt87')
add([385,375],'Jun 2021','A return to the Wood River Valley','When Jeralyn joined the St. Luke’s mental health clinic in Hailey, the local paper explained why her husband Steven knew the valley so well. He grew up there and was born in the Sun Valley Lodge when it served as the local hospital.','jonesEye87')

library.sunvalley1983=["Sun Valley Community School · 1983 yearbook, printed page 21","https://www.flipsnack.com/9FCAA5AD75E/the-community-school-1983.html"]
add([49],"1983","Jackie’s senior portrait at The Community School","A year after her brother Tim, Jackie appeared in The Community School’s senior pages under her maiden name, Jackie Brown. She chose a joke about mud wrestling for her yearbook caption.","sunvalley1983")

library.soccer1983=['Sun Valley Community School · 1983 yearbook, soccer, printed page 54',library.sunvalley1983[1]]
add([375],'1983','A championship team in Sun Valley','Steven appears in the same yearbook as his sister Jackie. The soccer team kept its Central Idaho title that year. According to the yearbook, Coach Bolte felt so sure of another win that he left the trophy at school for the championship game.','soccer1983','sunvalley1983')

// The public tree has its own stable person IDs. Attach the family by relationship.
const uber62=(()=>{
 const f=brownFamily,s=f.sandy,v=f.savino,j=f.jack
 const museum='https://basquemuseum.eus/content/uploads/2018/02/JUH-Template_Book_'
 Object.assign(library,{
  meridian62:['National Archives · 1950 census, Meridian, Idaho, district 1-86, sheet 16, lines 13–16 and sample line 15','https://nara-1950-census.s3.us-east-2.amazonaws.com/1950census/43290879-Idaho/43290879-Idaho-007828/43290879-Idaho-007828-0017.jpg'],
  wedding62:['Twin Falls Times-News · December 7, 1958, page 20, first column','https://tfpl.sfo2.digitaloceanspaces.com/Newspapers/Times-News_TF193/PDF/1958_12_07.pdf#page=20'],
  card62:['Basque Museum · Savino John Uberuaga’s funeral card, August 25, 1984','https://basquemuseum.eus/content/uploads/2018/04/Uberuaga20Savino20John203_0.jpg'],
  family62:['FamilySearch · Juan Jose Uberuaga Careaga, compiled family and sources','https://ancestors.familysearch.org/en/K8HP-HH8/juan-jose-uberuaga-careaga-1883-1960'],
  jay62:['Basque Museum · Juanita Uberuaga Hormaechea Scrapbook Collection','https://basquemuseum.eus/research/collections/juanita-hormaechea-collection/'],
  home62:['Basque Museum · Juanita’s scrapbook, Book 38, family home and reunion',museum+'38.jpg'],
  weddings62:['Basque Museum · Juanita’s scrapbook, Book 28, two wedding portraits',museum+'28.jpg'],
  pete62:['Basque Museum · Mullan community history, account from Teresa Cengotita Blaser','https://basquemuseum.eus/research/community-history-project/mullan/'],
  fran62:['Summers Funeral Homes · Frances Ann Uberuaga, obituary reproduced by FamilySearch','https://ancestors.familysearch.org/en/GMJ3-LTV/frances-ann-uberuaga-1938-2015'],
  joe62:['Idaho Statesman · Joseph M. Uberuaga, July 31, 2016, via Euskal Kultura','https://www.euskalkultura.eus/euskara/oroimenean/joseph-m-uberuaga'],
  roots62:['Basques in USA · Juan José Uberuaga, biographical entry and wedding photograph','https://basquesinwestern.blogspot.com/2012/03/u.html'],
  sport62:['John and Mark Bieter · El legado perdura, printed page 90','https://www.euskadi.eus/contenidos/informacion/v2_publicaciones/es_publicac/adjuntos/legadoperdura.pdf#page=106']
 })
 function person(key,name,kin,female,source,b='',d=''){
  const i=people.length
  people.push({i,name,first:name.split(' ')[0],id:'uberuaga-'+key,kin,parents:[],children:[],female,b,d,bp:'',dp:'',living:!d,source,alias:'',branch:'Brown & Fox',brown:true,extended:true})
  library[i]=library[source];f.all.push(i);return i
 }
 function names(i,...forms){
  otherNames20[i]=[...new Set([...(otherNames20[i]||[]),...forms])]
  people[i].alias=[people[i].alias,...forms].filter(Boolean).join(' ')
 }
 function pair(a,b){for(const [i,k] of [[a,b],[b,a]])Object.assign(people[i],{partner:k,pairRole:'Spouse'})}
 function childrenOf(a,b,...ids){for(const i of ids)for(const k of [a,b]){
  if(!people[i].parents.includes(k))people[i].parents.push(k)
  if(!people[k].children.includes(i))people[k].children.push(i)
 }}
 names(s,'Sandra J. Uberuaga','Sandra Uberuaga','Sandy Uberuaga','Sandra Brown','Sandy Brown','Sandra Sullivan','Sandy Sullivan','Sandra Jean Uberuaga')
 people[s].bp='Idaho'
 const m=person('jeanne','Jeanne McCutcheon','Sandy’s mother',true,'savinoFamily')
 names(m,'Jeanne Uberuaga','Jeanne Adair McCutcheon')
 people[m].bp='Idaho'
 const mike=person('michael','Michael Uberuaga','Sandy’s brother',false,'meridian62')
 const rich=person('richard','Richard Uberuaga','Sandy’s brother',false,'savinoFamily')
 const renee=person('renee','Renee Uberuaga','Sandy’s sister',true,'wedding62')
 names(renee,'Renée Uberuaga')
 pair(v,m);childrenOf(v,m,s,mike,rich,renee)
 const juan=person('juan','Juan José Uberuaga Careaga','Sandy’s grandfather',false,'family62','','1960')
 const juana=person('juana','Juana Ignacia Arriola Imaz','Sandy’s grandmother',true,'family62','1883','1938')
 names(juan,'John Uberuaga','Juan Uberuaga','Juan Jose Uberuaga');names(juana,'Juana Arriola','Juana Uberuaga')
 pair(juan,juana)
 const jay=person('jay','Juanita Uberuaga Hormaechea','Sandy’s aunt',true,'jay62','1908','1997')
 const phil=person('phil','Philip John Uberuaga','Sandy’s uncle',false,'family62','1911','1989')
 const marie=person('marie','Marie Uberuaga Alegria','Sandy’s aunt',true,'joe62','1912','1973')
 const dom=person('domingo','Domingo Uberuaga','Sandy’s uncle',false,'family62','1914','1985')
 const petra=person('petra','Petra Uberuaga Cengotita','Sandy’s aunt',true,'pete62','1915','2006')
 const joe=person('joe','Joseph Manuel Uberuaga','Sandy’s uncle',false,'joe62','1921','2016')
 const antonia=person('antonia','Antonia Uberuaga','Sandy’s aunt',true,'family62','1919','1920')
 childrenOf(juan,juana,jay,phil,marie,dom,petra,v,antonia,joe)
 names(jay,'Jay Hormaechea','Juanita Hormaechea','Juanita Ysidra Uberuaga'); names(phil,'Phil Uberuaga','Phillip Uberuaga')
 names(marie,'Marie Alegria','Marie Josephine Uberuaga');names(dom,'Cheezie Uberuaga')
 names(petra,'Petra Joan Uberuaga','Petra Cengotita');names(joe,'Joe Uberuaga','Tio Joe')
 const pete=person('pete','Pedro Cengotita','Petra’s husband',false,'pete62')
 const teresa=person('teresa','Teresa Cengotita Blaser','Sandy’s first cousin',true,'pete62')
 pair(pete,petra);childrenOf(pete,petra,teresa);names(pete,'Pete Cengotita');names(teresa,'Teresa Blaser')
 const wife=person('belaustegui','Marie Belaustegui','Philip’s wife',true,'fran62')
 const fran=person('fran','Frances Ann Uberuaga','Sandy’s first cousin',true,'fran62','1938','2015')
 pair(phil,wife);childrenOf(phil,wife,fran);names(wife,'Marie Belaustegui Uberuaga');names(fran,'Fran Uberuaga')
 const siblings=[jay,phil,marie,dom,petra,v,joe]
 add([s,v,m,mike],'1950','Sandra on line 15','In Meridian, Idaho, the census taker wrote eight-year-old Sandra J. Uberuaga on the line below her mother Jeanne. Michael, five, followed his big sister. Their father Savino had worked 48 hours for the telephone company the previous week. The extra questions at the bottom of the page tell us Sandy had moved within Ada County in the previous year and had completed first grade.','meridian62')
 add(s,'1958','Junior class president in Boise','Saint Teresa’s Academy printed Sandra Uberuaga’s portrait between Ken Turner and Betty Jo Van Camp. The officers’ page names Sandra as president of the junior class, with Pat Tucker as vice president.','sandyPortrait148','sandyOfficers148','wedding62')
 add([s],'1950s','From Meridian to Boise and Hailey','Sandy went to elementary and junior high school in Meridian. She spent two years at St. Teresa’s Academy in Boise before enrolling at Hailey High School. Her wedding announcement traces all three stops.','wedding62','meridian62')
 const marriage=entries.find(e=>e.title==='Jack and Sandy marry')
 Object.assign(marriage,{ids:[j,s,v,m,renee],title:'A wedding at Our Lady of the Snows',body:'Savino gave Sandy away at the Catholic church in Ketchum. Seed pearls edged her taffeta dress. Her little sister Renee wore pink satin and carried a miniature bouquet as flower girl. After the ceremony, the guests gathered at Trail Creek Cabin in Sun Valley. Sandy and Jack then headed to Moscow, Idaho, where they planned to continue school.',refs:['wedding62','brown']})
 add([v,m],'1940','Savino and Jeanne marry','Savino Uberuaga and Jeanne McCutcheon married in Boise on November 23. Ten years later the census recorded them in Meridian. Both were 32.','savinoFamily','meridian62')
 add([v,m,s,mike,rich,renee],'1984','The four Uberuaga children','Savino’s obituary names Sandra Brown of Ketchum and her siblings Michael, Richard and Renee. The same notice traces his telephone career from Meridian to Hailey and Caldwell.','savinoFamily')
 add([s,v,...people[s].children],'25 Aug 1984','Six siblings at St. John’s Cathedral','All six of Sandy’s children served as pallbearers for their grandfather Savino in Boise. His funeral card lists Steven, Patrick, Timothy, Matthew, Darby and Jacqueline Brown alongside Jeffrey Uberuaga.','card62','brown')
 add([s,juan,juana],'','Sandy’s Basque grandparents','Sandy’s paternal grandparents married in Boise on July 3, 1910. A Basque biographical directory traces Juan to Munitibar in Bizkaia and Juana to Mutriku in Gipuzkoa. It credits Juan with opening Saracondi’s boarding house in Boise the following year.','roots62','family62','joe62')
 add([juan,juana,...siblings],'1967','Seven siblings in Jay’s album','Jay kept photographs of the house on Grove Street in Boise alongside two pictures of the seven siblings. She wrote their names under the prints, with instructions to read from right to left.','home62','joe62')
 add([juan,juana,antonia],'1919–1920','The youngest daughter','The FamilySearch family record also lists Antonia, who died in infancy. This helps explain why its list of eight children is longer than the group in the 1967 pictures.','family62','home62')
 add([s,jay],'','The aunt who saved the photographs','Sandy’s aunt Juanita, known as Jay, taught Basque dance in Boise. She also saved invitations, photographs and clippings in scrapbooks. The Basque Museum preserves her collection, including pictures of the family home and wedding portraits of Philip and Petra.','jay62','weddings62','home62')
 add([v],'1937','The Thanksgiving game','On Thanksgiving Day, a Boise newspaper singled out Savino’s speed before Boise High took the field against the Nampa Bulldogs. Historians John and Mark Bieter preserved the account in their history of Idaho’s Basque community.','sport62','savinoFootball')
 add([petra,pete,teresa],'1943','From the mines to a Boise wedding','Teresa told the Basque Museum that her father Pete was working in the Mullan mines when he married Petra in Boise on May 12, 1943. Teresa spent her first two years in Mullan before the family moved to Boise.','pete62','weddings62')
 add([fran,phil,wife],'1947','Fran takes the stage','Philip and Marie’s daughter Fran sang and danced at Boise Music Week in 1947. She played harmonica and piano, and her family especially remembered her birthday songs.','fran62')
 add([joe],'1944','From Boise to Mexico City','Joe sold newspapers in Boise as a boy. He went to Mexico in 1944, helped rehabilitate the railways and later worked for the U.S. Treasury at the embassy in Mexico City. His nieces and nephews knew him as Tio Joe.','joe62')
 return {s,v,j,m,mike,rich,renee,juan,juana,jay,phil,marie,dom,petra,joe,antonia,pete,teresa,wife,fran,siblings}
})()

// Keep profile IDs stable. The Queens census names the brother only as James.
const kennedy66=(()=>{
 const m=491,k=people.length
 const book='https://archive.org/download/NYC_Marriage_Index_Queens_1960/Reclaim_The_Records_-_NYC_Marriage_Index_-_Queens_-_1960.pdf#page='
 Object.assign(library,{
  bride66:['Queens marriage license index · 1960, bride, scan 238',book+238],
  groom66:['Queens marriage license index · 1960, groom, scan 277',book+277],
  ss66:['Social Security Applications and Claims Index · Maureen Adele Hennessey (Ancestry)','https://www.ancestry.com/search/collections/60901/records/44302293'],
  james66:['Social Security Applications and Claims Index · James Martin Hennessy (Ancestry)','https://www.ancestry.com/search/collections/60901/records/31908383']
 })
 const james=people[490]
 Object.assign(james,{name:'James Hennessy',b:'Abt 1928',d:'',bp:'New York',dp:'',alias:'James Hennessey',source:'fxQueens'})
 library[490]=library.fxQueens
 otherNames20[490]=['James Hennessey']
 Object.assign(people[m],{partner:k,pairRole:'Spouse',source:'ss66',dp:''})
 const alias=['Eugene Kennedy','Eugene T Kennedy']
 people.push({i:k,id:'402566335005',name:'Eugene T. Kennedy',first:'Eugene',source:'groom66',parents:[],children:[],partner:m,pairRole:'Spouse',b:'',d:'',bp:'',dp:'',living:true,extended:true,female:false,kin:'Spouse',branch:'Hennessy',alias:alias.join(' ')})
 library[k]=library.groom66
 otherNames20[k]=alias
 add(m,'25 Feb 1934','Maureen Adele, born in Brooklyn','Maureen carried her mother’s first name as her middle name. The Social Security index identifies her mother as Adele R. Maroney and records Maureen’s surname as Hennessey.','ss66')
 add(m,'1959','A second surname in the records','In October 1959 the Social Security index lists Maureen under Gordon, the groom’s surname on the 1958 license. By June 1965 the index lists her as Maureen Kennedy.','ss66')
 add([m,k],'28 Dec 1960','Two entries for license 10911','The Queens clerk entered Maureen Hennessey in the brides’ index and Eugene T. Kennedy in the grooms’ index. Both entries carry the same number and date. The wedding date is still unknown.','bride66','groom66')
 add(m,'7 Feb 2005','Maureen A. Kennedy','The Social Security index gives February 7 as her date of death, eighteen days before her 71st birthday. The family tree lists Brooklyn as the place of death.','ss66',491)
 return k
})()
// Separate the two boys using their households, preserving the Queens profile at 490.
const bronx67=(()=>{
 const record=(collection,id)=>'https://www.ancestry.com/search/collections/'+collection+'/records/'+id
 Object.assign(library,{
  queens30:['1930 Queens census index · James Hennessey, family 274 (Ancestry)',record(6224,44510589)],
  bronx40:['National Archives · 1940 Bronx census, sheet 6B, lines 50–53','https://nara-1940-census.s3.us-east-2.amazonaws.com/population-schedules/ny/bronx-county/ed/3-871/m-t0627-02482-00937.jpg'],
  bronx50:['National Archives · 1950 Bronx census, sheet 9, lines 22–24','https://nara-1950-census.s3.us-east-2.amazonaws.com/1950census/43290879-New_York/43290879-New_York-108166/43290879-New_York-108166-0010.jpg'],
  bronxBirth67:['New York City birth index · Bronx certificate 14302 (Ancestry)',record(61457,1014409)],
  bronxDraft67:['Draft registration index · James Martin Hennessy (Ancestry)',record(2238,194936384)],
  parents67:['Social Security index · Caroline and her parents (Ancestry)',record(60901,608646347)],
  junior67:['Social Security index · Francis X. Hennessy Jr. and his parents (Ancestry)',record(60901,635428307)]
 })
 function member(name,source,kin,alias,details){
  const i=people.length
  people.push({i,id:'bronx67-'+i,name,first:name.split(' ')[0],source,kin,parents:[],children:[],b:'',d:'',bp:'',dp:'',female:false,extended:true,living:false,branch:'Hennessy',alias:alias.join(' '),...details})
  library[i]=library[source];otherNames20[i]=alias
  return i
 }
 const j=member('James Martin Hennessy','james66','Francis and Caroline’s son',['James M. Hennessy'],{b:'20 Oct 1928',bp:'Bronx, New York',d:'18 May 2002',parents:[529,530]})
 for(const k of [529,530])people[k].children.push(j)
 const sam=member('Samuel A. Berrian','parents67','Caroline’s father',['Samuel Berrian'],{children:[530]})
 const marg=member('Margaret Koch','parents67','Caroline’s mother',['Margaret Berrian'],{children:[530],female:true})
 people[530].parents=[sam,marg]
 people[sam].partner=marg;people[marg].partner=sam
 people[sam].pairRole=people[marg].pairRole='Co-parent'
 people[490].living=false
 add([530,sam,marg],'','Caroline’s parents','Caroline’s Social Security index entry names Samuel A. Berrian and Margaret Koch as her parents. Her son Francis’s record uses Berrian, while James Martin’s gives her surname as Berrean.','parents67','junior67','james66','fxLawyer')
 add(j,'20 Oct 1928','Born in the Bronx','The Bronx birth index records James M. Hennessy under certificate 14302. The date agrees with James Martin’s draft registration and Social Security record. The latter names Francis X. Hennessy and Caroline Berrean as his parents.','bronxBirth67','bronxDraft67','james66')
 add([489,490],'1930','Before Maureen was born','The Queens census index lists one-year-old James with Francis and Adele Hennessey on Ralph Avenue. It gives Massachusetts as his father’s birthplace and New York as his mother’s.','queens30')
 add([529,530,531,j],'8 Apr 1940','The boys on Crosby Avenue','Francis X. Hennessy, a lawyer, and Caroline lived at 1431 Crosby Avenue in the Bronx. Their sons Francis Jr. and James were seventeen and eleven. All four reported living in the same house five years earlier.','bronx40')
 add([490,491,j],'14 Apr 1940','Two boys named James','Six days apart, census takers recorded two eleven-year-olds named James. Maureen’s brother lived with Adele in Queens. James Martin lived with Caroline and his older brother Francis in the Bronx. Only the Bronx son has the documented dates 1928–2002.','fxQueens','bronx40','bronx50','james66')
 add(j,'23 Oct 1946','A clue from his draft registration','Three days after his eighteenth birthday, James registered for the draft. The index lists Manhattan College and names Raymond Whitaker as a contact. Two people with that name appear just above Caroline’s household on the 1950 census page. The record does not establish which one James knew.','bronxDraft67','bronx50')
 add([530,531,j],'10 Apr 1950','Still at 1431 Crosby Avenue','Caroline, now widowed, shared her home with Francis X., 27, and James M., 21. Francis had followed his father into law. The address matches the 1940 census and their father’s 1948 death certificate.','bronx50','bronx40','fxDeath')
 add(j,'18 May 2002','James Martin Hennessy','The Social Security index records his death at age 73. The date and his middle name belong to Caroline’s son.','james66')
 return j
})()
// Dorothy's two surnames and two distinct license applications in Maureen’s records.
const dorothy68=(()=>{
 const a=(n,id)=>'https://www.ancestry.com/search/collections/'+n+'/records/'+id
 const m='https://archive.org/download/NYC_Marriage_Index_Manhattan_1927/Reclaim_The_Records_-_NYC_Marriage_Index_-_Microfilm_Roll_20_-_Manhattan_-_1927.pdf#page=', q='https://archive.org/download/NYC_Marriage_Index_Queens_1958/Reclaim_The_Records_-_NYC_Marriage_Index_-_Queens_-_1958.pdf#page='
 Object.assign(library,{
  birth68:['NYC Municipal Archives · Dorothy Ogrady, Manhattan birth 25843, 1902','https://a860-historicalvitalrecords.nyc.gov/view/1391687'],
  d10:['1910 census · Manhattan ward 12, district 410, sheet 22B (Ancestry)',a(7884,122306263)],
  d20:['1920 census · John J. Ogrady, Manhattan (Ancestry)',a(6061,114993710)],
  bride68:['Manhattan marriage license index · Dorothy O’Grady, scan 1107',m+1107],
  groom68:['Manhattan marriage license index · John F. Hennessy, scan 657',m+657],
  d30:['1930 census · Dorothy A. Hennessy, Decatur Avenue (Ancestry)',a(6224,30262986)],
  d40:['National Archives · 1940 Bronx census, ED 3-1230, sheet 1B, lines 71–75','https://nara-1940-census.s3.us-east-2.amazonaws.com/population-schedules/ny/bronx-county/ed/3-1230/m-t0627-02491-00254.jpg'],
  jr68:['Social Security application index · John Francis Hennessy Jr. (Ancestry)',a(60901,32023780)],
  charles68:['Daily News · June 28, 1979, Charles E. McCarthy obituary index (Ancestry)',a(61843,561534264)],
  dorothyDeath68:['Death index · Dorothy McCarthy, Westhampton Beach (Ancestry)',a(3693,40193443)],
  gBride68:['Queens marriage license index · Maureen A. Hennessey, scan 232',q+232],
  gGroom68:['Queens marriage license index · Francis J. Gordon, scan 207',q+207],
  file68:['Reclaim The Records · NYC Clerk’s marriage license files, 1950–1995','https://archive.org/details/nycmarriageindex_1950-1995_data_csv']
 })
 const names=(i,forms)=>{
  otherNames20[i]=[...new Set([...(otherNames20[i]||[]),...forms])]
  people[i].alias=[people[i].alias,...forms].filter(Boolean).join(' ')
 }
 names(8,['Dorothy A. O’Grady','Dorothy Ogrady','Dorothy A Ogrady','Dorothy Hennessy','Dorothy A. Hennessy','Dorothy McCarthy','Dorothy O’Grady Hennessy','Dorothy Hennessy McCarthy'])
 const c=people.length,g=c+1
 const url='https://www.ancestry.com/family-tree/person/tree/31301314/person/12418500985/facts'
 const linked={parents:[],children:[],female:false,extended:true,branch:'Hennessy'}
 people.push({...linked,i:c,id:'12418500985',name:'Charles Edwin McCarthy',first:'Charles',url,source:'charles68',partner:8,pairRole:'Spouse',b:'15 Jun 1902',bp:'Bronx, New York',d:'25 Jun 1979',dp:'Westhampton Beach, New York',living:false,kin:'Dorothy’s second husband'})
 library[c]=['Family tree · Charles Edwin McCarthy',url]
 names(c,['Charles McCarthy','Charles E. McCarthy'])
 people[8].other=c
 people[8].pairRole='Spouse'
 people.push({i:g,id:'license-queens-1958-5841',name:'Francis J. Gordon',first:'Francis',source:'gGroom68',parents:[],children:[],partner:491,pairRole:'Marriage license',b:'',bp:'',d:'',dp:'',female:false,extended:true,branch:'Hennessy',living:true,kin:'Named on the 1958 license'})
 library[g]=library.gGroom68
 names(g,['Francis Gordon'])
 people[491].other=g
 add([8,9,12],'13 Jun 1902','Alice’s first child','Dorothy was born at 131 East 109th Street in Manhattan. Certificate 25843 names John J. O’Grady, 34, a lawyer born in England, and Alice Kinnelly, 32, born in New York. The physician recorded no previous children.','birth68')
 add([8,1],'14 Jun 1902','One day and two streets apart','The next day, a birth return at 157 East 107th Street named John Hennessy and Nora McCarthy as the parents of a boy. His birthday and parents match Dorothy’s future husband. The return reads John Anthony, while the groom signed up for a license as John F. The middle name is still an open question.','birth68','fxJohn','groom68',1)
 add([8,9,492],'1920','Still on 111th Street','Three years after Alice’s death, the census lists Dorothy, 17, and her brother John, 16, with their widowed father. He practiced law. The family had lived on the same street in 1910, when Dorothy was seven and attending school.','d10','d20',12)
 add([8,1],'22 Apr 1927','One license in two ledgers','Dorothy O’Grady and John F. Hennessy appear on separate pages of Manhattan’s marriage index. License 10407 links the two entries eight days before the wedding date in the family tree.','bride68','groom68',8)
 add([8,1,0],'1930','A young family on Decatur Avenue','The Bronx census lists Dorothy A. Hennessy and John F. Hennessy, both 27, with their one-year-old son John. Dorothy gave 24 as her age at first marriage. Her son’s Social Security application index names his mother Dorothy A. Ogrady.','d30','jr68')
 add(8,'1932','Teaching English in the Bronx','The family tree connects Dorothy to the College of Mount Saint Vincent in Riverdale and records her teaching English at P.S. 46. The 1940 census confirms four years of college. The school names and the date come from family notes.',8)
 add([8,1,0,147],'2 Apr 1940','At home on Livingston Avenue','The census places Dorothy and John at number 4513 in the Bronx with John Jr., eleven, and Paul, seven. John worked as a consulting engineer in design. The family reported living in the Bronx five years earlier.','d40','paulH')
 add([8,c],'1974','Dorothy’s second marriage','After John died in 1973, Dorothy married Charles Edwin McCarthy. The family places their wedding at St. Patrick’s Cathedral in Manhattan in 1974. Charles’s obituary and Dorothy’s death index support the marriage. The year and church come from the family tree.',8,1,c,'charles68','dorothyDeath68')
 add([8,c],'Jun 1979','Charles’s family','The June 28 Daily News obituary index names Dorothy as Charles’s wife and lists Jo Ann Donnelly and Mary Catherine Burns as his daughters. The family tree identifies their mother as Loretta Agnes MacDonald.','charles68',c)
 add(8,'6 Feb 1985','Dorothy McCarthy in Westhampton Beach','The death index lists Dorothy McCarthy with the same birthday as the Manhattan birth certificate, June 13, 1902. It records February 1985 and gives Westhampton Beach as her last residence. The family supplied the exact day.','dorothyDeath68','birth68',8)
 add([491,g],'22 Jul 1958','An earlier Queens license','The Queens clerk recorded Maureen A. Hennessey and Francis J. Gordon under license 5841. Both handwritten entries give July 22. The first name Francis and surname Gordon also appear in Maureen’s Social Security history. A license alone cannot establish whether the ceremony took place.','gBride68','gGroom68','file68','ss66')
 return {c,g}
})()
Object.assign(library,{
 team69:['Kenyon College · Reveille 1980, p. 187','https://digital.kenyon.edu/cgi/viewcontent.cgi?article=1025&context=reveille#page=95'],
 dke69:['Kenyon College · Reveille 1981, p. 47','https://digital.kenyon.edu/cgi/viewcontent.cgi?article=1026&context=reveille#page=26'],
 lead69:['Kenyon College · Reveille 1982, p. 73','https://digital.kenyon.edu/cgi/viewcontent.cgi?article=1027&context=reveille#page=38'],
 dtz69:['Commercial Observer · Peter Hennessy on the Next Step for DTZ','https://commercialobserver.com/2015/02/peter-hennessy-on-the-next-step-for-dtz/'],
 savills69:['The Real Deal · New York brokerage moves of 2019, p. 6','https://northgatereg.com/wp-content/uploads/2023/08/45-therealdeal.com-NYC-Real-Estates-Biggest-Broker-Moves-of-2019.pdf#page=6']
})
add(34,'1981','Delta Kappa Epsilon','Peter appears with his fraternity brothers in Kenyon’s Reveille. The caption lists him last in the third row, just after Hans Tiedemann.','dke69')
add(34,'1981','A turnaround at Kenyon','After a 2–6–1 start, Kenyon’s soccer team rallied to reach the conference final. The yearbook names Tim Truitt and Peter as senior leaders and gives Peter a title of his own, “Assistant Strategist.”','lead69','soccer','team69')
add(34,'Feb 2015','From Cassidy Turley to DTZ','In an interview with Commercial Observer, Peter recalled helping build Cassidy Turley and explained how the business had grown into part of a global real estate firm. Emily Assiran photographed him for the story.','dtz69')
add(34,'Dec 2019','Joining Savills','Peter joined Savills as a vice chairman. The Real Deal reported that he planned to work with government and private-sector clients.','savills69')
Object.assign(library,{
 kevinH80:['Hobart and William Smith Colleges · Echo & Pine, 1980, p. 112','https://hwslibrary.contentdm.oclc.org/digital/collection/p16757coll9/id/5001/'],
 kevinIndex80:['Echo & Pine · 1980 senior index','https://hwslibrary.contentdm.oclc.org/digital/collection/p16757coll9/id/5097/'],
 kevDir77:['Hobart students · 1977–78 catalog, p. 82','https://hwslibrary.contentdm.oclc.org/digital/collection/p16757coll12/id/15266/'],
 kevDir78:['Hobart students · 1978–79 catalog, p. 86','https://hwslibrary.contentdm.oclc.org/digital/collection/p16757coll12/id/15167/'],
 kevDir79:['Hobart students · 1979–80 catalog, p. 99','https://hwslibrary.contentdm.oclc.org/digital/collection/p16757coll12/id/14888/'],
 kevDir80:['Hobart students · 1980–81 catalog, p. 123','https://hwslibrary.contentdm.oclc.org/digital/collection/p16757coll12/id/13411/'],
 kevDegrees:['Family contribution · Kevin’s education history','photos/research/kevin-hobart.pdf#page=2']
})
add(33,'1977','From New Canaan to Hobart','Kevin began studying mathematics at Hobart College in Geneva, New York. The first two catalogs list Kevin P. Hennessy of New Canaan with the Class of 1981. The next two list him with the Class of 1980.','kevDir77','kevDir78','kevDir79','kevDir80','kevDegrees')
add(33,'1980','A senior portrait in Echo & Pine','Kevin’s portrait appears at the lower left of page 112, beside Bob Jacobs. The caption gives his middle initial and the index lists him as Kevin Hennessy. His family records a B.A. in mathematics.','kevinH80','kevinIndex80','kevDegrees')
add(33,'1982','Civil engineering at Stanford','According to the education history his family shared, Kevin studied at Stanford from 1980 to 1982 and earned a master’s in civil engineering with a focus on construction engineering and management.','kevDegrees')
library.kevinSectionals=['Walnut Creek Racquet Club · The Court Reporter, July 2002, p. 5','https://www.wcrc.net/download_file/16/184#page=5']
add(33,'Jun 2002','The road to nationals','In the opening match against Almaden, Kevin Hennessy and Carla Tinonga won the deciding doubles match 11–9 in a third-set tiebreak. Walnut Creek beat all three opponents in Pleasanton to qualify for the national tournament.','kevinSectionals')
Object.assign(library,{
 aliFresh88:['Middlebury · New Faces, 2008–09, p. 21','https://archive.org/download/mcht_a10_newfaces_2008/a10_newfaces_2008.pdf#page=23'],
 ali0988:['Middlebury · Kaleidoscope, 2009, scan 193','https://archive.org/download/middlebury_kaleidoscope_2009/s9.2_kaleidoscope_2009.pdf#page=193'],
 ali1288:['Middlebury · Kaleidoscope, 2012, p. 145','https://archive.org/download/middlebury_kaleidoscope_2012/s9.2_kaleidoscope_2012.pdf#page=149'],
 aliWork88:['FINRA · Alexandra Adair Fox, employment history, p. 5','https://files.brokercheck.finra.org/individual/individual_5930944.pdf#page=7'],
 jackieIntern88:['ONS Foundation · Fall 2012, p. 4','https://www.onsf.org/wp-content/uploads/2020/06/onsf-fall-2012.pdf#page=4'],
 jackiePhoto88:['ONS Foundation · Intern profiles','https://www.onsf.org/education/internships/'],
 foxWed88:['Delbarton Magazine · Spring/Summer 2024, p. 86','https://embed-rech-01.dialog.cm/delbarton/docs/del.mag_5.10.24a'],
 heaton88:['Farmer Funeral Home · Joan P. Heaton','https://www.farmerfh.com/obituaries/Joan-P-Heaton?obId=35242611'],
 timNC88:['Stamford Advocate · New Canaan against Fairfield Ludlowe','https://www.stamfordadvocate.com/othersports2/article/new-canaan-stifles-ludlowe-in-boys-lacrosse-1355882.php'],
 timBC88:['MCLA · Tim Fox, Boston College, 2015','https://mcla.us/players/tim-fox-501953'],
 timBC1688:['MCLA · Tim Fox, Boston College, 2016','https://mcla.us/players/tim-fox-8d0ca1'],
 timGrad88:['New Canaan Advertiser · College graduates','https://www.ctpost.com/news/people/article/College-graduates-14040748.php'],
 timWork88:['Howden Capital Markets & Advisory · Tim Fox','https://www.howdencma.com/bios']
})
for(const [i,...forms] of [[381,'Alexandra Adair Fox','Alexandra Fox','Ali Purcell'],[382,'Jackie Fox','Dr. Jacqueline Fox','Jacqueline Heaton'],[383,'Tim Fox']]){
 people[i].alias=[people[i].alias,...forms].filter(Boolean).join(' ')
 otherNames20[i]=[...new Set([...(otherNames20[i]||[]),...forms])]
}
people[381].female=people[382].female=true
people[382].pairRole=people[388].pairRole='Spouse'
people[388].kin='Jacqueline’s husband'
people[381].pairRole=people[387].pairRole='Co-parent'
people[387].kin='Henry’s father'
const henryFox88=people.length
people.push({i:henryFox88,id:'brown-henry-purcell',first:'Henry',name:'Henry Purcell',kin:'Jack Brown’s great-grandson',parents:[381,387],children:[],b:'',d:'',bp:'',dp:'',alias:'',extended:true,brown:true,branch:'Brown & Fox',living:true,source:'brown'})
library[henryFox88]=library.brown
brownFamily.all.push(henryFox88)
for(const i of [381,387])people[i].children.push(henryFox88)
add([381,41],'2008–09','Two cousins, three pages apart','Middlebury’s New Faces lists Alexandra Adair Fox of New Canaan, a Greenwich Academy graduate, among the September arrivals. Three pages later, her cousin Hannah Hennessy of Ketchum, Idaho, appears among the February students.','aliFresh88','hannahFresh85')
add(381,'2012','Two portraits of Ali','The 2009 Kaleidoscope shows Alexandra Fox in the first-year section. Three years later she appears at the top right of page 145 in the senior portraits.','ali0988','ali1288')
add(381,'Jun 2012','From Middlebury to New York','An employment record under the full name Alexandra Adair Fox lists a June 2012 start at Citigroup in New York as a sales and trading analyst.','aliWork88')
add([381,387,henryFox88,brownFamily.jack],'2023','Jack’s great-grandson','Jack Brown’s 2023 obituary names Henry Purcell as his great-grandchild. The family confirmed that Henry is the son of Ali Fox and Michael Purcell.','brown')
add(382,'Summer 2012','A summer in the operating room','While studying at Georgetown University, Jackie spent a summer at the ONS Foundation in Greenwich. She reviewed research papers and described how her time in the operating room and anatomy lab helped her choose medicine.','jackieIntern88')
add([382,388],'24 Jun 2023','A Sun Valley wedding','Dr. Jacqueline Fox married Anthony Heaton in Sun Valley, Idaho. Delbarton’s alumni magazine recorded the wedding. Anthony’s father, also Anthony, graduated in 1981, thirty years before his son. Anthony’s brother Alexander was a groomsman.','foxWed88','heaton88')
add(383,'27 Apr 2011','Number 6 in red','Photographer Lindsay Niegelberg caught Timothy Fox carrying the ball for New Canaan as Chris Stern defended for Fairfield Ludlowe.','timNC88')
add([383,384],'2016','Two brothers in midfield','Tim wore number 21 at Boston College. The Avon Old Farms alumnus scored six goals and made four assists in 17 games as a senior. His brother John later played the same position at Virginia.','timBC1688','johnFox')
add(383,'Jun 2016','Economics at Boston College','Tim earned a degree in economics from Boston College. Howden Capital Markets & Advisory dates his start with the team to June 2016. As a director he works on raising capital and on mergers and acquisitions in the United States.','timGrad88','timWork88')
Object.assign(library,{
 "team21RIS89": [
  "Riverstone · 2021 volleyball roster",
  "https://www.maxpreps.com/id/boise/riverstone-international-otters/volleyball/21-22/roster/"
 ],
 "team22RIS89": [
  "Riverstone · 2022 volleyball roster",
  "https://www.maxpreps.com/id/boise/riverstone-international-otters/volleyball/22-23/roster/"
 ],
 "team23RIS89": [
  "Riverstone · 2023 volleyball roster",
  "https://www.maxpreps.com/id/boise/riverstone-international-otters/volleyball/23-24/roster/"
 ],
 "stats22RIS89": [
  "MaxPreps · 2022 volleyball leaders",
  "https://www.maxpreps.com/id/boise/riverstone-international-otters/volleyball/22-23/stats/"
 ],
 "stats23RIS89": [
  "MaxPreps · 2023 volleyball leaders",
  "https://www.maxpreps.com/id/boise/riverstone-international-otters/volleyball/23-24/stats/"
 ],
 "leahRIS89": [
  "MaxPreps · Leah’s match log",
  "https://www.maxpreps.com/id/boise/riverstone-international-otters/athletes/leah-brown/?careerid=hobijb1lueeqa"
 ],
 "bb24RIS89": [
  "Riverstone · 2024–25 basketball roster",
  "https://www.maxpreps.com/id/boise/riverstone-international-otters/basketball/girls/24-25/roster/"
 ],
 "caitRIS89": [
  "MaxPreps · Cait’s game log",
  "https://www.maxpreps.com/id/boise/riverstone-international-otters/athletes/cait-brown/?careerid=gskigtm7pubrb"
 ],
 "victoryRIS89": [
  "Riverstone vs. Victory Charter · Box score",
  "https://www.maxpreps.com/id/basketball/girls/game/riverstone-international-boise-vs-victory-charter-nampa/12-16-2024/?c=3dfd3299-fada-4814-910e-17ec595449e1"
 ],
 "honorsRIS89": [
  "Idaho Statesman · Winter academic honors",
  "https://ca.sports.yahoo.com/news/academic-conference-awards-boise-area-201717547.html"
 ],
 "class26RIS89": [
  "Riverstone Fund · Alumni by class",
  "https://www.boostmyschool.com/orgs/riverstoneschool/campaigns/the-riverstone-fund/supporters"
 ]
})
add(395,'2021','Three seasons with the Otters','Leah Brown joined the Riverstone International School varsity volleyball roster in Boise as a sophomore. She wore No. 4 that fall and again as a junior, when the team listed her as an outside hitter and middle hitter.','team21RIS89','team22RIS89')
add(395,'2023','Leading the team in serve receptions','Leah led the Otters in serve receptions two years in a row, with 233 as a junior and 315 as a senior. Wearing No. 10 in her final season, she also recorded 96 digs and 36 service aces. Six of those aces came in the August 28 win over Gem State Adventist Academy.','stats22RIS89','stats23RIS89','leahRIS89')
add([395,396],'2024','A teammate in common','Leah and Cait Brown both attended Riverstone International School in Boise, two classes apart. Vera Brooks played volleyball with Leah in the fall of 2023. The following school year she played basketball with Cait.','team23RIS89','bb24RIS89')
add(396,'16 Dec 2024','Two points in a two-point win','Cait wore No. 14 on Riverstone’s six-player varsity basketball team as a junior. She scored two points in a 34–32 win over Victory Charter. In January she scored three against Gem State Adventist Academy and another three against Vision.','caitRIS89','victoryRIS89')
add(396,'2025','Academic all-conference honors','The Idaho Statesman named Cait Brown among five Riverstone girls basketball players who earned academic all-conference honors for the 2024–25 winter season.','honorsRIS89')
add(396,'2026','Caitlin, Class of 2026','The Riverstone Fund lists Caitlin Brown with the Class of 2026. Her basketball roster uses the shorter name Cait, just as her grandfather Jack’s obituary did.','class26RIS89','brown')
Object.assign(library,{
 "guHt90": [
  "Georgetown · Anthony’s senior biography",
  "https://guhoyas.com/sports/mens-lacrosse/roster/anthony-heaton/2354"
 ],
 "notesHt90": [
  "Georgetown · 2014 team guide, p. 32",
  "https://s3.us-east-2.amazonaws.com/sidearm.nextgen.sites/guhoyas.com/documents/2018/6/13/1314MLAXnotes.pdf#page=32"
 ],
 "marqHt90": [
  "Marquette · Big East semifinal",
  "https://gomarquette.com/news/2015/4/30/mlax_falls_12_8_to_georgetown_in_big_east_semis"
 ],
 "recHt90": [
  "Georgetown · 2026 tournament records, p. 9",
  "https://s3.us-east-2.amazonaws.com/sidearm.nextgen.sites/guhoyas.com/documents/2026/5/16/2026_Georgetown_Men_s_Lacrosse_Game_Notes_-_vs_Duke_-_051726_-_NCAA_Quarterfinals.pdf#page=9"
 ],
 "firmHt90": [
  "L Catterton · Anthony Heaton",
  "https://www.lcatterton.com/people.html#!/bio/Heaton-Anthony"
 ],
 "patchHt90": [
  "Morristown Patch · 2011 county tournament",
  "https://patch.com/new-jersey/morristown/delbarton-lacrosse-advances-over-madison"
 ],
 "blairHt90": [
  "Blair Bulletin · In memoriam, p. 100",
  "https://resources.finalsite.net/images/v1604937775/blair/vwpi094udp97fcnmiopw/BlairBulletinSummer-Fall20-noCN.pdf#page=100"
 ],
 "legacyHt90": [
  "Legacy · Kenneth and Joan Heaton",
  "https://www.legacy.com/person/kenneth-%26-joan-heaton-54779185"
 ],
 "kenbookHt90": [
  "NJCU · 2006 baseball yearbook, p. 6",
  "https://dxbhsrqyrr690.cloudfront.net/sidearm.nextgen.sites/njcugothicknights.com/documents/2006/4/11/2006%20NJCU%20Baseball%20yearbook.pdf#page=8"
 ],
 "winsHt90": [
  "NJ Athletic Conference · Coaching records",
  "https://njacsports.com/news/2018/4/4/baseball-njcu-head-coach-jerry-smith-wins-100th-career-game.aspx"
 ]
})
const heaton90={}
{
 const h=heaton90
 function person(key,name,kin,parents,source,extra={}){
  const i=people.length
  h[key]=i
  const p={i,id:'heaton-'+key,first:name.split(' ')[0],name,kin,parents,children:[],b:'',d:'',dp:'',bp:'',alias:'',extended:true,brown:true,branch:'Heaton & Lavender',living:true,source,...extra}
  people.push(p);brownFamily.all.push(i);library[i]=library[source]
  for(const j of parents)people[j].children.push(i)
  if(p.alias)otherNames20[i]=[p.alias]
 }
 function pair(i,j,role='Spouse'){
  people[i].partner=j;people[j].partner=i;people[i].pairRole=people[j].pairRole=role
 }
 person('tony','Anthony “Tony” Heaton','Anthony’s father · Delbarton 1981',[],'heaton88',{first:'Tony',alias:'Tony Heaton'})
 person('joanna','Joanna Heaton','Anthony’s mother',[],'heaton88',{female:true})
 pair(h.tony,h.joanna)
 people[388].parents=[h.tony,h.joanna]
 for(const j of people[388].parents)people[j].children.push(388)
 person('alex','Alexander Heaton','Anthony’s brother',[h.tony,h.joanna],'guHt90',{alias:'Alex Heaton'})
 person('kenneth','Kenneth Arthur Heaton','Anthony’s paternal grandfather',[],'legacyHt90',{b:'18 Feb 1923',d:'8 Jun 2020',bp:'Dover, New Jersey',dp:'Dover, New Jersey',living:false,alias:'Kenneth A. Heaton'})
 person('joan','Joan P. Lavender Heaton','Anthony’s paternal grandmother',[],'heaton88',{b:'2 May 1926',d:'9 Jan 2024',bp:'Ely, Cambridgeshire, England',dp:'Dover, New Jersey',living:false,alias:'Joan Heaton',female:true})
 pair(h.kenneth,h.joan)
 people[h.tony].parents=[h.kenneth,h.joan]
 for(const j of people[h.tony].parents)people[j].children.push(h.tony)
 person('arthur','Arthur J. Heaton','Kenneth’s father',[],'legacyHt90',{living:false})
 person('agnes','Agnes V. Concilio','Kenneth’s mother',[],'legacyHt90',{living:false,female:true})
 person('will','William Lavender','Joan’s father',[],'heaton88',{living:false})
 person('phyl','Phyllis N. Lavender','Joan’s mother',[],'heaton88',{living:false,female:true})
 for(const [child,a,b] of [[h.kenneth,h.arthur,h.agnes],[h.joan,h.will,h.phyl]]){
  pair(a,b,'Co-parent')
  people[child].parents=[a,b]
  for(const j of [a,b])people[j].children.push(child)
 }
 person('michael','Michael Lavender','Joan’s brother',[],'heaton88',{living:false,sibling:h.joan,alias:'Micky Lavender'})
 person('anthony','Anthony Lavender','Joan’s brother',[],'heaton88',{living:false,sibling:h.joan,alias:'Tony Lavender'})
 person('ken','Kenneth “Ken” Heaton','Anthony’s uncle · Delbarton 1978',[h.kenneth,h.joan],'kenbookHt90',{first:'Ken',alias:'Ken Heaton'})
 person('cindy','Cindy Heaton','Ken’s wife',[],'heaton88',{female:true})
 pair(h.ken,h.cindy)
 otherNames20[h.joan]=['Joan P. Heaton','Joan Lavender','Joan Heaton']
 add([388,h.tony,h.ken,h.alex],'2011','Two generations at Delbarton','Ken Heaton graduated in 1978 and his brother Tony in 1981. Tony’s sons Anthony and Alexander followed in 2011 and 2013. Anthony played running back in football and midfield in lacrosse. In May 2011 he scored twice in a 9–4 county tournament win over Madison.','patchHt90','guHt90','foxWed88')
 add([388,h.tony,h.joanna,h.alex],'2013','Finance at Georgetown and a summer in London','Anthony studied finance at Georgetown’s McDonough School of Business and spent the summer of 2013 at the London School of Economics. His Georgetown biography names his parents Tony and Joanna, and his brother Alexander. The Big East recognized Anthony for his academic work in 2014.','guHt90')
 add(388,'30 Apr 2015','Eleven seconds into the semifinal','Anthony won the opening faceoff and scored 11 seconds into Georgetown’s 12–8 win over Marquette. He won 16 of 22 faceoffs and collected 14 ground balls. In 2026 that total still headed Georgetown’s list for a single Big East tournament game.','marqHt90','recHt90')
 add(388,'','From Morgan Stanley to L Catterton','After earning a B.S.B.A. in finance, Anthony began his career at Morgan Stanley. He advised consumer and retail companies on mergers and raising capital, and worked in strategic client management. He went on to lead business development at L Catterton, where he builds relationships and helps identify new investments.','firmHt90')
 add([h.alex,h.tony],'24 Jun 2023','Alexander stands beside his brother','Alexander served as a groomsman when his brother Anthony married Dr. Jacqueline Fox in Sun Valley, Idaho. Their father Tony attended the four-day celebration with a classmate from Delbarton.','foxWed88')
 add([h.kenneth,h.arthur,h.agnes],'1923','The Heatons in Dover','Kenneth Arthur Heaton was born in Dover, New Jersey, to Arthur J. Heaton and Agnes V. Concilio. He graduated from Dover High School in 1940 and attended Blair Academy with the Class of 1941.','legacyHt90','blairHt90')
 add(h.kenneth,'1947','From wartime service to public recreation','A World War II veteran, Kenneth studied at Manhattan College and earned a master’s degree at Columbia University in 1947. He later ran recreation programs in Dover and served as assistant director of the Morris County Parks Commission.','blairHt90')
 add([h.joan,h.will,h.phyl,h.anthony,h.michael],'1926','The Lavender family in England','Joan was born in Ely, England, to William and Phyllis N. Lavender. Her family remembered her brothers Michael, known as Micky, and Anthony, known as Tony. Michael lived in Horsham, England, and Anthony in Lake Worth, Florida.','heaton88')
 add([h.joan,h.kenneth,h.ken,h.tony,388],'Late 1950s','A meeting at Dover Trust','Joan Lavender left England for Dover, New Jersey, in the late 1950s. Working as a bank teller, she met Kenneth Heaton. They married and had two sons, Ken and Tony. Joan later worked at Warner Lambert. Her memorial recalls her English accent and the joy she took in her grandsons Anthony and Alexander.','heaton88')
 add([h.ken,h.cindy,388],'2006','Two number 44s','Ken captained football, basketball and baseball teams at Delbarton. He later coached baseball at New Jersey City University, winning 255 games in 18 seasons. Its 2006 yearbook lists him as No. 44, the same number his nephew Anthony later wore for Georgetown. The yearbook and Joan’s memorial both name Ken’s wife Cindy.','kenbookHt90','winsHt90','guHt90','heaton88')
}
Object.assign(library,{
 sarah92:['Bowman Funeral Directors · Sarah Uberuaga, 1946–2026','https://www.bowmanfuneral.com/obituaries/sarah-uberuaga'],
 rickBook92:['Caldwell High School · Junior class, 1967, image 72','https://www.ancestry.com/search/collections/1265/records/659192663'],
 lindy92:['Washington directories · Rick and Clarinda Uberuaga','https://www.ancestry.com/search/collections/7339/records/131298797'],
 clarinda92:['Washington directories · Lindy and Rick Uberuaga','https://www.ancestry.com/search/collections/7339/records/292835156']
})
const rick92=(()=>{
 const {rich,mike,s,renee,v,m}=uber62
 function relative(key,name,kin,female,source,parents=[],extra={}){
  const i=people.length
  people.push({i,id:'uberuaga-'+key,name,first:name.split(' ')[0],kin,parents,children:[],female,source,b:'',d:'',bp:'',dp:'',alias:'',branch:'Brown & Fox',brown:true,extended:true,living:true,...extra})
  library[i]=library[source]
  brownFamily.all.push(i)
  for(const j of parents)people[j].children.push(i)
  return i
 }
 function pair(a,b,role){
  people[a].partner=b;people[b].partner=a;people[a].pairRole=people[b].pairRole=role
 }
 people[rich].alias='Rick Uberuaga'
 otherNames20[rich]=['Rick Uberuaga']
 const lindy=relative('lindy','Clarinda “Lindy” Uberuaga','Rick’s probable spouse',true,'lindy92',[],{alias:'Lindy Uberuaga Clarinda Uberuaga'})
 otherNames20[lindy]=['Clarinda Uberuaga','Lindy Uberuaga']
 pair(rich,lindy,'Probable spouse')
 const sarah=relative('sarah','Sarah Jones Uberuaga','Michael’s wife',true,'sarah92',[],{alias:'Sarah Uberuaga Sarah Jones',living:false,b:'25 Oct 1946',d:'28 Feb 2026',bp:'Hailey, Idaho'})
 otherNames20[sarah]=['Sarah Uberuaga','Sarah Jones']
 pair(mike,sarah,'Spouse')
 const tami=relative('tami','Tami Benau','Sarah’s daughter',true,'sarah92',[sarah])
 const jeff=relative('jeff','Jeff Uberuaga','Sarah’s son',false,'sarah92',[sarah])
 const greg=relative('greg','Greg Uberuaga','Sarah’s son',false,'sarah92',[sarah])
 add(rich,'Aug 1984','Richard in Rifle, Colorado','Savino’s obituary places Richard in Rifle, Colorado. His brother Michael was in Milpitas, California. Their sisters lived in Idaho, Sandra Brown in Ketchum and Renee Uberuaga in Caldwell. Richard’s name breaks across two lines near the bottom of the first column.','savinoFamily')
 add([rich,s,mike,renee,sarah],'2026','The family called him Rick','Forty-two years after Savino’s obituary named Richard, a second family notice used his nickname. The memorial for Sarah Uberuaga, Michael’s wife, names Rick as her brother-in-law and Sandy Sullivan and Renee Uberuaga as her sisters-in-law.','sarah92','savinoFamily')
 add([rich,lindy],'','A probable match in Washington','Washington directories list Rick Uberuaga and Clarinda, also called Lindy, as spouses. The family considers this a likely match. The entries do not name Rick’s parents, so the connection to Sandy’s brother remains provisional.','lindy92','clarinda92')
 add(rich,'1967','Rick at Caldwell High School','The junior class page names him as Rick Uberuaga. His family recognized him in the second row from the bottom, third from the left.','rickBook92')
 add(rich,'?','Rick’s senior year','The family identified Rick in the 1967 junior class. A senior portrait or commencement program could tell us whether he finished at Caldwell High in 1968.','rickBook92')
 add([mike,sarah],'25 Jul 1965','Sixty years of marriage','Sarah Jones grew up in Hailey and was homecoming queen during her senior year at Hailey High School. She married Michael Uberuaga in July 1965. Her work as a bank teller helped Michael finish college. After living in four other states, they returned to Idaho and settled in Meridian.','sarah92')
 add([sarah,tami,jeff,greg],'2026','Sarah’s family','Sarah’s memorial names her three children, Tami Benau, Jeff Uberuaga and Greg Uberuaga, and recalls her kindness and honesty. The family shared a video of photographs with the memorial.','sarah92')
 return {rich,lindy,sarah,tami,jeff,greg}
})()
Object.assign(library,{"gonzaga93": ["Gonzaga University \u00b7 Spires, 1956, page 22", "https://digital.gonzaga.edu/digital/collection/p15486coll1/id/1733"], "brownPhoto93": ["Erick Falc\u00e3o de Oliveira \u00b7 The Browns, an Irish family in Nebraska (2020)", "https://erickfalcao.medium.com/the-browns-an-irish-family-in-nebraska-5a8afd6b3888"], "jack40": ["National Archives \u00b7 Albion, ED 6-1, sheet 61A, line 30", "https://nara-1940-census.s3.us-east-2.amazonaws.com/population-schedules/ne/boone-county/ed/6-1/m-t0627-02236-00639.jpg"], "mother40": ["National Archives \u00b7 Albion, ED 6-1, sheet 14B, line 70", "https://nara-1940-census.s3.us-east-2.amazonaws.com/population-schedules/ne/boone-county/ed/6-1/m-t0627-02236-00614.jpg"], "jack50": ["National Archives \u00b7 Ketchum precinct, ED 7-14, sheet 6, lines 17\u201319", "https://nara-1950-census.s3.us-east-2.amazonaws.com/1950census/43290879-Idaho/43290879-Idaho-071865/43290879-Idaho-071865-0007.jpg"], "sam93": ["Columbus Daily Telegram \u00b7 Lindsay Pioneer Dies, December 13, 1927", "https://www.usgenwebsites.org/NEPlatte/vitals/vitals1927.html"], "mar93": ["Weidner and Raupp \u00b7 Platte County Marriage Book 1, p. 44", "https://www.weidner.org/p1625.htm"], "cem93": ["Greeley \u00b7 Sacred Heart Cemetery transcription", "https://genealogytrails.com/neb/greeley/sacred_heart_cem_2.htm"], "eileen93": ["Calvary Cemetery \u00b7 Eileen Brown Connelly, burial index", "https://peoplelegacy.com/eileen_catherine_brown_connelly-7K4%3D6."], "ver30": ["1930 U.S. census index \u00b7 Veronica A. Connelly, Greeley County", "https://www.ancestry.com/search/collections/6224/records/107177096"], "irish93": ["FamilySearch \u00b7 Thomas Henry Brown and siblings", "https://ancestors.familysearch.org/en/LY2X-1S9/thomas-henry-brown-1865-1953"], "treeJack93": ["Family tree \u00b7 John Thomas Brown (Ancestry, access required)", "https://www.ancestry.com/family-tree/person/tree/31301314/person/12418501267/facts"], "treeRalph93": ["Family tree \u00b7 Ralph Thomas Brown (Ancestry, access required)", "https://www.ancestry.com/family-tree/person/tree/31301314/person/12418501569/facts"], "treeV93": ["Family tree \u00b7 Veronica Alice Connelly (Ancestry, access required)", "https://www.ancestry.com/family-tree/person/tree/31301314/person/12418501570/facts"], "treeW93": ["Family tree \u00b7 William Brown (Ancestry, access required)", "https://www.ancestry.com/family-tree/person/tree/31301314/person/12418501578/facts"], "treeJ93": ["Family tree \u00b7 Julia Ann McDevitt (Ancestry, access required)", "https://www.ancestry.com/family-tree/person/tree/31301314/person/12418501579/facts"], "treeC93": ["Family tree \u00b7 John Connelly (Ancestry, access required)", "https://www.ancestry.com/family-tree/person/tree/31301314/person/12418501571/facts"], "treeE93": ["Family tree \u00b7 Elizabeth Sweeny (Ancestry, access required)", "https://www.ancestry.com/family-tree/person/tree/31301314/person/12418501572/facts"], "treeP93": ["Family tree \u00b7 Patrick Francis Brown (Ancestry, access required)", "https://www.ancestry.com/family-tree/person/tree/31301314/person/402438038766/facts"]})
const jack93=(()=>{
 const jack=373
 const addPerson=(name,female,kin,b,d,source,bp='',dp='',alias='')=>{
  const i=people.length
  people.push({i,id:'brown-line-'+i,name,first:name.split(' ')[0],kin:'Jack’s '+kin,parents:[],children:[],b,d,bp,dp,alias,female:!!female,source,branch:'Brown & Fox',brown:true,extended:true,living:false})
  library[i]=library[source]
  brownFamily.all.push(i)
  return i
 }
 const couple=(i,j)=>{
  for(const [a,b] of [[i,j],[j,i]])Object.assign(people[a],{partner:b,pairRole:'Spouse'})
 }
 const descend=(a,b,...kids)=>{
  couple(a,b)
  for(const i of kids){
   people[i].parents=[a,b]
   people[a].children.push(i);people[b].children.push(i)
  }
 }
 const dad=addPerson('Ralph Thomas Brown',0,'father','16 Jun 1905','21 Feb 1938','treeRalph93','Genoa, Nebraska','Omaha, Nebraska')
 const mom=addPerson('Veronica Alice Connelly',1,'mother','24 Oct 1908','Aug 1998','treeV93','Greeley, Nebraska','Idaho','Veronica Brown Veronica Chamberlain Veronica A. Connelly')
 otherNames20[mom]=['Veronica Brown','Veronica Chamberlain','Veronica A. Chamberlain','Veronica Connelly']
 const dan=addPerson('Daniel Chamberlain',0,'stepfather','','','jack50','New Hampshire','','Daniel W Chamberlain Daniel Chamberlin')
 descend(dad,mom,jack)
 people[mom].other=dan;people[dan].partner=mom;people[dan].pairRole='Spouse'
 people[jack].dp='Ketchum, Idaho'
 const wm=addPerson('William Brown',0,'paternal grandfather','16 Jan 1863','28 Mar 1939','treeW93','Bureau County, Illinois','Nebraska')
 const julia=addPerson('Julia Ann McDevitt',1,'paternal grandmother','14 Dec 1863','18 Apr 1935','treeJ93','Jo Daviess County, Illinois','Omaha, Nebraska','Julia Brown')
 const john=addPerson('John J. Connelly',0,'maternal grandfather','1881','1929','treeC93','Nebraska','','John Jessie Connelly John James Connelly')
 const liz=addPerson('Elizabeth Ann Sweeny',1,'maternal grandmother','Feb 1883','1936','treeE93','Nebraska','','Elizabath Ann Sweeny Elizabeth Sweeney Elizabeth Connelly')
 const pat=addPerson('Patrick Francis Brown',0,'great-grandfather','c. 1833','10 May 1928','treeP93','County Waterford, Ireland','St. Edward, Nebraska','Patrick Brown')
 const cath=addPerson('Catherine McGee',1,'great-grandmother','1842','1931','brownPhoto93','County Down, Ireland','','Catherine Brown')
 const james=addPerson('James McDevitt',0,'great-grandfather','1813','1889','treeJ93')
 const call=addPerson('Julia Callahan',1,'great-grandmother','1824','1900','treeJ93','','','Julia McDevitt')
 const sam=addPerson('Samuel Connelly',0,'great-grandfather','10 May 1851','Dec 1927','sam93','Glasgow, Scotland','Lindsay, Nebraska','Samuel Connely')
 const alice=addPerson('Alice Gogan',1,'great-grandmother','c. 1857','','mar93','','','Alice Connelly Alice Connely')
 const sween=addPerson('John Sweeney',0,'great-grandfather','1837','1923','treeE93')
 const abb=addPerson('Abbina Foley',1,'great-grandmother','1850','1891','treeE93','','','Abbie Foley Abbie Sweeney')
 const siblings=(rows,source)=>rows.map(([n,f,b,d=''])=>addPerson(n,f,f?'aunt':'uncle',b,d,source))
 const paternal=siblings([['Marie J. Brown',1,'c. 1892'],['William A. Brown',0,'c. 1893'],['Arthur Francis Brown',0,'c. 1893','1952'],['Leo Vincent Brown',0,'1895','1912'],['James Joseph Brown',0,'1897','1975'],['Cecil Vincent Brown',0,'c. 1902','1969'],['Eileen Catherine Brown',1,'30 Apr 1904','1 Apr 1984']],'treeW93')
 const maternal=siblings([['Everett J. Connelly',0,'c. 1907'],['Frances J. Connelly',0,'c. 1911'],['Jerold C. Connelly',0,'c. 1913'],['Vivian E. Connelly',1,'c. 1915'],['Romanus John Connelly',0,'1916','2004']],'treeC93')
 descend(wm,julia,...paternal,dad)
 descend(john,liz,maternal[0],mom,...maternal.slice(1))
 descend(james,call,julia);descend(sam,alice,john);descend(sween,abb,liz)
 const laura=addPerson('Laura Helen Henrichs',1,'aunt by marriage','','','brownPhoto93')
 const bill=addPerson('William Patrick Brown',0,'first cousin','1934','2007','brownPhoto93','Albion, Nebraska')
 const don=addPerson('James Donald Brown',0,'first cousin','1936','2002','brownPhoto93','Albion, Nebraska')
 descend(paternal[4],laura,bill,don)
 const kin=[['John Francis',0,'1861','1920'],['Edward Francis',0,'1865','1961'],['Thomas Henry',0,'1865','1953'],['Michael Francis',0,'1870','1952'],['Catherine M.',1,'1871','1903'],['Patrick Francis',0,'1873',''],['Mary Theresa',1,'1875','1961'],['Margaret',1,'1877',''],['Elizabeth',1,'1880','1911'],['Sarah',1,'1885','1967']].map(([n,f,b,d])=>addPerson(n+' Brown',f,f?'great-aunt':'great-uncle',b,d,'brownPhoto93'))
 descend(pat,cath,kin[0],wm,...kin.slice(1))
 const older=(n,f,s,b='',d='')=>addPerson(n,f,f?'great-great-grandmother':'great-great-grandfather',b,d,s)
 descend(older('William Connelly',0,'mar93'),older('Sarah McMaster',1,'mar93'),sam)
 descend(older('John Gogan',0,'mar93'),older('Alice Nolan',1,'mar93'),alice)
 const thomas=older('Thomas Callahan',0,'treeJ93','1795','1849')
 people[call].parents.push(thomas);people[thomas].children.push(call)
 descend(older('Timothy Foley',0,'treeE93','1810','1880'),older('Mary Leary',1,'treeE93','1816'),abb)
 add([jack,dad,mom],'1936–38','A young family in Nebraska','Ralph Brown and Veronica Connelly married in Greeley on February 24, 1936. Their son Jack was born in Albion the following January. Ralph died in Omaha when Jack was just thirteen months old.','treeJack93','treeRalph93','treeV93','brownPhoto93')
 add([jack,mom],'1940','Two entries in Albion','On sheet 14B, Veronica is a widowed public school teacher who lived in Greeley five years earlier. John Thomas Brown appears at age three on line 30 of supplementary sheet 61A. His entry does not identify a caregiver.','mother40','jack40')
 add([jack,mom,dan],'1950','South of Ketchum','The census taker wrote Jack above a crossed-out name on line 19. The Nebraska-born boy was 13 and listed as Daniel’s stepson. His mother Veronica worked as a stenographer and Daniel tended bar, both at the Sun Valley resort. The wedding notice later used the surname Chamberlain with different initials.','jack50','wedding62')
 Object.assign(library,{
  hailey94:['Times-News · February 4, 1955, p. 10','https://tfpl.sfo2.digitaloceanspaces.com/Newspapers/Times-News_TF173/PDF/1955_02_04.pdf#page=10'],
  levy94:['Times-News · December 3, 1980, North Valley','https://tfpl.sfo2.digitaloceanspaces.com/Newspapers/Times-News_TF373/PDF/1980_12_03.pdf#page=35'],
  vote94:['Times-News · December 3, 1985, p. B1','https://tfpl.sfo2.digitaloceanspaces.com/Newspapers/Times-News_TN433/PDF/1985_12_03.pdf#page=9'],
  cost94:['Times-News · April 9, 1990, p. B3','https://tfpl.sfo2.digitaloceanspaces.com/Newspapers/Times-News_TN485/PDF/1990_04_09.pdf#page=11'],
  water94:['Idaho Mountain Express · July 26, 2000','https://archives.mtexpress.com/2000/07-26-00/7-26water.htm'],
  river94:['Idaho Mountain Express · January 28, 2004','https://archives.mtexpress.com/2004/04-01-28/04-01-28sewageplant.htm']
 })
 add(jack,'1955','Senior class vice president at Hailey High','On February 4, the Times-News named Jack Brown vice president of the senior class for the second semester. He served alongside Keith Buhler, president, Tony House, secretary, and Twila Sowerby, treasurer.','hailey94')
 add(jack,'1980–85','At Sun Valley City Hall','As city administrator, Jack explained how Sun Valley collected its local sales tax. The money helped pay for police and fire equipment, street repairs and the local bus system. Five years later he explained what would happen if voters rejected a change to the tax.','levy94','vote94')
 add(jack,'1990','The cost of living in a ski town','When Sun Valley led Idaho in per capita income, Jack pointed out what the figures left out. Comparing the resort town with Wilder, Idaho, the city administrator joked, “If we had Wilder costs and Sun Valley incomes, that would be fun.”','cost94')
 add(jack,'2000','A dry summer in the Wood River Valley','After 23 years managing the water and sewer district, Jack said he had never seen a shortage this severe. Residents of Elkhorn called about trouble taking their morning showers. Jack explained that too many people were watering at once. “We’re on the edge of the desert,” he reminded the local paper.','water94')
 add(jack,'2004','Protecting the Big Wood River','As voters considered a bond for the Ketchum and Sun Valley treatment plant, Jack explained why the aging equipment needed replacing. The district had to meet water quality standards and protect the Big Wood River.','river94')
 add(jack,'1956','A familiar hometown in Spokane','Three Browns sit side by side in the top row of page 22 of Gonzaga’s Spires. The third portrait is labeled John Thomas Brown of Sun Valley, Idaho. His marriage notice also names Gonzaga and says he graduated from Hailey High School.','gonzaga93','wedding62')
 add(jack,'','A park for Ketchum','Jack helped raise the money for Atkinson Park, then oversaw its construction. His family remembered the park as one of his favorite projects for the town.','brown')
 add([jack,wm,julia,dad,...paternal],'1891','William and Julia’s family','William Brown and Julia McDevitt married in Hartington, Nebraska. The family tree lists eight children, with Ralph the youngest. A published account gives seven and differs on the older children’s names and dates. The sibling links here follow the family tree.','treeW93','treeJ93','brownPhoto93')
 add([jack,pat,cath,wm,...kin],'','From Ireland to the Nebraska prairie','Erick Falcão de Oliveira traces Patrick to Cappoquin in County Waterford and Catherine to Crossgar in County Down. The couple farmed in Illinois before moving to Iowa and then Nebraska. Their son William was Jack’s grandfather. The family history and FamilySearch both list eleven children.','brownPhoto93','irish93')
 add(pat,'?','Two birth years for Patrick','The family tree gives 1832. The illustrated family history gives 1833. Both agree that he died on May 10, 1928.','treeP93','brownPhoto93')
 add([john,liz,mom,...maternal],'','Veronica’s family in Greeley','The family tree places the Connellys in O’Connor in 1920. The 1930 census index puts Veronica in Greeley County. The cemetery list gives John James where the tree gives John Jessie, so his profile uses John J. The dates for John, Elizabeth and Romanus follow the likely Sacred Heart entries.','treeC93','treeE93','treeV93','ver30','cem93')
 add([jack,sam,alice,john,mom,maternal[0]],'1871','From Glasgow to Lindsay','Samuel Connelly came to Canada from Scotland as a child. In 1871 his family moved to Nebraska. His obituary credits his father with naming Lindsay after their Canadian home. It names Samuel’s son John in Greeley and grandson Everett as a pallbearer.','sam93','treeC93')
 add([sam,alice,638,639,640,641],'1877','A Platte County marriage','A family history citing the county marriage register dates Samuel Connelly and Alice Gogan’s wedding to September 16, 1877 and names both sets of parents. Samuel’s obituary gives his birth in 1851, making its printed marriage year of 1856 implausible.','mar93','sam93')
 add([paternal[6],maternal[0]],'?','A second Brown and Connelly marriage','Eileen Brown married Everett James Connelly. Was he Veronica’s brother Everett J. Connelly? The two families may have been linked twice. The marriage to this particular Everett remains open.','eileen93','brownPhoto93','treeC93')
 add([paternal[4],laura,bill,don],'1933','Two cousins born in Albion','James Joseph Brown, Ralph’s older brother, married Laura Helen Henrichs in St. Edward. Their sons William and James were born in Albion a few years before Jack.','brownPhoto93')
 return {jack,dad,mom,dan,pat,cath}
})()

Object.assign(library,{
 pat76sv:['Community School · 1975–76 yearbook, scans 18 and 33','https://www.flipsnack.com/9FCAA5AD75E/the-community-school-ketchum-1975-1976/full-view.html'],
 pat78sv:['Community School · 1978 yearbook, pp. 44 and 47','https://www.flipsnack.com/9FCAA5AD75E/the-community-school-1978/full-view.html'],
 patLaw96:['Patrick David Brown · Avvo profile','https://www.avvo.com/attorneys/83340-id-patrick-brown-4429894.html'],
 patBio96:['Patrick D. Brown · Firm biography','https://pblaw.info/about/'],
 patSchool96:['Patrick David Brown · Education and background','https://www.lawyers.com/twin-falls/idaho/patrick-david-brown-898782-a/'],
 patDenver96:['Martindale · Degrees and bar admission','https://www.martindale.com/attorney/patrick-david-brown-898782/']
})
{
 const pat=brownFamily.patrick
 Object.assign(people[pat],{name:'Patrick David Brown',alias:'Patrick Brown Pat Brown Patrick D. Brown',b:'1960',bp:'Sun Valley, Idaho'})
 otherNames20[pat]=[...new Set([...(otherNames20[pat]||[]),'Patrick Brown','Pat Brown','Patrick D. Brown'])]
 add(pat,'1976–78','Pat at the Community School','Two portraits of Pat in a striped shirt appear in the 1975–76 Ketchum–Sun Valley Community School yearbook. In 1978 the editors pictured him at a table with Gwen Gibson and smiling outdoors. The same volume also names his siblings Darby, Jackie and Tim.','pat76sv','pat78sv')
 add(pat,'1987','From construction to law','Patrick grew up in the Wood River Valley and earned a bachelor’s degree at the University of Denver in 1987. His firm describes his studies in finance and construction management and his work as a general contractor and construction manager before law school.','patSchool96','patBio96')
 add(pat,'1991','A clerkship in Twin Falls','After earning his law degree at the University of Puget Sound in 1991, Patrick clerked for Judge Daniel C. Hurlbutt Jr. in Twin Falls. He then spent about six years with Hepworth, Lezamiz & Hohnhorst.','patDenver96','patBio96','patLaw96')
 add([pat,brownFamily.lisa],'11 Aug 1994','A Manhattan wedding','Manhattan license 22358 names Patrick David Brown and Lisa Antonia Barini. The two Idaho attorneys married in Manhattan on August 11, 1994. Their children are Savina and Julen. Patrick and Lisa divorced in 2008.','bariniMemorial','lisaWedding184')
 add(pat,'','Water law in Idaho','Patrick’s professional profile lists a 1994 talk on the Snake River Basin for the Idaho State Bar. He also served on the board of the bar’s Water Law Section. His practice in Ketchum has included personal injury and workers’ compensation cases.','patLaw96','patBio96')
}

Object.assign(library,{
 "school9776": [
  "Sun Valley Community School · 1975–76 yearbook",
  "https://www.flipsnack.com/9FCAA5AD75E/the-community-school-ketchum-1975-1976/full-view.html"
 ],
 "school9778": [
  "Sun Valley Community School · 1978 yearbook",
  "https://www.flipsnack.com/9FCAA5AD75E/the-community-school-1978/full-view.html"
 ],
 "school9779": [
  "Sun Valley Community School · 1979 yearbook",
  "https://www.flipsnack.com/9FCAA5AD75E/the-community-school-1979-fd1cfxcdq/full-view.html"
 ],
 "school9780": [
  "Sun Valley Community School · 1980 yearbook",
  "https://www.flipsnack.com/9FCAA5AD75E/the-community-school-1980-fvp0o5amz/full-view.html"
 ]
})

Object.assign(library,{
 "darbyFresh98": [
  "Middlebury · New Faces, 1979, p. 20",
  "https://archive.org/download/mcht_a10_newfaces_1979/a10_newfaces_1979.pdf#page=22"
 ],
 "darbyForum98": [
  "The Campus · April 30, 1982, p. 2",
  "https://archive.org/download/middleburyNewspapers_1982-04-30/Campus-1982-04-30-076-22.pdf#page=2"
 ],
 "darbySenior98": [
  "The Middlebury Campus · April 29, 1983, p. 6",
  "https://archive.org/download/middleburyNewspapers_1983-04-29/Campus-1983-04-29-077-21.pdf#page=6"
 ],
 "darbyYear98": [
  "Middlebury · Kaleidoscope, 1984, p. 253",
  "https://archive.org/download/middlebury_kaleidoscope_1984/s9.2_kaleidoscope_1984.pdf#page=257"
 ],
 "darbyCBS98": [
  "CBS Philadelphia · Interview with Darby Fox",
  "https://www.cbsnews.com/philadelphia/news/philadelphia-therapist-uses-wide-range-of-experiences-to-broaden-career/"
 ],
 "darbyWIN98": [
  "Harlem Lacrosse · Women’s Impact Network",
  "https://www.harlemlacrosse.org/win"
 ],
 "darbyTalk98": [
  "Darien Library · Watch Loving Your Adolescent",
  "https://www.youtube.com/watch?v=-dGQ-x-Qv1k"
 ]
})
add(377,'1980','From Sun Valley to Vermont','Darby started at Middlebury College in the spring of 1980. The college printed her portrait in the 1979 edition of New Faces, in a section for students arriving after winter break. Her entry gives her name as Darby C. Brown and lists the Ketchum–Sun Valley Community School.','darbyFresh98')
add(377,'1982','Elected to the Finance Committee','In April, Middlebury’s Student Forum elected six students to the following year’s Finance Committee. Darby Brown, Nancy Wynant and Tony Fitzgerald were the three who also served on the Forum. The campus newspaper listed all three with the class of ’83.','darbyForum98')
add(377,'1983','Darby speaks up at the Student Forum','When the Faculty Council considered asking students to turn in course evaluations at registration, Darby raised a practical objection. As she told the Forum on April 24, “registration itself is hectic.” The student newspaper described her as a senior.','darbySenior98')
add(377,'1984','A portrait in Kaleidoscope','The 1984 Middlebury yearbook pictures Darby seated and smiling in a light sweater. Her name appears beside the photograph at the bottom right of the Sociology and Anthropology page.','darbyYear98')
add(377,'2008','Two sisters and a daughter in New Faces','In 2008, Darby’s daughter Ali appeared in the same Middlebury directory that had introduced her mother in 1980 and her aunt Jackie in 1985. Look for Darby C. Brown, Jacqueline A. Brown and Alexandra Adair Fox in the three editions.','darbyFresh98','jackieMidd83','aliFresh88')
add(377,'2014','From Columbia to family therapy','After her BA at Middlebury, Darby earned a master’s in social work at Columbia University, specializing in clinical family practice. She studied there under the name Fox, according to her family. In a 2014 CBS interview, Darby described how she helps children use their strengths to work through difficulties at home and at school.','darby','darbyCBS98')
add(377,'','Working with children and families','Darby worked with children through Horizons and the Open Door Homeless Shelter. She also volunteered as a mental health consultant for Brunswick School and the American Red Cross.','darbyWIN98')
add(377,'2021','Loving Your Adolescent','In a recorded talk for Darien Library and the Darien YWCA on May 18, Darby explained how parents can say no to a teenager while still making it clear how much they love them.','darbyTalk98')

Object.assign(library,{
 mcPhilip102:['California Birth Index · Philip Landucci McMahon','https://www.ancestry.com/search/collections/5247/records/14688450'],
 mcSteph102:['California Birth Index · Stephanie Landucci McMahon','https://www.ancestry.com/search/collections/5247/records/16047186'],
 mcClass102:['St. Ignatius · Genesis, Spring 2007, pp. 59–60','https://resources.finalsite.net/images/v1646851324/siprep/qopnu5wimzbkxsj2ckwo/Spring2007.pdf#page=59'],
 mcClub102:['Walnut Creek Racquet Club · September 2025, p. 3','https://www.wcrc.net/application/files/5817/5669/3194/wcrc-newsletter-202509.pdf#page=3'],
 mcDoubles102:['The Tennis Desk · Philip McMahon','https://thetennisdesk.com/p/329780'],
 mcBrian102:['Track My Rating · Brian Hennessy','https://trackmyrating.com/players/1180688961/'],
 mcLog102:['TennisRecord · 2026 match history','https://www.tennisrecord.com/ratings/matchhistory.aspx?playername=Philip+McMahon&s=2&year=2026'],
 mcLaw102:['Moradi Neufer · Kristen Van Antwerp, biography and portrait','https://californiafamilylawgroup.com/meet-the-team/kristen-van-antwerp/'],
 mcPractice102:['Collaborative Practice Silicon Valley · Kristen Van Antwerp','https://nocourt.org/kristen-van-antwerp/']
})
add([land.philMc,land.steph],'','A middle name shared with Stephanie','Philip and his sister Stephanie both carry their mother Linda’s surname, Landucci, as their middle name. The California Birth Index records both births in San Francisco.','mcPhilip102','mcSteph102','den18')
add(land.philMc,'2007','Classmates at a Vallejo wedding','The spring issue of Genesis lists Phil McMahon and Paul Kolsanoff, both St. Ignatius graduates from the Class of 1997, among the guests at Jon Mezzera and Alison Cordes’s wedding in Vallejo.','mcClass102')
add([land.philMc,land.kristen],'2010','Philip and Kristen','Dennis Duggan McMahon’s memorial names Kristen as his son Philip’s wife. The family confirmed that she is Kristen Elaine Van Antwerp, the Bay Area attorney who practices as Kristen Van Antwerp.','den18','mcLaw102')
add([land.philMc,37],'18 Sep 2026','A likely doubles pairing for two cousins','Walnut Creek Racquet Club welcomed a Philip McMahon in September 2025. A year later, Philip McMahon and Brian Hennessy came back to beat Diamond Hills 6–7, 6–2, 1–0 in doubles. The names and club point to the cousins, though the match records do not establish the players’ family ties.','mcClub102','mcDoubles102','mcBrian102','mcLog102')
add(land.kristen,'2002','From Puyallup to the Bay Area','Kristen is originally from Puyallup, Washington, and made the Bay Area her home in 2002. She earned a bachelor’s degree in European history with a minor in psychology at Mills College and a law degree from the University of San Francisco.','mcPractice102','mcLaw102')
add(land.kristen,'','Family law and mediation','At Moradi Neufer, Kristen helps parents work out child custody and support arrangements. She also serves on the board of Collaborative Practice Silicon Valley. Outside work, she has made costumes for her daughter’s ballet school and enjoys gardening and hiking with her family.','mcLaw102','mcPractice102')

Object.assign(library,{
 philSI94:['The Ignatian · 1994, p. 58','https://siprep.slickpic.com/albums/_1994/photos/10895127/00000060/'],
 philSI95:['The Ignatian · 1995, p. 73','https://siprep.slickpic.com/albums/_1995/photos/10895827/00000075/'],
 philSI96:['The Ignatian · 1996, p. 216','https://siprep.slickpic.com/albums/_1996/photos/10897889/00000216/'],
 philSI97:['The Ignatian · 1997, p. 245','https://siprep.slickpic.com/albums/_1997/photos/10897321/00000247/']
})
add(land.philMc,'1997','Four years at St. Ignatius','In his first year at St. Ignatius College Preparatory in San Francisco, the yearbook called him Phil McMahon. The next two volumes used Philip. In 1997, the editors printed his full name, Philip Landucci McMahon, beneath his senior portrait. Jon Mezzera, whose wedding Philip later attended, appears one row below.','philSI94','philSI95','philSI96','philSI97','mcClass102')

Object.assign(library,{
 eddieSI59:['The Ignatian · 1959, p. 76','https://siprep.slickpic.com/albums/_1959/photos/10882820/00000080/'],
 eddieSIteam:['The Ignatian · 1959, p. 141','https://siprep.slickpic.com/albums/_1959/photos/10883365/00000145/'],
 eddieSI60:['The Ignatian · 1960, p. 66','https://siprep.slickpic.com/albums/_1960/photos/10882564/00000068/'],
 eddieSI61:['The Ignatian · 1961, p. 132','https://siprep.slickpic.com/albums/_1961/photos/10883538/0136/'],
 eddieSI62:['The Ignatian · 1962, scan 113','https://siprep.slickpic.com/albums/_1962/photos/10883478/0113/']
})
add(land.eddie,'1962','Four years at St. Ignatius','In the 1959 St. Ignatius yearbook, Eddie stands at the back of his freshman class and sits in the front row of the rifle team. His name appears under individual portraits in sections 2A and 3A the next two years. Beside his 1962 senior portrait, the San Francisco school records two years in the science club, a freshman year on the rifle team and a turn in dramatics as a sophomore.','eddieSI59','eddieSIteam','eddieSI60','eddieSI61','eddieSI62')

Object.assign(library,{
 stephProgram106:['LMU · Commencement program, pp. 30–31','https://www.yumpu.com/en/document/view/12029639/55332-2005-programindd-loyola-marymount-university'],
 stephTower106:['The Tower · Senior portrait, p. 108','https://digitalcollections.lmu.edu/Documents/Detail/the-tower-2005/65149?item=66464'],
 stephIndex106:['The Tower · Student index, p. 361','https://digitalcollections.lmu.edu/Documents/Detail/the-tower-2005/65149?item=66717'],
 stephRoss106:['Academy of Our Lady of Peace · Women’s Symposium, Stephanie McMahon','https://www.aolpsymposium.org/stephanie-mcmahon']
})
add(land.steph,'2005','Marketing at Loyola Marymount','Stephanie studied marketing at Loyola Marymount University in Los Angeles. The 2005 commencement program lists Stephanie Landucci McMahon among the candidates for a Bachelor of Business Administration. In The Tower, the student index points to page 108, where her senior portrait opens the top row.','stephTower106','stephIndex106','stephProgram106','stephRoss106')
add(land.steph,'','From the shoe store to the buying office','Stephanie worked at a Nine West shoe store through high school and college. When the company recruited her for its corporate office, she moved from California to New York. She spent five years there as an assistant buyer. Her father’s 2010 obituary places her in New York.','stephRoss106','den18')
add(land.steph,'','Buying dresses for Ross','At Ross Dress for Less, Stephanie earned a promotion from assistant buyer to buyer in two years. In her account for the Academy of Our Lady of Peace Women’s Symposium, she describes choosing women’s dresses from labels including Calvin Klein and DKNY. She liked the quick pace of the work, with new merchandise arriving every day.','stephRoss106')

Object.assign(library,{
 "rickStats100": [
  "Italian Baseball and Softball Federation · Riccardo Landucci",
  "https://www.scorekeepers.org/campionati/schede_vita/mobile/scheda.php?id=1216&order=anno+ASC"
 ],
 "rickNov100": [
  "Athletics Novara · The 1976 team, question 6",
  "https://athleticsnovara.com/2021/10/28/28-ottobre-1967-ore-15-nasce-il-baseball-a-novara-il-baseball-novarese-compie-54-anni-ricordo-i-genitori-giulio-genocchio-francesco-chiaretti-oscar-calcaterra-pier-augusto-sguazzini-al/"
 ],
 "rickFort100": [
  "Fortitudo Bologna · 1978 championship roster",
  "https://www.fortitudobaseball.com/storia.htm"
 ],
 "rickBibl100": [
  "Biblioteca Salaborsa · Bologna’s 1978 championship",
  "https://www.bibliotecasalaborsa.it/bolognaonline/events/scudetto_nel_baseball_con_la_biemme"
 ],
 "rickEuro100": [
  "Batsweb · European championship final rounds, 1971–79",
  "https://www.batsweb.org/Sport/Baseball/Nazionale/euroform1971.htm"
 ],
 "rickCPP107": [
  "Cal Poly Pomona · Baseball season archive",
  "https://broncoathletics.com/sports/2019/1/30/cal-poly-pomona-baseball-history"
 ],
 "rickSH107": [
  "Sacred Heart Cathedral · Class of 1973, 2024–25 honor roll",
  "https://embed-rech-01.dialog.cm/shcinsf/docs/2024-25_honor_roll_of_investors_35f8999bdc6e01"
 ],
 "rickTeam107": [
  "Baseball.it · Bologna’s 31–5 season",
  "https://www.baseball.it/quando-mario-brusa-sconfisse-dave-farina/"
 ]
})
people[land.rick].alias+=' Riccardo Landucci Rick Landucci Richard William Landucci'
Object.assign(library,{
 rickTable111:['California Aggie · All-conference selections, June 7, 1976','https://cdnc.ucr.edu/?a=d&d=UCD19760607.2.33'],
 rickPress111:['California Aggie · Conference batting leader, June 7, 1976','https://cdnc.ucr.edu/?a=d&d=UCD19760607.2.32'],
 rickNapa111:['Napa Valley Register · June 8, 1976, page 9','https://cdnc.ucr.edu/?a=d&d=NVR19760608.1.9'],
 rickState111:['San Francisco State Athletics · Single-season leaders, at-bats','https://sfstategators.com/sports/2017/10/10/baseball-history-season-leaders.aspx'],
 rickFibs111:['Italian Baseball and Softball Federation · Novara reunion, June 25, 2025','https://www.fibs.it/it/news/rick-landucci-e-tornato-a-casa-'],
 rickNation111:['Batsweb · Italy’s national team, 1977–80','https://www.batsweb.org/Sport/Baseball/Nazionale/italia1977.htm'],
 rickCoach111:['Italian Baseball Museum · Beppe Guilizzoni’s account','https://www.museodelbaseball.it/articles/guilizzoni-giuseppe']
})
Object.assign(library,{
 rickSchool71:['Sacred Heart High School · San Francisco, 1971','https://www.ancestry.com/imageviewer/collections/1265/images/1265_b899367-00156?pId=1439746733'],
 rickSchool73:['Sacred Heart High School · San Francisco, 1973, p. 44','https://www.ancestry.com/imageviewer/collections/1265/images/1265_b899369-00047?pId=1439703676']
})
add(land.rick,'1971–73','Sacred Heart in San Francisco','In 1971, Rick sat for his school portrait in a jacket, tie and glasses. Two years later, his senior portrait shows him in a tuxedo. The caption on page 44 gives his name as Richard W. Landucci, matching the school’s Class of 1973 listing.','rickSchool71','rickSchool73','rickSH107')
add(land.rick,'1976','San Francisco State’s all-conference outfielder','Rick played outfield for the San Francisco State Gators. He led the Far Western Conference with a .433 batting average in league play, collecting 26 hits in 60 at-bats. He scored 11 runs, hit two home runs and drove in six. The league’s seven coaches chose him for the all-conference team.','rickTable111','rickPress111','rickNapa111')
add(land.rick,'1977','Another season at SF State','Rick recorded 215 at-bats for San Francisco State in 1977. The university still lists that total among the highest in a single season by a Gator.','rickState111')
add(land.rick,'1976','A recommendation from California','Cal Poly Pomona coach John Scolinos recommended Rick, Jim Fradella and Tom Del Sarto to Novara coach Beppe Guilizzoni. Rick played first and third base before moving to the mound. In his first season with Novara he batted .408 and pitched seven complete games.','rickNov100','rickFibs111','rickStats100')
add(land.rick,'1979','Wearing Italy’s colors','Rick helped Italy win the European Championship in 1979 and played in the 1980 World Championship in Japan. The Italian federation credits him with 19 national team appearances.','rickFibs111','rickNation111')
add(land.rick,'2025','A reunion at Stadio Provini','Nearly half a century after his first season in Novara, Rick returned to the ballpark. His old teammates welcomed him back with a dinner. The Italian federation published their group photograph on June 25.','rickFibs111')
add(land.rick,'1982','Eight positions in seven seasons','The Italian federation records Rick as Riccardo Landucci. Between Novara and Bologna he played every defensive position except catcher. His 1979 season brought career highs of 143 innings and 111 strikeouts. Over seven club seasons he completed 48 games and threw 19 shutouts.','rickStats100','rickClub26')

library.rickSHC108=['SHC Magazine · Spring 2024–25, excerpt supplied by family','https://issuu.com/shcinsf/docs/shc_magazine_spring_2024-25_issuu']
add([land.rick,land.karen],'2025','Rick and Karen in the school magazine','Norma’s obituary lists her son Richard with Karen. A family member shared the line “Rick Landucci ’73 & Karen Landucci” from Sacred Heart Cathedral’s spring magazine. The alumni honor roll lists Richard W. Landucci in the class of 1973.','rickSHC108','rickSH107','norma')
const rickCollegeNote111='Novara coach Beppe Guilizzoni recalled Rick playing for John Scolinos at Cal Poly Pomona. The available 1972–76 varsity rosters do not list Rick, and the dates of that connection remain uncertain.'
Object.assign(library,{
 nildaDeath112:['California Death Index · Nilda T. Landucci','https://californiadeathrecords.com/death/nilda_landucci_born_1917_died_1961_2327275'],
 nildaBook112:['1941 San Francisco directory · Page 801','https://www.library.sfgenealogy.org/directory/san-francisco-county-directory/1941/1941_801.pdf'],
 nildaClerk112:['1944 San Francisco directory · Commercial Union','https://ldsgenealogy.com/CA/books/Polks-Crocker-Langley-San-Francisco-city-directory-1944-part-337.htm'],
 nildaType112:['1948–49 San Francisco directory · Typist','https://ldsgenealogy.com/CA/books/Polks-Crocker-Langley-San-Francisco-city-directory-1948-49-part-403.htm'],
 nildaRail112:['Pacific Southwest Railway Museum · Pacific Fruit Express','https://psrm.org/trains/freight/pfe-11207/'],
 nildaCensus112:['National Archives · 1950 census, district 38-481, sheet 21, lines 24–27','https://nara-1950-census.s3.us-east-2.amazonaws.com/1950census/43290879-California/43290879-California-070207/43290879-California-070207-0022.jpg'],
 nilda53_112:['1953 San Francisco directory · Pacific Fruit Express','https://ldsgenealogy.com/CA/books/Polks-San-Francisco-San-Francisco-County-Calif-city-directory-1953-part-432.htm'],
 nilda57_112:['1957 San Francisco directory · Maria and Nilda','https://ldsgenealogy.com/CA/books/Polks-San-Francisco-San-Francisco-County-Calif-city-directory-1957-part-520.htm']
})
Object.assign(library,{
 leoDeath114:['California Death Index · Leonildo Landucci','https://californiadeathrecords.com/death/leonildo_landucci_born_1874_died_1951_1091273'],
 mariaDeath114:['California Death Index · Maria Landucci','https://californiadeathrecords.com/death/maria_landucci_born_1883_died_1972_4133730'],
 nildaBirth114:['California Birth Index · Nillda Landucci','https://californiabirthindex.org/birth/nillda_landucci_born_1917_404692'],
 goriDeath167:['California Death Index · Mary E. Gori','https://www.ancestry.com/search/collections/5180/records/2785811'],
 wagons114:['San Francisco directory · 1910, page 1008','https://archive.org/download/crockerlangleysa1910sanf/page/n965.jpg'],
 green26_114:['San Francisco directory · 1926, page 1232','https://archive.org/download/crockerlangleysa1926sanf/page/n1233.jpg'],
 green40_114:['San Francisco directory · 1940, page 751','https://archive.org/download/polkscrockerlang1940dire/page/751.jpg'],
 green61_114:['San Francisco directory · 1961, Landucci listings','https://archive.org/download/polkssanfrancisc1961rlpo/page/n1129.jpg'],
 green64_114:['San Francisco directory · 1964–65, Maria Landucci','https://archive.org/details/polkssanfrancisc196465rlpo/page/n1/mode/2up?q=Leonildo']
})
add(land.leo,'1910','Making wagons on Bay Street','Leonildo made wagons at 307 Bay Street and lived on Union Street. The 1940 directory places his blacksmith shop a few doors away at 335 Bay, where his son Philip later worked at Waterfront Iron Works.','wagons114','green40_114','works18')
add([land.leo,land.maria],'1926','The family on Green Street','The directory lists Leonildo, a blacksmith, with Mary at 2039 Green Street. In 1940, the same address appears beside Leonildo and Maria, their daughter Nilda and their son Philip, a mechanic.','green26_114','green40_114')
add(land.leo,'24 Dec 1951','Christmas Eve in San Francisco','Born in Italy on December 28, 1874, Leo died four days before his 77th birthday.','leoDeath114','nildaCensus112')
add(land.maria,'1950','Maria’s account of her schooling','The census taker selected Maria for extra questions on line 25. Her answers record that both her parents were born in Italy and that she completed eighth grade.','nildaCensus112')
add(land.maria,'1964–65','Still on Green Street','The directory distinguishes two women named Maria Landucci. Leonildo’s widow was the one at 2041 Green Street, the same address recorded in the 1950 census.','green64_114','nildaCensus112')
add(land.maria,'30 Oct 1972','From Italy to California','Maria was born in Italy on July 20, 1883. A family tree suggests Lucca, but her precise birthplace remains uncertain. The California Death Index records her death at 89 in San Mateo County.','mariaDeath114','landTree28')
add(land.maryL,'15 Apr 1925','Born in San Francisco County','Mary’s birth index gives her mother’s maiden name as Benetti. In the 1950 census, the daughter named Mary worked as an office clerk in petroleum. The age appears to read 35, although the birth record would make her 24 on census day.','maryBirth114','nildaCensus112')

add(land.nilda,'10 Nov 1917','Nillda in the birth index','The San Francisco County entry spells her first name “Nillda” and her mother’s surname “Benette.” The death index gives the same birthday and records the names as Nilda and Benetti.','nildaBirth114','nildaDeath112')
add([land.nilda,land.maria],'1961','Three Landuccis in a row','The city directory lists Maria, Nilda and Philip in consecutive entries. Nilda was still a typist for Pacific Fruit Express. Her brother Philip’s entry names Waterfront Iron Works.','green61_114')
add(land.nilda,'1941','A bookkeeper on Green Street','Nilda worked as a bookkeeper and lived at 2041 Green Street. The city directory also lists her brother Philip there as a mechanic and her father Leonildo as a blacksmith.','nildaBook112')
add(land.nilda,'1944','A clerk at Commercial Union','The San Francisco directory lists Nilda T. Landucci as a clerk with the Commercial Union Group. She still lived on Green Street.','nildaClerk112')
add(land.nilda,'1948–49','Typing for Pacific Fruit Express','Nilda worked as a typist for Pacific Fruit Express. The company used refrigerated railcars to carry fresh produce.','nildaType112','nildaRail112')
add([land.nilda,land.maryL,land.leo,land.maria],'1950','Two sisters at 2041 Green Street','Leo and Maria shared their home with daughters recorded as “Nellie” and Mary. Both sisters worked 40 hours the week before the census, one as an office clerk in transportation and the other in petroleum. The first daughter’s age of 32, parents, address and transportation job all point to Nilda. The 1930 index calls her “Nelda.”','nildaCensus112','nildaType112','cNilda28')
add(land.nilda,'1957','Still with the railroad company','The 1953 and 1957 directories both list Nilda with Pacific Fruit Express. In 1957 her widowed mother Maria is listed at the same Green Street address.','nilda53_112','nilda57_112')
add(land.nilda,'4 Aug 1961','San Francisco County','Nilda died at age 43 in San Francisco County, California.','nildaDeath112')
// Keep the Worcester identification provisional on both profiles.
{
 const carol=people.find(p=>p.id==='worcester-carol')
 const george=people.length
 library.houck117=['San Diego Union-Tribune · George William Houck, 1929–2017','https://www.legacy.com/us/obituaries/sandiegouniontribune/name/george-houck-obituary?id=15192656']
 library[george]=library.houck117
 const role='Probable spouse'
 people.push({i:george,id:'worcester-george-houck',name:'George William Houck',first:'George',kin:'Carol’s probable husband',female:false,extended:true,branch:'Thoreen',living:false,source:'houck117',parents:[],children:[],partner:carol.i,pairRole:role,b:'1929',d:'30 Aug 2017',bp:'',dp:'San Diego, California',alias:'Bill Houck George W. Houck George Houck Colonel George William Houck'})
 otherNames20[george]=['Bill Houck','George W. Houck']
 Object.assign(carol,{partner:george,pairRole:role,alias:[carol.alias,'Carol Houck Carol Thoreen Houck Carol M. Houck'].join(' ')})
 add([carol.i,george],'2017','Carol Thoreen in Bill Houck’s obituary','George “Bill” Houck’s obituary names Carol (Thoreen) Houck as his first wife. Bill grew up in Worcester, Massachusetts, where the 1940 and 1950 censuses place Carol M. Thoreen with her parents, Carl and Constance. The shared city and surname make this a likely match. The notice omits Carol’s middle initial and her parents’ names.','houck117','thoreen40','thoreen50')
 add(george,'1929','Growing up in Worcester','Born in 1929, Bill grew up in Worcester, Massachusetts. He attended Norwich Military College and graduated from the University of Maryland at College Park.','houck117')
 add(george,'1979','A Marine Corps career','Bill served in Korea and Vietnam. He retired as a colonel in 1979 at the Marine Corps Recruit Depot in San Diego, his final posting.','houck117')
}
Object.assign(library,{
 grammar118:['Launceston Grammar · School history','https://www.lcgs.tas.edu.au/history'],
 monash118:['Monash · Commerce and Economics, 2009 handbook','https://www3.monash.edu/pubs/2009handbooks/courses/1319.html'],
 exchange118:['Boston College · Exchange partners','https://www.bc.edu/content/bc-web/sites/global/sites/office-of-global-education/exchange-students/international-partners.html'],
 mannix118:['Mannix College · Alumni list, page 2, third column','https://mannix.monash.edu/wp-content/uploads/2023/04/Mannix-College-Lost-Alumni-2005-2009-as-of-April-27-2023.pdf#page=2'],
 rba118:['Reserve Bank of Australia · Transcript of Michael’s question','https://www.rba.gov.au/speeches/2015/sp-gov-2015-04-21-q-and-a-transcript.html#:~:text=Hi%20Michael%20Purcell'],
 audio118:['Reserve Bank of Australia · Audio at 7:21','https://www.rba.gov.au/speeches/2015/audio/sp-gov-2015-04-21-audio.mp3#t=440.5'],
 lunch118:['American Australian Association · New York luncheon photographs','https://americanaustralian.org/photo-gallery/keynote-lunch-address-glenn-stevens-new-york-21-april-2015/'],
 brazil118:['Central Bank of Brazil · New York investor lunch, 2018','https://www.bcb.gov.br/conteudo/agendas/Documents/IG_LdP_Market%20News_16.4.pdf'],
 aliCiti118:['Citi · Jane Fraser’s Women’s Bond Club speech','https://www.citigroup.com/global/news/perspectives/2021/keynote-at-the-women-s-bond-club-centennial-celebration-virtual-gala']
})
add(387,'1998–2003','School in Tasmania','Michael reported spending six years at Launceston Church Grammar School in northern Tasmania.','grammar118')
add(387,'2005–2009','From Melbourne to Monash','Michael reported studying at the University of Melbourne in 2005. From 2006 to 2009 he pursued a double degree in commerce and economics at Monash University, focusing on finance and economics. Monash’s handbook describes a four-year program at Clayton.','monash118')
add(387,'2007–08','A year at Boston College','Michael lists Boston College during his time at Monash. The two universities are exchange partners, which could explain the overlap. The exact arrangement is unclear.','exchange118')
add(387,'21 Apr 2015','A question for Australia’s central bank governor','At an American Australian Association luncheon in New York, Michael took the microphone and asked Governor Glenn Stevens how much room the Reserve Bank still had to cut interest rates effectively. Stevens answered that many households had already borrowed against future income.','rba118','audio118','lunch118')
add(387,'16 Apr 2018','Trading currencies and interest rates','Brazil’s central bank listed Michael among the guests at an investor lunch in New York with its president, Ilan Goldfajn. The guest list identifies Michael’s work at Citigroup in foreign exchange and interest rate trading.','brazil118')
add(381,'22 Sep 2021','Recognition at the Women’s Bond Club','At the club’s centennial celebration, Citi CEO Jane Fraser singled out Ali Fox as one of three Citi colleagues honored as rising stars.','aliCiti118')
add(387,'?','Mannix College in 2006 · probable match','Mannix, a residential college at Monash, lists a Michael Purcell in 2006. That was Michael’s first year at the university. The name and year fit, but the list gives no hometown or other identifying detail.','mannix118')
entries[entries.length-1].showInStory=true
Object.assign(library,{
 kellyMidd120:['Middlebury College · Kelly Hennessy ’15.5, episode 6','https://www.middlebury.edu/cci-archive/about-cci/signature-programs/middvantage/exploring-careers-capitol-hill#midd-video-label-20325'],
 kellyWatch120:['Watch Kelly’s MIDDVantage interview · 28 minutes','https://www.youtube.com/watch?v=MesxMqv2NXc']
})
add(42,'2011','From Sun Valley to Middlebury','Kelly’s senior portrait is at the top right of page 72 in the 2011 yearbook of Sun Valley Community School in Idaho. Like her older sister Hannah, Kelly went on to Middlebury College. The college lists her with the Class of ’15.5.','svcs2011','kellyMidd120')
add(42,'2017','A career on Capitol Hill','Kelly began working on Capitol Hill in 2017. She worked for Representative Carolyn Maloney and advised the House Committee on Oversight and Reform. In a 28-minute interview for Middlebury, Kelly and Joshua Mohling ’21 discuss how congressional committees investigate presidents.','kellyMidd120','kellyWatch120')
add(43,'2014','Erin’s senior year in Sun Valley','Erin followed Hannah and Kelly through Sun Valley Community School in Idaho. Her senior portrait is in the second row, third from the left, on scan 67 of the 2014 yearbook. On her own senior page, she surrounded a reflection on making friends and taking chances with photographs from her school years.','svcs2014')

// The Ryan and Rynne names belong to the same family group in the imported tree.
const kayRecord121='photos/research/Kathleen-Ryan-Rynne-Family-Record.pdf'
const ryanSchedules121='https://nara-1940-census.s3.us-east-2.amazonaws.com/population-schedules/ma/suffolk-county/ed/15-289/m-t0627-01666-'
Object.assign(library,{
 kayObit121:['Kathleen (Ryan) Rynne · Family-supplied obituary summary, p. 3',kayRecord121+'#page=3'],
 kayFile121:['Ryan family · Census and Boston city records (PDF)',kayRecord121],
 kayTree121:['Ancestry · Bridget Catherine Ryan, family tree',people[152].url+'/facts'],
 kayDeath121:['U.S. Social Security Death Index · Ancestry','https://www.ancestry.com/search/collections/3693/records/85404633'],
 kayA121:['1940 census · Sheet 4A, lines 39–40',ryanSchedules121+'00012.jpg'],
 kayB121:['1940 census · Sheet 4B, lines 41–43',ryanSchedules121+'00013.jpg'],
 kay43121:['Boston residents · 1943, Ward 8, p. 3','https://archive.org/download/listofresidentst194308bost/listofresidentst194308bost.pdf#page=9'],
 kay44121:['Boston residents · 1944, Ward 8, p. 24','https://archive.org/download/listofresidentst194408bost/listofresidentst194408bost.pdf#page=52'],
 kayNavy121:['Massachusetts National Cemetery · John F. Rynne, section 11','https://www.interment.net/data/us/ma/barnstable/massnat/mass_roosak.htm']
})
for(const [i,forms] of [
 [152,['Bridget Catherine Ryan','Bridget Ryan','Bridget Catherine Rynne','Kathleen Ryan','Kathleen B. Ryan','Kathleen Rynne','Kathleen B. Rynne','Kathleen Ryan Rynne','Kathleen (Ryan) Rynne','Catherine Ryan','Catherine Rynne','Kay Ryan','Kay Rynne']],
 [154,['John Rynne','John J. Rynne']],
 [156,['Kathleen Rynne','Kathleen Gillis','Kathleen Rynne Gillis']],
 [157,['Theresa Hinchley']]
]){
 otherNames20[i]=[...new Set([...(otherNames20[i]||[]),...forms])]
 people[i].alias=[people[i].alias,...forms].join(' ').trim()
}
Object.assign(people[152],{b:'1923',bp:'Boston, Massachusetts',d:'8 Jul 2007',dp:'Dedham, Massachusetts'})
people[153].living=false
people[154].name='John J. Rynne'
people[156].name='Kathleen Rynne Gillis'
for(const parent of people[152].parents)people[parent].children=[...new Set(people[parent].children)]
const kayGroup121=entries.find(e=>e.ids.includes(152)&&e.ids.includes(153)&&e.type==='Family tree')
Object.assign(kayGroup121,{
 title:'Kay and John’s family',
 body:'Bridget Catherine Ryan was known to her family as Kay. She and John F. Rynne had three children. Her obituary names Francis Rynne of Canton, John J. Rynne of West Roxbury and Kathleen Gillis of Brockton. John F. died before Kay. By 2007 she had seven grandchildren and one great-granddaughter.',
 type:'Published source',refs:['kayObit121','kayTree121']
})
add(152,'','Bridget, Kathleen, Catherine and Kay','The family tree names her Bridget Catherine Ryan. She was already using Kathleen as a schoolgirl. Her brother William’s obituary calls her Kathleen Rynne, Mary’s calls her Catherine Rynne and Theresa’s remembers her as Kay. William was Janis Ryan’s father, making Kay her aunt.','kayTree121','billRyan','larson12','reed12')
add(152,'1923','Bridget Catherine Ryan in Boston','The Massachusetts birth index lists Bridget Catherine Ryan in Boston in 1923 and points to volume 2, page 106. Her age in the 1940 census and in Boston’s 1944 list of residents agrees with that year.','kayBirth148','kayB121','kay44121')
add(152,'1930','Growing up in Boston','The family tree places Kay in Boston with the Ryans in 1930. Ten years later the census recorded her as Kathleen.','kayTree121','kayB121')
add([152,148,50,52,53],'10 Apr 1940','One household across two census pages','Cornelius Ryan, 60, and Catherine, 49, fill the last two lines of sheet 4A. The census lists hospital housework for Catherine and no occupation for Cornelius. Sheet 4B opens with Mary, 17, a restaurant waitress. Kathleen, 16, had finished two years of high school and was still a student, as was William, 15. Look for Kathleen on line 42.','kayA121','kayB121','kayFile121')
add([152,52,53],'1943–1944','From Andrews Street to Sharon Street','The 1943 list places Cornelius J. and Mary C. Ryan at 13 Andrews Street. The next year’s list gives that same earlier address for Kathleen B. Ryan. By January 1944 she lived at 8 Sharon Street with Catherine M. and Cornelius J. Ryan. At 20, Kathleen worked as a waitress, just as her sister Mary had four years earlier.','kay43121','kay44121')
add(152,'','West Roxbury and Lahey Clinic','Kay lived in West Roxbury for many years and worked as a dietary aide at Lahey Clinic in Burlington. A 1985 entry in the family tree associates her with Burlington, though it does not establish that she lived there. She later moved to senior housing in Dedham.','kayObit121','kayTree121')
add(152,'8 Jul 2007','Remembered in West Roxbury','Kay died at Highgate Manor in Dedham at 83. Her obituary names her surviving siblings Mary Larson of Burlington, Theresa of Osterville and William Ryan of Quincy. It announces a funeral Mass at St. Theresa’s Church and burial at St. Joseph’s Cemetery, both in West Roxbury.','kayObit121','kayDeath121')
add(152,'?','Which September birthday?','The Massachusetts index supports Boston in 1923, while Kay’s obituary gives Cumberland, Rhode Island. The family tree lists September 22, 1922. The death index transcription gives September 20, 1923. A birth certificate would help confirm the day and parents.','kayBirth148','kayTree121','kayObit121','kayDeath121')
entries.at(-1).showInStory=true
Object.assign(library,{
 erinTennis122:['Times-News · State tennis district qualifiers, May 14, 2013, Sports 2','https://tfpl.sfo2.digitaloceanspaces.com/Newspapers/Times-News_2013-05/PDF/2013_05_14.pdf#page=14'],
 erinBC122:['Boston College · Class of 2018 commencement photographs','https://www.bc.edu/bc-web/bcnews/bc-events/commencement/portfolio--commencement-2018.html'],
 erinThrive122:['Eye on Sun Valley · THRIVE Center, November 17, 2026','https://eyeonsunvalley.com/kiosk/Kiosk_Story?ScreenName=&StoryId=14507']
})
add(43,'May 2013','Girls’ doubles at Community School','The Twin Falls Times-News listed Erin and her Community School partner first among the girls’ doubles qualifiers for the Idaho state tennis tournament. Their teammates took second place.','erinTennis122')
add(43,'May 2018','Boston College, Class of 2018','Erin’s family confirmed that she graduated from Boston College in 2018. On May 21, the graduating class walked through Gasson Hall toward Alumni Stadium, retracing the route students had taken to their first convocation four years earlier.','erinBC122')
add(43,'Nov 2026','Helping families settle into new homes','At the opening of the THRIVE Center for Safety and Healing in Hailey, Idaho, Erin spoke with Eye on Sun Valley as client program manager for The Advocates. She explained that residents could take their furniture when they moved into homes of their own. The center would furnish the apartments again for the next families.','erinThrive122')

// Separate the married couple's records from possible matches based on a name and town.
Object.assign(library,{
 mickey123:['Conley Funeral Home · Mickey Gillis, 2020','https://www.currentobituary.com/obit/246291'],
 bobG123:['Doane Beal & Ames · Robert M. Gillis, 1938–2012','https://www.dignitymemorial.com/obituaries/south-dennis-ma/robert-gillis-5228344'],
 ros123:['Boston Directory · 1974–75, vol. 2, p. 898, second column','https://archive.org/details/bostondirectoryi274bost/page/n109/mode/1up'],
 donovan123:['Canton Citizen · Dixie E. Donovan, 2016','https://www.thecantoncitizen.com/2016/08/26/donovan-dixie-e/'],
 obrien123:['Carr Funeral Services · Martin J. O’Brien Sr., 2017','https://www.currentobituary.com/obit/205371']
})
const gillis123={}
{
 const g=gillis123
 function relativeG(key,name,kin,female,source,extra={}){
  const i=g[key]=people.length
  people.push({i,id:'gillis-'+key,name,first:name.split(' ')[0],kin,female,source,extended:true,branch:'Gillis',parents:[],children:[],living:true,alias:'',b:'',d:'',bp:'',dp:'',...extra})
  library[i]=library[source]
  return i
 }
 function spouses(x,y){
  Object.assign(people[x],{partner:y,pairRole:'Spouse'})
  Object.assign(people[y],{partner:x,pairRole:'Spouse'})
 }
 function family(parents,children){
  for(const p of parents)people[p].children=[...children]
  for(const c of children)people[c].parents=[...parents]
 }
 function variants(id,...forms){
  otherNames20[id]=[...new Set([...(otherNames20[id]||[]),...forms])]
  people[id].alias=[people[id].alias,...forms].join(' ').trim()
 }
 variants(156,'Kathy Gillis','Kathleen M. Gillis','Kathy Rynne','Kathleen M. Rynne','Kathleen M. Rynne Gillis')
 relativeG('mickey','Malcolm “Mickey” Gillis','Kathy Rynne’s husband',false,'mickey123',{first:'Mickey',living:false,bp:'Boston, Massachusetts',d:'28 Jul 2020',dp:'Boston, Massachusetts'})
 variants(g.mickey,'Mickey Gillis','Malcolm Gillis')
 spouses(156,g.mickey)
 relativeG('father','Malcolm Gillis','Mickey’s father',false,'mickey123',{living:false})
 relativeG('mother','Mary Frances MacDonald','Mickey’s mother',true,'bobG123',{living:false})
 variants(g.mother,'Mary MacDonald','Mary Frances Gillis','Mary Gillis')
 relativeG('bob','Robert M. Gillis','Mickey’s brother',false,'bobG123',{living:false,b:'27 Mar 1938',d:'3 Sep 2012',bp:'Roxbury, Massachusetts',dp:'Hyannis, Massachusetts'})
 variants(g.bob,'Bob Gillis','Robert M Gillis')
 relativeG('sandy','Sandra Gillis','Bob’s wife',true,'bobG123')
 variants(g.sandy,'Sandy Gillis')
 spouses(g.bob,g.sandy)
 relativeG('clare','Clare Hagan','Mickey’s sister',true,'bobG123')
 relativeG('marlene','Marlene Gillis','Mickey’s sister',true,'mickey123')
 relativeG('buzz','Bernard Gillis','Mickey’s brother',false,'mickey123')
 variants(g.buzz,'Buzz Gillis')
 relativeG('lexington','Gerard Gillis','Mickey’s brother',false,'mickey123')
 variants(g.lexington,'Gerald Gillis')
 const kids=[g.bob,g.mickey,g.clare,g.marlene,g.buzz,g.lexington]
 family([g.father,g.mother],kids)
 relativeG('greg','Greg Gillis','Mickey’s son',false,'mickey123')
 relativeG('robert','Robert Gillis','Mickey’s son',false,'mickey123')
 relativeG('carolynn','Carolynn Gillis','Greg’s wife',true,'mickey123')
 spouses(g.greg,g.carolynn)
 family([g.mickey],[g.greg,g.robert])
 add([156,g.mickey],'2012','Kathy and Mickey in Brockton','Robert M. Gillis’s obituary identifies his brother Malcolm, known as Mickey, and Mickey’s wife Kathleen in Brockton. Eight years later, Mickey’s own notice calls her Kathleen M. “Kathy” (Rynne) Gillis and says they had been married for 42 years.','bobG123','mickey123','kayObit121')
 add([156,g.mickey],'28 Jul 2020','From Quincy High to Gillette','Mickey grew up in Quincy and graduated from Quincy High School. During 38 years at Gillette in Boston, he taught tennis to coworkers and became head of production. He later worked at Midway Auto in Abington and served as head usher at St. Edith Stein in Brockton. He died at 77.','mickey123')
 add([g.mickey,g.greg,g.robert,g.carolynn],'2020','Mickey’s two sons','Mickey’s memorial names Greg and his wife Carolynn of Hanson, and Robert of Brockton. It names four grandchildren without assigning them to either son. The notice does not identify the sons’ mother.','mickey123')
 add([g.father,g.mother,...kids],'','The Gillis siblings','Malcolm Gillis and Mary Frances MacDonald were the parents of Mickey and Bob. Their family notices also name Clare Hagan, Marlene Gillis, Bernard “Buzz” Gillis and a brother in Lexington. Mickey’s notice calls him Gerard and Bob’s uses Gerald.','mickey123','bobG123')
 add([g.bob,g.sandy],'2012','Bob and Sandy','Bob grew up in Houghs Neck in Quincy and dug clams at Wollaston Beach. He earned an accounting degree at Suffolk University in 1961 and later became president of Franklin Lamoille Bank in Vermont. He met Sandy when she worked for Air France. They were married for 41 years.','bobG123','mickey123')
}

// The family identified the people in the directory and both marriage notices.
// The years below date the records, not the weddings.
const rynne124={}
{
 function person(key,name,kin,source,forms,extra={}){
  const i=people.length
  rynne124[key]=i
  people.push({i,id:'rynne-'+key,name,first:name.split(' ')[0],kin,source,branch:key==='michelle'||key==='martin'?'O’Brien':'Donovan',extended:true,female:true,living:true,parents:[],children:[],alias:forms.join(' '),b:'',d:'',bp:'',dp:'',...extra})
  library[i]=library[source]
  otherNames20[i]=forms
  return i
 }
 const deb=person('deborah','Deborah Donovan','Francis Rynne’s wife','donovan123',['Deborah Rynne','Deborah Donovan Rynne'])
 const michelle=person('michelle','Michelle O’Brien','John J. Rynne’s wife','obrien123',["Michelle O'Brien",'Michelle Rynne','Michelle O’Brien Rynne',"Michelle O'Brien Rynne"])
 const dixie=person('dixie','Dixie E. Mann','Deborah’s mother','donovan123',['Dixie E. Donovan','Dixie Donovan','Dixie Mann Donovan'],{living:false,d:'17 Aug 2016',children:[deb]})
 const martin=person('martin','Martin J. O’Brien Sr.','Michelle’s father','obrien123',['Marty O’Brien',"Marty O'Brien","Martin J. O'Brien Sr.",'Martin O’Brien'],{living:false,female:false,b:'5 May 1925',d:'15 Mar 2017',bp:'Boston, Massachusetts',dp:'Chelsea, Massachusetts',children:[michelle]})
 for(const [brother,wife,parent] of [[155,deb,dixie],[154,michelle,martin]]){
  Object.assign(people[brother],{partner:wife,pairRole:'Spouse'})
  Object.assign(people[wife],{partner:brother,pairRole:'Spouse',parents:[parent]})
 }
 add([155,156,152,153],'1974–75','The Rynnes in Roslindale','The family confirmed the household on page 898 of the Boston directory. Francis Rynne’s entry reads “USN” for the U.S. Navy. His sister Kathleen was a student. Their father John was a city police officer, and the directory lists their mother Kay as “Cath.”','ros123','kayObit121')
 add([155,deb,dixie],'2016','Francis and Deborah in Canton','The family confirmed that Francis Rynne married Deborah Donovan. The Canton Citizen named them together in the obituary of Deborah’s mother, Dixie E. (Mann) Donovan, who lived in Canton for more than 45 years.','donovan123','kayObit121')
 add([154,michelle,martin],'2017','John and Michelle in West Roxbury','The family confirmed that John J. Rynne married Michelle O’Brien. Her father’s obituary names Michelle Rynne and her husband John of West Roxbury, the same neighborhood where Kay’s obituary places her son John J.','obrien123','kayObit121')
 add([martin,michelle],'1942–1981','Marty O’Brien of Ladder 9','Michelle’s father Martin served in the U.S. Navy during World War II as an aviation machinist’s mate. In April 1948 he joined the Boston Fire Department. He spent his entire 33-year firefighting career with Ladder 9 in Charlestown, retiring in December 1981.','obrien123')
}

Object.assign(library,{
 "bill1946_125": [
  "Boston · Ward 8, 1946",
  "https://archive.org/download/listofresidentst19468bost/page/n51.jpg"
 ],
 "bill1947_125": [
  "Boston · Ward 8, 1947",
  "https://archive.org/download/listofresidentst19478bost/page/n48.jpg"
 ],
 "bill1948_125": [
  "Boston · Ward 8, 1948",
  "https://archive.org/download/listofresidentst19488bost/listofresidentst19488bost.pdf#page=49"
 ],
 "bill1949_125": [
  "Boston · Ward 8, 1949",
  "https://archive.org/download/listofresidentst19498bost/page/n52.jpg"
 ],
 "bill1950_125": [
  "Boston · Ward 8, 1950",
  "https://archive.org/download/listofresidentst19508bost/listofresidentst19508bost.pdf#page=55"
 ],
 "bill1971_125": [
  "Quincy · Adult residents, 1971",
  "https://archive.org/download/cityofquincyadul1971quin/cityofquincyadul1971quin.pdf#page=737"
 ],
 "bill1978_125": [
  "Quincy · Adult residents, 1978",
  "https://archive.org/download/cityofquincyadul1978quin/page/n491.jpg"
 ],
 "bill1983_125": [
  "Quincy · Adult residents, 1983",
  "https://archive.org/download/cityofquincyadul1983quin/page/n471.jpg"
 ],
 "bill0_125": [
  "Boston · 1947 veteran symbol key",
  "https://archive.org/download/listofresidentst19478bost/page/n6.jpg"
 ],
 "bill1_125": [
  "National Archives · 1950 census, sheet 6, lines 7–10",
  "https://nara-1950-census.s3.us-east-2.amazonaws.com/1950census/43290879-Massachusetts/43290879-Massachusetts-187567/43290879-Massachusetts-187567-0007.jpg"
 ]
})
add(50,'','School in Boston and college in Massachusetts','Bill’s family records his graduation from English High School in Boston and Massachusetts Bay Community College. The 1948 Boston list describes him as a student without naming the school.','billRyan','bill1948_125')
add([50,52,53,152],'1946–1947','A welder, then a letter carrier','The Boston lists place Bill at 8 Sharon Street with his parents, Cornelius and Catherine, and his sister Kathleen, a waitress. In 1946 he was a welder. A year later he was a letter carrier. The symbol beside his name in 1947 identifies him as a World War II veteran.','bill1946_125','bill1947_125','bill0_125')
add([50,53],'1948–1949','Two more entries on Sharon Street','In 1948 Boston listed William as a student with Cornelius and Catherine. The next year William appears as a laborer alongside Catherine. The lists give different ages for her, so they are more useful for tracing the household than for dating her birth.','bill1948_125','bill1949_125')
add([50,52,53,157],'4 Apr 1950','Bill and Theresa each worked 48 hours','The January city list calls Bill a policeman and Theresa a clerk. In April the census taker recorded their jobs in more detail. Bill was a City of Boston police officer and Theresa was a department store secretary. Both worked 48 hours the previous week. Their mother’s entry lists work as a hospital ward helper. Look for the Ryans on lines 7–10.','bill1950_125','bill1_125')
add(50,'1950','A second entry for Bill on line 10','The extra questions at the foot of the census sheet show that Bill had completed twelfth grade and worked 52 weeks in 1949. The answers reverse his parents’ birthplaces. The main entries give Rhode Island for Cornelius and British Canada for Katherine, spelled Catherine in the city list.','bill1_125','bill1950_125')
add([50,51,54,55],'1971','Two generations on East Elm Avenue','Quincy listed Bill and Eleanor Ryan at the same address as Eleanor’s parents, Ellen and Frank McGuire. Bill was a policeman, Eleanor a clerk and Frank retired.','bill1971_125','eleanorRyan')
add([50,51,46,64],'1978','Janis and Penney on George Road','The Quincy list puts Eleanor, Janis, Penney and William together in four consecutive rows. Janis was a student, Penney an office manager and Bill a police officer.','bill1978_125')
add([50,51,66],'1983','Marcia in the Quincy list','The George Road entries name Eleanor, Marcia and William. Marcia was a student. Bill’s police occupation and April 19, 1925 birth date match his family record.','bill1983_125')
add(50,'','From Quincy to Woodstock','Bill served as a Eucharistic minister at St. Ann’s in Quincy and Our Lady of the Snow in Woodstock, Vermont. His family also remembered his ties to Boston Police American Legion Post 251, the North Quincy Knights of Columbus and the Quincy Historical Society.','billRyan')
library.billPatriot126=['The Charlestown Patriot and Somerville Chronicle · June 7, 1979, page 14','https://www.docdroid.net/file/download/RS7qh0r/06-07-1979-pdf.pdf#page=14']
library.marciaHospital136=['The Quincy Sun · May 28, 1981, p. 8 · Quincy Marks National Hospital Week','https://archive.org/details/Quincy_Sun_1981_Jan-June/page/n635/mode/1up']
add(66,'28 May 1981','Marcia at Quincy City Hospital','Marcia Ryan is second from the left, between Sheila McCarthy and volunteer director Emma Hassan. The hospital honored its volunteers on Appreciation Day during National Hospital Week. The newspaper caption names Marcia, and her family confirmed her position.','marciaHospital136')
library.billSun135=['The Quincy Sun · April 9, 2020, p. 45 · William J. Ryan','https://archive.org/details/Quincy_Sun_April_09_2020/page/n44/mode/1up']
add(50,'9 Apr 2020','The Quincy Sun remembers Bill','The notice on page 45 opens with William J. Ryan above the family’s bow-tie portrait. In the story he is simply Bill. It names Eleanor, Penney, Janis and Marcia, and recalls his membership in Boston Police American Legion Post 251. Forty years earlier, the same paper reported that Post 251 had chosen Marcia for Girls State.','billSun135','quincySun127_882')
library.billDuty133=['Boston Evening Globe · February 9, 1960, p. 8 · Joseph S. Ganno','https://bostonglobe.newspapers.com/image/428552521/']
library.billAward133=['The Boston Evening Globe · December 24, 1963, p. 5 · Six Commended for Police Work','https://bostonglobe.newspapers.com/image/428192743/']
add(50,'9 Feb 1960','Six patrolmen carry a colleague’s casket','At St. Mary Star of the Sea in East Boston, six patrolmen from Charlestown’s Division 15 served as pallbearers for a fellow officer. The Evening Globe lists William J. Ryan second. His name, middle initial and Charlestown assignment make this a strong match for Bill.','billDuty133','billRyan')
add(50,'24 Dec 1963','A commendation and two extra days off','On Christmas Eve, the Evening Globe reported that Boston Police Commissioner Edmund L. McNamara had commended six officers for their work and granted each two extra vacation days. One was Patrolman William Ryan of Division 15. His name and division match the 1960 report, making him likely to be Bill. The paper gives no details of the act that earned the award.','billAward133','billDuty133')
library.billWagon134=['The Boston Evening Globe · April 22, 1964, p. 26 · Patrol wagon report','https://bostonglobe.newspapers.com/image/433296947/']
library.billMycko134=['The Boston Evening Globe · November 18, 1963, p. 36 · Edward Mycko’s station','https://bostonglobe.newspapers.com/image/428889579/']
add(50,'22 Apr 1964','A patrol wagon in the North End · probable match','A motorist flagged down Patrolmen William Ryan and Edward Mycko near Hanover and Marshall streets to get help for a wounded man. Bill’s family thinks this was probably him. The Globe gives no middle initial or station for Ryan. An earlier report places Mycko at the North End station. The photograph alongside the story shows the injured man.','billWagon134','billMycko134')
add(50,'1–2 Jun 1979','Four reports on three Charlestown streets','Bill’s family confirmed both reports that name William Ryan as the automobile officer. Police found a Chevrolet on Monument Avenue on June 1 and an Oldsmobile on Eden Street on June 2. Each report is followed by another assignment involving a Ford abandoned on Bartlett Street. The first names Officer W. Ryan and the second names Officer Ryan. The dates, sequence and duties suggest both were also Bill’s cases.','billPatriot126')
// The Quincy Sun. Keep the two hospital records together as a possible identification.
const sun127=[
 [46,1516,'1978_Jan-Dec','Nov 16, 1978',4,'Janis Ryan elected junior class president','Janis graduated from Archbishop Williams High School in 1976. Two years later, her classmates at Trinity College in Burlington, Vermont, elected her junior class president.'],
 [66,872,'1978_Jan-Dec','Jun 29, 1978',20,'Possible match · Hospital volunteer list','Quincy City Hospital recognized Marcia Ryan and Mary Downing among its junior volunteers. The newspaper gives no family details to identify this Marcia.'],
 [66,708,'1979_Jan-Dec','May 24, 1979',16,'Possible match · Elks Youth Day','The caption names Marcia Ryan fifth from the left in the front row, next to Mary Downing. Both appear on Quincy City Hospital’s 1978 list of volunteers. The identification with Bill and Eleanor’s daughter remains uncertain.'],
 [66,882,'1980_Jan-June','Jun 12, 1980',4,'Marcia chosen for Girls State','Boston Legion Post 251 selected Marcia, then a junior at Archbishop Williams High School in Braintree, for the June 15–20 Girls State program at Bridgewater State College. Her father Bill’s memorial lists him as a member of the same post.'],
 [66,508,'1981_July-Dec','Oct 8, 1981',24,'Marcia starts at Albertus Magnus','The Quincy Sun announced Marcia’s enrollment at Albertus Magnus College in New Haven, Connecticut. The notice identifies her as the daughter of Mr. and Mrs. William Ryan of George Road in Wollaston.'],
 [66,900,'1981_July-Dec','Dec 24, 1981',4,'Marcia in Who’s Who','On Christmas Eve, The Quincy Sun reported that Marcia had been elected to Who’s Who Among American High School Students. She graduated from Archbishop Williams in 1981 and was a freshman at Albertus Magnus.']
].map(([id,n,volume,date,page,title,caption])=>{
 const source='quincySun127_'+n
 library[source]=['The Quincy Sun · '+date+', page '+page,'https://archive.org/details/Quincy_Sun_'+volume+'/page/n'+n+'/mode/1up']
 return {id,n,date,title,caption,source,related:n===882?[50]:[508,900].includes(n)?[50,51]:[]}
})
add(46,'1976','Archbishop Williams High School','Janis graduated from Archbishop Williams High School, where her sister Marcia would graduate five years later.','quincySun127_1516','quincySun127_900')
add(46,'16 Nov 1978','Junior class president in Vermont','Janis’s classmates at Trinity College in Burlington elected her president of the junior class. The Quincy Sun carried the news back home in its November 16 edition.','quincySun127_1516')
add(66,'1978–1979','A possible photo of Marcia at Elks Youth Day','A Quincy City Hospital volunteer list names Marcia Ryan and Mary Downing. The following spring, the newspaper pictured them together at Elks Youth Day. The caption places Mary fourth and Marcia fifth from the left in the front row. Neither record names Marcia’s parents or school, so her identity remains uncertain.','quincySun127_708','quincySun127_872')
add([66,50],'12 Jun 1980',sun127[3].title,sun127[3].caption,sun127[3].source,'billRyan')
add(66,'1981','Graduation from Archbishop Williams','Marcia graduated from Archbishop Williams High School in Braintree, five years after her sister Janis.','quincySun127_900','quincySun127_1516')
add(66,'8 Oct 1981',sun127[4].title,sun127[4].caption,sun127[4].source)
add(66,'24 Dec 1981','Recognition in Who’s Who',sun127[5].caption,sun127[5].source)
library.globeWedding129=['The Boston Daily Globe · December 23, 1953, page 10','https://bostonglobe.newspapers.com/image/433533509/']
add([51,50],'23 Dec 1953','Eleanor’s bridal portrait in The Boston Daily Globe','The Globe featured Eleanor McGuire in “The Brides of the Week.” The caption names William J. Ryan of Boston as her groom and places their wedding at St. Ann’s Church in Wollaston. December 23 is the publication date. The caption gives no date for the ceremony.','globeWedding129')
for(const [key,yr,scan] of [['nqGlee',1946,28],['nqTri47',1947,30],['nqTri48',1948,74],['nqGirls',1948,73]]){
 library[key]=['North Quincy High School · The Manet, '+yr+' (scan '+scan+')','https://archive.org/download/manet'+yr+'nort/manet'+yr+'nort.pdf#page='+scan]
}
library.nqGrad=['The Boston Sunday Globe · June 13, 1948, page 27','https://bostonglobe.newspapers.com/image/433598979/']
library.mcgHarrington=['The Boston Globe · July 26, 1978, page 63','https://bostonglobe.newspapers.com/image/437046301/']
add(51,'1946–1948','Glee Club and two years of Tri-Hi-Y','Eleanor’s senior entry lists ten activities. She sang in the Glee Club in her first year and joined Tri-Hi-Y for the next two. The club met at the Quincy YMCA on Tuesday evenings and raised money for CARE. The senior Girls’ Club also held a Red Cross benefit.','nqSenior','nqGlee','nqTri47','nqTri48','nqGirls')
add(51,'12 Jun 1948','Graduation at Municipal Stadium','Quincy and North Quincy held their first joint high school graduation. Mayor Charles A. Ross awarded 766 diplomas, 289 of them to North Quincy graduates. The next morning’s Globe lists Eleanor between Elizabeth McQuin and Warren McKay, just as they appear in her yearbook.','nqGrad','nqSenior')
add([51,54],'24 Jul 1978','Eleanor’s aunts Florence and Esther','Florence M. McGuire Harrington’s death notice names Francis J. McGuire of Wollaston and Esther R. Hill as her siblings. It names two nieces, Eleanor Ryan of Wollaston and Florence McMahon of Watertown. It does not identify Florence McMahon’s parents.','mcgHarrington','eleanorRyan')
const sisters132=[
 [46,'speech','13 Dec 1973','1973_Jul-Dec',746,28,'Janis joins the oratory team','Archbishop Williams High School entered 19 students in a December 15 speech tournament in Natick. Janis Ryan of Quincy and Beth Monahan of Braintree were the two students listed for prose.'],
 [66,'cone','1 May 1975','1975_Jan-Jun',488,18,'An ice cream cone for Marcia','The Quincy Sun listed Marcia Ryan of St. Ann’s among the sixth graders who received honorable mention in a coloring contest about the boy for whom Quincy was named. Each winner earned a cone from Baskin-Robbins.'],
 [64,'purple','26 Feb 1976','1976_Jan-Dec',191,4,'A first for Penney at Holy Cross','As a junior, Penney became the first woman elected president of the Purple Key Society, according to The Quincy Sun. The paper also noted her membership in Phi Sigma Iota. Its headline uses Penny, while the article spells her name Penney E. Ryan.'],
 [66,'play','19 May 1977','1977_Jan-Dec',577,18,'Marcia in Oklahoma!','The St. Ann’s School Drama Club listed Marcia Ryan in the cast of Oklahoma! The school planned two evening performances in its auditorium on May 19 and 20. The announcement does not name her role.']
].map(([id,key,date,volume,scan,page,title,body])=>{
 const source='sisterSun_'+key
 library[source]=['The Quincy Sun · '+date+', page '+page,'https://archive.org/details/Quincy_Sun_'+volume+'/page/n'+scan+'/mode/1up']
 if(key==='cone')library.sunPrize132=['The Quincy Sun · May 1, 1975, front page','https://archive.org/details/Quincy_Sun_1975_Jan-Jun/page/n471/mode/1up']
 add(id,date,title,body,source,...(key==='cone'?['sunPrize132']:[]))
 return {id,source,title,when:'The Quincy Sun · '+date,file:'photos/research/ryan-sun-'+key+'.jpg',caption:body+(['purple','cone'].includes(key)?' The excerpt omits the street address.':'')}
})
library.engage132=['The Boston Sunday Globe · June 3, 1979, Engagements','https://bostonglobe.newspapers.com/image/436996963/']
library.wed132=['The Boston Sunday Globe · November 18, 1979, Weddings','https://bostonglobe.newspapers.com/image/437044262/']
add([64,65],'3 Jun 1979','Penney and Peter announce their engagement','The Boston Sunday Globe announced the engagement of Penney Ellen Ryan of Wollaston and Peter P. Gacicia III of Quincy. The notice names Penney as the daughter of Mr. and Mrs. William J. Ryan.','engage132')
add([64,65],'18 Nov 1979','A Sunday wedding listing','The Globe listed Peter P. Gacicia III and Penney E. Ryan in its Weddings column. November 18 is the publication date. The listing gives no ceremony date.','wed132')
// Reed and McCarthy records. Leave the possible cousin path out of the relationship graph.
{
 const ny='https://a860-historicalvitalrecords.nyc.gov/view/'
 const reading=(file,term='crawford%20reed',school=false)=>'https://reading.advantage-preservation.com/viewer/?'+(school?'t=48718&i=t':'i=f')+'&d=01011854-12312025&e='+term+'&m=between&ord=e1&fn='+file+'&df=1&dt='+(school?4:10)+'&cid=3168'
 const pioneer=(yr,page)=>reading('pioneer_usa_massachusetts_reading_'+yr+'0101_english_'+page,undefined,true)
 Object.assign(library,{
  mcBirth142:['NYC Municipal Archives · Bronx birth 2434, 1902',ny+'1383340'],
  mcOther142:['NYC Municipal Archives · Manhattan birth 30652, 1902',ny+'1383341'],
  mcMarriage142:['NYC Municipal Archives · McCarthy and Flynn, Manhattan marriage 16005, 1899',ny+'8102922'],
  crawfGlobe142:['The Boston Globe · July 17, 1988, p. 57','https://bostonglobe.newspapers.com/image/438387482/'],
  crawfAunt142:['The Boston Globe · April 18, 1980, p. 38','https://bostonglobe.newspapers.com/image/428231446/'],
  crawfLetters142:['Ger Westenberg · Grasshoff family correspondence, p. 45, note 109','https://www.christianrosenkreuz.org/gh_mh_chptr2.pdf#page=8'],
  crawfName142:['The Reading Chronicle · June 21, 1940, p. 5',reading('the_reading_chronicle_usa_massachusetts_reading_19400621_english_5','frank%20crawford%20reed')],
  crawfMusic142:['The Reading Chronicle · December 27, 1935, p. 2',reading('the_reading_chronicle_usa_massachusetts_reading_19351227_english_2')],
  crawfClass142:['The Reading Chronicle · July 8, 1971, p. 12',reading('the_reading_chronicle_usa_massachusetts_reading_19710708_english_12')],
  crawfSchool142:['Reading High School · Pioneer, 1943, scan 26',pioneer(1943,26)],
  crawfBand142:['Reading High School · Pioneer, 1941, scan 52',pioneer(1941,52)],
  crawfChoir142:['Reading High School · Pioneer, 1941, scan 50',pioneer(1941,50)],
  crawfTown142:['Town of Sudbury · 1972 property valuation list, p. 182','https://sudbury.ma.us/assessors/wp-content/uploads/sites/256/2014/08/1972SudburyPropertyValuationList.pdf#page=182'],
  crawfBurial142:['Massachusetts National Cemetery · burial register transcription, Reed, F Crawford','https://www.interment.net/data/us/ma/barnstable/massnat/mass_rerih.htm']
 })
 const c=577, r=348
 Object.assign(people[r],{name:'Frank Crawford Reed',first:'Crawford',alias:'Crawford Reed F. Crawford Reed F Crawford Reed Crawf Reed Frank Reed',b:'5 May 1925',d:'13 Jul 1988',bp:'Reading, Massachusetts',dp:'Worcester, Massachusetts'})
 add(r,'5 May 1925','Crawford of Reading','Born in Reading, Massachusetts, Frank Crawford Reed went by Crawford. The Reading Chronicle gives his full name, the Boston Globe calls him F. Crawford Reed, and his wife Theresa’s family remembered him as Crawf.','crawfGlobe142','crawfBurial142','crawfName142','reed12')
 add(r,'1935–1943','First clarinet at ten','In December 1935 the Reading Chronicle listed Crawford on first clarinet and James Robinson on second. Both names appear again on the same page of the 1943 Pioneer. Crawford’s name also turns up on two music pages in the 1941 yearbook. He graduated from Reading High with the class of 1943 and later attended Williams College.','crawfMusic142','crawfChoir142','crawfBand142','crawfSchool142','crawfClass142','crawfGlobe142')
 add(r,'1943','Crawf’s plans after graduation','His classmates compared Crawford to clarinetist Benny Goodman. He played in both the orchestra and the band, belonged to Hi-Y and served on the school Traffic Force. He liked skiing and hockey. By the time his senior biography appeared, he had already enlisted in the Marines.','crawfSchool142')
 add(r,'1945','A Marine at Iwo Jima','Crawford served in the Pacific with the 3rd Marine Division. His Globe obituary specifically mentions Iwo Jima. The national cemetery register lists his rank as corporal.','crawfGlobe142','crawfBurial142')
 add(r,'1971','Hockey in Sudbury and sailing in Wakefield','Crawford helped start the Sudbury Youth Hockey League and coached for 15 years. He also served as commodore of the Quannapowitt Yacht Club in Wakefield. In 1971 the Reading Chronicle identified the former commodore as a member of Reading High’s class of 1943.','crawfGlobe142','crawfClass142')
 add(r,'1970–1971','Letters from Crawford and his aunt','A history of the Grasshoff family cites correspondence from Wilhelmina Grasshoff and Frank Crawford Reed of Sudbury. Wilhelmina’s 1980 notice in the Globe names Crawford as her nephew. His own obituary names a brother, George G. Reed.','crawfLetters142','crawfAunt142','crawfGlobe142')
 add(r,'1983','From Sudbury to Cotuit','The town’s 1972 records list F. Crawford and Theresa G. Reed together. After twenty years in Sudbury, Crawford moved to Cotuit on Cape Cod in 1983. He worked for 17 years as a loan officer at Framingham Savings Bank and later worked for American Bankers Insurance Group until retiring in 1987.','crawfTown142','crawfGlobe142','reed12')
 add(r,'13 Jul 1988','A burial in Bourne','Crawford died at age 63 in Worcester from injuries sustained in a car accident in Falmouth. The Globe named Theresa Ryan and their sons Timothy, David and Paul. On July 18, Crawford was buried at Massachusetts National Cemetery in Bourne, section 9A, grave 603.','crawfGlobe142','crawfBurial142')
 add(c,'11 Oct 1899','The McCarthy and Flynn wedding','Jeremiah F. McCarthy and Katherine E. Flynn married in Manhattan. Jeremiah named his parents as John A. McCarthy and Mary Foley. Katherine named Charles Flynn and Mary A. Fenton. Her son’s birth record spells her first name Catherine.','mcMarriage142','mcBirth142')
 add(c,'15 Jun 1902','Two New York babies named Charles McCarthy','The Bronx certificate spells out Charles Edwin McCarthy. It records his birth at 677 East 141st Street to Jeremiah F. McCarthy, a clerk, and Catherine E. Flynn. Another Charles McCarthy was born in Manhattan that day to different parents. The Bronx record matches the full name, date and borough in the family tree.','mcBirth142','mcOther142',c)
 add(c,'Jun 1902','Three birthdays in a row','Dorothy O’Grady was born on June 13. A Manhattan birth return for John Hennessy, son of John and Nora McCarthy, follows on June 14. Charles Edwin McCarthy was born in the Bronx on June 15. John’s birth return gives the middle name Anthony, while later records use Francis.','birth68','fxJohn','mcBirth142')
 add(c,'?','Dorothy’s husbands were likely first cousins','Charles’s father Jeremiah and John Hennessy’s mother Norah both gave 28 Oliver Street as their home when they married. Both named John McCarthy and Mary Foley as their parents. That strongly suggests they were siblings. A later record naming the parents of Dorothy’s second husband and a baptism clarifying John’s middle name would help confirm the two lines.','mcMarriage142','fxMarriage','mcBirth142','fxJohn','charles68')
 entries.at(-1).showInStory=true
}
// Karen's former professional name is documented. Her birth surname is unresolved.
Object.assign(library,{
 karenBroker144:['California Department of Real Estate · Karen Lynn Landucci','https://www2.dre.ca.gov/publicasp/pplinfo.asp?License_id=01249392'],
 karenCompany144:['California Department of Real Estate · Pacific Mortgage Consultants Inc.','https://www2.dre.ca.gov/publicasp/pplinfo.asp?License_id=01378482'],
 karenMarin09_144:['Marin County · Ross Valley watershed records, 2009, p. 124','https://marin.granicus.com/MetaViewer.php?clip_id=3998&meta_id=418790&view_id=9#page=124'],
 karenMarin11_144:['Marin County · Ross Valley watershed records, 2011, p. 136','https://marin.granicus.com/MetaViewer.php?clip_id=4854&meta_id=522359&view_id=9#page=136']
})
library.warbler145=['Eastern Illinois University · The Warbler, 1979, p. 277','https://thekeep.eiu.edu/warbler/58/']
add(land.karen,'1979','Eastern Illinois University','The 1979 Eastern Illinois University yearbook lists Karen Isenburg of Sidney, Illinois, as a senior studying Recreation.','warbler145')
add(land.karen,'1998','Karen’s start in California real estate','California’s Department of Real Estate lists Karen Lynn Burkey as a former name for Karen Lynn Landucci. Her family confirmed the identification. The department dates her first salesperson license to November 1998, citing secondary records.','karenBroker144')
add(land.karen,'12 Jul 2001','Becoming a broker','Karen received her California real estate broker license on July 12, 2001. The license expired in July 2021.','karenBroker144')
add(land.karen,'2018','Pacific Mortgage Consultants','California licensed Pacific Mortgage Consultants Inc. in April 2003. The company’s record names Karen as one of two licensed officers. Her officer license expired in January 2018.','karenCompany144','karenBroker144')
add(land.karen,'2009','Karen and Rick in Marin County','Marin County listed Karen L. Landucci and Richard W. Landucci together as trustees in 2009 and again in 2011. In 2020, the family remembered them together in the obituary for Rick’s mother, Norma.','karenMarin09_144','karenMarin11_144','norma')
Object.assign(library,{
 karenNames147:['U.S. Index to Public Records, 1994–2019 · Karen L. Landucci','https://www.ancestry.com/search/collections/62209/records/224179380'],
 karenMarriage147:['California Marriage Index, 1960–1985 · Karen L. Isenburg and Alex G. Tsitovich','https://www.ancestry.com/search/collections/1144/records/8231791'],
 karenDivorce147:['California Divorce Index, 1966–1984 · Karen L. Tsitovich','https://www.ancestry.com/search/collections/1141/records/3226967'],
 karenIllinois147:['Illinois newspaper marriage index · Miss Karen Isenburg','https://www.ancestry.com/search/collections/62116/records/105231115'],
 lindaIllinois147:['Illinois newspaper marriage index · Linda Lou Isenburg and Alan Dean White','https://www.ancestry.com/search/collections/62116/records/42081081']
})
add(land.karen,'','Four surnames in Karen’s records','The U.S. Index to Public Records lists Karen L. Landucci under three other names, Karen L. Isenburg, Karen L. Tsitovich and Karen L. Burkey. Her 1979 yearbook gives the name Isenburg, and California’s real estate records also document Burkey and Landucci.','karenNames147','warbler145','karenBroker144')
add(land.karen,'17 Oct 1981','A marriage in San Mateo County','California’s marriage index lists Karen L. Isenburg and Alex G. Tsitovich on October 17, 1981. The public records index connects both surnames to Karen L. Landucci.','karenMarriage147','karenNames147')
add(land.karen,'27 Feb 1984','The San Mateo County divorce index','California’s dissolution index lists the couple twice, once under Karen L. Tsitovich and once under Alex G. Tsitovich. Both entries carry the date February 27, 1984.','karenDivorce147')
add(land.karen,'27 Dec 1970','Linda Lou Isenburg and Alan Dean White','The Mattoon Journal Gazette reported the marriage of Linda Lou Isenburg and Alan Dean White the following day. The newspaper index names Warren E. Isenburg as Linda’s father and Karen and Larry Isenburg as her siblings. Karen’s own entry names Linda Lou White as her sister. Both entries come from the same announcement.','karenIllinois147','lindaIllinois147')
const navyLog149='https://www.history.navy.mil/content/dam/museums/Seabee/Cruisebooks/wwiicruisebooks/ncb-cruisebooks/33rd%20NCB%2C%201943-1945.pdf'
Object.assign(library,{
 navyFront149:['U.S. Navy Seabee Museum · Company A, p. 66',navyLog149+'#page=61'],
 navyMiddle149:['U.S. Navy Seabee Museum · Company A, p. 31',navyLog149+'#page=115'],
 navyMass149:['33rd Naval Construction Battalion · Massachusetts roster, p. 81',navyLog149+'#page=76'],
 navyHome149:['33rd Naval Construction Battalion · Preface',navyLog149+'#page=6']
})
add(50,'1943–1945','Two photographs of Bill with Company A','In one photograph Bill sits cross-legged on the floor, third from the left. In the other he wears a helmet and stands third from the right in the center row. Both captions name W. J. Ryan in group A-4. The Massachusetts roster gives his hometown as Boston, and Bill’s 1948 registration names the 33rd Seabees as his unit.','navyFront149','navyMiddle149','navyMass149','bill48_148')
add(50,'15 Apr 1945','The 33rd comes home','The battalion’s account puts its homecoming just four days before Bill turned 20. In 28 months overseas the Seabees of the 33rd had traveled more than 20,000 miles across the Pacific and set up camps on seven islands. Bill remained in the Navy until December.','navyHome149','bill48_148')
Object.assign(library,{
 john40_150:['National Archives · Cambridge, 1940, sheet 3B, lines 53–61','https://nara-1940-census.s3.us-east-2.amazonaws.com/population-schedules/ma/middlesex-county/ed/16-41/m-t0627-01684-00036.jpg'],
 john50_150:['National Archives · Cambridge, 1950, sheet 72, lines 4–6','https://nara-1950-census.s3.us-east-2.amazonaws.com/1950census/43290879-Massachusetts/43290879-Massachusetts-168302/43290879-Massachusetts-168302-0027.jpg'],
 johnCard150:['Selective Service · John Francis Rynne, original 1942 card','https://www.ancestry.com/imageviewer/collections/2238/images/44016_06_00096-00111?pid=195444944'],
 johnVA150:['Department of Veterans Affairs · John Francis Rynne, service dates','https://www.ancestry.com/search/collections/2441/records/9412190'],
 johnBoston150:['City of Boston · 1972 resident list, p. 6, Delano Court','https://www.ancestry.com/imageviewer/collections/62752/images/i3547898-00250?pid=7926024'],
 johnDeath150:['Massachusetts death index · Certificate 054330','https://www.ancestry.com/search/collections/7457/records/1101886'],
 johnGlobe150:['The Boston Globe · Dec. 31, 1989, obituary index','https://www.ancestry.com/search/collections/61843/records/587678489'],
 johnGlobe30_150:['The Boston Globe · Dec. 30, 1989, obituary index','https://www.ancestry.com/search/collections/61843/records/592703934']
})
Object.assign(library,{
 johnPage151:['The Boston Globe · December 31, 1989, p. 79 · Rynne notice','https://bostonglobe.newspapers.com/image/439399031/'],
 maryR151:['Plantsville Funeral Home · Mary M. McEntee, July 2013','https://www.plantsvillefuneralhome.com/obituaries/mary-mcentee']
})
const oak150=[]
{
 const j=people[153]
 Object.assign(j,{name:'John Francis Rynne',first:'John',b:'1 Jul 1921',bp:'Cambridge, Massachusetts',d:'28 Dec 1989',dp:'Falmouth, Massachusetts',living:false,alias:'John F. Rynne John F Rynne J. F. Rynne John Francis Rynne Seabees',pairRole:'Spouse'})
 otherNames20[153]=['John F. Rynne','John F Rynne','J. F. Rynne']
 function oakPerson(first,female,kin,alias=[],parent=false){
  const i=people.length, name=first+' Rynne'
  people.push({i,id:'oak-'+first.toLowerCase(),name,first,kin,source:'john40_150',branch:'Rynne',extended:true,female,living:!parent,parents:parent?[]:oak150.slice(0,2),children:[],alias:alias.join(' '),b:'',d:'',bp:parent?'Ireland':'',dp:''})
  library[i]=library.john40_150
  otherNames20[i]=alias
  oak150.push(i)
  return i
 }
 const m=oakPerson('Michael',false,'John Rynne’s father',[],true)
 const b=oakPerson('Bridget',true,'John Rynne’s mother',['Bridget M. Rynne','Bridget Guerin','Bridget (Guerin) Rynne'],true)
 oakPerson('Rita',true,'John Rynne’s sister',['Rita Murray'])
 oakPerson('Bernard',false,'John Rynne’s brother')
 oakPerson('Mary',true,'John Rynne’s sister',['Mary McEntee','Mary M. McEntee','Mary M. Rynne','Mary McIntee'])
 oakPerson('Teresa',true,'John Rynne’s sister',['Teresa McCusker','Theresa Rynne'])
 oakPerson('Elizabeth',true,'John Rynne’s sister',['Elizabeth Whyte'])
 oakPerson('Paul',false,'John Rynne’s brother')
 j.parents=[m,b]
 for(const [i,partner] of [[m,b],[b,m]])Object.assign(people[i],{partner,pairRole:'Spouse',children:[oak150[2],153,...oak150.slice(3)]})
}
add(153,'1 Jul 1921','Born in Cambridge','John gave his full name, birthplace and date of birth on his draft card. The veterans record and Massachusetts death index agree on July 1, 1921. The earlier family tree listed 1920.','johnCard150','johnVA150','johnDeath150')
add([153,...oak150],'1940','The Rynnes of Oak Street','Michael and Bridget Rynne were both born in Ireland. The census lists seven children at home in Cambridge. Rita was 21, John 18, Bernard 16, Mary 14, Teresa 12, Elizabeth 11 and Paul 8. John appears on line 56.','john40_150','johnGlobe150')
add(153,'16 Feb 1942','Registering for the draft','At 20, John worked for the New England Confectionery Company. He gave 8 Oak Street in Cambridge as his home and listed Mrs. Michael Rynne as his contact. The same address appears beside J. F. Rynne in the 33rd’s roster.','johnCard150','navyMass149','john40_150')
add([50,153,152],'20 Sep 1942','Bill and John sit side by side','Bill Ryan and John Rynne began Navy service on the same day. In Company A’s photograph on page 66, they sit third and fourth from the left on the floor. Their names also appear on consecutive lines of the Massachusetts roster. John married Bill’s sister Kay. The records leave the story of how they met open.','navyFront149','navyMass149','bill48_148','johnVA150','johnGlobe150','kayObit121')
add(153,'17 Dec 1945','Home from the Navy','John finished his Navy service four days before Bill. His burial record lists him as a machinist’s mate third class.','johnVA150','bill48_148','kayNavy121')
add([153,152,155],'1950','A young family in Cambridge','John and Kathleen lived with their one-year-old son Francis. John worked 40 hours in a department store warehouse the week before the census. The ages entered for John and Kathleen, 26 and 25, are younger than their other records indicate.','john50_150','johnBoston150','johnCard150')
add([153,152,155,156],'1972','A policeman, a sailor and a student','Boston’s resident list places John Francis, a police officer, and Kathleen B. on Delano Court with Francis J., serving in the Navy, and Kathleen M., a student. The original page puts them under Delano Court, below the entries for Dale Street.','johnBoston150','ros123')
add([153,152,154,155,156],'28 Dec 1989','From Mashpee to Bourne','John lived in Mashpee and died in Falmouth at 68. The Boston Globe notices name his wife Kathleen B. and their children Francis, Kathleen Gillis and John. His burial took place on January 2, 1990, at Massachusetts National Cemetery in Bourne, section 11, site 975.','johnDeath150','johnGlobe150','johnGlobe30_150','kayNavy121')
add([153,...oak150.slice(2)],'1989','The siblings in John’s notice','John’s notice names Rita Murray, Bernard Rynne, Mary, Teresa McCusker, Elizabeth Whyte and the Rev. Paul Rynne. It also lists Catherine Panza and Joseph, who do not appear in the Oak Street household in 1940. Mary’s own obituary gives her married name as McEntee.','johnGlobe30_150','johnPage151','john40_150','maryR151')
{
 const [,mother,, ,mary]=oak150
 Object.assign(people[mother],{name:'Bridget Guerin Rynne',alias:people[mother].alias+' Bridget Rynne'})
 Object.assign(people[mary],{name:'Mary M. Rynne McEntee',living:false,b:'6 May 1925',bp:'Cambridge, Massachusetts',d:'26 Jul 2013',dp:'Southington, Connecticut',alias:people[mary].alias+' Mary Rynne'})
 add([153,mother,oak150[0],mary],'1925','Bridget’s maiden name','John’s sister Mary was born in Cambridge on May 6, 1925. Her obituary gives their parents as Michael Rynne and Bridget Guerin. It also names sisters Rita Murray and Elizabeth Whyte, both of whom appear in John’s Boston Globe notice.','maryR151','johnPage151','john40_150')
 add(153,'31 Dec 1989','A Boston patrolman and a veteran','The Globe identifies John as a former Roslindale resident, a Boston police officer and a member of the Boston Patrolman’s Association and VFW Post 1018. It gives his wife’s maiden name as Ryan. His family arranged a funeral Mass at Sacred Heart Church in Roslindale for January 2.','johnPage151','johnBoston150')
 add(mary,'26 Jul 2013','Mary’s years in Connecticut','Mary lived in Southington for 57 years. She and James J. McEntee Jr. were married for 37 years. She helped establish the parish of St. Aloysius and volunteered at Bradley Memorial.','maryR151')
}
Object.assign(library,{
 paul68left152:['The Ignatian · 1968, freshman spread, left page','https://siprep.slickpic.com/albums/_1968/photos/10884362/00000148/'],
 paul68right152:['The Ignatian · 1968, freshman spread, right page','https://siprep.slickpic.com/albums/_1968/photos/10884364/00000149/'],
 paul69si152:['The Ignatian · 1969, sophomore portraits','https://siprep.slickpic.com/albums/_1969/photos/10884543/00000119/'],
 paul71si152:['The Ignatian · 1971, senior portraits, p. 143','https://siprep.slickpic.com/albums/_1971/photos/10885713/00000153/'],
 paul71index152:['Ancestry · St. Ignatius, Paul P. Landucci, 1971','https://www.ancestry.com/search/collections/1265/records/642681513'],
 paulExaminer152:['The San Francisco Examiner · February 5, 1969, obituary index','https://www.ancestry.com/search/collections/61843/records/212996745'],
 paulMary152:['U.S. Index to Public Records, 1994–2019 · San Francisco entries for Paul P. Landucci and Mary L. Guerra','https://www.ancestry.com/search/collections/62209/'],
 marySFBay152:['U.S. Public Records Index, volume 1 · Mary L. Guerra, San Francisco and Vallejo','https://www.ancestry.com/search/collections/1788/']
})
{
 const p=land.paul,m=land.mary
 for(const [id,name,forms] of [[p,'Paul Philip Landucci',['Paul Landucci','Paul P Landucci','Paul P. Landucci']],[m,'Mary L. Guerra',['Mary Guerra','Mary L Guerra']]]){
  people[id].name=name
  people[id].alias=[people[id].alias,...forms].join(' ')
  otherNames20[id]=[...new Set([...(otherNames20[id]||[]),...forms])]
 }
 Object.assign(people[p],{b:'1953',bp:'San Francisco, California'})
 add(p,'1968','The last portrait in the fourth row','The freshman photographs run across two facing pages at St. Ignatius in San Francisco. The printed names are divided by row. Paul Landucci comes just after Eric Landtbom, at the end of the fourth group. His portrait is at the far right.','paul68left152','paul68right152')
 add([p,land.philip],'5 Feb 1969','Paul and his father','The San Francisco Examiner’s obituary index names Paul as a son of Philip P. Landucci. Paul was a sophomore at St. Ignatius when his father died.','paulExaminer152','paul69si152','dPhil28')
 add(p,'1971','Three classmates in the same order','Michael Lagomarsino, Paul Landucci and James Laveroni appear together in the sixth row of their 1969 class portraits. Two years later, the three share the top row of page 143. This time the caption gives Paul’s middle initial. The school’s alumni magazine also identifies him as a member of the Class of 1971.','paul69si152','paul71si152','paul71index152','reunion18')
 add(m,'','Mary in the Bay Area','Two public record indexes list Mary L. Guerra in San Francisco. Both indexes list three of the same San Francisco addresses. The earlier volume also places Mary in Vallejo. The records give her middle initial without spelling out her middle name.','marySFBay152','paulMary152')
 add([m,p],'2020','Paul and Mary in San Francisco','Norma Landucci’s family named Mary Guerra alongside her son Paul in the San Francisco Chronicle. A directory lists Mary L. Guerra and Paul P. Landucci at the same San Francisco address during the same years. Neither source specifies their marital status.','norma','paulMary152')
}
library.maryCamp153=['Campbell Union High School · 1971, p. 30, scan 34','https://www.ancestry.com/imageviewer/collections/1265/images/sid_4994_1971_0034?usePUB=true&usePUBJs=true&pId=636659085']
Object.assign(library,{
 campGroup154:['Campbell Union High School · Photo Commission, 1971, scan 115','https://www.ancestry.com/imageviewer/collections/1265/images/sid_4994_1971_0115?usePUB=true&usePUBJs=true&pId=1277067757'],
 bell154:['Bellarmine College Preparatory · 1962 seniors, scan 49','https://www.ancestry.com/imageviewer/collections/1265/images/sid_3358_1962_0049?usePUB=true&pId=709280147'],
 jay154:['Creighton University · The Bluejay, 1966, p. 43','https://archive.org/details/bluejay36crei/page/43/mode/1up'],
 directory154:['Creighton University · The Bluejay, 1966, p. 304','https://archive.org/details/bluejay36crei/page/304/mode/1up'],
 candidate154:['California Secretary of State · Certified candidates, October 2003, p. 15','https://elections.cdn.sos.ca.gov/special-elections/2003-statewide/2003_cert_list.pdf#page=15']
})
{
 const d=land.dennis
 Object.assign(people[d],{bp:'Omaha, Nebraska',dp:'San Francisco, California'})
 const names=['Dennis McMahon','Dennis D. McMahon']
 otherNames20[d]=[...new Set([...(otherNames20[d]||[]),...names])]
 people[d].alias=[people[d].alias||'',...names].join(' ')
 add(d,'1962','A classical diploma at Bellarmine','At Bellarmine College Preparatory in San Jose, Dennis Duggan McMahon of Fremont earned a classical diploma. His senior entry lists Sodality in his first year and Sanctuary Society in his second. Decades later, he helped train altar servers at St. Cecilia’s in San Francisco.','bell154','den18')
 add(d,'1966','From Fremont to Omaha','Dennis returned to his birthplace to study at Creighton University, where his father Frank had also studied. His senior portrait appears on page 43 of The Bluejay. The graduate directory on page 304 gives his hometown as Fremont, California, and his degree as an A.B. in philosophy.','jay154','directory154','den18')
 const race=entries.find(e=>e.refs.includes('ballot18')&&e.ids.includes(d))
 race.body='On October 7, 2003, Dennis ran for governor in California’s recall election. The state listed him as a Republican and a banker. His campaign used the website OurCalifornia.org. He received 591 votes.'
 race.refs.push('candidate154')
}
Object.assign(library,{
 lindaBirth155:['California Birth Index · Linda Joan Landucci, San Francisco, 1947','https://www.ancestry.com/search/collections/5247/records/3759148'],
 lindaHall155:['UC Santa Barbara · La Cumbre, 1967, p. 430','https://www.ancestry.com/imageviewer/collections/1265/images/40391_b70926-00433?pId=893073319'],
 lindaRA155:['UC Santa Barbara · La Cumbre, 1968, p. 383','https://www.ancestry.com/imageviewer/collections/1265/images/40391_b90800-00388?pId=266267709'],
 lindaHead155:['UC Santa Barbara · La Cumbre, 1969, p. 437','https://www.ancestry.com/imageviewer/collections/1265/images/40391_b69530-00442?pId=277331197'],
 lindaMarriage155:['California marriage index · Linda J. Landucci, May 25, 1974','https://www.ancestry.com/search/collections/1144/records/9530939'],
 denMarriage155:['California marriage index · Dennis D. McMahon, May 25, 1974','https://www.ancestry.com/search/collections/1144/records/4630275'],
 fair155:['San Francisco Examiner · Bay Area Science Fair, March 29, 1963, p. 52','https://www.newspapers.com/image/458537271/?match=1&terms=%22Linda%20Landucci%22'],
 grad155:['San Francisco Chronicle · Presentation High School Graduates, June 13, 1965, p. 68','https://www.newspapers.com/image/1238281865/?match=1&terms=%22Linda%20Landucci%22'],
 mortar155:['Santa Barbara News-Press · Mortar Board, July 8, 1968, p. 16','https://www.newspapers.com/image/1191710678/?match=1&terms=%22Linda%20Landucci%22'],
 philipExam155:['San Francisco Examiner · Philip P. Landucci, February 5, 1969, p. 47','https://www.newspapers.com/image/458240179/?match=2&terms=%22Linda%20Landucci%22'],
 lindaExam155:['San Francisco Examiner · May 24, 1974, p. 44 · Name index','https://www.ancestry.com/search/collections/50029/records/4749370373'],
 lindaExamPage155:['San Francisco Examiner · May 24, 1974, p. 44 · Subscriber scan','https://www.newspapers.com/image/461126183/?article=d6604079-6596-45f2-b6e7-6df3ae5ffe5a']
})
{
 const l=land.linda,d=land.dennis
 people[l].pairRole=people[d].pairRole='Spouse'
 Object.assign(people[l],{name:'Linda Joan Landucci',b:'1947',bp:'San Francisco, California'})
 const forms=['Linda Landucci','Linda Joan McMahon','Linda J. McMahon','Linda Landucci McMahon']
 people[l].alias=[people[l].alias,...forms].join(' ')
 otherNames20[l]=[...new Set([...(otherNames20[l]||[]),...forms])]
 add(l,'1947','Linda Joan Landucci','California’s birth index gives Linda’s full name, San Francisco as her birthplace and Serratto as her mother’s maiden name. Three years later the census taker recorded her as Linda J., age two, with Philip and Norma.','lindaBirth155','grant57')
 add(l,'1967','Chair of Coventry Hall','Linda appears twice on the same page of UC Santa Barbara’s yearbook. She stands with the hall officers at the top and joins the residents of Coventry Hall below. The officers’ caption names her as Coventry’s chair.','lindaHall155')
 add(l,'1968','Resident assistant at Westgate','Linda served as resident assistant for Westgate Hall I. In the group portrait she stands at the far left of the third row. Beside the photograph, a cartoon of Snoopy sits on the hall’s suggestion box.','lindaRA155')
 add(l,'1969','Assistant head resident','A year after the Westgate photograph, Linda appears beside Mrs. Gastineau, the head resident. The La Cumbre editors identify Linda as assistant head resident. This photograph is the source of her portrait here.','lindaHead155')
 add([l,d],'25 May 1974','Linda and Dennis marry in San Francisco','Linda was 26 and Dennis was 29. California’s marriage index records them together on page 16,898 under state file 51691. They raised Philip and Stephanie in San Francisco.','lindaMarriage155','denMarriage155','den18')
 add(l,'29 Mar 1963','Biology at the Bay Area Science Fair','As a tenth grader at Presentation High School in San Francisco, Linda shared third place in the biological sciences category at the 10th Bay Area Science Fair. The exhibits went on display at the California Academy of Sciences in Golden Gate Park.','fair155')
 add(l,'13 Jun 1965','Presentation High School’s graduating class','The San Francisco Chronicle printed Linda’s name among the Presentation High School graduates.','grad155')
 add(l,'8 Jul 1968','Mortar Board at UC Santa Barbara','The Santa Barbara News-Press named Linda as a member of Mortar Board. The column described the group’s work with the university’s Community Aid Board, which organized tutoring and recreational activities for local children.','mortar155')
 add([l,land.paul,land.rick,47,land.philip,land.norma],'5 Feb 1969','The four Landucci siblings in the Examiner','Philip P. Landucci’s notice names his wife Norma and their four children, Linda, Paul, Richard and Elaine. It also records his membership in the St. Ignatius Fathers Club.','philipExam155')
 add([l,d],'24 May 1974','The day before the wedding','The San Francisco Examiner paired Dennis D. McMahon and Linda J. Landucci under the heading McMahon–Landucci. The notice ran on Friday. They married the following day in San Francisco.','lindaExamPage155','lindaExam155','lindaMarriage155')
}
Object.assign(library,{
 briTrib159:['Oakland Tribune · March 24, 2005, p. 35','https://www.newspapers.com/image/875483746/?match=1&terms=%22Brian%20Hennessy%22'],
 briUCLA159:['UCLA Samueli · Alumni honor roll','https://samueli.ucla.edu/centennialalumnidonors/'],
 briLab159:['UCLA Systems Engineering Laboratory · 2017 symposium, slide 97','https://stephanopoulos-symposium.mit.edu/wp-content/uploads/sites/30/2017/06/23-PSE-as-the-Modern-Euryphaessa-Manousiouthakis.pdf#page=97'],
 briUSTA159:['USTA Northern California · 2024 Adult Competition Awards, p. 3','https://www.usta.com/content/dam/usta/sections/northern-california/norcal/pdfs/awards/2024-adult-competition-recipients.pdf#page=3'],
 briEvent159:['Walnut Creek Racquet Club · The Court Reporter, April 2025, p. 14','https://www.wcrc.net/application/files/3017/4346/0838/wcrc-newsletter-202504.pdf#page=14']
})
for(const n of [10,11,15,16]){
 const feb=n<12
 library['briPic159p'+n]=['Walnut Creek Racquet Club · The Court Reporter, '+(feb?'February':'April')+' 2025, p. '+n,(feb?'https://www.wcrc.net/application/files/7617/3827/7790/wcrc-newsletter-202502.pdf':'https://www.wcrc.net/application/files/3017/4346/0838/wcrc-newsletter-202504.pdf')+'#page='+n]
}
add(37,'?','Was Brian on Bentley’s tennis team?','On March 24, 2005, the Oakland Tribune listed Elliot Taylor and Brian Hennessy as winners in doubles when Bentley beat International 4–1. The name, timing and family connection to Bentley make this a likely match. The box score gives no other identifying details.','briTrib159')
add(37,'2012','Two degrees at UCLA','The engineering school lists Brian with the undergraduate Class of 2012 and a master’s degree in 2014. His thesis advisor, Vasilios Manousiouthakis, later named Brian among the master’s graduates of UCLA’s Systems Engineering Laboratory.','briUCLA159','thesis','briLab159')
add(37,'','Engineering at Valero','Brian’s family recalls that he worked at Valero.')
entries[entries.length-1].type='Family account'
add(37,'Feb 2025','The Fence Crashers at sectionals','Walnut Creek’s 6.5 team won seven straight matches after a 1–1 start and swept the local playoffs. Brian, who had moved up from 3.5 to 4.0, joined the team at Johnson Ranch. The club published photographs from the courts and a team dinner at Zocalo.','briPic159p10','briPic159p11')
add(37,'22 Feb 2025','Northern California doubles honors','USTA Northern California named Brian its 2024 NTRP Player of the Year in men’s 3.5 doubles for players 18 and older. He received the award at Diablo Country Club, where he and fellow Walnut Creek player Steve Lehmer posed with their trophies.','briUSTA159','briEvent159','briPic159p15','briPic159p16')
const schoolClips160=[
 ['brothers','Darien News-Review · Nov. 20, 1975, p. 7','1321464434','Peter'],
 ['goal','Stamford Advocate · Nov. 4, 1976, p. 30','1285776921','Kevin'],
 ['staples','Darien News-Review · Nov. 11, 1976, p. 10','1321560422','Kevin'],
 ['hoops','Connecticut Post · Jan. 29, 1977, p. 8','1248820477','Kevin'],
 ['king','Bridgeport Telegram · Feb. 24, 1977, p. 14','1248826614','Kevin'],
 ['kingPost','Connecticut Post · Feb. 24, 1977, p. 29','1248792806','Kevin'],
 ['kingNews','Westport News · March 2, 1977, p. 30','1319988011','Kevin'],
 ['citizen','Connecticut Post · June 21, 1977, p. 3','1250693568','Kevin'],
 ['peterGoal','Bridgeport Telegram · Oct. 9, 1974, p. 20','1248870228','Peter'],
 ['peterPress','Connecticut Post · Oct. 31, 1976, p. 55','1250761401','Peter'],
 ['peterAssist','Westport News · Sept. 23, 1977, p. 27','1320043608','Peter'],
 ['peterTeam','Westport News · Oct. 28, 1977, p. 32 · Kaliff','1320057733','Peter'],
 ['kat','Connecticut Post · June 21, 1981, p. 61','1250590895','Kathleen']
]
for(const [k,title,num,who] of schoolClips160)library[k+'160']=[title,'https://www.newspapers.com/image/'+num+'/?terms=%22'+who+'%20Hennessy%22']
library.brothers160[1]=library.brothers160[1].replace('?terms=', '?match=2&terms=')
library.daveFresh160=['Middlebury College · New Faces, 1981, p. 9','https://archive.org/download/mcht_a10_newfaces_1981/a10_newfaces_1981.pdf#page=11']
add([33,30,34],'8 Nov 1975','Three brothers on the All-Star roster','The Darien News-Review lists Jim, Kevin and Peter Hennessy together among the All-Stars from Greens Farms Academy. The Blue team drew players from three schools and won 6–1 at the academy. Greens Farms finished its season 13–3.','brothers160')
add(33,'Nov 1976','One second before halftime','Kevin scored unassisted with one second left in the first half to draw level with Wright Tech. Greens Farms went on to win 3–1. A week later, the Darien News-Review described another quick reply. Playing center half against the Staples junior varsity, Kevin tied the game a minute after Staples scored.','goal160','staples160')
add(33,'Jan 1977','Leading the scoring against New Rochelle','Kevin led Greens Farms Academy with 18 points. New Rochelle Academy won 63–61 on a tip-in with eight seconds left.','hoops160')
add(33,'23 Feb 1977','A rebound short of a double-double','Kevin scored 12 points and pulled down nine rebounds as Greens Farms beat King School of Stamford 66–54 at home. Ron Huebsch scored 25 off the bench.','king160','kingPost160','kingNews160')
add(33,'8 Jun 1977','The Best Citizen Award','At graduation, Greens Farms Academy presented its Best Citizen Award to Kevin Hennessy of New Canaan and a fellow senior from Fairfield. The school recognized their leadership, involvement in school activities, integrity and care for classmates.','citizen160')
add(34,'Oct 1974','Two goals for the junior varsity','Peter scored twice, once on a penalty kick, in a 4–1 Greens Farms victory over Unquowa.','peterGoal160')
add(34,'25 Oct 1976','On the press panel','Four juniors played the role of reporters in a mock presidential debate at Greens Farms Academy. Peter was one of the four who questioned the student candidates.','peterPress160')
add(34,'Sep 1977','Two assists in the season opener','Greens Farms opened the soccer season with a 3–2 win over King School. Peter set up two of the three goals.','peterAssist160')
add(34,'Oct 1977','The Tri-State title game','Daycroft edged Greens Farms 1–0. The Westport News printed the team photograph with a caption identifying Peter at the far right of the middle row.','peterTeam160')
Object.assign(library,{
 lisaSLU162:['St. Lawrence · The Gridiron, 1979, Elizabeth Robbins, p. 178','https://nyheritage.contentdm.oclc.org/digital/collection/stlawu/id/16065/rec/90'],
 lisaC162:['Fairfield Citizen · Lisa Robbins Cissel, 2012','https://www.legacy.com/us/obituaries/fairfieldcitizenonline/name/lisa-cissel-obituary?id=18738970'],
 cap162:['Cappelli Organization · Leadership','https://cappelliorg.com/leadership/'],
 ribbon162:['White Plains CitizenNetReporter · October 25, 2022','https://whiteplainscnr.com/2022/10/25/louis-cappelli-opens-3thirty3-huguenot-street-luxury-tower-in-new-ro-50-sold-120-move-in/'],
 nyrej162:['New York Real Estate Journal · 3THIRTY3 opens in New Rochelle','https://nyrej.com/print/48459'],
 trustee162:['Darien News-Review · July 29, 1971, p. 6','https://www.newspapers.com/image/1321504029/?terms=Hennessy'],
 field162:['Stamford Advocate · September 10, 1971, p. 45','https://www.newspapers.com/image/1285915069/?terms=Hennessy'],
 ohio162:['The Columbus Dispatch · April 20, 1976, p. 25','https://www.newspapers.com/image/1401018381/?terms=Hennessy'],
 golf162:['News Journal · April 13, 1977, p. 27','https://www.newspapers.com/image/294424803/?terms=Hennessy'],
 knock162:['Syska · Gary Brennen remembers the training program, spring 2023','https://digitaldocs.syska.com/connections2023spring/from-engineers-in-training-to-leaders-of-syska'],
 nyc162:['New York City Council · John Hennessy’s testimony, p. 6','https://nyc.legistar.com/View.ashx?GUID=0320F079-4B2E-4142-85AD-165AD54F4F7B&ID=676053&M=F#page=6'],
 city162:['New York City Council · August 14, 2008 hearing','https://nyc.legistar.com/MeetingDetail.aspx?GUID=3057C02A-F7C8-4CF0-BD5A-F07D626288F7&ID=1388119']
})
add(32,'20 Jun 1981','A classmate’s wedding in Fairfield','Two years after college, Kathleen McDonnell Hennessy was a bridesmaid when Elizabeth Brown “Lisa” Robbins married John Rittenhouse Cissel at St. Timothy’s Church. Kathleen and Lisa appear fifteen pages apart in St. Lawrence’s 1979 yearbook. Lisa later returned to Greens Farms Academy, her high school, to teach science and history.','kat160','stl79','lisaSLU162','lisaC162')
add(32,'20 Oct 2022','Opening day in New Rochelle','Kathleen joined Louis Cappelli and city officials to cut the ribbon at 3THIRTY3, a 28-story building with 285 apartments on Huguenot Street. The photograph identifies her as Cappelli’s director of architecture and design.','cap162','nyrej162','ribbon162')
add([15,31],'Jul 1971','Two students at St. Luke’s','As St. Luke’s became a nonprofit independent school, the Darien News-Review named Mrs. John Hennessy of New Canaan among its founding voting trustees. She was the mother of two students there. John III graduated in 1973. The notice does not identify the second student.','trustee162','johnIII')
add(31,'Sep 1971','A guard for St. Luke’s','The Stamford Advocate’s football preview lists John Hennessy as an eleventh-grade guard on coach Dick Whitcomb’s team in New Canaan.','field162')
add(31,'1976–77','Two rounds with Kenyon','The Columbus Dispatch recorded an 88 for John at the Memorial Invitational college tournament at Muirfield in April 1976. A year later, in Kenyon’s opening dual match against Ashland, he shot 44 on the first nine and 45 on the second for an 89.','ohio162','golf162','golf')
add(31,'1982','An unexpected knock at the door','Gary Brennen, who later chaired Syska, remembered hosting his fellow engineering trainees for pizza in New York. When John III arrived at the door with other executives and the head of human resources, Gary thought he was about to lose his job. Instead, the visitors joined the party.','knock162')
add(31,'14 Aug 2008','Speaking at City Hall','At a hearing on the qualifications of New York City’s buildings commissioner, John introduced himself by recalling the engineering firm his grandfather helped start in 1928. Speaking for the American Council of Engineering Companies, he argued that the official responsible for enforcing the building code needed technical training.','nyc162','city162')
entries.find(e=>e.refs.includes('briTrib159')).showInStory=true
people[32].alias+=' Kathy Hennessy Kathy McDonnell Hennessy'

add(35,'1981','From St. George’s to Middlebury','The incoming student book New Faces pairs David B. Hennessy’s portrait with his hometown of New Canaan, Connecticut, and his previous school, St. George’s. He appears fourth from the left in the fourth row on page 9.','daveFresh160')
Object.assign(library,{
 born163:['New York State birth index · Yonkers, certificate 80118','https://www.ancestry.com/search/collections/61667/records/2737669'],
 name163:['Social Security applications index · Francis Xavier Hennessy and his parents','https://www.ancestry.com/search/collections/60901/records/35428307'],
 draft163:['National Archives · Francis’s signed registration, June 30, 1942','https://www.ancestry.com/imageviewer/collections/2238/images/44027_12_00071-00982?pid=194936365'],
 beta163:['Manhattan College · 1946 yearbook, p. 207','https://www.ancestry.com/imageviewer/collections/1265/images/40391_b90630-00208?pid=993273622'],
 ba163:['Manhattan College · 1947 yearbook, p. 36','https://www.ancestry.com/imageviewer/collections/1265/images/43135_b166477_00039?pid=182108311'],
 able163:['On the Way · Able Battery near Malmedy, p. 50',library.fxWar[1].split('#')[0]+'#page=61'],
 wed163:['Manhattan marriage license index · 34423, 1951','https://www.ancestry.com/search/collections/61406/records/469983'],
 paper163:['St. Louis Post-Dispatch · January 10, 1952, p. 4D','https://www.newspapers.com/image/139109746/?terms=Hebe&match=1'],
 florida163:['Florida divorce index · Lee County, February 1956, certificate 2344','https://www.ancestry.com/search/collections/8837/records/612585']
})
Object.assign(people[531],{b:'10 Sep 1922',bp:'Yonkers, New York',d:'15 Sep 1981',alias:people[531].alias+' Francis Xavier Hennessy Jr.'})
add(531,'10 Sep 1922','Born in Yonkers','The state birth index lists Francis X. Hennessy Jr. in Yonkers. His Social Security application gives his full middle name, Xavier, and names his parents as Francis X. Hennessy and Caroline V. Berrian.','born163','name163')
add(531,'30 Jun 1942','A student at Manhattan College','At nineteen Francis signed his draft card in the Bronx. On the line for his occupation he wrote “Student” and on the next line he wrote “Manhattan College.” His contact was Caroline at the family home on Crosby Avenue, the address that appears again on his Army roster.','draft163','bronx40','fxRoster')
add(531,'1946–1947','From battery historian to copy editor','Francis appears on the Beta Sigma membership list in 1946. The following year his B.A. portrait lists him as the fraternity’s secretary, copy editor of The Quadrangle and the publications representative on the student council. He also belonged to the St. Thomas More Law Society. By 1950 the census listed him as a lawyer, like his father.','beta163','ba163','bronx50')
add(531,'?','Likely marriage to Hebe Bixby','A Manhattan license dated December 31, 1951 pairs Francis X. Hennessy with Hebe W. Bixby. On January 10 the St. Louis Post-Dispatch reported their wedding in the chapel of St. Patrick’s Cathedral in New York. The paper called him Frank X. Hennessey. A Florida index records a divorce for Francis X. and Hebe B. Hennessy in Lee County in February 1956. The records identify the couple but give no parents or birth date for the groom. His connection to this Bronx family remains unconfirmed.','wed163','paper163','florida163')
entries.find(e=>e.refs.includes('wed163')).showInStory=true
add(531,'15 Sep 1981','Five days after his birthday','The Social Security application and claims index records Francis’s death five days after he turned 59.','name163')
Object.assign(library,{
 galileo166:['Galileo High School · The Telescope, 1937, image 14','https://www.ancestry.com/imageviewer/collections/1265/images/ybk_telescope1937-0013?pid=90916744'],
 apprentice166:['1940 census · San Francisco, sheet 12A','https://www.ancestry.com/search/collections/2442/records/71360600'],
 polk166:['San Francisco city directory · 1945–46, Landucci entries','https://archive.org/details/polkscrockerlang194546dire']
})
add(land.philip,'16 Aug 1919','Born in San Francisco','California’s birth and death indexes agree on Philip’s birthday. He was 49 when he died in San Francisco on February 4, 1969.','bPhil28','dPhil28','philipExam155')
add(land.philip,'1937','Galileo High School','The Telescope prints his full name, Philip Paul Landucci, beneath his portrait. He is second from the left in the top row.','galileo166')
add(land.philip,'1940','An apprentice at twenty','Philip had completed two years of college. He worked 40 hours as an apprentice the week before the census. The index spells his name “Phillip Lauducci.”','apprentice166')
add(land.philip,'16 Oct 1940','Registering in San Francisco','Philip listed himself as his employer and named his father, Leonildo Landucci, as the person who would always know where to find him.','card416f166')
add(land.philip,'1945–1946','An Army listing beside Nilda’s name','The San Francisco directory lists Philip and his sister Nilda at the family home. Its abbreviation key explains the letters USA beside Philip’s name as United States Army.','polk166')
add([land.philip,land.maryL],'5 Feb 1969','Mary Gori in her brother’s death notice','The San Francisco Examiner names Mrs. Mary Gori as Philip’s sister. The notice also lists Philip’s ties to VFW Post 5147, the French Athletic Club, Richmond Golf and Country Club and the fathers’ clubs at St. Vincent de Paul and St. Ignatius.','philipExam155')
Object.assign(library,{
 goriWed167:['California Marriage Index · Mary E. Landucci and Angelo P. Gori','https://www.ancestry.com/search/collections/5186/records/20034122'],
 goriLicense167:['San Francisco Chronicle · November 13, 1952, p. 22','https://www.newspapers.com/image/1239462153/?terms=Landucci%20Gori'],
 goriNotice167:['San Francisco Chronicle · Funeral notices, May 26, 1975, p. 16','https://www.newspapers.com/image/1243199550/?match=2&terms=Gori'],
 goriTimes167:['San Mateo Times · Mary Gori, May 26, 1975, p. 24','https://www.newspapers.com/image/39046517/?match=2&terms=Gori'],
 goriGrave167:['MP Graver · Holy Cross Catholic Cemetery, Find a Grave','https://www.findagrave.com/memorial/104867321/mary-e-gori'],
 angelo167:['Angelo P. Gori · Newton-Bracewell funeral home index','https://www.ancestry.com/search/collections/2190/records/847134662'],
 army168:['U.S. Army enlistment index · Philip P. Landucci','https://www.ancestry.com/search/collections/8939/records/6854694'],
 ord168:['Army morning report · Bremerhaven, September 25, 1945','https://www.ancestry.com/search/collections/62932/records/95904424'],
 bremen168:['Army morning report · Bremen Port Command, October 6, 1945','https://www.ancestry.com/search/collections/62932/records/112049169'],
 beale168:['Army morning report · Camp Beale separation center, November 30, 1945','https://www.ancestry.com/search/collections/62932/records/253103093'],
 bealeDec168:['Army morning report · Camp Beale, December 11, 1945','https://www.ancestry.com/search/collections/62932/records/40718936'],
 grade168:['Rutgers Oral History Archives · Harold Harris on the T/4 grade, p. 15','https://oralhistory.rutgers.edu/images/PDFs/harris_harold.pdf#page=15'],
 navy168:['Naval History and Heritage Command · Europa (AP-177)','https://www.history.navy.mil/content/history/nhhc/research/histories/ship-histories/danfs/e/europa.html'],
 vessel168:['U.S. National Archives · 80-G-352259, via Shipscribe','https://www.shipscribe.com/usnaux/AP/AP177-p.html'],
 europa167:['The San Francisco News · October 31, 1945, p. 15','https://www.newspapers.com/image/1229820846/?terms=Philip%20Landucci'],
 pearls167:['San Francisco Chronicle · A Crown of Pearls, October 20, 1946, p. 28','https://www.newspapers.com/image/1238321196/?terms=Norma%20Serratto'],
 ceremony167:['San Francisco Call Bulletin · October 24, 1946, p. 15','https://www.newspapers.com/image/1232177387/?terms=Norma%20Serratto']
})
{
 const mary=land.maryL
 function goriPerson(key,name,kin,female,source,variants,parents=[],extra={}){
  const i=land[key]=people.length
  people.push({i,id:'gori-'+key,first:name.split(' ')[0],name,kin,female,source,parents,children:[],living:true,branch:'Landucci',land:true,extended:true,b:'',d:'',bp:'',dp:'',alias:variants.join(' '),...extra})
  library[i]=library[source]
  otherNames20[i]=variants
  for(const p of parents)people[p].children.push(i)
  return i
 }
 const angelo=goriPerson('angeloG','Angelo P. Gori','Mary’s husband',false,'angelo167',['Angelo Gori','Angelo P Gori'],[],{b:'9 Jan 1922',d:'3 Jan 2017',bp:'San Francisco, California',living:false,partner:mary,pairRole:'Spouse'})
 Object.assign(people[mary],{partner:angelo,pairRole:'Spouse',dp:'Burlingame, California'})
 const pair=[mary,angelo]
 const david=goriPerson('davidG','David Gori','Elaine’s first cousin',false,'goriTimes167',['David Gori'],pair.slice())
 const joan=goriPerson('joanG','Joan Marie Gori','Elaine’s first cousin',true,'goriTimes167',['Joan Gori','Joan Harter','Joan Marie Harter','Joan Gori Harter'],pair.slice())
 add(pair,'15 Nov 1952','A San Francisco wedding','The Chronicle listed Mary Landucci and Angelo Gori on November 13. California’s marriage index records their wedding two days later in San Francisco. Mary was 27 and Angelo was 30.','goriWed167','goriLicense167')
 add([...pair,david,joan],'1975','The Gori family in Millbrae','Mary and Angelo raised a son, David, and a daughter, Joan Marie. Both children appear in Mary’s newspaper notices. Angelo’s later memorial names their daughter as Joan Harter.','goriTimes167','goriNotice167','angelo167')
 add([mary,angelo,land.roseD],'23 May 1975','Remembering Mary','Mary died at Peninsula Hospital in Burlingame at age 50. Her sister Rose Dubost was among the surviving family members. The family arranged a funeral Mass for May 27 at Our Lady of Angels in Burlingame, followed by entombment at Holy Cross in Colma.','goriNotice167','goriTimes167','goriDeath167','goriGrave167')
 add(pair,'3 Jan 2017','Together at Holy Cross','Angelo died six days before his 95th birthday. His name and Mary’s appear together in Hall 14 of the Holy Cross Mausoleum in Colma.','angelo167','goriGrave167')
 add(land.philip,'21 Feb 1941','Entering the Army in San Francisco','Philip entered the Army as a private at age 21. His enlistment record places his civilian work in welding and flame cutting. The service number in that record also appears in his 1945 Army reports.','army168','ord168')
 add(land.philip,'11 Sep 1945','Philip aboard USS Europa','On October 31, The San Francisco News named Sgt. Philip P. Landucci among the first men to sail aboard Europa from Bremerhaven to Southampton. The Navy dates that departure to September 11. The address printed beside Philip’s name matches his draft card.','europa167','navy168','vessel168','card416f166')
 add(land.philip,'25 Sep 1945','The 908th in Bremerhaven','An Army morning report lists Philip in the 908th Ordnance Heavy Automotive Maintenance Company, with the grade Technician Fourth Grade (T/4). Soldiers of this grade were addressed as sergeant, which explains the newspaper’s “Sgt.” A report dated October 6 places him in the records of Bremen Port Command.','ord168','bremen168','grade168')
 add(land.philip,'30 Nov 1945','Back in California','Philip appears in the records of the separation center at Camp Beale on November 30. A December 11 report spells his first name Phillip and gives the same service number. Neither index entry specifies his exact discharge date.','beale168','bealeDec168')
 add([land.philip,land.norma,mary,land.anne],'Oct 1946','A crown of pearls','Norma Joan Serratto married Philip Paul Landucci at Saints Peter and Paul Church in San Francisco. Norma wore white satin and a long veil held by a crown of seed pearls. She carried a white prayer book with white orchids. Her sister Anne was maid of honor, and Philip’s sister Mary was a bridesmaid. The Chronicle reported the wedding on October 20.','pearls167','ceremony167')
}
// The public schedules can be read without an Ancestry account.
Object.assign(library,{
 barbHome169:['National Archives · 1940 census, Manhattan, sheet 2A, line 14','https://nara-1940-census.s3.us-east-2.amazonaws.com/population-schedules/ny/new-york-county/ed/31-1352/m-t0627-02656-00074.jpg'],
 barbStudent169:['National Archives · 1950 census, Manhattan, sheet 11, line 21','https://nara-1950-census.s3.us-east-2.amazonaws.com/1950census/43290879-New_York/43290879-New_York-221161/43290879-New_York-221161-0012.jpg'],
 barbIndex169:['Ancestry · Barbara McDonnell in the 1950 census','https://www.ancestry.com/search/collections/62308/records/294361272'],
 barbArrival169:['Queen Mary · Passenger list, lines 12 and 13','https://www.ancestry.com/interactive/7488/NYT715_7887-0360/3026070976'],
 barbLicense169:['Manhattan · Marriage license 25669, 1953','https://www.ancestry.com/search/collections/61406/records/4455610'],
 barbDeath169:['Connecticut Department of Public Health · Death index, 2011','https://www.ancestry.com/search/collections/63172/records/2539677']
})
for(const [key,label,page,terms] of [
 ['barbRide169','Brooklyn Eagle · August 5, 1937, p. 15',686048166,'Barbara McDonnell'],
 ['barbDeb169','Daily News · December 13, 1949',449124529,'Barbara McDonnell'],
 ['barbModel169','Newsday · June 27, 1953, p. 12',718812008,'Barbara McDonnell'],
 ['barbSisters169','Reporter Dispatch · June 10, 1950, p. 5',920789046,'Barbara McDonnell'],
 ['jimBirth169','Connecticut Post · May 7, 1958, p. 2',1246868772,'Hennessy'],
 ['barbTea169','Stamford Advocate · January 27, 1960, p. 24',1289941245,'Hennessy'],
 ['barbTheater169','Connecticut Post · March 29, 1960, p. 23',1249996496,'Hennessy'],
 ['barbSchool169','Darien News-Review · November 29, 1962, p. 13',1321530010,'Hennessy'],
 ['barbGiants169','Connecticut Post · March 10, 1963, p. 23',1249984997,'Hennessy'],
 ['barbCanaan169','Stamford Advocate · August 9, 1963, p. 11',1288121511,'Barbara McDonnell'],
 ['barbKenyon169','Connecticut Post · June 2, 1977, p. 39',1250703495,'Barbara Hennessy'],
 ['barbMusic169','Stamford Advocate · November 19, 1980, p. 42',1285890111,'Barbara Hennessy']
])library[key]=[label,'https://www.newspapers.com/image/'+page+'/?terms='+encodeURIComponent(terms)]
add(15,'5 Aug 1937','Two sisters on the riding list','The Brooklyn Eagle listed Sheila and Barbara McDonnell of Southampton among the children expected to ride at the local horse show. Barbara was six. The paper also named a young rider from East Hampton, Jacqueline Bouvier.','barbRide169')
add([15,16,23],'1940','The McDonnells on Fifth Avenue','Eight-year-old Barbara appears on line 14 between Mary and Margaret. James and Anna head the household on the first two lines. The separate census links for James and Barbara both lead to this sheet.','barbHome169')
add(15,'13 Dec 1949','A college friend in Boston','The Daily News expected Barbara among the Manhattanville students at Marie Elizabeth Spellman’s debut at the Copley Plaza. Four years later Marie stood beside Barbara as a bridesmaid.','barbDeb169','wedding164')
add(15,'1950','A student on Convent Avenue','On line 21 of the Manhattan census, Barbara McDonnell is eighteen and a student. The census taker called the school the Convent of the Sacred Heart. Her name, age and the Manhattan campus make this a strong match for Barbara during her freshman year.','barbStudent169','barbIndex169','towerCouncil53')
add(15,'12 Sep 1950','Home aboard the Queen Mary','Barbara sailed from Cherbourg to New York at nineteen. On the passenger list, someone crossed out a Connecticut destination and entered the family’s Fifth Avenue address. Mary McDonnell, seventeen, appears on the next line. The record does not say how the two were related.','barbArrival169','barbHome169')
add(15,'1953','Chair of the Welfare Council','Barbara sits second from the left in the front row, in a light dress with a dark belt. Tower printed the names on page 126 and the photograph on page 127. The editors remembered that the students still dressed for dinner during exams.','barbCouncil169','barbKey169')
add(15,'27 Jun 1953','A fashion show in Water Mill','Newsday listed Barbara and Genevieve McDonnell together among the models for a Saks Fifth Avenue show planned for July 1. The show and tea would benefit Villa Maria Dominican Juniorate High School. Their brother Thomas’s wedding notice names both sisters.','barbModel169','barbSisters169')
add([30,15],'1958','Jim’s birth in Norwalk','The Connecticut Post announced the birth of a son to Mr. and Mrs. John F. Hennessy Jr. at Norwalk Hospital. The notice gives no first name. The family identifies the baby as James Michael Hennessy.','jimBirth169')
add(15,'1960','From a tea dance to Shakespeare','Barbara represented New Canaan on the committee for a Sacred Heart and Manhattanville benefit at the St. Regis Roof. That spring she also helped organize a performance in Stratford to raise money for Manhattanville’s new chapel in Purchase.','barbTea169','barbTheater169')
add(15,'1962–63','An evening with the Giants','The Darien News-Review named Barbara as a patroness of a tea dance for her old school in Noroton. A few months later she was selling tickets in New Canaan for a Manhattanville scholarship supper. The program promised highlights of the Giants’ 1962 season and a visit from coach Allie Sherman.','barbSchool169','barbGiants169')
add(15,'1963','A notice from New Canaan','When David Bradley was born, the Stamford Advocate named the New Canaan couple and identified his mother as the former Barbara McDonnell of New York. The notice connects the two names she used in the local papers.','barbCanaan169')
add(15,'19 Nov 1980','Chamber music at home','The Galiano Chamber Players were scheduled to perform at Barbara’s New Canaan home. The Stamford Advocate announced a Saturday potluck at six and music at eight. The address matches the one in her son John’s Kenyon graduation announcement three years earlier.','barbMusic169','barbKenyon169')
add(15,'9 Jan 2011','Remembering Barbara in Norwalk','Barbara died in Norwalk at 79. She had continued her social work practice until the previous month. Her family announced a memorial service at the Congregational Church of New Canaan.','barbDeath169','barbara')

// Append new people here to preserve existing profile links. The notice identifies
// Edmund as Robert’s son without explicitly identifying his mother.
const edmundBurke170=people.length
{
 const father=532, mother=533, robert=534, shelley=535, lisa=48
 Object.assign(library,{
  paxton170:['Worcester Telegram · November 22, 1970, page 24','https://www.newspapers.com/image/1359066784/'],
  burkeNotice170:['Worcester Sunday Telegram · April 4, 1993, B13','https://www.newspapers.com/image/1357299953/'],
  milton170:['Milton Patch · Forbes House Museum reenactment committee, 2011','https://patch.com/massachusetts/milton/forbes-house-museum-plans-governor-hutchinson-reenactment-event'],
  dyBurke170:['Dennis-Yarmouth Regional High School · Class of 1978, page 176 (scan 180)','https://www.ancestry.com/imageviewer/collections/1265/images/sid_9066_1978_0180']
 })
 const i=edmundBurke170
 people.push({i,id:'worcester-edmund-ii',name:'Edmund Burke II',first:'Edmund',kin:'Lisa’s brother',female:false,extended:true,branch:'Burke',living:true,source:'burkeNotice170',parents:[father],children:[],b:'',d:'',bp:'',dp:'',alias:'Edmund Burke 2nd Edmond Burke Edmond Burke II Ned Burke'})
 people[father].children.push(i)
 library[i]=library.burkeNotice170
 add(shelley,'1958','Michelle, known as Shelley','Her family remembers her as Shelley Burke and confirms that she is Michelle Burke Gallagher. Two public record indexes give 1958 as her birth year. Her father’s obituary names her as Michelle Gallagher of Milton, Massachusetts.','shelley170','burkeNotice170')
 add(shelley,'21 Nov 1970','A puppet show for 150 children','Four twelve-year-olds from Paxton Center School staged their first puppet show at Paxton Congregational Church. Michelle Burke and her three classmates used puppets from Germany to perform Hansel and Gretel, Little Red Riding Hood and a story inspired by Sesame Street. They raised $54 for a Worcester charity. Her family confirms that Michelle was Shelley.','paxton170')
 add(father,'1972','From Paxton to West Dennis','Robert moved to Paxton in 1959 and to West Dennis in 1972. He worked as assistant manager of Hyannis Airport and ran an agency specializing in aircraft insurance.','burkeNotice170')
 add([father,mother,robert,lisa,shelley,i],'4 Apr 1993','The four Burke siblings','Two obituaries for the pilot Robert B. Burke name his wife, Cynthia Thoreen Burke, and their four children. The Springfield notice identifies Robert Jr. of Longmeadow alongside Edmund Burke II of Brewster, Lisa F. Burke of New York City and Michelle Gallagher of Milton.','burkeNotice170','burkeSpringfield172')
 add(shelley,'2011','A history event in Milton','Shelley served on the Forbes House Museum committee that planned a reenactment of Governor Thomas Hutchinson’s departure from Milton. Her family confirmed the identification in Milton Patch, which lists her as Shelley Gallagher.','milton170')
 add(i,'1978','An ambition to fly','In his senior yearbook, Edmund listed four years of gymnastics, recalled West Dennis Beach and gave his nicknames as Ned and Ed. His ambition was “To fly and retire at an early age.” His family confirms he became a pilot and identifies him on page 176, where the school spelled his name Edmond. His father’s obituary uses Edmund.','dyBurke170')
}

Object.assign(library,{
 burkeBirth172:['Massachusetts birth index · 1951–55, image 223','https://www.ancestry.com/imageviewer/collections/3928/images/41263_2421406273_0362-00222?pid=5477266'],
 burkeWedding172:['Daily Hampshire Gazette · July 15, 1980, p. 20','https://www.newspapers.com/image/833804789/'],
 burkeBank172:['Transcript-Telegram · April 13, 1981, p. 10','https://www.newspapers.com/image/839597225/'],
 burkeHolyoke172:['The Morning Union · April 28, 1981, p. 9','https://www.newspapers.com/image/1073855509/'],
 burkeDogs172:['The Morning Union · March 3, 1982, p. 23','https://www.newspapers.com/image/1072330826/'],
 burkeManager172:['Longmeadow branch manager · 1983','https://www.newspapers.com/image/1061108505/'],
 burkeOfficer172:['The Morning Union · January 9, 1984, p. 9','https://www.newspapers.com/image/1078041721/'],
 burkeSpringfield172:['Springfield · April 4, 1993, p. 34','https://www.newspapers.com/image/1067218218/'],
 burkeGriffin172:['Griffin Connor Burke · Family notice, 2014','https://www.legacy.com/us/obituaries/fredericksburg/name/griffin-burke-obituary?id=17161922']
})
{
 const jr=534
 add(jr,'1978','A degree in comparative literature','After Cape Cod Community College, Robert earned a bachelor’s degree in comparative literature at the University of Massachusetts. He graduated in 1978 and joined Shawmut First Bank the following year.','burkeWedding172','burkeBank172')
 add(jr,'21 Jun 1980','Mary Martha Joy and Robert Burke','Robert and Martha married at St. Brigid’s Church in Amherst. His brother Ned came from West Dennis to serve as an usher. After a reception at the Amherst College Alumni House, the couple left for Nantucket.','burkeWedding172')
 add(jr,'Apr 1981','Managing the Holyoke branch','Shawmut named Robert manager of its Holyoke Shopping Center office. The local announcement identifies his wife as Martha Joy. Two weeks later, the Morning Union printed his portrait.','burkeBank172','burkeHolyoke172')
 add(jr,'3 Mar 1982','A Great Dane at the drive-through','At Shawmut’s Longmeadow branch, the tellers kept dog biscuits by the window. Robert told reporter Penny Filosi about a Great Dane whose owner worked nearby. When the tellers called over the microphone, the dog came over on foot. He was tall enough to reach the window.','burkeDogs172')
 add(jr,'9 Jan 1984','A promotion in Longmeadow','After managing the Longmeadow branch, Robert became a branch officer there. The Morning Union ran a second portrait with the announcement.','burkeManager172','burkeOfficer172')
 add(jr,'2014','The Burkes in Virginia','Griffin Connor Burke’s obituary names his parents as Martha and Rob Burke of Spotsylvania County, Virginia, and his brother as Darby. Griffin was born in Springfield and moved to Virginia when he was nine.','burkeGriffin172','robertJr172')
}

Object.assign(library,{
 georgetown173:['Georgetown · Ye Domesday Booke, 1949, pp. 59, 176, 183 and scan 246','photos/research/JFH-Georgetown-1949.pdf'],
 johnCouncil173:['Stamford Advocate · April 30, 1959, p. 22','https://www.newspapers.com/image/1288936353/'],
 johnHouse173:['New Canaan Mid-Century Modern Houses · House 40, pp. 177–179','https://www.usmodernist.org/2009newcanaan.pdf#page=187'],
 johnJim173:['USModernist · The Eric Boissonnas House, with recollections from Jim Hennessy','https://www.usmodernist.org/pjohnson.htm#:~:text=The%20house%20and%2030%20acres'],
 johnTour173:['Stamford Advocate · May 19, 1967, p. 33','https://www.newspapers.com/image/1286033103/'],
 johnPresident173:['Daily News · January 5, 1967, p. 37','https://www.newspapers.com/image/463591798/'],
 barbaraHope173:['Bridgeport Telegram · July 11, 1968, p. 34','https://www.newspapers.com/image/1248325665/'],
 johnGuild173:['The Bridgeport Post · October 30, 1969, p. 2','https://www.newspapers.com/image/1247757912/'],
 johnPanel173:['National Bureau of Standards · Building Science Series 75, pp. 113, 117–120','https://nvlpubs.nist.gov/nistpubs/Legacy/BSS/nbsbuildingscience75.pdf#page=128'],
 johnZiegler173:['The Cincinnati Enquirer · August 31, 1975, p. 1','https://www.newspapers.com/image/104535893/'],
 johnCarey173:['The Star-Ledger · February 25, 1976, p. 30','https://www.newspapers.com/image/1111973097/'],
 johnBoard173:['Daily News · October 17, 1980, p. 94','https://www.newspapers.com/image/485545143/'],
 johnStep173:['Newsday · Suffolk edition, June 27, 1979, p. 41','https://www.newspapers.com/image/720012794/'],
 johnDke173:['MIT · Technique, 1951, p. 124 (Ancestry)','https://www.ancestry.com/imageviewer/collections/1265/images/31916_B032766-00128'],
 johnDkeRoll173:['MIT · Technique, 1950, p. 85 (Ancestry)','https://www.ancestry.com/imageviewer/collections/1265/images/31916_B032765-00089']
})
add(0,'30 Apr 1959','MIT’s counselor in New Canaan','Eight years after graduating, John became the only member of MIT’s Educational Council in the New Canaan area. He would work with schools and youth groups to advise students interested in science. The announcement places him on Canoe Hill Road.','johnCouncil173')
add([0,15],'1963','A house built around music','John bought the Boissonnas House on Logan Road in New Canaan. Philip Johnson had designed its two-story living room around an organ with pipes beneath the floor. Jim Hennessy recalled that the family had no organ and filled in the grate. The house was on the 1967 Modern House tour. A pool went in during 1969, and the Gilbreaths bought the property in 1971.','johnHouse173','johnJim173','johnTour173','barbaraHope173')
add(15,'11 Jul 1968','A children’s premiere of Oliver!','The Bridgeport Telegram pictured Barbara as Mrs. John F. Hennessy Jr. of Logan Road. She served on the committee for a December 20 screening at Loew’s State I in New York to benefit Project HOPE.','barbaraHope173')
add(0,'30 Oct 1969','A trustee of the Silvermine Guild of Artists','After the guild’s annual meeting, the Bridgeport Post listed John among its trustees from New Canaan. The list included both newly elected trustees and members continuing their terms.','johnGuild173')
add(0,'1973–1975','Reviewing federal building research','The National Bureau of Standards listed John on its technical evaluation panel for the 1973–74 and 1974–75 fiscal years. Both rosters identify him as president of Syska & Hennessy.','johnPanel173')
add(0,'31 Aug 1975','Ron Ziegler joins the firm','When Richard Nixon’s former press secretary Ron Ziegler became managing director of international services, John explained what appealed to him about the hire. He valued Ziegler’s international experience and how much he had already done at a young age.','johnZiegler173')
add([0,8,relative(1014).i,dorothy68.c],'27 Jun 1979','John and Paul in their stepfather’s obituary','Newsday named Dorothy as Charles McCarthy’s wife and John Hennessy Jr. and Paul Hennessy as his stepsons. Charles, a vice president at St. John’s University, also served as a trustee of Syska & Hennessy.','johnStep173')

Object.assign(library,{
 roadBridge176:['Oakland Tribune · February 5, 2016, p. 13','https://www.newspapers.com/image/929982211/'],
 roadMore176:['Oakland Tribune · February 5, 2016, p. 18','https://www.newspapers.com/image/929982254/'],
 roadTunnel176:['Oakland Tribune · February 10, 2016, p. 13','https://www.newspapers.com/image/929986580/'],
 roadFamily176:['San Francisco Chronicle · Dennis Duggan McMahon, September 13, 2010, p. 32','https://www.newspapers.com/image/1250079374/']
})
add(47,'5 Feb 2016','An hour to reach the Bay Bridge','During Super Bowl week, a reader told Gary Richards that it had taken her an hour to reach the Bay Bridge from the Marina. She spent most of that hour on just five blocks of Harrison Street. The Oakland Tribune identified her as Elaine Hennessy of Walnut Creek. That name and city match a family notice from 2010, making this a likely identification.','roadBridge176','roadMore176','roadFamily176')
add(47,'10 Feb 2016','A question at the Caldecott Tunnel','Five days later, the Tribune’s Mr. Roadshow column printed another question from Elaine Hennessy of Walnut Creek. She had seen a car weave across several lanes, noted its license plate and wondered whom to call. The name and city again suggest a match with Elaine.','roadTunnel176','roadFamily176')
add(47,'11 Oct 2020','Basketball in the Landuccis’ backyard','In a note to Elaine, Rick, Paul and Linda after their mother died, Anthony Rodgers remembered basketball games in the backyard and the sound of the gate buzzer. He could still picture Norma at the kitchen ironing board. The family recalled that Norma herself had played basketball as a young woman.','norma')

// Append the Gager household without changing existing profile numbers.
const patricia179=people.find(p=>p.id==='worcester-patricia')
{
 const pat=patricia179.i
 const paper=(label,id)=>[label,'https://www.newspapers.com/image/'+id+'/']
 Object.assign(library,{
  patBirth179:['Massachusetts birth index · Worcester, 1930','https://www.ancestry.com/search/collections/3928/records/4972905'],
  patDates179:['Social Security Death Index · Patricia T. Gager','https://www.ancestry.com/search/collections/3693/records/87134593'],
  patWedding179:['Connecticut marriage index · Thompson, September 8, 1958','https://www.ancestry.com/search/collections/63173/records/817104'],
  patBank179:paper('Evening Gazette · September 26, 1958, p. 21',1374096382),
  patState179:paper('The Boston Globe · June 27, 1957, p. 20',432987299),
  patAmateur179:paper('Stamford Advocate · August 19, 1958, p. 15',1289174341),
  patRain179:paper('Worcester Telegram · July 15, 1960, p. 23',1359077793),
  patCup179:paper('Worcester Telegram · July 16, 1960, p. 11',1359122613),
  patGreen179:paper('Worcester Telegram · July 22, 1960, p. 22',1359126401),
  patScores179:paper('Worcester Telegram · July 24, 1960, p. 49',1359128001),
  patGlobe179:paper('Boston Sunday Globe · July 24, 1960, p. 62',433294821),
  patFour179:['Mass Golf · Townshend Cup past champions','https://www.massgolf.org/compete/townshend-cup-past-champions/'],
  patColor179:['Ancestry · Patricia Thoreen Gager, obituary portrait shared by lehmama1','https://www.ancestry.com/mediaui-viewer/collection/1030/tree/173993/person/250008510273/media/119a8086-e5d0-49d5-954e-f873b37cd176']
 })
 function gager(id,name,kin,female,d=''){
  const i=people.length
  people.push({i,id:'worcester-'+id,name,first:name.split(' ')[0],kin,female,extended:true,branch:'Thoreen',living:!d,source:'patNotice179',parents:[],children:[],b:'',d,bp:'',dp:'',alias:''})
  library[i]=library.patNotice179
  return i
 }
 const john=gager('john-gager','John Goodrich Gager','Patricia’s husband',false,'1976')
 const tracy=gager('tracy-dill','Tracy C. Dill','Patricia’s daughter',true)
 const connie=gager('constance-gager','Constance T. Gager','Patricia’s daughter',true)
 Object.assign(patricia179,{bp:'Worcester, Massachusetts',partner:john,pairRole:'Spouse',children:[tracy,connie]})
 Object.assign(people[john],{partner:pat,pairRole:'Spouse',alias:'John Gager John G. Gager'})
 // The notice identifies Patricia as their mother without naming their father.
 for(const i of [tracy,connie])people[i].parents=[pat]
 for(const [id,alias] of [['carol','Carol Houk'],['christine','Christina Rinaldi']]){
  const p=people.find(p=>p.id==='worcester-'+id)
  p.alias+=' '+alias
  otherNames20[p.i]=[...otherNames20[p.i]||[],alias]
  if(id==='carol')p.living=false
 }
 add(pat,'2 Feb 1930','Growing up in Worcester','Patricia was the daughter of Carl Thoreen and Constance Perry. She graduated from Worcester’s North High School and Endicott Junior College in Beverly. Friends and family called her Patti or P.T.','patBirth179','patDates179','patNotice179')
 add(pat,'Jun 1957','Five holes in a row','On vacation from her job as a bank teller, Patricia entered the Massachusetts women’s championship for the first time. Two down after four holes at Belmont, she won the next five and beat two-time champion Mrs. Paul Black, 5 and 4.','patState179')
 add(pat,'Aug 1958','The U.S. Women’s Amateur in Darien','Patricia played at Wee Burn Country Club in Connecticut. The Stamford Advocate lists her under West Boylston, Massachusetts. Mrs. Dana Brown of California won their match, 4 and 3.','patAmateur179','patNotice179')
 add([pat,john],'8 Sep 1958','A wedding in Thompson, Connecticut','The Connecticut marriage index records Patricia Thoreen and John Gager in Thompson. Eighteen days later a Worcester paper printed her portrait under her married name. John died in 1976.','patWedding179','patBank179','patNotice179')
 add(pat,'26 Sep 1958','The bank’s first woman branch manager','Worcester County Institution for Savings named Patricia manager of its Chadwick Square office at 28. She joined the bank in 1950, worked in savings at the main office and became assistant manager at Pleasant Street. Her career there lasted 22 years.','patBank179','thoreen50','patNotice179')
 add(pat,'15 Jul 1960','A championship decided in a playoff','After a soaking first round, Patricia caught the leader, Mrs. Davis White. They finished 36 holes tied at 170. Patricia won the nine-hole playoff 42 to 45 at Monoosnock Country Club in Leominster, the first playoff in the history of the Worcester County women’s championship.','patCup179','patRain179')
 add(pat,'Jul 1960','At home in the U.S. Women’s Open','Less than a week after winning the county title, Patricia played the U.S. Women’s Open at her home club, Worcester Country Club. The Telegram photographed her birdie attempt on the 18th green. She shot 86, 87, 92 and 89, finishing at 354.','patGreen179','patScores179','patGlobe179')
 add(pat,'1962–1979','Two names on the Townshend Cup list','Mass Golf lists Mrs. John Gager alongside Florence McClusky in 1962 and Patricia Gager alongside Marie McFadden in 1979. Patricia learned golf at 14 from Walter Cosgrove. Her obituary credits her with 30 club championships and three senior titles.','patFour179','patNotice179')
 add([pat,john,tracy,connie],'1 Apr 2010','The Thoreen sisters and Patricia’s daughters','Patricia died at 80. Her obituary names her daughters Tracy C. Dill and Constance T. Gager and her sisters Cynthia Burke, Christina Rinaldi and Carol Houk. It describes more than 30 years of golf at Holden Hills and her ties to Preservation Worcester and the Worcester Art Museum.','patNotice179','patDates179')
}

{
 const yearbook=(name,scan)=>[name,'https://www.ancestry.com/imageviewer/collections/1265/images/'+scan]
 const hill=(label,n)=>yearbook('Hillcrest High School · 1978, '+label,'sid_447_1978_'+String(n).padStart(4,'0'))
 const paper=(date,id)=>['The Idaho Statesman · '+date,'https://www.newspapers.com/image/'+id+'/']
 const session=(year,page,label)=>['Idaho Legislature · '+year+' '+label,'https://legislature.idaho.gov/wp-content/uploads/sessioninfo/'+year+'/standingcommittees/jfacmin.pdf#page='+page]
 Object.assign(library,{
  jonesJunior180:yearbook('Hillcrest High School · 1977, Dallas','sid_447_1977_0153'),
  jonesSenior180:hill('senior portraits',98),
  jonesOfficers180:hill('band officers, p. 206',210),
  jonesBand180:hill('band officers’ names, p. 207',211),
  jonesHalftime180:hill('clarinets and halftime, p. 208',212),
  jonesNames180:hill('photograph captions, p. 209',213),
  jonesMed180:yearbook('Southwestern Medical School · 1987, p. 130','i3932654-00133'),
  jonesPractice180:paper('August 23, 1992, p. 6',916023220),
  jonesBoise180:paper('August 1, 1993, p. 2',915494882),
  jonesHonors180:paper('November 12, 2013, Business Insider, p. 7',692080701),
  jonesAgenda180:session(2013,92,'committee agenda'),
  jonesBudget180:session(2013,99,'residency funding request'),
  jonesReturn180:session(2015,54,'committee agenda'),
  jonesMinutes180:session(2015,57,'committee minutes'),
  jonesRoster180:['University of Washington · Idaho WWAMI 2015 State Report, pp. 91–92','https://uwsom-web01.s.uw.edu/wp-content/uploads/2019/05/ID-WWAMI-Annual-Statewide-Report.pdf#page=107']
 })
 add(385,'1977–1978','Hillcrest High School in Dallas','The family identified Jeralyn in the Hillcrest yearbooks. In 1977 she appears fourth from the left in the top row. The next year, her senior portrait is third from the left in the middle row.','jonesSenior180','jonesJunior180')
 add(385,'1978','The Panther Band at halftime','Jeralyn served as band secretary, played clarinet and twirled the baton at halftime. The Hillcrest yearbook shows her second from the left with the officers and fourth from the left in the back row of the clarinet section.','jonesHalftime180','jonesNames180','jonesOfficers180','jonesBand180')
 add(385,'1987','A medical school portrait','Page 130 of the Southwestern Medical School yearbook pairs Jeralyn’s name with her graduation portrait. She earned her medical degree in Dallas that year.','jonesMed180','jonesUW87')
 add(385,'23 Aug 1992','Opening a practice in Boise','Jeralyn announced her new psychiatry practice in the Sunday Idaho Statesman. Her photograph appeared beside a list of services that included short-term and Jungian psychotherapy.','jonesPractice180','jonesEye87')
 add([385,375],'1 Aug 1993','What drew them to Boise','A reporter found Jeralyn browsing the environmental magazines at Coffee News Coffee News. She said that shops like this one helped her and Steven choose Boise when they moved from San Francisco in 1992.','jonesBoise180','jonesEye87')
 add(385,'23 Jan 2013','Making the case for rural training','As program director, Jeralyn spoke to Idaho’s Joint Finance-Appropriations Committee about helping family doctors reach rural communities. The residency requested an additional $10,000, bringing its proposed annual funding to $121,400.','jonesBudget180','jonesAgenda180')
 add(385,'26 Jan 2015','A return to the Idaho Legislature','Jeralyn returned to report on the residency’s mission, results and funding. The agenda lists Jeralyn Jones, while the minutes print her first name as Jerlyn. The university’s Idaho report also lists her among its Boise clinical faculty.','jonesReturn180','jonesMinutes180','jonesRoster180')
}


Object.assign(library,{
 kerrySchool181:["Kerry Hennessy · Education, résumé excerpt", "https://jamesceberus.github.io/lineage-family-website/photos/research/kerry-hennessy/Education.jpg"],
 kerryVball181:["Oakland Tribune · November 18, 2009, p. 42", "https://www.newspapers.com/image/875884827/"],
 kerryRoster181:["Oakland Tribune · November 25, 2009, p. 38", "https://www.newspapers.com/image/875895736/"],
 kerryTheater181:["Kerry Hennessy · Scenic design credits, résumé excerpt", "https://jamesceberus.github.io/lineage-family-website/photos/research/kerry-hennessy/Stage-credits.jpg"],
 kerryModels181:["Kerry Hennessy · Scale models", "https://kerry-hennessy.squarespace.com/models"],
 kerrySalemPlan181:["Kerry Hennessy · The Crucible drawings", "https://kerry-hennessy.squarespace.com/drafting"],
 kerryPlans181:["Kerry Hennessy · The Aliens drawings", "https://kerry-hennessy.squarespace.com/drafting"],
 kerrySalem181:["The Tartan · October 7, 2013, Pillbox, p. 4", "https://thetartan-assets.s3.amazonaws.com/edition/pdf/283/tartan_web_10-07-13.pdf#page=16"],
 kerryAliens181:["Kerry Hennessy · The Aliens", "https://kerry-hennessy.squarespace.com/thealiens"],
 kerryReview181:["The Tartan · March 3, 2014, Pillbox, p. 8", "https://thetartan-assets.s3.amazonaws.com/edition/pdf/297/tartan_web_02_03_2014.pdf#page=20"],
 kerryOpera181:["Kerry Hennessy · The Beggar’s Opera", "https://kerry-hennessy.squarespace.com/the-beggars-opera"],
 kerryTruax181:["Keith Truax · Chosky Theatre design credits", "https://www.keithtruax.com/beggars-opera"],
 kerryCurtain181:["The Tartan · October 27, 2014, Pillbox, p. 6", "https://thetartan-assets.s3.amazonaws.com/edition/pdf/314/tartan_web_10_27_2014.pdf#page=18"],
 kerryBishop181:["The Piper · March 2015, p. 9", "https://www.cmu.edu/piper/news/archives/the-piper/thepipermarch15.pdf#page=9"],
 kerryTV181:["Television Academy · 2015 annual report, p. 6", "https://www.televisionacademy.com/files/assets/Downloads/Television-Academy-Annual-Report-v1-2015.pdf#page=8"],
 kerryAlumni181:["Television Academy · Internship alumni", "https://www.televisionacademy.com/alumni/internship/h"],
 kerryAGT13181:["America’s Got Talent · Season 13 design team", "https://assets.adg.org/media/submissions/2018-12-04_20-13-33/AGT13-FYC05.pdf#page=1"],
 kerryAGT15181:["America’s Got Talent · Season 15 design team", "https://assets.adg.org/media/submissions/2020-12-05_18-43-55/AmericasGotTalent15.pdf#page=1"],
 kerryEmmy181:["Art Directors Guild · 2025 awards program, p. 49", "https://assets.adg.org/media/awards/2025-03-12_17-21-56/29th-adg-awards-2025.pdf#page=51"],
 kerryStage181:["75th Emmy Awards · The stage, p. 3", "https://assets.adg.org/media/submissions/2025-02-01_10-34-04/75EMMYS.pdf#page=3"]
})
add(38,'Nov 2009', 'First team at Bentley', 'Kerry made the All-BCL East first team in girls’ volleyball. The Oakland Tribune printed the roster on two successive Wednesdays, with Kerry listed first. She belonged to Bentley’s Class of 2010.', 'kerryVball181', 'kerryRoster181', 'kerrySchool181')
add(38,'Oct 2013', 'A forest for The Crucible', 'Kerry and David Peters assisted scenic designer Jared Patrick Gerbig at Carnegie Mellon. In Kerry’s early model the trees stand upright. In the final version, the trunks lean over the platform where the actors played the Salem trials.', 'kerryModels181', 'kerrySalemPlan181', 'kerrySalem181')
add(38,'Feb 2014', 'A backyard in the John Wells Video Studio', 'Kerry designed the set for Annie Baker’s The Aliens. Her February 7 plan seats the audience on three sides of a picnic table. In The Tartan, reviewer Joey Peiser wondered whether the wire above the fence kept strangers out or the two friends inside.', 'kerryAliens181', 'kerryPlans181', 'kerryReview181')
add(38,'Oct 2014', 'Behind the curtain at the Chosky Theatre', 'Kerry designed the scenery for Daniel Rigazzi’s production of The Beggar’s Opera. The student reviewer opened with the moment the worn curtains drew back to reveal the patchwork wall that appears in Kerry’s model.', 'kerryOpera181', 'kerryTruax181', 'kerryCurtain181')
add(38,'Mar 2015', 'A documentary play at Carnegie Mellon', 'Kerry worked as an assistant scenic designer on Steubenville. The university’s newspaper photographed director Eleanor Bishop rehearsing with actress Molly Griggs at the Purnell Center.', 'kerryTheater181', 'kerryBishop181')
add(38,'2015', 'Carnegie Mellon and the Television Academy', 'Kerry finished her BFA in drama with a focus on scenic design. The Television Academy lists her among its art direction interns from Carnegie Mellon and pictured her in its 2015 annual report.', 'kerryTV181', 'kerryAlumni181', 'kerry20', 'kerrySchool181')
add(38,'', 'America’s Got Talent', 'The design teams for seasons 13 and 15 both credited Kerry as an assistant art director. Her Art Directors Guild portfolio also lists art direction for Is It Cake?, The Masked Singer, The Masked Dancer and World of Dance.', 'kerryAGT13181', 'kerryAGT15181', 'guild20')
add(38,'2025', 'Designing the 75th Emmy Awards broadcast', 'The Art Directors Guild’s 2025 awards program names Kerry and Alana Billingsley as the two art directors for the 75th Emmy Awards broadcast. The Guild nominated the production in its variety special category.', 'kerryEmmy181', 'kerryStage181')

people[389].alias='Finnian Brown, Finnian C. Brown'
Object.assign(library,{
 finnYC182:["Y Combinator · Aqua Voice founders", "https://www.ycombinator.com/companies/aqua-voice"],
 finnFounders182:["Fondo · The Aqua Voice launch", "https://fondo.com/blog/aquavoice-launches"],
 finnTreasure182:["Boise State · 2013 Frank Church Debates, entries", "https://forensicstournament.net/treasurevalleyfrankchurch/13/entries"],
 finnState14182:["Idaho state debate · March 2014, p. 42", "https://idhsaa.org/asset/document/70-2013-14Champ.pdf#page=3"],
 finnWhitman182:["Whitman College · 2014 tournament entries", "https://forensicstournament.net/WhitmanHSTournament/14/entries"],
 finnState15182:["Idaho state debate · March 2015, p. 3", "https://idhsaa.org/asset/document/70-15-16%20State%20Champions.pdf#page=3"],
 finnCouncil182:["The Harvard Crimson · September 14, 2015", "https://www.thecrimson.com/article/2015/9/14/136-declare-uc-candidacy/"],
 finnThesis182:["Harvard Economics · Thesis register, p. 27", "https://www.economics.harvard.edu/sites/g/files/omnuum5991/files/2026-08/ArchivedThesis1999_2026.pdf#page=27"],
 finnLaunch182:["Aqua Voice · March 26, 2024 launch announcement", "https://news.ycombinator.com/item?id=39828686"],
 finnDesktop182:["Finn Brown · December 11, 2024 release", "https://news.ycombinator.com/item?id=42388173"],
 finnDemo182:["Aqua Voice · Desktop demonstration", "https://www.youtube.com/watch?v=yFtMQdLwLGA"],
 finnAvalon182:["Aqua Voice · Avalon technical report", "https://app.aquavoice.com/research/avalon-model-card.pdf"],
 finnWriting182:["Aqua Voice · Finnian Brown’s articles", "https://aquavoice.com/blog/author/finnian-brown"]
})
add(389,'','Finn and his father','Steven helped Finn set up Dragon Dictation in sixth grade so he could write school papers by voice. By college, Finn was keeping his own tests of how accurately the software transcribed his words. He and Jack McIntire shared that story when they introduced Aqua Voice.','finnLaunch182','brown')
add(389,'Jan 2013','Debating for Boise High','In the rookie policy division of the Frank Church Debates at Boise State, Finn paired with Luke Radice. In fall 2014, Whitman College listed Finn for both open policy debate and impromptu speaking.','finnTreasure182','finnWhitman182')
add(389,'2014–2015','Third in Idaho, twice','Finn Brown and Drew Meyers of Boise High tied for third in Class A policy debate at Borah High School. A year later, the same pair tied for third again at Madison High School.','finnState14182','finnState15182')
add(389,'14 Sep 2015','A freshman campaign at Harvard','The Harvard Crimson listed Finnian C. Brown, Class of 2019, among the Elm Yard candidates for the Undergraduate Council.','finnCouncil182')
add(389,'2019','The Panic of 1873','Finn studied how banks’ behavior affected economic output during the Panic of 1873. Harvard’s economics department lists Jeremy Stein as his thesis adviser.','finnThesis182')
add(389,'26 Mar 2024','Building Aqua Voice','Finn and Jack McIntire co-founded Aqua Voice and joined Y Combinator’s Winter 2024 group. Their first editor let writers dictate a passage, correct a word or turn a paragraph into a list by speaking. Y Combinator lists Finn as CEO and Jack as CTO.','finnYC182','finnFounders182','finnLaunch182')
add(389,'11 Dec 2024','Dictating across apps','Finn announced a desktop version of Aqua Voice that let writers dictate into different applications. He and Jack also co-wrote the technical report on Avalon, their speech recognition model.','finnDesktop182','finnDemo182','finnAvalon182','finnWriting182')

people[390].alias='Revi Brown'
Object.assign(people[brownFamily.lisa],{alias:'Lisa Barini-Garcia, Lisa Barini, Lisa Antonia Barini',b:'24 Sep 1960',bp:'New York City, New York',d:'17 Mar 2018',dp:'Twin Falls, Idaho'})
Object.assign(library,{
 reviWin183:["Idaho Statesman · May 20, 2018, B1", "https://www.newspapers.com/image/692796578/"],
 reviTeam183:["Idaho state softball champions · 2018, p. 50", "https://idhsaa.org/asset/document/70-2017-18Results.pdf#page=49"],
 reviStats183:["MaxPreps · Boise High varsity statistics", "https://www.maxpreps.com/id/boise/boise-brave/athletes/revi-brown/softball/stats/?careerid=vn4vgf4rghurb"],
 revi16183:["Idaho Statesman · June 5, 2016, B4", "https://www.newspapers.com/image/692229464/"],
 revi17183:["Idaho Statesman · May 28, 2017, B3", "https://www.newspapers.com/image/692242963/"],
 revi18183:["Idaho Statesman · May 27, 2018, B4", "https://www.newspapers.com/image/692796672/"],
 revi19183:["Idaho Statesman · June 2, 2019, B4", "https://www.newspapers.com/image/692826780/"],
 reviSign183:["Idaho Statesman · February 7, 2019, B3", "https://www.newspapers.com/image/692811430/"],
 reviWrite183:["Boise School District · Valley Visions, 2019, p. 33", "https://cdnsm5-ss8.sharpschool.com/UserFiles/Servers/Server_508222/File/ValleyVisions2019interactive.pdf#page=18"],
 reviWes183:["Wesleyan Athletics · Revi Brown, 2024", "https://athletics.wesleyan.edu/sports/softball/roster/revi-brown/18645"],
 reviTufts183:["Wesleyan Athletics · April 24, 2021", "https://athletics.wesleyan.edu/news/2021/4/24/softball-swept-in-home-doubleheader-against-tufts.aspx"],
 reviNescac183:["NESCAC · Spring 2024 All-Academic Team, p. 10", "https://s3.us-east-2.amazonaws.com/sidearm.nextgen.sites/athletics.wesleyan.edu/documents/2024/5/22/2024_NESCAC_Spring_All-Academic_68_.pdf#page=10"],
 reviCsc183:["College Sports Communicators · 2024 Academic All-District, p. 50", "https://s3.us-east-2.amazonaws.com/sidearm.nextgen.sites/bloomu.internetconsult.com/documents/2024/5/28/SB_Academic_All-District.pdf#page=50"],
 reviMed183:["University of Utah · Medical student research directory", "https://medicine.utah.edu/programs/md/curriculum/scholarly-activity/testimonials-pastprojects"],
 reviCoat183:["University of Utah · White coat ceremony", "https://medicine.utah.edu/students/calendars-events/white-coat-ceremony"],
 reviStudy183:["Physiology · 2026 conference abstract 2301463", "https://doi.org/10.1152/physiol.2026.41.S1.2301463"],
 lisaBirth184:["Ancestry · NYC birth index, likely entry, certificate 36835", "https://www.ancestry.com/search/collections/61457/records/5939464"],
 lisaSenior184:["Stony Brook · Specula, 1982, p. 84", "https://dspace.sunyconnect.suny.edu/server/api/core/bitstreams/b75a1704-a521-4ebd-b147-e90d7ec51184/content#page=88"],
 lisaBA184:["Martindale-Hubbell · Education", "https://www.martindale.com/attorney/lisa-barini-garcia-chrtd-900149/"],
 lisaIntern184:["Twin Falls Times-News · November 7, 1987, C3", "https://www.newspapers.com/image/394708580/"],
 lisaPartner184:["Twin Falls Times-News · August 15, 1993, B6", "https://www.newspapers.com/image/568090926/"],
 lisaCorp184:["Twin Falls Times-News · September 19, 1993, E2", "https://www.newspapers.com/image/568018974/"],
 lisaWedding184:["Ancestry · Manhattan marriage license index, 1994", "https://www.ancestry.com/search/collections/61406/records/904439033"],
 lisaWho184:["Gale · Who’s Who in American Law, 1996–97, via Ancestry", "https://www.ancestry.com/search/collections/4394/records/8922560"],
 lisaHorse184:["Twin Falls Times-News · May 25, 1997, A1", "https://www.newspapers.com/image/394657131/"],
 lisaFront184:["Twin Falls Times-News · April 12, 1998, A1", "https://www.newspapers.com/image/395321300/"],
 lisaInterview184:["Twin Falls Times-News · April 12, 1998, A7", "https://www.newspapers.com/image/395321428/"]
})
add(390,'2016–2019','Four years on the academic team','The Idaho Statesman listed Reverie on Boise High’s all-academic softball team four years in a row. The paper used both Reverie and Revi in 2018. In 2019 it listed Revi for honorable mention as a utility player.','revi16183','revi17183','revi18183','revi19183')
add(390,'19 May 2018','The single that won the state title','With the bases loaded in the bottom of the eighth, Revi singled to bring Grace Shimatsu home. Boise beat three-time defending champion Eagle 6–5 for its first 5A softball title. Across 73 varsity games recorded by MaxPreps, Revi hit .368 with 77 hits and 71 runs batted in.','reviWin183','reviTeam183','reviStats183')
add(390,'Feb 2019','From Boise to Wesleyan','The local signing list paired Revi Brown of Boise High with Wesleyan University in Connecticut. She would wear No. 14 for the Cardinals as a pitcher and outfielder.','reviSign183')
add(390,'2019','A mountain remembered','In “To the Spot Halfway Down the Mountain,” Reverie remembers skiing with her brother and cousins and her grandfather getting up before dawn to flatten the snow. Her second contribution to Valley Visions imagines the lives of molecules. Both pieces appear on the same page.','reviWrite183')
add(390,'24 Apr 2021','Thirteen and a third innings','In a home doubleheader against Tufts, Revi allowed just one earned run across the two games.','reviTufts183')
add(390,'2024','A fifth season with the Cardinals','Wesleyan listed Revi as a graduate student from Boise. That spring she earned NESCAC All-Academic and Academic All-District honors.','reviWes183','reviNescac183','reviCsc183')
add(390,'15 Aug 2025','White coats at Kingsbury Hall','The University of Utah’s Spencer Fox Eccles School of Medicine lists Reverie Brown in the Class of 2029. Her class gathered on the steps of Kingsbury Hall for its white coat photograph.','reviMed183','reviCoat183')
add(390,'May 2026','Research at Utah','A conference abstract in Physiology on stroke research in mice lists Reverie Brown as a coauthor affiliated with the University of Utah.','reviStudy183')

add(brownFamily.lisa,'24 Sep 1960','Growing up in Queens','Lisa was born in New York City to Luis Barini Sr. and Elba Romero. She grew up in Queens and graduated from Andrew Jackson High School in 1979. The likely birth index entry appears to read September 24, as in her memorial, although Ancestry transcribes the month as May.','bariniMemorial','lisaBirth184')
add(brownFamily.lisa,'1982','Political science at Stony Brook','Lisa Barini appears in the top row on page 84 of Specula. Her senior portrait and the Martindale-Hubbell directory support 1982 for her political science degree. Her memorial gives 1984.','lisaSenior184','lisaBA184')
add(brownFamily.lisa,'14 Oct 1987','From law school to Twin Falls','Lisa earned her law degree from Antioch School of Law in Washington, D.C. That October the county commissioners recorded her appointment as a legal intern. She became a deputy public defender in 1988 and later served as chief deputy.','lisaIntern184','bariniMemorial')
add(brownFamily.lisa,'Aug 1993','Her name on the firm','After five years in the public defender’s office, Lisa became a partner at Roy & Nielson. The firm announced its new name, Roy, Nielson & Barini-Garcia, and her focus on criminal and immigration law. Her professional corporation appeared in the business pages a month later.','lisaPartner184','lisaCorp184')
add(brownFamily.lisa,'1996–1997','Who’s Who in American Law','The ninth edition included Lisa Antonia Barini-Garcia. Gale’s biographical index records her full name and birth year.','lisaWho184')
add(brownFamily.lisa,'25 May 1997','A horse at the Qualls place','Lisa kept her horse for years at the home of former Twin Falls police chief Tim Qualls. When he died, she told the Times-News about his storytelling on the farm and his composure on the witness stand.','lisaHorse184')
add(brownFamily.lisa,'12 Apr 1998','On the front page in Twin Falls','Photographer Darin Oswald pictured Lisa outside her law firm. In the accompanying interview, she spoke about prejudice and the working families she saw every day at church and at the supermarket.','lisaFront184','lisaInterview184')
add(brownFamily.lisa,'17 Mar 2018','An advocate in the Magic Valley','The Idaho State Bar remembered Lisa as the first attorney of color in the Magic Valley. She volunteered with La Posada, received a pro bono award in 1997 and served as a judge pro tempore for the Youth Alternative Court from 1995 to 2009. She died at home in Twin Falls at 57, based on the dates printed in the memorial.','bariniMemorial')

Object.assign(people[12],{alias:'Alice E. O’Grady, Alice Ogrady, Alice Kennelly, Alice Kinley, Alice Kinnelly',dp:'Manhattan, New York City, New York'})
Object.assign(library,{
 alice1870185:["Federal census · Highland · 1870", "https://www.ancestry.com/interactive/7163/4277095_00417/27808340"],
 alice1875185:["New York census · Highland · 1875", "https://www.ancestry.com/interactive/7250/004858107_00336/1374638125"],
 alice1880185:["Federal census · Highland · 1880", "https://www.ancestry.com/interactive/6742/4243571-00343/4614137"],
 alicebride185:["NY State · Bride’s index · Port Jervis · 27 Apr 1898", "https://www.ancestry.com/search/collections/61632/records/801823"],
 alicegroom185:["NY State · Groom’s index · Port Jervis · 27 Apr 1898", "https://www.ancestry.com/search/collections/61632/records/810610"],
 alice1900185:["Federal census · Manhattan · 1900", "https://www.ancestry.com/interactive/7602/4114689_00248/49493107"],
 alice1905a185:["New York census · Manhattan · 1905", "https://www.ancestry.com/interactive/7364/004518331_00121/5152989"],
 alice1910185:["Federal census · Manhattan · 1910", "https://www.ancestry.com/interactive/7884/4449902_01034/18734280"],
 alice1915185:["New York census · Manhattan · 1915", "https://www.ancestry.com/interactive/2703/32848_B094084-00684/8699848"],
 aliceTimes185:["The New York Times · 18 Apr 1917 · Page 13", "https://www.newspapers.com/image/20369650/"],
 aliceTribune185:["New-York Tribune · 19 Apr 1917 · Page 7", "https://www.newspapers.com/image/78946225/"],
 alicechurch185:["St. Cecilia’s Church · King’s Handbook of New York City · 1893, p. 405", "https://commons.wikimedia.org/wiki/File%3A%28King1893NYC%29_pg405_ST._CECILIAS_CHURCH%2C_ROMAN_CATHOLIC%2C_EAST_106TH_STREET.jpg"],
 aliceIndex185:["Manhattan death index · 13167", "https://www.ancestry.com/search/collections/9131/records/2256794"],
 aliceCity185:["NYC Municipal Archives · Digitized years", "https://a860-historicalvitalrecords.nyc.gov/digital-vital-records"]
})
add(12,'May 1869','A Sullivan County childhood','The family tree gives May 22. The 1900 census records May 1869, and the 1875 census gives Sullivan County as Alice’s birthplace. Her three older sisters are listed as born in Pennsylvania. The precise day comes from the family tree.','alice1875185','alice1900185')
add([12,9],'27 Apr 1898','A wedding in Port Jervis','Alice Kinnelly and John J. O’Grady appear in separate sections of the New York State marriage index. The date, town and certificate number 7037 distinguish the groom from another John J. O’Grady who married in Catskill.','alicebride185','alicegroom185')
add(12,'1900','An address that stayed the same','The couple lived at 131 East 109th Street, the address on Dorothy’s birth return two years later. The census appears to switch the couple’s birthplaces. Dorothy’s return gives England for John and New York for Alice.','alice1900185','birth68')
add(12,'1905','A page turn for John Jr.','The last three lines on page 46 list John, Alice and three-year-old Dorothy. On the facing page, their one-year-old son John J. continues the household.','alice1905a185')
add(12,'1915','From the census to the funeral notice','The state census lists Alice and John with Dorothy and John Jr. at 166 East 111th Street. Two years later the family gave the same address for Alice’s funeral.','alice1915185')
add(12,'17 Apr 1917','The notices for Alice O’Grady','Alice died in Manhattan at 47. The Times and Tribune printed the family’s announcement of a funeral on April 19, with a requiem Mass at St. Cecilia’s and burial at St. Raymond’s Cemetery. The city’s online Manhattan death certificates skip 1917. The death index gives number 13167.','aliceTimes185','aliceTribune185','alicechurch185','aliceIndex185','aliceCity185')

Object.assign(people[155],{name:'Francis John Rynne',alias:'Francis Rynne Francis J. Rynne Fran Rynne',b:'1948',bp:'Boston, Massachusetts'})
otherNames20[155]=['Francis Rynne','Francis J. Rynne','Fran Rynne']
Object.assign(library,{
 franBirth186:['Massachusetts birth index · Boston, 1948 · Vol. 38, p. 90','https://www.ancestry.com/search/collections/3928/records/4836938'],
 franRoom186:['English High School · 1967 · Room 119','https://www.ancestry.com/search/collections/1265/records/1425165245'],
 franSenior186:['English High School · 1967 · Francis J. Rynne','https://www.ancestry.com/search/collections/1265/records/1425165582'],
 franVarsity186:['English High School · 1967 · Varsity football','https://www.ancestry.com/search/collections/1265/records/1425166040'],
 franEnds186:['English High School · 1967 · Senior football players','https://www.ancestry.com/search/collections/1265/records/1425166095'],
 franHockey186:['English High School · 1967 · Hockey','https://www.ancestry.com/search/collections/1265/records/1425166162'],
 franBase186:['The Boston Globe · May 11, 1966, p. 54','https://www.newspapers.com/image/433799151/'],
 franGoal186:['The Boston Globe · Feb. 7, 1967, p. 44','https://www.newspapers.com/image/433970713/'],
 franClinic186:['The Boston Sunday Globe · Apr. 2, 1967, p. 58','https://www.newspapers.com/image/433915323/'],
 franPossible186:['The Patriot Ledger · Jan. 3, 1967, p. 19 · Possible match','https://www.newspapers.com/image/1345215654/'],
 fran70186:['Boston resident list · Jan. 1, 1970, p. 4','https://www.ancestry.com/search/collections/62752/records/18039568'],
 fran72186:['Boston resident list · Jan. 1, 1972, p. 4','https://www.ancestry.com/search/collections/62752/records/7926023'],
 franLedger186:['The Patriot Ledger · June 21, 1973, p. 24','https://www.newspapers.com/image/1345415786/'],
 franGlobe186:['The Boston Sunday Globe · June 24, 1973, B19','https://www.newspapers.com/image/435993274/']
})
add(155,'1948','From Boston to Cambridge','The Massachusetts birth index records Francis John Rynne in Boston. The 1950 census shows him at age one in Cambridge with John and Kathleen.','franBirth186','john50_150')
add(155,'May 1966','Four for four against Latin','Fran collected four hits in four at-bats as English High beat Latin 14–3. Between them, Fran, Mike Thomas and Mike Catone went nine for eleven.','franBase186')
add(155,'Fall 1966','Number 80 on an undefeated team','Fran played end for English High. The yearbook places him between Larry Karalexis and Steve Jenkins in the varsity squad photograph.','franVarsity186','franEnds186')
add(155,'Feb 1967','A goal against Dorchester','Playing right wing for English High, Fran scored in the second period of a 3–0 win over Dorchester. A January story also names a Fran Rynne who scored for the Dorchester Chieftains in an amateur game. That second identification is still open.','franHockey186','franGoal186','franPossible186')
add(155,'1967','The baseball co-captain in Room 119','His classmates compared Fran to Jim Thorpe and Bob Richards. He co-captained the baseball team and played football and hockey. That April the Globe listed him at a pitching and catching clinic at English High. His family identified him in the yearbook.','franSenior186','franRoom186','franClinic186')
add(155,'1970 and 1972','Two U.S. Navy listings','Boston recorded Francis J. as “U S N” in January 1970 and again in January 1972. His previous address on the first roll matches his senior entry. His father John Francis appears on the next line as a policeman. The 1974–75 directory repeats the Navy listing even though the 1973 wedding notices report postal work. These records leave his service dates, rank and assignments open.','fran70186','fran72186')
add([155,rynne124.deborah],'9 Jun 1973','Fran and Deborah marry in Canton','Deborah J. Donovan and Francis J. Rynne married at St. Gerard Majella Church. The officiant, the Rev. Paul Rynne, was likely Fran’s uncle. After a reception in Randolph and a trip to Bermuda, they settled in Canton. The Ledger names both English High and Newman Preparatory School. Both notices say Fran worked for the U.S. Post Office.','franLedger186','franGlobe186','johnPage151')

Object.assign(library,{
 maryBirth187:["Massachusetts birth index · Boston, 1922","https://www.ancestry.com/search/collections/3928/records/4433460"],
 maryJim187:["Massachusetts birth index · Boston, 1920","https://www.ancestry.com/search/collections/3928/records/800794"],
 maryRyan187:["1930 census · Boston, Ward 8, sheet 3A","https://www.ancestry.com/search/collections/6224/records/20384505"],
 maryBride187:["Massachusetts marriage index · Ryan, 1940","https://www.ancestry.com/imageviewer/collections/2966/images/41263_2421406273_0206-00405"],
 maryGroom187:["Massachusetts marriage index · Larson, 1940","https://www.ancestry.com/imageviewer/collections/2966/images/41263_2421406273_0203-00138"],
 mary43187:["Boston list of residents · 1943","https://www.ancestry.com/search/collections/62752/records/11675512"],
 mary44187:["Boston list of residents · 1944","https://www.ancestry.com/search/collections/62752/records/12215479"],
 mary46187:["Boston list of residents · 1946","https://www.ancestry.com/search/collections/62752/records/13600859"],
 maryHome187:["1950 census · Wilmington, sheet 10","https://www.ancestry.com/search/collections/62308/records/158938600"],
 maryWedding187:["The Patriot Ledger · November 11, 1953, p. 10","https://www.newspapers.com/image/1344800622/"],
 maryAudit187:["Burlington town report · 1973–74, p. 130","https://archive.org/details/annualreportofto1973burl/page/n275/mode/1up"],
 maryFather187:["The Boston Globe · November 23, 1979, p. 48","https://www.newspapers.com/image/436849639/"],
 maryMother187:["The Boston Globe · March 9, 1980, p. 59","https://www.newspapers.com/image/428215681/"],
 maryTown187:["Burlington annual report · 2020, p. 8","https://www.burlington.org/Archive/ViewFile/Item/400#page=9"],
 maryJimOb187:["The Boston Globe · October 13, 2006, p. 58","https://www.newspapers.com/image/443750931/"],
 marySister187:["The Boston Globe · July 10, 2007, p. C7","https://www.newspapers.com/image/443880737/"],
 maryOb187:["The Boston Globe · January 23, 2020, p. C7","https://www.newspapers.com/image/631270763/"]
})
add([148,149],'1920–1922','Two Boston birth entries','The Boston indexes give the names Godfrey James Larson in 1920 and Mary Veronica Ryan in 1922. Mary’s family recorded her birthday as August 29.','maryBirth187','maryJim187','larson12')
add([148,52,53,152,50,157],'1930','Mary and her three younger siblings','Mary was seven when the census taker came to the Ryans’ home in Boston. Katharine, William and Teresa follow her on the page. Their father appears as Neal J. The four children and their parents’ birthplaces identify this as Cornelius and Catherine Ryan’s household.','maryRyan187','kayA121','kayB121')
add([148,149],'1940','Mary Ryan marries Godfrey J. Larson','Both Massachusetts index entries point to the same Boston marriage record in 1940, volume 10, page 211. The indexes give the year only. That April, Mary had reported being single and working 48 hours in the previous week as a restaurant waitress.','maryBride187','maryGroom187','kayB121')
add([148,149],'1943–1946','The electrician on Harrison Avenue','The 1943 list pairs Godfrey J. Larson, 23, with Mary, 20. A year later the same address has James, 24, and Mary, 21. Both entries describe him as an electrician. In 1946 the couple appear on Washington Street, where Godfrey worked as a chauffeur.','mary43187','mary44187','mary46187')
add([148,149,343],'1950','A family of three in Wilmington','The census lists Godfrey and Mary Larson with their nine-year-old daughter Elizabeth. Godfrey drove a truck for a department store. The transcription gives Mary the middle initial T. The handwriting is unclear, and the ages and family names agree with the Larsons.','maryHome187','maryJimOb187')
add([148,149,50,51],'11 Nov 1953','Bill Ryan’s best man','Bill married Eleanor McGuire at St. Ann’s Church in Wollaston. The Patriot Ledger names Godfrey J. Larson Jr. of Wilmington as best man. The name and town match Mary’s husband, Bill’s brother-in-law. The paper adds “Jr.” and does not name Mary.','maryWedding187','globeWedding129')
add(148,'1974','A difficult audit at town hall','Burlington’s town accountant thanked Mrs. Larson and two colleagues for helping the office through an audit and an 18-month reporting period. Mary worked in that office during those years. The missing first name leaves the identification open.','maryAudit187','maryTown187','larson12')
add([148,149],'23 Nov 1979','The name Jim used in Burlington','The Globe notice for Godfrey G. Larson calls his son Godfrey J. (Jim) Larson of Burlington. It connects the given name in the marriage index with the nickname Mary’s family used.','maryFather187')
add([148,53,52,50,152,157],'9 Mar 1980','A daughter in Burlington','When Mary C. (Penney) Ryan died in Burlington, her Globe notice named her daughter Mrs. Mary V. Larson of Burlington alongside Kathleen, William and Theresa.','maryMother187')
add(148,'1988','From town hall to Northeastern','Burlington recorded Mary’s retirement as assistant town accountant in 1988. After more than 25 years with the town, she worked part time for another decade in Northeastern University’s audiovisual department at Burlington High School.','maryTown187','larson12')
add([148,149,343,150],'12 Oct 2006','Remembering Jim Larson','Jim’s Globe notice identifies his wife as Mary V. (Ryan) and their children as Elizabeth Devine and James Larson. It also records his retirement from Local 25. The family arranged a funeral Mass at St. Margaret’s in Burlington.','maryJimOb187')
add([148,152],'10 Jul 2007','Mary in her sister’s obituary','Kathleen Rynne’s Globe notice places the three surviving Ryan siblings in Burlington, Osterville and Quincy. It names Mary first among them.','marySister187')
add([148,149,343,150],'21 Jan 2020','Mary’s life and family','Mary died in Lexington at 97. Her family remembered her travels with Jim, her garden and the time she spent with her five grandchildren. The Globe notice names their children and Mary’s siblings, and gives Chestnut Hill Cemetery in Burlington as her burial place.','maryOb187','larson12')

const godfreyLarson188=people.length
people.push({i:godfreyLarson188,id:'larson-godfrey-g',first:'Godfrey',name:'Godfrey G. Larson',alias:'Godfrey Larson Godfrey G Larson',kin:'Jim Larson’s father',female:false,extended:true,branch:'Ryan',trunk:50,line:148,living:false,source:'maryFather187',parents:[],children:[149],b:'',bp:'',d:'21 Nov 1979',dp:'Burlington, Massachusetts'})
people[149].parents.push(godfreyLarson188)
library[godfreyLarson188]=library.maryFather187
add(godfreyLarson188,'21 Nov 1979','Godfrey G. Larson of Burlington','Godfrey died in Burlington on November 21. The Boston Globe identified him as a U.S. Army veteran of World War I, the widower of Elizabeth M. McCarthy and the father of Godfrey J. “Jim” Larson. The family arranged a private funeral in Arlington.','maryFather187')

for(const [i,name,forms] of [
 [349,'Timothy C. Reed',['Tim Reed','Timothy Reed','Timothy C Reed']],
 [350,'David N. Reed',['Dave Reed','David Reed','David N Reed']],
 [351,'Paul C. Reed',['Paul Reed','Paul C Reed']]
]){
 Object.assign(people[i],{name,alias:[people[i].alias,...forms].join(' ').trim()})
 otherNames20[i]=[...new Set([...(otherNames20[i]||[]),...forms])]
}
const dyad188=(year,page)=>'https://archive.org/details/dyadlincolnsudbu'+year+'linc/page/n'+page+'/mode/1up'
Object.assign(library,{
 timCandid188:['Lincoln-Sudbury · The Dyad, 1973, p. 29',dyad188(1973,32)],
 timIndex188:['Lincoln-Sudbury · The Dyad, 1973, senior index',dyad188(1973,121)],
 timPortrait188:['Lincoln-Sudbury · The Dyad, 1973, p. 128',dyad188(1973,261)],
 timClass188:['Lincoln-Sudbury · The Dyad, 1971, lecture hall group',dyad188(1971,272)],
 timVarsity188:['Lincoln-Sudbury · The Dyad, 1971, varsity hockey',dyad188(1971,173)],
 timAction188:['Lincoln-Sudbury · The Dyad, 1971, p. 173',dyad188(1971,176)],
 timIce188:['Lincoln-Sudbury · The Dyad, 1973, hockey, p. 47',dyad188(1973,172)],
 timLax188:['Lincoln-Sudbury · The Dyad, 1973, lacrosse, p. 77',dyad188(1973,210)],
 timNewton188:['The Boston Globe · December 30, 1970, p. 23','https://www.newspapers.com/image/435187522/'],
 timBedford188:['The Boston Globe · January 3, 1971, p. 79','https://www.newspapers.com/image/435413291/'],
 timActon188:['The Sun, Lowell · February 20, 1971, p. 6','https://www.newspapers.com/image/47334631/'],
 timWestwood188:['The Boston Globe · February 24, 1971, p. 23','https://www.newspapers.com/image/435514580/'],
 timBrothers188:['The Sun, Lowell · December 27, 1972, p. 29','https://www.newspapers.com/image/47682253/'],
 timStar188:['The Boston Globe · June 8, 1973, p. 60','https://www.newspapers.com/image/435878170/'],
 timFather188:['The Boston Globe · July 17, 1988, p. 57','https://www.newspapers.com/image/438387482/']
})
add(349,'30 Dec 1970','A goal against Newton South','The Globe’s box score credits Tim Reed with Lincoln-Sudbury’s second goal, 4:30 into the second period. Newton South won 4–3.','timNewton188')
add(349,'3 Jan 1971','Twenty-two seconds into the game','Tim opened the scoring against Bedford on an assist from Ted Barnicle. Bedford went on to win 4–2.','timBedford188')
add(349,'20 Feb 1971','An early third-period goal','Acton-Boxboro had scored three times in the second period. Tim scored Lincoln-Sudbury’s only goal early in the third, ending the goalie’s bid for a shutout.','timActon188')
add(349,'24 Feb 1971','Seven goals on one line','Tim Reed, Ted Barnicle and Jack Sheehan combined for seven goals and eight assists in Lincoln-Sudbury’s 8–2 win over Westwood.','timWestwood188')
add(349,'1971','A sophomore on the ice','The Dyad names Tim in a photograph taken near the goal and lists T. Reed in the back row of the varsity hockey team. A classroom photograph also lists Tim in its second row.','timAction188','timVarsity188','timClass188')
add([349,350],'27 Dec 1972','Dave sets up the tying goal','Maynard led 2–0 before Dave Leppla scored for Lincoln-Sudbury. Tim Reed tied it before the end of the first period with an assist from his brother Dave. Maynard eventually won 4–3 with 78 seconds left. The Sun explicitly identifies the brothers, a strong link between the school records and Crawford and Theresa’s family.','timBrothers188','reed12','crawfGlobe142')
add(349,'1973','Two senior portraits at Lincoln-Sudbury','The yearbook index points to a candid photograph labeled Tim Reed on page 29. The formal portrait on page 128 gives his name as Timothy Reed. The town, class year and report naming his brother Dave make this a strong match.','timCandid188','timPortrait188','timIndex188')
add([349,350],'1973','Hockey in winter, lacrosse in spring','The Lincoln-Sudbury hockey and lacrosse team captions both list T. Reed and D. Reed. On the lacrosse page, T. Reed appears sixth in the front row, corresponding to jersey 15. The captions give initials only.','timIce188','timLax188')
add(349,'8 Jun 1973','An Eastern Massachusetts lacrosse All-Star','The Globe listed Tim Reed of Lincoln-Sudbury on the second team for defense among the Eastern Massachusetts high school lacrosse All-Stars.','timStar188')
add([349,350,351,348,157],'17 Jul 1988','The Reeds of Sudbury','Crawford’s Globe obituary names his three sons as Timothy C., David N. and Paul C. Tim was living in Stockton, California. Crawford helped found the Sudbury Youth Hockey League and coached for 15 years. The notice leaves open whether he coached his own sons.','timFather188')
add([349,526],'2024','Tim and Lin in California','Theresa’s family remembered raising Tim, Dave and Paul in Sudbury. Her memorial places Tim and his wife Lin in California.','reed12')

otherNames20[151]=['Tiffany Larson','Tiffany Marie Larson','Tiffany Marie Purington','Tiffany M. Purington']
const haverhill189=(y,n)=>'https://www.ancestry.com/imageviewer/collections/1265/images/sid_9409_'+y+'_'+String(n).padStart(4,'0')
const fitchburg189='https://www.fitchburgstate.edu/sites/default/files/documents/2024-11/Winter%20UG%20Grad.pdf#page='
Object.assign(library,{
 tifPortrait189:['Haverhill High School · Class of 2002, p. 121',haverhill189(2002,125)],
 tifClub01189:['Haverhill High School · Clubs, 2001, p. 15',haverhill189(2001,19)],
 tifClub02189:['Haverhill High School · Clubs, 2002, p. 15',haverhill189(2002,19)],
 tifTeam01189:['Haverhill High School · Swimming and diving, 2001, p. 34',haverhill189(2001,38)],
 tifTeam02189:['Haverhill High School · Swimming and diving, 2002, p. 34',haverhill189(2002,38)],
 tifArchive189:['Haverhill High School · Yearbook archive','https://hhs.haverhill-ps.org/hhs-yearbook-archive'],
 tifProgram189:['Fitchburg State University · Master of Education, p. 9',fitchburg189+'10'],
 tifGrad189:['Fitchburg State University · Curriculum and Teaching, p. 10',fitchburg189+'11'],
 tifList189:['Fitchburg State University · August degree list, p. 16',fitchburg189+'17'],
 tifVideo189:['Fitchburg State University · Watch the ceremony from 1 h 03 min 33 s','https://www.youtube.com/watch?v=du36dGrZXl8&t=3813s'],
 tifSchool189:['Cashman Elementary · School council minutes, April 17, 2025','https://resources.finalsite.net/images/v1752763362/schoolsamesburymagov/nb6k7tiqutpyonhgxity/CESSchoolCouncilMinutes4-17-25.pdf'],
 tifCouncil189:['Cashman Elementary · School council','https://ces.amesburyma.gov/about-ces/ces-school-council'],
 tifTeacher189:['Amesbury · FY2025 annual report, PDF p. 42','https://www.amesburyma.gov/ArchiveCenter/ViewFile/Item/450#page=42']
})
add([151,347],'2001','Two sisters in the same club','The Haverhill High School SADD photograph names Tiffany Larson in the second row and Christa Larson in the third. The following year Tiffany thanked Christa and their parents in her senior entry.','tifClub01189','tifArchive189')
add(151,'2001–2002','Two years on the diving team','Tiffany’s senior entry lists diving in her junior and senior years. The swimming and diving captions put her in the second row in 2001 and the back row in 2002. The separate action photographs have no individual labels.','tifTeam01189','tifTeam02189')
add(151,'2002','President of SADD','The 2002 club photograph names Tiffany Larson as president in the front row. Her senior entry records four years of membership. The back row lists Christina Larson, a different spelling from Christa in 2001.','tifClub02189')
add(151,'2002','Tiffany Marie Larson at Haverhill High','Beside her portrait, Tiffany recalls Italy, summer days and time at the pool with friends. She lists tennis in her first two years and diving in her last two. The portrait and her message appear together at the lower right of page 121.','tifPortrait189','tifArchive189')
add([151,159],'2008','The Purington name','The family tree records Tiffany’s marriage to Troy Marcus Purington in Lawrence on June 14, 2008. The date and place still need independent confirmation. Her grandfather’s 2006 notice names Tiffany Larson, and her grandmother’s 2020 notice names Tiffany Purington.',151,'maryJimOb187','maryOb187')
add(151,'31 Aug 2024','A master’s degree in education','Fitchburg State University lists Tiffany M. Purington of Amesbury under Curriculum and Teaching in the Master of Education program. The degree list gives August 31 as the award date.','tifProgram189','tifGrad189','tifList189')
add(151,'20 Dec 2024','Winter commencement at Fitchburg State','The university held its winter ceremony in December. The recording includes Tiffany’s name around 1 hour and 3 minutes, 40 seconds into the ceremony. The link starts a few seconds earlier.','tifVideo189')
add(151,'17 Apr 2025','Teaching and serving on the school council','Amesbury’s annual report lists Tiffany as a Title I teacher. She also served as a parent representative on the Charles C. Cashman Elementary School Council. The minutes list her among those present on April 17.','tifSchool189','tifCouncil189','tifTeacher189')

library.shelleyCleanup189=['Milton Patch · Milton High School Lacrosse Players Hold Spring Clean-up, April 12, 2012','https://patch.com/massachusetts/milton/milton-high-school-lacrosse-players-hold-spring-clean-up']
library.brooksTeam189=['Milton Patch · Boys lacrosse season preview, 2011','https://patch.com/massachusetts/milton/milton-high-boys-lacrosse-hopes-to-achieve-success-wi44d30c7bc6']
people[535].alias+=' Shelly Gallagher Michelle Burke'
otherNames20[535]=[...new Set([...(otherNames20[535]||[]),'Shelley Gallagher','Shelly Gallagher','Michelle Burke','Michelle Gallagher','Michelle Burke Gallagher'])]
add(535,'31 Mar 2012','Organizing a spring cleanup in Milton','Shelley helped coordinate work assignments for the Milton High boys’ lacrosse team. More than 50 players worked at over 30 properties and raised more than $2,000. Coach Ben Midura thanked her in the April 12 report, which spells her name Shelly Gallagher and identifies her as varsity player Brooks Gallagher’s mother. The family confirms the connection. Neither gallery photograph identifies Shelley.','shelleyCleanup189','brooksTeam189')

Object.assign(library,{
 jrFather190:['Boston Globe · Dec. 30, 1989, p. 30','https://www.newspapers.com/image/439398565/'],
 jrRepeat190:['Boston Globe · Jan. 1, 1990, p. 49','https://www.newspapers.com/image/439752304/'],
 jrRoll190:['City of Boston · 1975, Ward 18, precinct 9, p. 4','https://archive.org/details/annuallistingof975bost_16/page/n233/mode/1up'],
 jrRyan190:['Boston directory · 1962, Ryan','https://archive.org/details/bostondirectoryi622bost/page/n601/mode/1up'],
 jrRynne190:['Boston directory · 1962, Rynne','https://archive.org/details/bostondirectoryi622bost/page/n602/mode/1up'],
 jrCity190:['Boston directory · 1963, Rynne','https://archive.org/details/bostondirectoryi263bost/page/n605/mode/1up'],
 jrPolice190:['Boston directory · 1964, p. 1583','https://archive.org/details/bostondirectoryi642bost/page/n596/mode/1up'],
 jrRoster190:['Boston Fire Department · Personnel list, O, p. 1','https://bostonfirehistory.org/wp-content/uploads/sites/51/2025/03/BFD-Personnel-List-O-2025.pdf#page=1'],
 jrOrder190:['General Orders No. 94 · December 1, 1981, pp. 2–3','https://bostonfirehistory.org/wp-content/uploads/sites/51/2016/06/bfddepartmentgeneralorders1981-Part2.pdf#page=64'],
 jrLadder190:['Boston Fire Historical Society · Ladder 9 firehouses','https://bostonfirehistory.org/firehouses/former-firehouses-extant/engine-32ladder-9-440-bunker-hill-st-charlestown/'],
 jrTown190:['Charlestown Patriot-Bridge · March 31, 2017','https://charlestownbridge.com/2017/03/31/townie-tidbits-101/']
})
people[rynne124.martin].alias+=' Martin James O’Brien Martin James O’Brien Sr.'
add(154,'9 Jun 1973','An usher at Francis’s wedding','The Patriot Ledger names John Rynne of Roslindale among the ushers at Francis and Deborah’s wedding in Canton. The groom’s parents appear separately. The town and the presence of Kathleen Rynne as a bridesmaid point to Francis’s brother John. Another usher was Timothy Reed of Sudbury, very likely their cousin. The photograph shows Deborah.','franLedger186','franGlobe186')
add(154,'30 Dec 1989','John in Roslindale','His father’s death notice places John in Roslindale, his brother Francis in Sharon and their sister Kathleen Gillis in Brockton. The Globe printed the notice again on New Year’s Day.','jrFather190','jrRepeat190')
add([154,rynne124.michelle],'10 Jul 2007','John and Michelle in West Roxbury','Kay Rynne’s death notice names her son John and his wife Michelle in West Roxbury. Ten years later, the O’Brien family identified the same couple in Michelle’s father’s obituary.','marySister187','obrien123')
add([153,50],'1962','Two policemen on Dunlap Street','The Boston directory lists William J. Ryan and John F. Rynne as city police officers at the same Dorchester address. Kathleen appears with John there the following year. William was very likely her brother Bill, who served with John in the Seabees. The directory does not state their relationship.','jrRyan190','jrRynne190','jrCity190')
add([153,152],'1963–1964','Two officers named John Rynne','The city directories name John F. Rynne and Kathleen B. on Dunlap Street in Dorchester. Another officer, listed as John J. Rynne in both editions, lived with Ruth F. on Fidelis Way in Brighton. Their wives’ names help distinguish the households.','jrCity190','jrPolice190')
add(153,'1 Jan 1975','A police officer in Roslindale','Boston listed John F. Rynne, a policeman born in 1921, with Kathleen and their daughter Kathleen M., a student.','jrRoll190')
add(rynne124.martin,'1 Dec 1981','Martin James O’Brien retires from Ladder 9','General Orders No. 94 places Martin in Ladder 9. The department roster records his service from April 7, 1948, to December 1, 1981. During those years Ladder 9 moved from 333 Main Street to 440 Bunker Hill Street in 1961 and to 525 Main Street in 1970.','jrRoster190','jrOrder190','jrLadder190')
add(rynne124.martin,'31 Mar 2017','Remembering Marty in Charlestown','A local columnist who knew Marty for over forty years recalled his quiet manner, a full church at St. Francis de Sales and the eulogy given by his son Marty Jr.','jrTown190')

const shelleyDir191='photos/research/shelley-burke/'
const shelleyBook191=shelleyDir191+'Shelley-Burke-Gallagher.pdf'
Object.assign(library,{
 shelleyIndex191:['Ancestry · Index to Public Records, Michelle Burke Gallagher','https://www.ancestry.com/search/collections/62209/records/224097812'],
 shelleyTown191:['Town of Milton · Assessors Department','https://www.miltonma.gov/173/Assessors-Department'],
 shelleySources191:['Milton reports and Beaufort directory · Source notes, p. 2',shelleyBook191+'#page=2'],
 shelleyMuseum191:['Forbes House Museum · FY2023 donors','https://www.forbeshousemuseum.org/fy2023-donors/'],
 nedTeam191:['Dennis-Yarmouth Regional High School · 1978, boys’ gymnastics, p. 117','https://www.ancestry.com/imageviewer/collections/1265/images/sid_9066_1978_0121?pid=1007159551'],
 nedIndex191:['Ancestry · Ned Burke, 1978 team caption','https://www.ancestry.com/search/collections/1265/records/1007159551']
})
add(edmundBurke170,'1978','Ned in the front row','The Dennis-Yarmouth gymnastics team caption lists Ned Burke third in the front row, seated at the far right. His senior entry on page 176 gives Ned and Ed as nicknames and lists four years of gymnastics.','nedTeam191','nedIndex191','dyBurke170')
add(535,'2018–2020','Michelle Burke Gallagher in Milton','The Index to Public Records lists Michelle Burke Gallagher in Milton during these years. Her father’s 1993 obituary also places her in Milton under her married name.','shelleyIndex191','burkeNotice170')
for(const [title,body,...sources] of [
 ['Brian and Michelle Gallagher in Milton','Indexed excerpts from Milton’s 2022 and 2023 valuation reports list Brian and Michelle Gallagher together under the Gallagher Family Trust. The original pages were unavailable to check. The family confirms that Brian is Shelley’s husband. Whether these entries refer to the couple remains open.','shelleySources191','shelleyTown191'],
 ['Brooks Gallagher and the Beaufort connection','Shelley’s son Brooks played lacrosse in Milton. A public directory links a Brooks Gallagher to both Milton and Beaufort, South Carolina. The name and town fit, but the listing does not confirm that this is Shelley’s son or that Shelley lived in Beaufort.','shelleySources191','shelleyCleanup189','brooksTeam189'],
 ['A memorial gift at Forbes House Museum','The museum’s 2023 donor list names Michelle Gallagher in memory of June N. Robinson. Shelley worked on a museum committee in 2011. The donor list gives no further identifying details.','shelleyMuseum191','milton170']
]){
 add(535,'?',title,body,...sources)
 Object.assign(entries.at(-1),{showInStory:true,expanded:true})
}

// Append family members so links to existing profiles stay stable.
const brianGallagher193=people.length, brooksGallagher193=brianGallagher193+1
{
 const shelley=535, brian=brianGallagher193, brooks=brooksGallagher193
 const common={female:false,extended:true,branch:'Burke',living:true,b:'',d:'',bp:'',dp:'',alias:''}
 library.gallagherFamily193=['Family identification · Shelley, Brian and Brooks Gallagher, p. 2',shelleyBook191+'#page=2']
 people.push(
  {...common,i:brian,id:'gallagher-brian',first:'Brian',name:'Brian Gallagher',kin:'Shelley’s husband',source:'gallagherFamily193',partner:shelley,pairRole:'Spouse',parents:[],children:[brooks]},
  {...common,i:brooks,id:'gallagher-brooks',first:'Brooks',name:'Brooks Gallagher',kin:'Shelley and Brian’s son',source:'shelleyCleanup189',parents:[brian,shelley],children:[]}
 )
 Object.assign(people[shelley],{partner:brian,pairRole:'Spouse'})
 people[shelley].children.push(brooks)
 library[brian]=library.gallagherFamily193
 library[brooks]=library.shelleyCleanup189
 add([shelley,brian,brooks],'','The Gallagher family','Michelle “Shelley” Burke married Brian Gallagher. Their son Brooks Gallagher played lacrosse at Milton High School. The family confirmed both relationships.',brian)
 library.brianGlobe198=['The Boston Sunday Globe · South, p. 18, October 1, 1995 · Photograph and interview','https://www.newspapers.com/image/441093333/']
 add(brian,'1 Oct 1995','Inside Classic Shine in Norwell','Tom Landers photographed Brian cleaning a car at Classic Shine, the auto detailing business he owned in Norwell. Brian told Globe correspondent Lora Sharpe that road salt and acid rain made New England hard on a car’s finish. For the tightest corners inside, he used toothbrushes and cotton swabs. A Classic Shine ad on the same page promised to clean a car with a toothbrush.','brianGlobe198')
 add(brooks,'31 Mar 2011','Playing attack for Milton High','Milton Patch named Brooks Gallagher and Casey Stewart as the two juniors leading the Wildcats’ attack in its spring lacrosse preview.','brooksTeam189')
 library.gallagherRegis195=['Men’s Collegiate Lacrosse Association · Brooks Gallagher, Regis Rangers, 2016','https://mcla.us/players/brooks-gallagher-7faae7']
 add(brooks,'31 Mar 2012','A team cleanup in Milton','Brooks was a varsity lacrosse player when his mother Shelley helped organize the team’s spring fundraiser. More than 50 players worked at over 30 properties.','shelleyCleanup189')
}

const burkeCampus199=[535,48,534,532,533,edmundBurke170]
Object.assign(library,{
 burkeColumn199:['Worcester Telegram · Harrington Corner, March 23, 1977, p. 4','https://www.newspapers.com/image/1369457750/'],
 lisaIndex199:['UMass Amherst · 1978 Index, p. 70','https://archive.org/details/index1978univ/page/n71/mode/1up'],
 lisaAnc199:['Ancestry · Lisa Burke, University of Massachusetts Amherst, 1978','https://www.ancestry.com/search/collections/1265/records/1426242689']
})
otherNames20[535]=[...new Set([...otherNames20[535],'Michele Burke','Michelle B. Gallagher','Michelle B. Burke'])]
otherNames20[534]=[...new Set([...(otherNames20[534]||[]),'Bob Burke Jr.','Bob Burke'])]
add(burkeCampus199,'23 Mar 1977','Three Burkes at UMass Amherst','A chance meeting at Barnstable Airport gave the Worcester Telegram an update on the Burke family. Bob and Cynde lived in Bass River, and Edmund was at Dennis-Yarmouth Junior High. The column placed Bob Jr., Lisa and Shelley together at UMass Amherst. It spelled Shelley’s name “Michele.”','burkeColumn199')
add(48,'1978','Lisa’s Amherst portrait','The University of Massachusetts Amherst yearbook lists Natural Resource Studies beneath Lisa’s portrait. She appears in the fourth row, second from the left, on page 70. The family confirmed her identification.','lisaIndex199','lisaAnc199')

const burkeDir201='photos/research/burke-family/'
const burkeProgram201=burkeDir201+'Cape-Cod-Commencement-1973.pdf'
Object.assign(library,{
 thoreenFestival201:['Worcester Daily Telegram · May 6, 1935, p. 4','https://www.newspapers.com/image/1377049109/'],
 burkeMarriage201:['Worcester Evening Gazette · October 10, 1951, p. 14','https://www.newspapers.com/image/1373351805/'],
 burkeSon201:['Worcester Evening Gazette · Birth Records, May 4, 1953, p. 10','https://www.newspapers.com/image/1374209285/?terms=%22Cynthia%20Thoreen%22'],
 burkeCape201:['Cape Cod Community College · Class of 1973, May graduates','https://archive.org/details/capecodcommunity2073kenn/page/n4/mode/1up'],
 burkeProgram201:['Open the 1973 commencement program (PDF)',burkeProgram201+'#page=5'],
 burkeJoy201:['Daily Hampshire Gazette · January 15, 1980, p. 10','https://www.newspapers.com/image/833669201/?terms=%22Mary%20Joy%22'],
 burkeMBA201:['Daily Hampshire Gazette · Western New England graduates, April 24, 1986, p. 41','https://www.newspapers.com/image/834039076/?match=1&terms=%22Robert%20B%20Burke%22']
})
otherNames20[533]=[...new Set([...(otherNames20[533]||[]),'Cynde Burke'])]
add([533,540],'6 May 1935','Dancing Through Storyland','The Worcester Daily Telegram listed Patricia Thoreen in a trip through toyland and Cynthia Thoreen in a group presenting “Three Little Pigs” and “The Big Bad Wolf.” The children were due to perform at First Universalist Church’s May festival that Friday. The 1940 census places both sisters in Worcester, making them a likely match.','thoreenFestival201','thoreen40')
add([533,532],'21 Sep 1951','Cynthia Thoreen and Robert Burke marry','Cynthia’s parents announced the wedding in the Evening Gazette. The clerk of Central District Court performed the ceremony. The newlyweds traveled to Canada and New York before settling in Worcester. The notice also names Cynthia’s schools, North High and Salter Secretarial School.','burkeMarriage201')
add([534,533,532],'May 1953','A son at Memorial Hospital','The Evening Gazette reported the birth of a son to Robert B. Burke and Cynthia Thoreen at Memorial Hospital in Worcester. The parents, city and year make this a likely match for Bob Jr. The notice omits the baby’s name, and the Massachusetts birth index lists Robert Brendan Burke Jr. in Worcester that year.','burkeSon201','burkeBirth172')
add(534,'20 May 1973','Graduation at Cape Cod Community College','The first column of the May graduation list names “Robert Brendan Burke, Jr.” The class gathered for commencement in the college gymnasium in West Barnstable on a Sunday afternoon.','burkeCape201','burkeProgram201')
add(534,'15 Jan 1980','Mary Martha Joy and Bob Burke’s engagement','Mary’s mother announced the engagement in the Daily Hampshire Gazette. Mary was a senior at UMass, and Bob had graduated and joined Shawmut First Bank. The newspaper printed Mary’s portrait beside the announcement of their planned June wedding.','burkeJoy201')
add(534,'24 Apr 1986','An MBA from Western New England College','The Daily Hampshire Gazette named Robert B. Burke Jr. among the college’s graduates. He earned a master’s degree in business administration while working as a commercial loan officer at Shawmut First Bank & Trust in Springfield. The report also confirms his 1978 bachelor’s degree from UMass.','burkeMBA201')

Object.assign(library,{
 burkeDraft203:['Worcester draft registration · October 16, 1940','https://www.ancestry.com/search/collections/2238/records/196410902'],
 burkeBase203:['Naval Reserve Aviation Base, Squantum · March 1941, p. 19','https://www.ancestry.com/imageviewer/collections/1143/images/33187_b049848-00147'],
 burkeDistrict203:['First Naval District · March 1941, p. 9','https://www.ancestry.com/imageviewer/collections/1143/images/33184_B047371-00411'],
 burkeInstructor203:['Worcester Daily Telegram · November 4, 1941, p. 9','https://www.newspapers.com/image/1357930722/'],
 burkeAfrica203:['Worcester Evening Gazette · June 3, 1942, p. 22','https://www.newspapers.com/image/1373511932/'],
 burkeCorsair203:['United Aircraft News in the Worcester Evening Gazette · June 2, 1943, p. 12','https://www.newspapers.com/image/1373443016/'],
 burkeBrothers203:['The Evening Gazette · November 4, 1946, p. 1','https://www.newspapers.com/image/1373779775/'],
 burkeCensus203:['1950 U.S. census · Worcester, district 30-355, sheet 72','https://www.ancestry.com/search/collections/62308/records/155465760']
})
add(532,'16 Oct 1940','Registering for the draft in Worcester','Robert listed Walsh Construction Co. as his employer and his father, William H. Burke, as his contact. The draft index spells his middle name Brenden. His birth date and his father’s name match the Worcester family.','burkeDraft203','burke40')
add(532,'12–27 Mar 1941','Naval Reserve flight training at Squantum','Robert Brendan Burke enlisted as a seaman second class on March 12. He reported for preliminary flight training on March 17. The Navy discharged him by special order on March 27. Both original reports give service number 400-97-39 and the same March dates, despite differences in the online indexes.','burkeBase203','burkeDistrict203')
add(532,'4 Nov 1941','Robert qualifies as a flight instructor','Robert took up flying in 1939. Two years later, the Worcester Daily Telegram pictured him as the first flier in the city to complete all the Civil Aeronautics Authority courses for instructors. The paper expected him to teach Army cadets at a civilian school.','burkeInstructor203','burkeAfrica203')
add(532,'3 Jun 1942','News from Africa reaches Worcester','Pan American Air Lines told William and Clara Burke that their son had reached Africa. Robert had trained on Army pursuit planes in Miami and was ferrying aircraft from the United States to distant Army posts. His Springfield obituary says the flights supported British forces in North Africa.','burkeAfrica203','burkeSpringfield172')
add(532,'2 Jun 1943','Flying Corsairs before delivery','At Chance Vought in Stratford, Connecticut, Robert was one of the pilots who flew new F4U Corsairs for their final inspection before delivery. United Aircraft News pictured him third from the left in front of a Corsair. The photograph appeared in the Worcester Evening Gazette.','burkeCorsair203','burkeNotice170','burkeSpringfield172')
add(532,'4 Nov 1946','The Burke brothers back Edmund for district attorney','In a campaign advertisement for their brother Edmund, the Burkes listed Robert under “Army Air Corps.” No Army record found so far establishes a unit or dates of service. The surviving records document Naval Reserve training, ferry flights and aircraft testing. None identifies a combat mission.','burkeBrothers203','burkeBase203')
add(532,'1950','Still flying after the war','The Worcester census listed Robert, 32, in his parents’ household on Pleasant Street. He gave his occupation as an airplane test pilot in private industry.','burkeCensus203')

const andrewDir192='photos/research/andrew-hennessy/'
const andrewBook192=andrewDir192+'Andrew-Burke-Hennessy.pdf'
Object.assign(library,{
 "andrewTitles192": [
  "Western New England · Multiple champions, p. 6",
  "https://nepswa.com/wp-content/uploads/2020/11/WNEISWA-CHAMP-RESULTS-RECORDS.pdf#page=6"
 ],
 "andrewSoph192": [
  "Wesleyan Athletics · 2018–19 wrestling roster",
  "https://athletics.wesleyan.edu/sports/wrestling/roster/2018-19"
 ],
 "andrewSr192": [
  "Wesleyan Athletics · 2020–21 wrestling roster",
  "https://athletics.wesleyan.edu/sports/wrestling/roster/2020-21"
 ],
 "andrewJuniorHonors192": [
  "NESCAC · Winter All-Academic Team, 2020, p. 7",
  "https://s3.amazonaws.com/nescac.com/documents/2020/5/11/NESCAC_Winter_All-Academic_2019-20.pdf#page=7"
 ],
 "andrewSeniorHonors192": [
  "NESCAC · Winter All-Academic Team, 2021, p. 7",
  "https://s3.us-east-2.amazonaws.com/sidearm.nextgen.sites/athletics.wesleyan.edu/documents/2021/4/6/NESCAC_Winter_All_Academic_2020_21.pdf#page=7"
 ],
 "andrewFellow192": [
  "Wesleyan · Summer research fellows, 2019",
  "https://coexist.blogs.wesleyan.edu/2019/07/01/meet-our-32-coe-summer-research-interns/"
 ],
 "andrewSummer192": [
  "Wesleyan · Summer poster session, 2020",
  "https://summer20.research.wesleyan.edu/2020/07/21/115/"
 ],
 "andrewWork192": [
  "Andrew Hennessy · Personal research portfolio",
  "https://abhennessy99.github.io/abhennessy/"
 ],
 "andrewRiver192": [
  "Wesleyan · The West Virginia Water Project",
  "https://newsletter.blogs.wesleyan.edu/2019/12/17/students-use-gis-skills-to-help-solve-environmental-problems/"
 ],
 "andrewForest192": [
  "Andrew Hennessy · Permanent carbon plots map",
  "https://abhennessy99.github.io/abhennessy/Long%20Lane%20Research%20Forest.png"
 ],
 "andrewReport192": [
  "Long Lane Forest · Team report, 2021",
  "https://abhennessy99.github.io/abhennessy/LLRF_Report_2021.pdf"
 ],
 "andrewPoster192": [
  "Singer Lab · 2020 research poster",
  "https://abhennessy99.github.io/abhennessy/Singer%20Lab%20Summer%202020%20Poster.pdf"
 ],
 "andrewThesis192": [
  "Andrew Burke Hennessy · Master’s thesis, May 2022",
  "https://abhennessy99.github.io/abhennessy/ABH_MA_Thesis_Final_Draft.pdf"
 ],
 "andrewFaculty192": [
  "Wesleyan · Degree years and research, 2024",
  "https://www.wesleyan.edu/about/news/2024/12/faculty-achievements-in-fall-2024.html"
 ],
 "andrewBook192": [
  "Springer · Caterpillars in the Middle, chapter 9",
  "https://link.springer.com/chapter/10.1007/978-3-030-86688-4_9"
 ],
 "andrewOak192": [
  "Current Biology · August 2024",
  "https://pubmed.ncbi.nlm.nih.gov/39053468/"
 ],
 "andrewEcology192": [
  "Ecology · January 2025",
  "https://esajournals.onlinelibrary.wiley.com/doi/10.1002/ecy.4483"
 ]
})
add(40,'2016–2017','Two titles at 126 pounds','Andrew won the Western New England wrestling championship at 126 pounds as a junior at Brunswick and defended his title as a senior.','andrewTitles192')
add(40,'2018–2021','Wrestling and academic honors','Andrew moved up to 133 pounds as a sophomore and 141 as a junior. Wesleyan listed him at 133 again as a senior. He made the conference’s Winter All-Academic Team in 2020 and 2021.','andrewSoph192','andrewSr192','andrewJuniorHonors192','andrewSeniorHonors192')
add(40,'2019','Studying birds and caterpillars','As a summer fellow in Michael Singer’s lab, Andrew studied how splitting a forest into smaller patches affects the chances that birds will eat caterpillars.','andrewFellow192','andrewWork192')
add(40,'Dec 2019','Mapping the Shenandoah watershed','Andrew, Cole Reistrup and Aashni Parikh mapped potential sources of pollution for a West Virginia watershed group.','andrewRiver192')
add(40,'2020','A summer in the Singer Lab','Andrew and his lab colleagues presented a poster about how predators affect which plants caterpillars eat. He later coauthored a chapter on the subject in Caterpillars in the Middle.','andrewSummer192','andrewPoster192','andrewBook192')
add(40,'2021','How much carbon can a forest store?','Andrew mapped eight permanent plots in Wesleyan’s Long Lane Forest. His team measured 168 tree stems and sampled the soil to estimate how much carbon the forest held. He graduated with majors in biology and earth and environmental sciences and a minor in data analysis.','andrewForest192','andrewReport192','andrewWork192','andrewFaculty192')
add(40,'May 2022','A thank-you to his family','Andrew earned a master’s in biology at Wesleyan. In his thesis, Enemy-Free Space for Parasitoids, he studied how the risk of a bird eating a caterpillar affects the flies and wasps that develop inside it. His acknowledgments end with a thank-you to “Mom, Dad, Brooks, and Bella.”','andrewThesis192','andrewFaculty192')
add(40,'Aug 2024','Insects on oak trees','Andrew coauthored a study in Current Biology showing how insects feeding on oak sap can help protect caterpillars from parasitic flies and wasps.','andrewOak192')
add(40,'Jan 2025','A paper in Ecology','Andrew and his collaborators found that caterpillars at greater risk from birds were less likely to host parasitic flies and wasps. Ecology lists Andrew first and credits him and Riley Anderson with equal contributions.','andrewEcology192')

const brooksDir194='photos/research/brooks-hennessy/'
const brooksBook194=brooksDir194+'Brooks-McDonnell-Hennessy.pdf'
Object.assign(library,{
 brooksFresh194:['Greenwich Time · Brunswick wrestling preview','https://www.greenwichtime.com/sports/article/Brunswick-wrestling-team-primed-for-another-5928530.php'],
 brooksBracket194:['Western New England · 106-pound bracket, 2015','https://nepswa.com/wp-content/uploads/2015/08/WNEISWA-FINAL-BRACKETS-2015.pdf#page=2'],
 brooksNation194:['National Preps · 2015 brackets, p. 16','https://cdn1.sportngin.com/attachments/document/0074/0083/2015_National_Prep_Results_Brackets.pdf#page=16'],
 brooksResults194:['New England championships · 2016 placings','https://assets-rst7.rschooltoday.com/rst7files/uploads/sites/328/2022/08/09195435/2016-Wresting-New-England-Prep-School-Championship-RESULTS.pdf#page=15'],
 brooksRegional194:['New England championships · 2017, 132 pounds','https://nepswa.com/wp-content/uploads/2017/05/NEISWA-Brackets-2017.pdf#page=6'],
 brooksNational194:['National Preps · 2017, 132 pounds','https://nepswa.com/wp-content/uploads/2021/08/NP-BRACKETS-2017-TEAM.pdf#page=5'],
 brooksVarsity194:['FAA · 2015 varsity results','https://w.tullyrunners.net/XC2015/FAA_ChampCT.htm'],
 brooksTeam194:['Greenwich Time · Brunswick’s cross-country title','https://www.greenwichtime.com/sports/article/Brunswick-wins-third-straight-FAA-cross-country-6606480.php'],
 brooksRace194:['Platt Systems · 2016 boys’ JV results','https://www.plattsys.com/m1main.asp?eventid=1538&mainid=192&webadd=%2Fresults%2Fres2016%2Ffaa16cj.txt'],
 brooksInterview194:['Greenwich Time · Interview with Brooks, 2016','https://www.greenwichtime.com/sports/highschool/article/Brunswick-wins-5th-straight-FAA-cross-country-10426218.php'],
 brooksPrize194:['Greenwich Time · Brunswick commencement, May 17, 2017','https://www.greenwichtime.com/local/article/New-horizons-11154127.php']
})
add(39,'2014','A freshman title at Brunswick','Brooks won the 99-pound division at the Brunswick Invitational as a freshman. He moved up to 106 pounds the following season.','brooksFresh194')
add(39,'2 Nov 2015','The fifth runner across the line for Brunswick','As a junior, Brooks placed 17th in the varsity cross-country championship at Waveny Park in New Canaan. His time was 18:37.8. He was the fifth scorer for Brunswick, which won with 43 points to Hopkins’ 55.','brooksVarsity194','brooksTeam194')
add(39,'2016','Two fifth-place finishes at New Englands','The twins both placed fifth at the New England prep wrestling championships. Brooks competed at 120 pounds and Andrew at 126.','brooksResults194')
add(39,'31 Oct 2016','Winning the race at Waveny Park','One of Brunswick’s three cross-country captains, Brooks finished first among 68 runners in the boys’ junior varsity championship. He ran 19:22.3, six seconds ahead of teammate Kyle Raker. “This is the meet our team wanted to win the most,” he told Greenwich Time.','brooksRace194','brooksInterview194')
add(39,'Feb 2017','Back at National Preps','Brooks wrestled at 132 pounds in both the New England tournament and the National Preps in Bethlehem, Pennsylvania. He had also competed at National Preps as a sophomore at 106.','brooksRegional194','brooksNational194','brooksNation194')
add(39,'17 May 2017','The BPA Prize at graduation','Brunswick recognized Brooks for his academic progress and character with the BPA Prize. He was one of 97 graduating seniors.','brooksPrize194')

// Keep the two existing profile numbers and append only the new relatives.
const households205=(()=>{
 const anne=545,eugene=kennedy66
 const record=(collection,id)=>'https://www.ancestry.com/search/collections/'+collection+'/records/'+id
 const image=(collection,id)=>'https://www.ancestry.com/imageviewer/collections/'+collection+'/images/'+id
 const news=id=>'https://www.newspapers.com/image/'+id+'/'
 Object.assign(library,{
  anneBirth205:['Worcester births · 1923, vol. 145, p. 393',image(3928,'41263_2421406273_0303-00171')],
  anneSocial205:['Social Security Applications and Claims · Anne Virginia Burke',record(60901,38909734)],
  anne30_205:['1930 census · Worcester, Pleasant Street',record(6224,16216106)],
  anne39_205:['Evening Gazette · February 13, 1939, p. 17',news(1373358509)+'?terms=%22Ann%20Burke%22'],
  anneIce205:['Worcester Telegram · January 15, 1940, p. 21',news(1357646495)+'?terms=Anne'],
  anneBoston205:['Worcester Telegram · February 5, 1940',news(1357567030)+'?terms=Ann'],
  annePhoto205:['Skating photograph · Worcester Sunday Telegram, January 12, 1941, p. 19',news(1361227785)+'?match=1&terms=%22Ann%20Burke%22'],
  anneRace205:['Worcester Sunday Telegram · City championship, January 12, 1941',news(1361228503)+'?terms=Ann'],
  anneDance205:['Evening Gazette · June 20, 1941, p. 10',news(1373316182)+'?terms=%22Ann%20Burke%22'],
  anneEng205:['Worcester Sunday Telegram · December 19, 1943, section 3, p. 3',news(1362237719)],
  anneWedding205:['Wedding photograph · Evening Gazette, August 12, 1944, p. 6',news(1373663158)+'?terms=%22Anne%20Virginia%20Burke%22'],
  anneBride205:['Anne V. Burke · Massachusetts marriage index, 1944',image(2966,'41263_2421406273_0210-00338')],
  anneGroom205:['Edward J. O’Leary Jr. · Massachusetts marriage index, 1944',image(2966,'41263_2421406273_0218-00077')],
  anne50_205:['National Archives · Shrewsbury, 1950, lines 14–17','https://nara-1950-census.s3.us-east-2.amazonaws.com/1950census/43290879-Massachusetts/43290879-Massachusetts-184075/43290879-Massachusetts-184075-0011.jpg'],
  anneObit205:['Evening Gazette · September 17, 1982, p. 20',news(1362480174)+'?terms=%22Anne%22%20%22O%27Leary%22%20%22Burke%22'],
  anneDeath205:['Massachusetts death index · Yarmouth, 1982',record(7457,701288)],
  geneBirth205:['Manhattan birth index · January 1936, p. 155',image(61457,'47769_b353821-00155')],
  gene40_205:['National Archives · Manhattan, 1940, district 31-1416, sheet 6A','https://nara-1940-census.s3.us-east-2.amazonaws.com/population-schedules/ny/new-york-county/ed/31-1416/m-t0627-02657-00704.jpg'],
  gene50_205:['National Archives · Manhattan, 1950, district 31-1466, sheet 9','https://nara-1950-census.s3.us-east-2.amazonaws.com/1950census/43290879-New_York/43290879-New_York-166404/43290879-New_York-166404-0010.jpg'],
  geneGuard205:['New York National Guard · Eugene Thomas Kennedy’s service card',image(60808,'41764_319872-02799')],
  geneMarriage205:['Queens marriage license index · Eugene Kennedy and Maureen Hennessey',record(61406,5282778)],
  geneNotice205:['Standard-Speaker · Francis M. Hennessey, June 5, 1980, p. 2',news(503340422)+'?terms=%22Francis%20M%20Hennessey%22'],
  geneHome205:['U.S. Public Records Index · Eugene T. Kennedy',record(1732,243087316)],
  maureenHome205:['U.S. Public Records Index · Maureen A. Kennedy',record(1732,243087315)],
  geneDeath205:['Social Security Death Index · Eugene Kennedy',record(3693,81357661)],
  maureenDeath205:['Social Security Death Index · Maureen A. Kennedy',record(3693,74797633)]
 })
 function names(i,forms){
  otherNames20[i]=[...new Set([...(otherNames20[i]||[]),...forms])]
  people[i].alias=otherNames20[i].join(' ')
 }
 function relative(id,name,kin,female,branch,source,extra={},aliases=[]){
  const i=people.length
  people.push({i,id,first:name.split(' ')[0],name,kin,female,branch,source,extended:true,parents:[],children:[],b:'',d:'',bp:'',dp:'',living:true,...extra})
  library[i]=library[source]
  names(i,aliases)
  return i
 }
 function family(a,b,children){
  for(const [i,partner] of [[a,b],[b,a]])Object.assign(people[i],{partner,pairRole:'Spouse',children:[...children]})
  for(const i of children)people[i].parents=[a,b]
 }
 Object.assign(people[anne],{name:'Anne Virginia Burke',first:'Anne',b:'25 Sep 1923',bp:'Worcester, Massachusetts',d:'16 Sep 1982',dp:'Yarmouth, Massachusetts',living:false,source:'anneSocial205'})
 library[anne]=library.anneSocial205
 names(anne,['Ann V. Burke','Anne V. Burke','Anne Burke','Anne Virginia Burke O’Leary','Anne Burke O’Leary','Anne O’Leary','Ann B. O’Leary','Anne Oleary',"Anne O'Leary"])
 const ed=relative('oleary-edward-jr','Edward J. O’Leary Jr.','Anne’s husband',false,'Burke','anneWedding205',{},['Edward J Oleary Jr',"Edward J. O'Leary Jr."])
 const children=[
  relative('oleary-susan','Susan O’Leary','Anne and Edward’s daughter',true,'Burke','anneObit205',{},['Susan Johnson','Susan O’Leary Johnson']),
  relative('oleary-edward-iii','Edward J. O’Leary III','Anne and Edward’s son',false,'Burke','anneObit205'),
  relative('oleary-william','William B. O’Leary','Anne and Edward’s son',false,'Burke','anneObit205'),
  relative('oleary-lee-anne','Lee Anne O’Leary','Anne and Edward’s daughter',true,'Burke','anneObit205',{first:'Lee Anne'})
 ]
 family(ed,anne,children)
 add(anne,'25 Sep 1923','Anne Virginia Burke of Worcester','The birth index records Anne Burke in Worcester in 1923. Her Social Security file gives September 25 and names William H. Burke and Clara Moore as her parents. She appears as Anne at six in 1930 and Ann at sixteen in 1940.','anneBirth205','anneSocial205','anne30_205','burke40')
 add([anne,544],'Feb 1939','Mary and Ann finish first and second','The Burke sisters took the first two places in the girls’ half-mile at Worcester’s winter carnival. Mary finished first, followed by Ann and Frances Palmer.','anne39_205')
 add([anne,544],'Feb 1940','Back on the ice at Boston Garden','Anne injured her knee in a January race and needed help off the ice. In February she won her heat at Boston Garden and finished fourth in the half-mile final. Mary won the New England title.','anneBoston205','anneIce205')
 add([anne,544],'12 Jan 1941','A coin toss at the city championships','Ann Burke tied Shirley Donovan for second in the senior women’s standings. Ann called heads and won the toss. The Worcester Sunday Telegram pictured Ann on the left beside Ann LaVigne. The caption identifies Mary, the winner, as her sister.','annePhoto205','anneRace205')
 add([anne,ed],'20 Jun 1941','Two names on the dance list','The Evening Gazette paired Ann Burke with Edward O’Leary on a list of reservations for the Pi Epsilon dance at Worcester Country Club. Their names and the city suggest this was the couple who married three years later.','anneDance205')
 add([anne,ed,532],'19 Dec 1943','Anne and Robert at Chance Vought','When William and Clara announced Anne’s engagement to Ensign Edward J. O’Leary Jr., she worked in the engineering department at Chance Vought in Stratford, Connecticut. Her wedding notice describes her job as a secretary. Earlier that year United Aircraft News pictured her brother Robert with the company’s Corsair test pilots.','anneEng205','anneWedding205','burkeCorsair203')
 add([anne,ed],'12 Aug 1944','A wedding in Worcester','William Burke gave Anne away at the Church of the Blessed Sacrament. Her sister was matron of honor. After a reception at the Hotel Bancroft, Anne and Edward planned to make their home in Stratford. Both entries in the Massachusetts marriage index point to Worcester volume 87, page 341.','anneWedding205','anneBride205','anneGroom205')
 add([anne,ed,...children.slice(0,2)],'1950','The O’Learys in Shrewsbury','The census lists Edward and Ann with their daughter Susan and son Edward. The enumerator wrote Ann B. on line 15.','anne50_205')
 add([anne,ed,...children],'1952','From Shrewsbury to South Yarmouth','Anne’s obituary dates the move to South Yarmouth to 1952. It names Edward and their four children, Susan Johnson, Edward III, William and Lee Anne. Anne belonged to the Bass River Yacht Club and worked for six years at Emily Lawrence Ltd., a clothing shop in Dennis.','anneObit205')
 add(anne,'16 Sep 1982','Remembered as a speed skater','The Evening Gazette remembered Anne as a New England skating champion. The year and event of her own title remain uncertain. The obituary gives her age as 56 and names Classical High School. The birth index and early censuses support age 58, and both her engagement and wedding notices name the High School of Commerce.','anneDeath205','anneObit205','anneBirth205','anneEng205','anneWedding205')
 Object.assign(people[eugene],{name:'Eugene Thomas Kennedy',living:false,b:'11 Jan 1936',bp:'Manhattan, New York',d:'16 Jan 2008',source:'geneMarriage205'})
 library[eugene]=library.geneMarriage205
 names(eugene,['Eugene T. Kennedy','Gene Kennedy'])
 const father=relative('kennedy-thomas','Thomas Kennedy','Eugene’s father',false,'Hennessy','gene50_205',{living:false})
 const mother=relative('kennedy-celestine','Celestine Kennedy','Eugene’s mother',true,'Hennessy','gene50_205',{living:false})
 const sister=relative('kennedy-catherine','Catherine Kennedy','Eugene’s sister',true,'Hennessy','gene50_205',{},['Katherine Kennedy'])
 family(father,mother,[sister,eugene])
 add(eugene,'11 Jan 1936','A Manhattan birth','The Manhattan birth index gives January 11, 1936 for Eugene Kennedy. The same date appears in the public records index that places Eugene T. Kennedy with Maureen A. Kennedy, and in his death record.','geneBirth205','geneHome205','maureenHome205','geneDeath205')
 add([eugene,father,mother,sister],'1940','The Kennedys on East 95th Street','Eugene was four in the Manhattan household of Thomas and Celestine Kennedy. The census spells his older sister’s name Katherine. Ten years later the family appears on the same street, with the spelling Catherine.','gene40_205','gene50_205')
 add([eugene,father,mother,sister],'1950','A schoolboy in Manhattan','Thomas and Celestine lived with Catherine, 17, and Eugene, 14. The census taker selected Eugene for extra questions. The answers at the bottom of the page place him in eighth grade and show he was still attending school.','gene50_205')
 add(eugene,'16 Jul 1952','A New York National Guard card','A card for Private Eugene Thomas Kennedy lists Company B, 101st Armored Cavalry, from July 16, 1952 to April 22, 1953. The address matches the Kennedy family’s 1950 census entry. The card gives January 11, 1935, one year earlier than the birth index. The matching address and birthday make this a likely identification.','geneGuard205','gene50_205','geneBirth205')
 add([eugene,491],'5 Jun 1980','Maureen and Eugene in New York City','The Standard-Speaker obituary for Francis M. Hennessey of Lansford, Pennsylvania, names his daughter Maureen as Mrs. Eugene Kennedy of New York City. It also names a son, James R. The couple’s separate public records place Eugene T. and Maureen A. Kennedy in the same Manhattan apartment.','geneNotice205','geneHome205','maureenHome205','geneMarriage205')
 add(eugene,'16 Jan 2008','A Brooklyn connection','Eugene died five days after his 72nd birthday. His last recorded residence was in Brooklyn, in the same postal district listed for Maureen when she died in 2005.','geneDeath205','maureenDeath205')
 return {anne,ed,children,eugene,father,mother,sister}
})()

const reedFamily207=(()=>{
 const paul=351,deb=528
 const chelm=(year,page)=>'https://chelmhist.org/YearbookFiles/'+year+'_Chelmsford_High_Yearbook.pdf#page='+page
 const town=(year,page)=>'https://chelmhist.org/DirectoryFiles/'+year+'_List_of_Residents.pdf#page='+page
 const nu=(id,page)=>'https://archives.norwich.edu/digital/api/collection/p16663coll2/id/'+id+'/download#page='+page
 const whoop=page=>'https://archives.norwich.edu/digital/api/collection/p16663coll6/id/7546/download#page='+page
 const news=id=>'https://www.newspapers.com/image/'+id+'/'
 Object.assign(library,{
  debHome207:['Chelmsford · 1981 list of residents, p. 94',town(1981,95)],
  debStudy207:['Chelmsford · 1982 list of residents, p. 76',town(1982,77)],
  debTaylor207:['Lowell Sun · Gregory A. Taylor, November 2023','https://www.legacy.com/us/obituaries/lowellsun/name/gregory-taylor-obituary?id=53668944'],
  debJoyce207:['Chelmsford High · The Lion, 1979, p. 82',chelm(1979,82)],
  debNote207:['Chelmsford High · The Lion, 1979, p. 115',chelm(1979,117)],
  debClass207:['Chelmsford High · The Lion, 1979, W 126',chelm(1979,131)],
  debReps207:['Chelmsford High · The Lion, 1979, p. 135',chelm(1979,137)],
  debSenior207:['Chelmsford High · The Lion, 1981, p. 68',chelm(1981,69)],
  debIndex207:['Ancestry · Deborah S. Lockhart, 1981','https://www.ancestry.com/search/collections/1265/records/621756427'],
  debAdvisory207:['Chelmsford High · The Lion, 1981, p. 25',chelm(1981,26)],
  debWill207:['Chelmsford High · The Lion, 1981, p. 107',chelm(1981,108)],
  debActivities207:['Chelmsford High · The Lion, 1981, p. 238',chelm(1981,239)],
  paulRoster207:['Lincoln-Sudbury · The Dyad, 1977, p. 17',dyad188(1977,20)],
  paulSenior207:['Lincoln-Sudbury · The Dyad, 1978, p. 91',dyad188(1978,94)],
  paulKey207:['The Dyad · Portrait key, p. 90',dyad188(1978,93)],
  paulIndex207:['The Dyad · Senior index, p. 139',dyad188(1978,142)],
  paulHockey207:['The Dyad · Hockey, p. 206',dyad188(1978,209)],
  paulTeam207:['The Dyad · Varsity boys’ lacrosse, p. 274',dyad188(1978,279)],
  paulPlay207:['The Dyad · Lacrosse photographs, p. 275',dyad188(1978,280)],
  paulQuarter207:['Boston Globe · May 30, 1978, p. 34',news(437023691)],
  paulFinal207:['Boston Sunday Globe · June 4, 1978, p. 87',news(436994143)],
  paulSeconds207:['Springfield Sunday Republican · June 4, 1978, sports section',news(1073231268)],
  paulMIAA207:['MIAA · Boys’ lacrosse championship history','https://www.miaa.net/boys-lacrosse-history'],
  paulRoad207:['Norwich Guidon · April 9, 1979, p. 8',nu(25912,8)],
  paulArgus207:['The Times Argus · April 21, 1979, p. 11',news(659191006)],
  paulOpen207:['Norwich Guidon · May 3, 1979, p. 6',nu(25901,6)],
  paulBates207:['Burlington Free Press · May 4, 1980, p. 26',news(199384186)],
  paulAttack207:['Norwich Guidon · May 10, 1980, p. 8',nu(25801,8)],
  paulSeason207:['Norwich · War Whoop, 1981, scan 266',whoop(266)],
  paulCollege207:['Norwich · War Whoop, 1981, scan 267',whoop(267)],
  paulFive207:['Burlington Free Press · May 3, 1981, p. 30',news(200689830)],
  paulLyndon207:['The Times Argus · May 5, 1981, p. 11',news(659155273)],
  paulCaptain207:['The Times Argus · April 18, 1982, p. 12',news(658263417)],
  paulBreak207:['Burlington Free Press · April 23, 1982, p. 24',news(200699576)],
  paulCast207:['Burlington Free Press · May 2, 1982, p. 26',news(200690663)]
 })
 function aliases(i,forms){
  otherNames20[i]=[...new Set([...(otherNames20[i]||[]),...forms])]
  people[i].alias=otherNames20[i].join(' ')
 }
 Object.assign(people[deb],{name:'Deborah S. Lockhart Reed',first:'Deborah',source:'debTaylor207'})
 aliases(deb,['Debbie Reed','Deborah Reed','Deborah S. Reed','Deborah Lockhart','Deborah S. Lockhart','Debbie Lockhart','Debbi Lockhart'])
 library[deb]=library.debTaylor207
 function relative(slug,name,kin,female,forms=[]){
  const i=people.length,source='debHome207'
  people.push({i,id:'reed-lockhart-'+slug,name,kin,first:name.split(' ')[0],female,branch:'Ryan',extended:true,parents:[],children:[],living:slug!=='robert',b:'',bp:'',d:'',dp:'',source})
  library[i]=library[source]
  aliases(i,forms)
  return i
 }
 const father=relative('robert','Robert E. Lockhart','Debbie’s father',false,['Robert Lockhart'])
 const mother=relative('virginia','Virginia Lockhart','Debbie’s mother',true)
 const lynn=relative('lynn','Lynn M. Lockhart','Debbie’s sister',true,['Lynn Lockhart','Lynn M. Taylor','Lynn Taylor'])
 const peter=relative('peter','Peter J. Lockhart','Debbie’s brother',false,['Peter Lockhart'])
 const joyce=relative('joyce','Joyce A. Lockhart','Debbie’s sister',true,['Joyce Lockhart','Joyce O’Connor',"Joyce O'Connor"])
 const siblings=[lynn,peter,joyce,deb]
 for(const [i,partner] of [[father,mother],[mother,father]])Object.assign(people[i],{partner,pairRole:'Spouse',children:[...siblings]})
 for(const i of siblings)people[i].parents=[father,mother]
 add(joyce,'1979','Joyce at Chelmsford High','The senior page places Joyce Lockhart beside Philip LoPilato. Two years later her sister Debbie appeared in the same school’s yearbook.','debJoyce207','debSenior207','debHome207')
 add([deb,joyce],'1979','Joyce’s parting gift to Mrs. Perry','In her senior class will, Joyce Lockhart left Mrs. Perry “Debbie for a whole two years of headaches.” She ended her note by thanking the teacher. Debbie graduated two years later.','debNote207','debSenior207')
 add(deb,'1979','Representing the Class of 1981','Debbie appears in the sophomore representatives’ photograph and the W 126 homeroom group. Her senior activities entry spells her name Debbi and lists her second year as a class representative.','debReps207','debClass207','debActivities207')
 add(deb,'1981','Deborah, Debbie and Debbi','Chelmsford High printed Deborah S. Lockhart beneath her senior portrait. She used Debbie in the senior class will. The portrait page and the town’s register place her in the same Lockhart household.','debSenior207','debWill207','debIndex207','debHome207')
 add(deb,'1981','On the principal’s advisory group','The yearbook names D. Lockhart in the front row of the Principal’s Advisory photograph, seated beside Mr. Simonian.','debAdvisory207','debSenior207')
 add([father,mother,...siblings],'1981','The Lockharts in Chelmsford','The town recorded Robert E. and Virginia Lockhart with Lynn M., Peter J., Joyce A. and Deborah S. at one home. The following year it listed Deborah as a student.','debHome207','debStudy207')
 add([father,mother,...siblings,paul],'2023','From Chelmsford to Cape Cod','Gregory Taylor’s obituary identifies his wife as Lynn M. Lockhart Taylor and names Robert and Virginia as his parents-in-law. It also names Peter Lockhart, Joyce O’Connor and Deborah Reed, whose husband was Paul. The names match the Chelmsford household.','debTaylor207','debHome207')
 add([paul,deb],'2024','Paul and Debbie in Osterville','Theresa Reed-Hinckley’s obituary recalls how she and Crawford raised Tim, Dave and Paul in Sudbury. It names Paul and Debbie Reed of Osterville, the same couple listed as Paul and Deborah in the Taylor family notice.','debTaylor207','reed12')
 add(paul,'1978','Paul’s senior portrait','The senior index points to page 91. The facing page places Paul Reed second in the row of six portraits, between Susan Pike and Stephan Moylan. The 1977 roster lists Paul and Scott Reed separately.','paulSenior207','paulKey207','paulIndex207','paulRoster207')
 add(paul,'1978','Hockey at Lincoln-Sudbury','Paul played on the school hockey team, as his older brothers Tim and Dave had before him. Their father Crawford helped start the Sudbury Youth Hockey League and coached for fifteen years.','paulHockey207','timBrothers188','timFather188','reed12')
 add(paul,'May 1978','Two goals in the quarterfinal','Paul scored twice in Lincoln-Sudbury’s 16–4 win. The Globe identifies the opponent as Weymouth North, while the yearbook prints Weymouth South.','paulQuarter207','paulTeam207')
 add(paul,'3 Jun 1978','A state championship with 36 seconds left','At Tufts, Paul assisted Steve Glover in the third quarter. Longmeadow later drew level at 12. Glover put Lincoln-Sudbury ahead, then Paul scored off a pass from Tim Hammer with 36 seconds remaining. The final score was 14–12.','paulFinal207','paulSeconds207','paulMIAA207')
 add(paul,'1978','The team behind the title','The yearbook names Paul in the front row, next to the trainer. Goalie Justin Orabona and Ron Hamm also appear in the caption. The three played together again at Norwich University.','paulTeam207','paulPlay207','paulCaptain207')
 add(paul,'Mar 1979','Two five-goal games in Virginia','On Norwich’s spring trip, Paul scored five goals in a 9–9 tie with Roanoke. The next day he scored five more in a 14–3 win over William & Mary’s junior varsity.','paulRoad207')
 add(paul,'20 Apr 1979','Fifteen seconds into the opener','Paul broke away to score the first goal against St. Michael’s. The student paper timed it at 15 seconds. He scored again before halftime as Norwich went on to win 18–6.','paulOpen207','paulArgus207')
 add(paul,'1980','On the attack for Norwich','The Norwich Guidon credited sophomore attacker Paul Reed with six goals against Massachusetts Maritime. He led Norwich with four goals and an assist in the season finale against Bates.','paulAttack207','paulBates207')
 add(paul,'1981','Nine wins for the Cadets','Norwich’s yearbook lists Paul and his former high school teammate Justin Orabona on the roster. Paul scored five goals against Castleton, then added four goals and three assists against Lyndon State. Norwich finished 9–3.','paulCollege207','paulSeason207','paulFive207','paulLyndon207')
 add(paul,'17 Apr 1982','Ten points as captain','Norwich captain Paul Reed scored six goals and assisted on four in a 20–3 victory over Lyndon State. The Times Argus identifies him and three teammates as Sudbury players, including goalie Justin Orabona.','paulCaptain207','paulTeam207')
 add(paul,'Apr 1982','Breaking a tie against New Hampshire College','Paul broke a 3–3 tie early in the third quarter and scored twice in a 10–3 win. Against Castleton State, he contributed four goals and two assists in a 13–10 victory.','paulBreak207','paulCast207')
 add(paul,'17 Jul 1988','From Sudbury to Laurel Springs','Crawford Reed’s obituary places his son Paul C. in Laurel Springs, New Jersey. The family’s Sudbury history, the brothers’ school and the Norwich hometown report strongly support identifying him as the player in these records.','timFather188','reed12','paulCaptain207')
 return {paul,deb,joyce,father,mother,siblings}
})()

// The Queens family is a distinct household. Append its members to preserve profile URLs.
const queens210=(()=>{
 const adele=489,james=490,maureen=491,gordon=dorothy68.g
 const rec=(db,id)=>'https://www.ancestry.com/search/collections/'+db+'/records/'+id
 Object.assign(library,{
  marBirth210:['NYC Municipal Archives · Brooklyn birth certificate 26399','https://a860-historicalvitalrecords.nyc.gov/view/1581613'],
  mar05_210:['1905 state census · Dela Moroney, Brooklyn',rec(7364,3735114)],
  mar15_210:['1915 state census · Adele E. Maroney, Queens',rec(2703,8998887)],
  mar20_210:['1920 census · Adele E. Marony, Gates Avenue',rec(6061,48620656)],
  mar25_210:['1925 state census · Queens, page 28, line 38',rec(2704,21120273)],
  mar30_210:['1930 census · Adele Hennessey, households 273 and 274',rec(6224,44510577)],
  mar42_210:['National Archives · Francis Martin Hennessey’s registration card',rec(2238,195367250)],
  marWife210:['WWII draft registration index · Mrs. Adele Hennessey',rec(2238,225367250)],
  marCity210:['NYC Municipal Archives · Death index, 1946 Manhattan coverage','https://data.cityofnewyork.us/resource/797j-9xvg.json?%24select=month%2C+count%28%2A%29+as+entries&%24where=year%3D%271946%27+and+county%3D%27manhattan%27&%24group=month'],
  gMan210:['Queens license 5841 · Francis Gordon',rec(61406,5222128)],
  gBride210:['Queens license 5841 · Maureen Hennessey',rec(61406,905222128)]
 })
 function person(id,name,source,female,alias,b='',bp='',d=''){
  const i=people.length
  people.push({i,id,name,first:name.split(' ')[0],source,female,alias:alias.join(' '),b,bp,d,dp:'',living:false,extended:true,branch:'Hennessy',kin:'Queens, New York',parents:[],children:[],pairRole:'Spouse'})
  library[i]=library[source];otherNames20[i]=alias
  return i
 }
 const martin=person('francis-martin-hennessey','Francis Martin Hennessey','mar42_210',false,['Francis M. Hennessey','Francis Martin Hennessy'],'20 May 1904','Winthrop, Massachusetts','1980')
 const matthew=person('matthew-francis-maroney','Matthew Francis Maroney','marBirth210',false,['Matthew F. Maroney','Matthew Marony','Matthew Moroney'],'','New Jersey')
 const della=person('della-maria-fallon','Della Maria Fallon','marBirth210',true,['Della Maroney','Della Maria Maroney','Adele Marrony'],'','Ireland')
 Object.assign(people[matthew],{partner:della,children:[adele]})
 Object.assign(people[della],{partner:matthew,children:[adele]})
 Object.assign(people[adele],{parents:[matthew,della],partner:martin,pairRole:'Spouse',source:'marBirth210',kin:'Queens, New York'})
 Object.assign(people[martin],{partner:adele,children:[james,maureen]})
 for(const i of [james,maureen])people[i].parents=[martin,adele]
 for(const e of entries){
  if(e.ids.includes(adele)&&['fxQueens','queens30'].includes(e.refs[0]))e.ids.push(martin)
  if(e.refs[0]==='geneNotice205')e.ids.push(martin,james)
  if(e.refs[0]==='gBride68')e.refs.push('gMan210','gBride210')
 }
 add([adele,matthew,della],'17 Nov 1904','Della Elizabeth on Linden Street','A Brooklyn doctor recorded Della Elizabeth Maroney as the daughter of Matthew Francis Maroney, a gas fitter, and Della Maria Fallon of Ireland. The original reads November 17, 1904. The baby was already in the household by June 1905, before the November 1905 birth date in the family tree.','marBirth210','mar05_210',adele)
 add([adele,matthew,della],'1920','From Della to Adele','Adele E. appears with Matthew and Della in Queens in 1915 and again on Gates Avenue in 1920. Her father was born in New Jersey and her mother in Ireland. The initial R. in her daughter Maureen’s later Social Security record remains unexplained.','mar20_210','mar15_210','ss66')
 add([adele,matthew,della],'1925','A bookkeeper at twenty','On line 38 of the state census, Adele appears between her brothers John and Matthew. The household at 1911 Ralph Street also included Florence, Eleanor, Thomas and two Donnelly cousins.','mar25_210')
 add([adele,matthew,della,martin,james],'1930','Two families under one roof','The enumerator listed Matthew and Della Maroney as household 273. Directly below, at the same number, Francis and Adele Hennessey lived with their son James and a lodger. The shared address and the birthplaces of Adele’s parents link the two families.','mar30_210','mar25_210','mar20_210')
 add([martin,adele,james,maureen],'16 Feb 1942','Francis names his wife on his draft card','Francis Martin Hennessey of Ridgewood gave Winthrop, Massachusetts, as his birthplace and Gulf Oil as his employer. He named Mrs. Adele Hennessey as his wife. Maureen’s Social Security record and her father’s obituary connect this couple to Maureen and James. The card records registration only.','mar42_210','marWife210','fxQueens','ss66','geneNotice205')
 add(adele,'1946','An unconfirmed death date','The family tree gives April 16, 1946, in Manhattan. Thousands of entries in the city’s Manhattan death index for that year lack a month. A certificate or funeral notice is still needed to confirm the date.',adele,'marCity210')
 add(gordon,'Oct 1959','Maureen uses the Gordon surname','Maureen’s Social Security record lists her as Maureen Ade Gordon in October 1959, after the Queens license issued the previous summer.','ss66','gBride210','gMan210')
 add([gordon,maureen],'Sep 1960','Francis Gordon in Maureen’s record','The name Francis Gordon appears in the September 1960 notes on Maureen’s Social Security entry. The index gives no explanation. In December, a second Queens license paired Maureen with Eugene T. Kennedy. These records leave the outcome of the first license open.','ss66','gBride68','gGroom68','bride66','groom66')
 return {martin,adele,james,maureen,matthew,della,gordon}
})()

// The Bronx police commander and his father shared the same name.
;(()=>{
 const rec=(db,id)=>'https://www.ancestry.com/search/collections/'+db+'/records/'+id
 const paper=id=>'https://www.newspapers.com/image/'+id+'/'
 Object.assign(library,{
  jjPortrait211:['New-York Historical Society · PR 052, Series I.B, Hennessy, John Joseph','https://findingaids.library.nyu.edu/nyhs/pr052_portrait_collection/all/#aspace_12a93590966b1966265fe8c70deeb0d4'],
  jjBirth211:['Jersey City · New Jersey births and christenings, 1878',rec(2539,1221616)],
  jjHeirs211:['New York County Surrogate’s Court · March 17, 1887, p. 164',rec(8800,5916119)],
  jjWill211:['John Hennessy’s will · New York County, pp. 166–167','https://www.ancestry.com/imageviewer/collections/8800/images/005528901_00240'],
  jjCensus211:['1910 census · Washington Avenue, lines 88–98',rec(7884,18452768)],
  jjFirst211:['National Archives · World War I registration, John Joseph Hennessy',rec(6482,71759560)],
  jjHome211:['1920 census · Bronx, sheet 8B',rec(6061,31946672)],
  jjHarlem211:['The New York Age · Nov. 22, 1930, front page',paper(40872396)],
  jjCommand211:['Brooklyn Daily Eagle · Dec. 27, 1933, p. 2',paper(693823701)],
  jjSchenley211:['Brooklyn Times Union · Dec. 27, 1933, p. 7',paper(577517843)],
  jjSecond211:['National Archives · World War II registration, John J. Hennessy',rec(1002,3736134)],
  jjDefense211:['The Amherst Bee · June 25, 1942, p. 9',paper(1136675304)],
  jjTimes211:['The Daily Times, Mamaroneck · June 25, 1942, p. 9',paper(725687142)],
  jjSafety211:['Brooklyn Eagle · June 27, 1942, p. 2',paper(686202366)],
  jjObit211:['New York Daily News · June 8, 1951, John J. Hennessy',paper(450374703)],
  jjDeath211:['New York City death index · John J. Hennesey, Manhattan',rec(61461,1545798)],
  jjSS211:['Social Security applications and claims index · John Hennessy',rec(60901,1267305)]
 })
 add([2,3,4],'Jul 1878','Two records for a July birthday','A Jersey City christening index names John Hennessy and Catherine Murphy as the parents of a boy born July 5, 1878 and baptized July 14. John’s marriage return also gives New Jersey as his birthplace. Both draft cards give July 5, 1879, and the later one says New York City. The year and place remain open.','jjBirth211','fxMarriage','jjFirst211','jjSecond211','jjSS211')
 add([3,4],'15 Jul 1886','An annual allowance for Margaret','In his will, the elder John Hennessy provided $250 a year for his mother, Margaret. He chose his wife, Catharine M. Hennessy, to serve as executrix.','jjWill211')
 add([3,4,2,529],'17 Mar 1887','Five children in the probate register','The New York County Surrogate’s Court recorded the elder John’s death on March 14, three days before the court proceeding. The register names his widow Catharine, his mother Margaret and five children. John J., Johanna, Margaret, Frank and Marion were all living by March 1887.','jjHeirs211','jjWill211')
 add(2,'1902','Joining the New York police','John’s obituary dates the start of his police career to 1902. He spent the next 31 years on the force.','jjObit211','jjSchenley211')
 add([2,4,5,1,488,6],'1910','Two households on Washington Avenue','The census lists Catherine Hennessy and four grown children just above her son John’s family. John was a city patrolman. He lived with Norah, their sons John and Francis and Norah’s father, John McCarthy. The index transcribes Norah’s name as Mira.','jjCensus211')
 add([2,5],'1918','John signs his first draft card','John gave 2005 Washington Avenue as his home, named his wife and recorded his work for the city police. On the reverse the registrar described his blue eyes and blond hair.','jjFirst211')
 add([2,4,5,1,488,529],'1920','A sergeant and his younger brother','Catherine headed a household of three generations at 2005 Washington Avenue. Her son John J. had become a police sergeant. The two men named Francis Xavier were his younger brother, a lawyer, and his school-age son.','jjHome211','fxLawyer')
 add(2,'22 Nov 1930','Behind the counter at P.S. 136','Police distributed a week’s groceries to 800 Harlem families affected by unemployment. The New York Age printed a photograph on its front page and named John third from the left behind the counter, between welfare commissioner Frank J. Taylor and police commissioner Edward P. Mulrooney.','jjHarlem211')
 add(2,'27 Dec 1933','His last night in command of the Bronx','At midnight, Deputy Chief Inspector Hennessy handed over command of the borough’s uniformed police. John also oversaw the commissioner’s reports to the mayor and revised the department’s rules and procedures. The next morning he was due at Schenley Distillers as an executive assistant.','jjCommand211','jjSchenley211')
 add([2,1],'1942','John names his son on his second draft card','John listed Schenley Distillers as his employer and his son John F. as the person who would know his address. Like the 1918 card, this records civilian registration. It does not establish military service.','jjSecond211')
 add(2,'25 Jun 1942','On the roof of the Empire State Building','John volunteered to direct air-raid precautions in the skyscraper that housed Schenley’s offices. Each floor needed wardens, first aid and fire crews, and shelter away from windows. The Amherst Bee pictured him directing a bomb-extinguishing demonstration for officials including former governor Alfred E. Smith. The article identifies him by his police career and his civilian defense work for Schenley.','jjDefense211','jjTimes211','jjSafety211')
 add([2,5,1,488],'7 Jun 1951','The obituary names Nora and both sons','John died at St. Vincent’s Hospital in Manhattan. The next day’s Daily News named his wife, Nora McCarthy, and his sons John and Francis. The city death index, under Hennesey, and the Social Security index both give June 7.','jjObit211','jjDeath211','jjSS211')
 add([2,3],'?','A portrait filed under John Joseph Hennessy','The New-York Historical Society lists a portrait under “Hennessy, John Joseph” in the medium-format drawer of its Portrait Collection. The family thinks it may show the Bronx police commander. His father shared the name. The catalog gives no image, date or occupation, so the sitter remains unidentified. A studio stamp, inscription or police insignia on the original could help settle the question.','jjPortrait211')
 Object.assign(entries.at(-1),{showInStory:true,expanded:true})
})()

const factsFor=i=>entries.filter(e=>e.ids.includes(i))
const typeClass=e=>e.type==='Check needed'?'check':e.type==='Family tree'?'treeInfo':'external'
const published=entries.filter(e=>e.type==='Published source')
const historic=entries.filter(e=>e.type!=='Check needed')
const issues=entries.filter(e=>e.type==='Check needed')
// Append, never reorder, so saved question IDs and source notes remain stable.
for(const e of issues)questions.push([e.ids[0],e.title,e.body])
const nyCensus=y=>'New York State Census, '+y
const nj='New Jersey, Births and Christenings Index, 1660–1931'
const probate='New York, Wills and Probate Records, 1659–1999'
const nyMar='New York, New York, Marriage Certificate Index, 1866–1937'
const ireland='Ireland, Catholic Parish Registers, 1655–1915'
Object.assign(collections,{
 2:[nyMar,nyCensus(1905),census(1910),nj],
 3:[nj,probate,'New York, New York, Index to Death Certificates, 1862–1948'],
 4:[census(1910),census(1920),nj],
 5:[census(1880),census(1900),nyMar,nyCensus(1905)],
 6:[census(1880),'1871 England Census','1881 England Census'],
 7:[census(1880)],
 9:[nyCensus(1875),census(1880),census(1900),census(1910)],
 10:[nyCensus(1875),census(1880),census(1900),census(1910)],
 11:[nyCensus(1875),census(1880)],
 12:[census(1870),nyCensus(1875),census(1880),census(1900)],
 13:[census(1870),nyCensus(1875),census(1880),census(1900)],
 14:[census(1860),census(1870),nyCensus(1875),census(1880)],
 17:[census(1880),census(1900),probate],
 18:[ireland,'England, Select Deaths and Burials, 1538–1991'],
 19:[ireland,'England & Wales, Civil Registration Death Index, 1837–1915'],
 20:[census(1880),census(1900),census(1910)],
 24:[census(1870),census(1880),census(1900)],
 25:[census(1860),census(1870)],
 26:[census(1860),census(1870),'New York, Death Newspaper Extracts, 1801–1890'],
 27:[census(1880),census(1900),census(1910)],
 28:[census(1870),census(1880),census(1900)],
 29:[census(1870),'New York, Death Newspaper Extracts, 1801–1890','New York, Marriage Newspaper Extracts, 1801–1880']
})
