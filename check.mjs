import assert from 'node:assert/strict'
import {readFileSync, existsSync, readdirSync} from 'node:fs'
import {fileURLToPath} from 'node:url'
import vm from 'node:vm'

process.chdir(fileURLToPath(new URL('.', import.meta.url)))
const js = readFileSync('docs/family-archive-34.js','utf8')
new vm.Script(js)
const boundary = js.indexOf('// full.js\n')
assert(boundary > 0)
const noEvents = {addEventListener() {}}
const check = `
if (people[30].bp !== 'Norwalk, Fairfield, Connecticut, USA') throw Error('Incorrect birthplace for James')
if (!album.every((a,i) => a.key === i)) throw Error('Invalid photo index')
if (photoPeople(barbara169.group).join() !== '15') throw Error('Welfare Council tag')
if (![barbara169.home, barbara169.student, barbara169.news, barbara169.key].every(a => !photoPeople(a).length)) throw Error('Document incorrectly tagged as portrait')
if (!factsFor(15).flatMap(e => e.refs).filter(k => /169$/.test(k)).every(k => library[k]?.[1]?.startsWith('https://'))) throw Error('Broken citation')
if (people[535].id !== 'worcester-shelley' || !people[535].alias.includes('Michelle Burke Gallagher')) throw Error('Shelley profile or search aliases')
if (people[edmundBurke170].parents.join() !== '532' || !people[532].children.includes(edmundBurke170)) throw Error('Burke parent link')
if (!burkePapers170.every(a=>relatedPhotos(535).includes(a)&&!photoPeople(a).length&&library[a.source][1].startsWith('https://www.newspapers.com/image/'))) throw Error('Burke newspaper records')
if (!relatedPhotos(edmundBurke170).includes(burkePapers170[1])) throw Error('Missing Burke obituary')
if (!burkePapers170.every(a=>a.namedInRecord.includes(535)) || !burkePapers170[1].namedInRecord.includes(edmundBurke170)) throw Error('Burke document tags')
if (photoPeople(burkeYearbook170).join() !== String(edmundBurke170) || !taggedPhotos(edmundBurke170).includes(burkeYearbook170) || relatedPhotos(edmundBurke170).includes(burkeYearbook170)) throw Error('Burke senior page tag')
if (portraits[edmundBurke170]?.key !== burkeYearbook170.key || !portraits[edmundBurke170].windowStyle) throw Error('Missing Burke portrait')
if (people[534].b !== '1953' || people[534].bp !== 'Worcester, Massachusetts' || !library[534][1].includes('26661445159')) throw Error('Robert Jr. identity')
if (portraits[534]?.key!==robert172.officer.key || ![robert172.holyoke,robert172.officer].every(a=>photoPeople(a).join()==='534' && a.faceBox)) throw Error('Robert portraits')
if (![robert172.bank,robert172.wedding,robert172.dogs,robert172.notice,burkePapers170[1]].every(a=>relatedPhotos(534).includes(a)&&!photoPeople(a).length&&a.namedInRecord.includes(534))) throw Error('Robert newspaper references')
if (photoPeople(john173.deke).join()!=='0' || !yearbookPhotos.has(john173.deke) || photoPeople(john173.barbara).join()!=='15') throw Error('MIT and Barbara tags')
if (photoPeople(john173.senior).join()!=='0' || !yearbookPhotos.has(john173.senior) || john173.senior.pdf!==library.georgetown173[1]) throw Error('Georgetown senior page')
if (!Object.values(john173).every(a=>library[a.source][1].startsWith('https://') && (a.yearbookPage || relatedPhotos(0).includes(a) && (a===john173.barbara || !photoPeople(a).length)))) throw Error('John Jr. documents')
if (![534,0,15].every(i=>factsFor(i).every(e=>e.refs.every(k=>library[k]?.[1])))) throw Error('Unresolved source')
if (photoPeople(johnStar174).join()!=='1' || !library[johnStar174.source][1].includes('926008738')) throw Error('John Sr. newspaper portrait')
if (johnWar174.length!==27 || new Set(johnWar174.map(a=>library[a.source][1])).size!==27 ||
 !johnWar174.every(a=>relatedPhotos(1).includes(a)&&!photoPeople(a).length&&a.namedInRecord.join()==='1'&&a.pdf&&library[a.source][1].startsWith('https://catalog.archives.gov/id/')) ||
 !johnWar174.slice(1).every((a,i)=>a.thumb&&a.pdf.endsWith('#page='+(2+Math.floor(i/2)))) ||
 !factsFor(1).every(e=>e.refs.every(k=>library[k]?.[1]))) throw Error('John Sr. Army records')
if (jrService175.scans.length!==5||!jrService175.scans.every((a,i)=>relatedPhotos(0).includes(a)&&!photoPeople(a).length&&library[a.source][1]&&
 (i<3?a.namedInRecord?.includes(0):!a.namedInRecord)&&a.pdf===jrService175.pdf+'#page='+(i<3?3:4))||
 !factsFor(0).some(e=>e.date==='6 Jan 1952'&&e.refs.includes('jrVA175'))) throw Error('John Jr. service file')
if (elaineRoadshow176.length!==3 || !elaineRoadshow176.every(a=>relatedPhotos(47).includes(a) && !photoPeople(a).length &&
 library[a.source][1].startsWith('https://www.newspapers.com/image/') &&
 factsFor(47).some(e=>e.refs.includes(a.source)&&e.refs.includes('roadFamily176'))) ||
 !factsFor(47).some(e=>e.date==='11 Oct 2020'&&e.refs.includes('norma'))) throw Error('Elaine newspaper references')
for (const [date, page] of [['9 Feb 1960','428552521'],['24 Dec 1963','428192743']]) {
 const event=factsFor(50).find(e=>e.date===date)
 const clip=billPolice177.find(a=>a.source===event?.refs[0])
 if (!clip || !relatedPhotos(50).includes(clip) || photoPeople(clip).length ||
     !library[clip.source][1].endsWith('/image/'+page+'/')) throw Error('Bill Ryan clipping '+date)
}
if (people[540]!==patricia179 || patricia179.living || !patricia179.alias.includes('Patricia Gager') ||
 people[patricia179.partner].partner!==patricia179.i || patricia179.children.some(i=>!people[i].parents.includes(patricia179.i)) ||
 portraits[patricia179.i].key!==patPhotos179[0].key || patPhotos179.length!==11 ||
 !patPhotos179.every((a,i)=>library[a.source]?.[1]?.startsWith('https://') && (i<5 ? photoPeople(a).join()==='540' : relatedPhotos(540).includes(a)&&!photoPeople(a).length)) ||
 !factsFor(540).every(e=>e.refs.every(k=>library[k]?.[1]))) throw Error('Patricia Thoreen family, photographs or sources')
if (portraits[385]!==jones87[0] || jonesPhotos180.length!==12 ||
 !jonesPhotos180.every(a=>library[a.source]?.[1]?.startsWith('https://') && factsFor(385).some(e=>e.refs.includes(a.source)) &&
 (a.contextOnly ? relatedPhotos(385).includes(a)&&!photoPeople(a).length : photoPeople(a).join()==='385' && a.faceBox)) ||
 jonesPhotos180.filter(a=>yearbookPhotos.has(a)).length!==8 ||
 !factsFor(385).every(e=>e.refs.every(k=>library[k]?.[1]))) throw Error('Jeralyn Jones records or photo tags')
if (portraits[38]?.source!=='kerry20' || kerryPhotos181.length!==16 ||
 !kerryPhotos181.every((a,i)=>library[a.source]?.[1]?.startsWith('https://') && factsFor(38).some(e=>e.refs.includes(a.source)) &&
 (i===0 ? photoPeople(a).join()==='38' && a.faceBox : relatedPhotos(38).includes(a)&&!photoPeople(a).length)) ||
 !factsFor(38).every(e=>e.refs.every(k=>library[k]?.[1]))) throw Error('Kerry Hennessy records or photo tags')
if (people[389].name!=='Finn Brown' || portraits[389]?.key!==finnPhotos182[0].key || finnPhotos182.length!==7 ||
 !finnPhotos182.every((a,i)=>library[a.source]?.[1]?.startsWith('https://') && factsFor(389).some(e=>e.refs.includes(a.source)) &&
 (i<2 ? photoPeople(a).join()==='389' : relatedPhotos(389).includes(a)&&!photoPeople(a).length)) ||
 !factsFor(389).every(e=>e.refs.every(k=>library[k]?.[1]))) throw Error('Finn Brown sources and photographs')
if(people[390].name!=='Reverie Brown'||portraits[390].key!==reviPhotos183[0].key||portraits[brownFamily.lisa].source!=='bariniMemorial')throw Error('Brown family portraits')
for(const [id,items,count] of [[390,reviPhotos183,18],[brownFamily.lisa,lisaPhotos184,11]]){
 if(items.length!==count||!items.every(a=>a.id===id&&library[a.source]?.[1]?.startsWith('https://')&&factsFor(id).some(e=>e.refs.includes(a.source))&&
 (a.contextOnly?relatedPhotos(id).includes(a)&&!photoPeople(a).length:photoPeople(a).join()===String(id)))||
 !factsFor(id).every(e=>e.refs.every(k=>library[k]?.[1])))throw Error('Brown family sources or tags '+id)
}
if(reviPhotos183.filter(a=>a.groupRecord&&a.contextOnly&&!a.namedInRecord).length!==2||lisaPhotos184.filter(a=>yearbookPhotos.has(a)).length!==3)throw Error('Boise, Utah or Stony Brook photos')
if(people[12].name!=='Alice E. Kinnelly'||alicePhotos185.length!==12||!alicePhotos185.every(a=>relatedPhotos(12).includes(a)&&!photoPeople(a).length&&library[a.source]?.[1]?.startsWith('https://')&&factsFor(12).some(e=>e.refs.includes(a.source))))throw Error('Alice Kinnelly records')
if(portraits[155].key!==franPhotos186[0].key || franPhotos186.length!==13 ||
 !franPhotos186.every((a,i)=>i<6?yearbookPhotos.has(a)&&photoPeople(a).join()==='155'&&a.faceBox:relatedPhotos(155).includes(a)&&!photoPeople(a).length) ||
 !franWedding186.every(a=>photoPeople(a).join()===String(rynne124.deborah)&&relatedPhotos(155).includes(a)) ||
 ![...franPhotos186,...franWedding186].every(a=>library[a.source]?.[1]?.startsWith('https://')&&factsFor(155).some(e=>e.refs.includes(a.source))))throw Error('Francis Rynne records and portraits')
if(people[148].b!=='29 Aug 1922'||people[149].name!=='Godfrey James Larson'||familyIndex.beth!==343||
 ![148,149].every(i=>[150,343].every(child=>people[i].children.includes(child)&&people[child].parents.includes(i)))||
 maryPhotos187.length!==17||!maryPhotos187.every(a=>!photoPeople(a).length&&library[a.source]?.[1]?.startsWith('https://')&&factsFor(148).some(e=>e.refs.includes(a.source))))throw Error('Mary Ryan Larson family and records')
const larsonNotice188=maryPhotos187.find(a=>a.source==='maryFather187')
if(people[godfreyLarson188].name!=='Godfrey G. Larson'||!people[149].parents.includes(godfreyLarson188)||
 !people[godfreyLarson188].children.includes(149)||!relatedPhotos(godfreyLarson188).includes(larsonNotice188)||
 !larsonNotice188.namedInRecord.includes(godfreyLarson188)||!factsFor(godfreyLarson188).some(e=>e.refs.includes('maryFather187')))throw Error('Godfrey Larson parent or notice')
if(people[349].name!=='Timothy C. Reed'||people[349].partner!==526||portraits[349].key!==timPhotos188[0].key||
 ![349,350,351].every(i=>[157,348].every(p=>people[i].parents.includes(p)&&people[p].children.includes(i)))||
 timPhotos188.length!==17||!timPhotos188.every((a,i)=>library[a.source]?.[1]?.startsWith('https://')&&factsFor(349).some(e=>e.refs.includes(a.source))&&
 (i<4?yearbookPhotos.has(a)&&photoPeople(a).join()==='349':!photoPeople(a).length&&relatedPhotos(349).includes(a)))||
 !relatedPhotos(350).includes(timPhotos188[14])||!relatedPhotos(348).includes(timPhotos188[16]))throw Error('Reed family, photographs or records')
if(people[151].b||people[151].parents.join()!=='150'||people[151].partner!==159||portraits[151].key!==tifPhotos189[0].key||
 tifPhotos189.length!==10||!tifPhotos189.every((a,i)=>library[a.source]?.[1]?.startsWith('https://')&&factsFor(151).some(e=>e.refs.includes(a.source))&&
 (i<3?yearbookPhotos.has(a)&&photoPeople(a).join()==='151':!photoPeople(a).length&&relatedPhotos(151).includes(a)))||
 !relatedPhotos(347).includes(tifPhotos189[3])||!['maryJimOb187','maryOb187'].every(k=>relatedPhotos(151).some(a=>a.source===k))||
 !factsFor(535).some(e=>e.refs.includes('shelleyCleanup189')&&e.body.includes('Brooks Gallagher')))throw Error('Tiffany Larson Purington or Shelley Gallagher records')
if(jrPhotos190.length!==8||!jrPhotos190.every(a=>!photoPeople(a).length&&relatedPhotos(a.id).includes(a)&&library[a.source]?.[1]?.startsWith('https://')&&factsFor(a.id).some(e=>e.refs.includes(a.source)))||
 !['franLedger186','jrFather190','jrRepeat190','marySister187'].every(k=>relatedPhotos(154).some(a=>a.source===k)&&factsFor(154).some(e=>e.refs.includes(k)))||
 !factsFor(rynne124.martin).some(e=>e.refs.includes('jrOrder190')))throw Error('John Rynne and Martin O’Brien records')

if(!nedPhotos191.every(a=>relatedPhotos(535).includes(a)&&!photoPeople(a).includes(535)&&yearbookPhotos.has(a))||
 ![nedPhotos191[0],nedPhotos191[2]].every(a=>photoPeople(a).join()===String(edmundBurke170))||
 photoPeople(nedPhotos191[1]).length||!factsFor(edmundBurke170).some(e=>e.refs.includes('nedTeam191'))||
 !['Brian and Michelle','Beaufort','memorial gift'].every(s=>issues.some(e=>e.ids.includes(535)&&e.title.includes(s)&&e.showInStory&&e.refs.every(k=>library[k]?.[1]))))throw Error('Shelley Gallagher leads or Ned Burke photographs')
const shelley193=people[535], brian193=people[brianGallagher193], brooks193=people[brooksGallagher193]
if(brian193.name!=='Brian Gallagher'||brooks193.name!=='Brooks Gallagher'||
 shelley193.partner!==brian193.i||brian193.partner!==shelley193.i||
 brooks193.parents.length!==2||![shelley193,brian193].every(p=>p.pairRole==='Spouse'&&p.children.includes(brooks193.i)&&brooks193.parents.includes(p.i))||
 ![shelley193,brian193,brooks193].every(p=>factsFor(p.i).some(e=>e.type==='Family tree'&&e.refs.includes(brian193.i)))||
 ![brian193,brooks193].every(p=>people.filter(q=>q.name===p.name).length===1&&factsFor(p.i).every(e=>e.refs.every(k=>library[k]?.[1])))||
 !['brooksTeam189','shelleyCleanup189'].every(k=>factsFor(brooks193.i).some(e=>e.refs.includes(k))))throw Error('Gallagher family links or sources')
if(portraits[brooks193.i]?.key!==gallagherPortrait195.key || !portraits[brooks193.i].windowStyle ||
 photoPeople(gallagherPortrait195).join()!==String(brooks193.i) || !taggedPhotos(brooks193.i).includes(gallagherPortrait195) ||
 !library[gallagherPortrait195.source][1].includes('mcla.us/players/brooks-gallagher-'))throw Error('Brooks Gallagher roster portrait')
if(portraits[brian193.i]?.key!==brianPhoto198.key || !portraits[brian193.i].windowStyle ||
 photoPeople(brianPhoto198).join()!==String(brian193.i) || !taggedPhotos(brian193.i).includes(brianPhoto198) ||
 photoPeople(brianAd198).length || !relatedPhotos(brian193.i).includes(brianAd198) ||
 ![brianPhoto198,brianAd198].every(a=>library[a.source]?.[1].endsWith('/441093333/')&&
 factsFor(brian193.i).some(e=>e.date==='1 Oct 1995'&&e.refs.includes(a.source))))throw Error('Brian Gallagher Globe photograph or Classic Shine ad')
if(photoPeople(campusStory199).length||burkeCampus199.length!==6||!burkeCampus199.every(i=>
 relatedPhotos(i).includes(campusStory199)&&factsFor(i).some(e=>e.refs.includes('burkeColumn199')&&e.body.includes('Michele'))))throw Error('Burke family column')
if(![lisaPortrait199,lisaPage199].every(a=>yearbookPhotos.has(a)&&photoPeople(a).join()==='48'&&taggedPhotos(48).includes(a))||
 !factsFor(48).some(e=>e.refs.includes('lisaIndex199')&&e.refs.includes('lisaAnc199')))throw Error('Lisa Burke Amherst yearbook')
for(const [k,ids] of Object.entries({thoreenFestival201:[533,540],burkeMarriage201:[532,533],burkeSon201:[532,533,534],burkeCape201:[534],burkeJoy201:[534],burkeMBA201:[534]})){
 if(!ids.every(i=>factsFor(i).some(e=>e.refs.includes(k)&&e.refs.every(r=>library[r]?.[1]))))throw Error('Burke discovery '+k)
}
if(!factsFor(534).some(e=>e.refs.includes('burkeSon201')&&e.body.includes('likely match'))||
 !burkeRecords201.every(a=>!photoPeople(a).length&&a.namedInRecord.every(i=>relatedPhotos(i).includes(a)))||
 !burkeRecords201.some(a=>a.source==='burkeJoy201'&&a.caption.includes('Mary Martha Joy'))||
 !burkeRecords201.some(a=>a.pdf===library.burkeProgram201[1]))throw Error('Burke sources or document attribution')
if(portraits[532]?.key!==burkeAviation203[0].key || !portraits[532].windowStyle ||
 !burkeAviation203.slice(0,2).every(a=>photoPeople(a).join()==='532'&&taggedPhotos(532).includes(a)) ||
 !burkeAviation203.slice(2).every(a=>!photoPeople(a).length&&a.namedInRecord.includes(532)&&relatedPhotos(532).includes(a)))throw Error('Robert Sr. aviation photo attribution')
const aviationStories=factsFor(532).filter(e=>/^burke.*203$/.test(e.refs[0]))
if(aviationStories.length!==7||!aviationStories.every(e=>e.refs.every(k=>library[k]?.[1]?.startsWith('https://')))||
 !burkeAviation203.every(a=>aviationStories.some(e=>e.refs.includes(a.source)))||
 !burkeAviation203[1].caption.includes('third from the left')||!aviationStories.some(e=>e.body.includes('400-97-39')))throw Error('Robert Sr. service sources')
{
 const {anne,ed,children,eugene,father,mother,sister}=households205
 if(people[anne].id!=='worcester-ann'||people[eugene].partner!==491||people[491].partner!==eugene||people[544].name!=='Mary Burke')throw Error('Existing family links')
 for(const [dad,mom,kids] of [[ed,anne,children],[father,mother,[sister,eugene]]]){
  if(people[dad].partner!==mom||people[mom].partner!==dad||![dad,mom].every(p=>people[p].children.join()===kids.join())||
    !kids.every(i=>people[i].parents.join()===[dad,mom].join()))throw Error('O’Leary or Kennedy family link')
  for(const i of [dad,mom,...kids])if(!factsFor(i).length||!factsFor(i).every(e=>e.refs.every(k=>library[k]?.[1])))throw Error('Household sources '+i)
 }
 if(portraits[anne]?.key!==familyPhotos205[0].key||photoPeople(familyPhotos205[0]).join()!==String(anne)||
   !familyPhotos205.slice(1).every(a=>!photoPeople(a).length&&a.namedInRecord.every(i=>relatedPhotos(i).includes(a))))throw Error('Newspaper and census attribution')
 if(!factsFor(eugene).some(e=>e.refs.includes('geneGuard205')&&e.body.includes('likely'))||!factsFor(anne).some(e=>e.refs.includes('annePhoto205')))throw Error('Kennedy or Burke source')
}
if(andrewPhotos192.length!==7||!andrewPhotos192.every((a,i)=>library[a.source]?.[1]?.startsWith('https://')&&
 factsFor(40).some(e=>e.refs.includes(a.source))&&(i<3?photoPeople(a).join()==='40':!photoPeople(a).length&&relatedPhotos(40).includes(a)))||
 !factsFor(40).every(e=>e.refs.every(k=>library[k]?.[1])))throw Error('Andrew Hennessy photographs, documents or sources')
if(brooksRecords194.length!==3||!brooksRecords194.every(a=>relatedPhotos(39).includes(a)&&!photoPeople(a).length&&factsFor(39).some(e=>e.refs.includes(a.source)))||
 !['brooksPrize194','brooksRace194','brooksInterview194'].every(k=>factsFor(39).some(e=>e.refs.includes(k)))||
 !factsFor(39).every(e=>e.refs.every(k=>library[k]?.[1])))throw Error('Brunswick records for Brooks McDonnell Hennessy')
{
 const {deb,paul,father,mother,joyce,siblings}=reedFamily207
 if(people[deb].partner!==paul||people[paul].partner!==deb||!otherNames20[deb].includes('Debbie Reed'))throw Error('Reed couple')
 for(const i of siblings)if(![father,mother].every(j=>people[i].parents.includes(j)&&people[j].children.includes(i)))throw Error('Lockhart household')
 for(const i of [deb,paul,joyce])if(!taggedPhotos(i).some(a=>a.key===portraits[i].key))throw Error('Missing Reed or Lockhart portrait')
 if(reedPhotos207.length!==32||reedPhotos207.some(a=>!library[a.source]?.[1]?.startsWith('https://')||!factsFor(a.id).some(e=>e.refs.includes(a.source))||photoPeople(a).length!==(a.contextOnly?0:1)))throw Error('Reed and Lockhart images')
 for(const i of [paul,...siblings,father,mother])if(!factsFor(i).every(e=>e.refs.every(k=>library[k]?.[1])))throw Error('Missing Reed citation')
}
{
 const {adele,martin,matthew,della,james,maureen,gordon}=queens210
 if(people[488].partner!=null||people[488].children.length||relatedPhotos(488).some(a=>a.source==='fxQueens'))throw Error('Incorrect link to Francis Xavier')
 for(const [a,b,kids] of [[adele,martin,[james,maureen]],[matthew,della,[adele]]]){
  if(people[a].partner!==b||people[b].partner!==a)throw Error('Queens spouses')
  for(const k of kids)if(![a,b].every(i=>people[k].parents.includes(i)&&people[i].children.includes(k)))throw Error('Queens descent')
 }
 if(people[maureen].other!==gordon||people[gordon].partner!==maureen||!factsFor(gordon).some(e=>e.date==='Sep 1960'))throw Error('Queens license history')
 if(queensRecords210.some(a=>photoPeople(a).length||!library[a.source]?.[1]))throw Error('Queens records')
 for(const i of Object.values(queens210))if(!factsFor(i).every(e=>e.refs.every(k=>library[k]?.[1])))throw Error('Unlinked Queens citation')
}
{
 const [harlem,defense]=johnRecords211
 if(portraits[2]?.key!==harlem.key||photoPeople(harlem).join()!=='2'||!harlem.faceBox||portraits[3]?.key===harlem.key)throw Error('Harlem portrait')
 if(!relatedPhotos(2).includes(defense)||johnRecords211.slice(1).some(a=>photoPeople(a).length))throw Error('Hennessy document tags')
 if(![2,3].every(i=>factsFor(i).some(e=>e.showInStory&&e.refs.includes('jjPortrait211')&&issues.includes(e)))||album.some(a=>a.source==='jjPortrait211'))throw Error('Unverified portrait should remain a research lead')
 if(people[2].d!=='07 Jun 1951'||people[3].d!=='14 Mar 1887')throw Error('John Hennessy death dates')
 if(johnRecords211.some(a=>!library[a.source]?.[1]||!factsFor(a.id).some(e=>e.refs.includes(a.source))))throw Error('Hennessy source links')
}
;({people:people.length, photos:album.length, paths:album.flatMap(a=>[a.file,a.thumb,a.pdf]).filter(Boolean)})
`
const data = vm.runInNewContext(js.slice(0,boundary)+check, {document:noEvents,window:noEvents,console,URL,structuredClone,Intl})
// A detached branch must remain visible without creating a route to the main family.
const graph = js.slice(0,js.indexOf('let treeId=null,treeTrail=[]')) + readFileSync('src/panorama.js','utf8')
vm.runInNewContext(graph + `
 const {point}=panoramaLayout()
 if(people.some(p=>!Number.isFinite(point[p.i]?.x)||!Number.isFinite(point[p.i]?.y)))throw Error('Incomplete tree layout')
 if(kinPath(488,489).length||!kinPath(489,578).length)throw Error('Queens family path')
`,{document:noEvents,window:noEvents,console,URL,structuredClone,Intl})
const files = new Set(readdirSync('docs',{recursive:true}))
for (const ref of data.paths) {
  if (/^(https?:|data:)/.test(ref)) continue
  const name = ref.split(/[?#]/)[0]
  assert(files.has(name), 'Missing asset or case mismatch: ' + name)
}
for (const name of ['research','research_notes','.git','.openai','outputs']) assert(!existsSync('docs/'+name))
console.log(data.people + ' profiles, ' + data.photos + ' album entries, ' + data.paths.length + ' media references checked.')
