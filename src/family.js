// Transcribed from the family tree's profile cards. A dash in the UI never supplies an unknown date.
const NYC='Manhattan, New York, New York, USA', NY='New York, USA', BK='Brooklyn, Kings, New York, USA',
AL='Albany, Albany, New York, USA', WK='Wickapogue, Southampton, Suffolk, New York, USA', IR='Ireland', YU='Yulan, Sullivan, New York, USA';
const people=[
['12418500765','John Francis Hennessy Jr.','18 Jul 1928','Far Rockaway, Queens, New York, USA','09 Jan 1989',NYC,1,8],
['12418501012','John Francis Hennessy','14 Jun 1902',NYC,'24 Apr 1973','Nassau, New Providence, Bahamas',2,5],
['12418500999','John Joseph Hennessy','05 Jul 1878 or 1879','','07 Jun 1951',NYC,3,4],
['12418500997','John Joseph Hennessy','1853','Marion, Hudson, New Jersey, USA','14 Mar 1887',NYC],
['12418500998','Catherine Murphy','1855',WK,'19 Jan 1929',WK],
['12418500991','Norah McCarthy','Abt 1876',NYC,'11 Feb 1952','',6,7],
['12418500989','John A. McCarthy','20 Aug 1846','Cork, Ireland','27 Apr 1917','Bronx, Bronx, New York, USA'],
['12418500990','Mary Foley','Abt. 1848',IR,'14 Oct 1899',NY],
['12418501013',"Dorothy O'Grady",'13 Jun 1902',NYC,'06 Feb 1985','Westhampton Beach, Suffolk, New York, USA',9,12],
['12418501010',"John Joseph O'Grady",'16 Sep 1868','England','1954',NYC,10,11],
['12418501059',"James Henry Harry O'Grady",'21 Nov 1844',IR,'26 Feb 1914','Bronx, New York City, New York, USA'],
['12418501058','Catherine Dowling','1842',IR,'03 Jul 1889',''],
['12418501011','Alice E. Kinnelly','22 May 1869','Highland, Sullivan, New York, USA','17 Apr 1917',NY,13,14],
['12418501062','Michael Joseph Kinnelly','25 Dec 1840','Ballylongford, Kerry, Ireland','29 Nov 1913',YU],
['12418501061','Ellen Neville','May 1839','County Limerick, Ireland','12 Jan 1914',YU],
['12418500912','Barbara McDonnell','18 Apr 1931',NYC,'09 Jan 2011','Norwalk, Fairfield, Connecticut, USA',16,23],
['12418500936','James Francis McDonnell Sr.','08 Nov 1879',NYC,'10 Jul 1958',NYC,17,20],
['13427623468','Peter McDonnell','1830','Tipperary, Ireland','20 Aug 1907','',18,19],
['13425657581','James McDonnell','19 Jan 1788','Drumlish, Longford, Ireland','19 Jan 1855',IR],
['13425658589','Mary Connell','09 Feb 1803','Breanrisk townland, Longford, Ireland','08 Feb 1877','Drumlish, Longford, Ireland'],
['12418500905','Charlotte Anastasia Casey','22 Feb 1857',NYC,'20 Aug 1915','New York, USA',21,22],
['400189245625','Hughbert Casey','Abt. 1825',IR,'',''],
['400189245624','Anne Casey','Apr 1830',IR,'',''],
['12418500935','Anna Loretta Murray','03 Dec 1893',AL,'20 Nov 1975',WK,24,27],
['12418500720','Thomas Edward Murray Sr','21 Oct 1860',AL,'21 Jul 1929',WK,25,26],
['12418500711','John Murray','1830','County Wexford, Ireland','Abt. 1869',AL],
['12418500712','Anastasia McGrath','1834',IR,'02 Jun 1870',BK],
['12418500719','Catherine A Bradley','Jan 1862',BK,'1927',NYC,28,29],
['12418500677','Daniel Bradley','07 Mar 1833','Londonderry, Northern Ireland','04 Nov 1896',BK],
['12418501486','Julia Dwane','Abt. 1833','Stamford, Fairfield, Connecticut, USA','10 Feb 1873',BK]
].map(([id,name,b,bp,d,dp,...parents],i)=>({id,name,i,b,bp,d,dp,parents,branch:i<15?'Hennessy':'McDonnell',url:'https://www.ancestry.com/family-tree/person/tree/31301314/person/'+id}));
// All six children share these parents. Do not overwrite the parents' sibling links.
const siblings=[31,32,30,33,34,35]
const norwalkCT='Norwalk, Fairfield, Connecticut, USA'
const latest=[
 ['12418500676','James Michael Hennessy','James','1958','Jim','Dad'],
 ['12418500764','John Francis Hennessy III','John III','27 Nov 1955','John III','Uncle'],
 ['12418500763','Kathleen McDonnell Hennessy','Kathleen','1957','Kathleen','Aunt'],
 ['12418500762','Kevin Paul Hennessy','Kevin','1959','Kevin','Uncle'],
 ['12418500761','Peter Brian Hennessy','Peter','1960','Peter','Uncle'],
 ['12418500760','David Bradley Hennessy','David','1963','Dave','Uncle']
].map(([id,name,first,b,alias,kin],idx)=>({id,name,first,b,alias,kin,i:idx+30,parents:[0,15],branch:'Hennessy',recent:true,
 female:idx===2,living:idx!==1,bp:idx===0?norwalkCT:'Manhattan, New York, USA',d:idx===1?'21 Feb 2021':'',dp:'',
 url:'https://www.ancestry.com/family-tree/person/tree/31301314/person/'+id}))
people.push(...latest)
for(let p of people.slice(0,30)) p.parents.forEach((j,k)=>Object.assign(people[j],{child:p.i,female:!!k,partner:p.parents[1-k]}))
for(const i of [0,15])Object.assign(people[i],{children:siblings,partner:i===0?15:0})
const census=y=>y+' United States Federal Census', birth='New York, New York, Birth Index, 1910–1965', mar='Michigan, Marriage Records, 1867–1952',early='New York City, Births, 1891–1902';
const collections={
0:[birth,census(1930),census(1940),'New York, New York, Marriage License Indexes, 1907–1995'],
1:[early,'New York, State Census, 1905',census(1910),'Reports of Deaths of American Citizens Abroad, 1835–1974'],
8:[early,'New York, State Census, 1915',census(1920),'Newspapers.com Obituary Index, 1800s–current'],
15:[birth,census(1940),census(1950),'New York State, Passenger and Crew Lists, 1917–1967','Connecticut Death Index, 1949–2012'],
16:[census(1880),census(1910),mar,'New York, State Census, 1925'],
23:[census(1900),census(1910),mar,'U.S., Passport Applications, 1795–1925']
};
const questions=[
[21,'When and where did Hughbert Casey die?','Start with Charlotte’s baptism or marriage record to confirm the parents. Look for Hughbert and Hubert in New York directories, then compare the last known address with death registers.'],
[22,'What was Anne Casey’s maiden name?','Check Charlotte’s baptism and death records for her mother’s birth surname. Compare the original entries before treating Casey as a maiden name.'],
[1,'Can we confirm the death in Nassau?','Compare the report of a US citizen’s death abroad with an obituary. Match the date, spouse and residence to distinguish the three John Hennessys.'],
[17,'Was Peter born in Tipperary?','The tree places his birth in Tipperary and both parents in Longford. Look for a baptism naming James McDonnell and Mary Connell before assigning a parish.'],
[15,'Who sailed with Barbara in 1950?','The two 1940 census links lead to the same household. In 1950, Mary McDonnell, 17, follows Barbara on the Queen Mary passenger list. Was this Margaret Mary? A departure list or family travel photograph could help.'],
[2,'When was John Joseph Hennessy born?','The Jersey City christening index gives July 5, 1878. Both draft cards give July 5, 1879. The original parish entry may help resolve the difference.']
]

// Only the parent on the Hennessy side has a profile in this collection.
const cousins=[
 ['12418501091','Bradley John','2002',norwalkCT,32,false],
 ['12418500757','Brian Philip','1990','Contra Costa, California, USA',33,false],
 ['12418500730','Kerry Marie','1992','',33,true],
 ['12418500728','Brooks McDonnell','1999','Manhattan, New York, USA',34,false],
 ['12418500727','Andrew Burke','1999','Manhattan, New York, USA',34,false],
 ['12418500725','Hannah Kathleen','1990',norwalkCT,35,true],
 ['12418500724','Kelly Colleen','1993',norwalkCT,35,true],
 ['12418500723','Erin Adair','1995',norwalkCT,35,true]
].map(([id,given,b,bp,parent,female],idx)=>{
 const i=people.length+idx,first=given.split(' ')[0]
 ;(people[parent].children??=[]).push(i)
 return {i,id,name:given+' Hennessy',first,alias:first,b,bp,d:'',dp:'',female,parents:[parent],branch:'Hennessy',recent:true,cousin:true,kin:'First cousin',living:true,url:'https://www.ancestry.com/family-tree/person/tree/31301314/person/'+id}
})
people.push(...cousins)

// Profiles from the Ryan and Hennessy family groups. Keep indices stable for local notes.
const additions=[
 ['12418500721','James Ryan Hennessy','1992','Jake','You'],
 ['12418500722','William John Hennessy','1995','Will','Brother'],
 ['12418500758','Janis Louise Ryan','1958','Janis','Mom'],
 ['12418500759','Elaine Landucci','1960','Elaine','Aunt'],
 ['12418500729','Lisa Franklin Burke','1954','Lisa','Aunt'],
 ['12418500726','Jacqueline Brown','1964','Jackie','Aunt'],
 ['12418501117','William John Ryan','19 Apr 1925','Bill','Grandfather','29 Mar 2020','Boston, Massachusetts','Quincy, Massachusetts'],
 ['12418501116','Eleanor Louise McGuire','07 Sep 1930','Eleanor','Grandmother','10 Nov 2023','Quincy, Massachusetts','Milton, Massachusetts'],
 ['12418501128','Cornelius John Ryan','22 Jun 1878','Cornelius','Great-grandfather','26 Mar 1957','Pawtucket, Rhode Island','Boston, Massachusetts'],
 ['12418501127','Mary Catherine Penney','02 Oct 1889','Mary','Great-grandmother','07 Mar 1980','Newfoundland and Labrador, Canada','Woburn, Massachusetts'],
 ['12418501133','Francis J McGuire','04 May 1887','Francis','Great-grandfather','18 Nov 1981','Somerville, Massachusetts','Quincy, Massachusetts'],
 ['12418501132','Ellen Rebecca Clinton','02 May 1893','Ellen','Great-grandmother','17 Oct 1979','Boston, Massachusetts','Quincy, Massachusetts'],
 ['12418501219','William J Ryan','1843','William','2nd great-grandfather'],
 ['12418501220','Bridget Heslin','1846','Bridget','2nd great-grandmother'],
 ['402800027951','Patrick J Penney','1857','Patrick','2nd great-grandfather','1908'],
 ['402800027952','Ellen Moore','1846','Ellen','2nd great-grandmother'],
 ['12418501135','Dionysium Dennis Maguire','1858','Dennis','2nd great-grandfather','1917'],
 ['12418501134','Catherine M Gormley','1862','Catherine','2nd great-grandmother','1947'],
 ['12418501137','Hugh William Clinton','1859','Hugh','2nd great-grandfather','1917'],
 ['12418501136','Catherine T Flemming','1870','Catherine','2nd great-grandmother','1947'],
 ['12418501118','Penney Ellen Ryan','1955','Penney','Aunt'],
 ['12418501120','Peter P. Gacicia III','1954','Peter','Uncle'],
 ['12418501119','Marcia Ann Ryan','1962','Marcia','Aunt'],
 ['12418501124','John Grondin','','John','Co-parent'],
 ['12418501121','Samuel Clinton Gacicia','1989','Sam','First cousin'],
 ['12418501122','Benjamin R Gacicia','1991','Ben','First cousin'],
 ['12418501123','Lily C Gacicia','1992','Lily','First cousin'],
 ['12418501126','Eleanor Grondin','','Ellie','First cousin'],
 ['12418501125','John Grondin','','Jack','First cousin']
]
for(const [id,name,b,alias,kin,d='',bp='',dp=''] of additions){
 const i=people.length,living=i<50||i>=64
 people.push({id,name,i,b,bp,d,dp,alias,first:alias,kin,living,recent:living,parents:[],cousin:i>=68,
 female:[46,47,48,49,51,53,55,57,59,61,63,64,66,70,71].includes(i),
 branch:i===46||i>=50?(i===51||i===54||i===55||i>=60&&i<=63?'McGuire':'Ryan'):'Hennessy',
 url:'https://www.ancestry.com/family-tree/person/tree/31301314/person/'+id})
}
const newGroups=[
 [30,46,44,45],[33,47,37,38],[34,48,39,40],[35,49,41,42,43],
 [50,51,64,46,66],[52,53,50],[54,55,51],[56,57,52],[58,59,53],[60,61,54],[62,63,55],
 [64,65,68,69,70],[66,67,71,72]
]
for(const [a,b,...children] of newGroups){
 for(const id of [a,b])Object.assign(people[id],{partner:id===a?b:a,children,child:children[0]})
 for(const id of children)people[id].parents=[a,b]
}
cousins.push(...people.slice(68))
