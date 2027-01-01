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
;({people:people.length, photos:album.length, paths:album.flatMap(a=>[a.file,a.pdf]).filter(Boolean)})
`
const data = vm.runInNewContext(js.slice(0,boundary)+check, {document:noEvents,window:noEvents,console,URL,structuredClone,Intl})
const files = new Set(readdirSync('docs',{recursive:true}))
for (const ref of data.paths) {
  if (/^(https?:|data:)/.test(ref)) continue
  const name = ref.split(/[?#]/)[0]
  assert(files.has(name), 'Missing asset or case mismatch: ' + name)
}
for (const name of ['research','research_notes','.git','.openai','outputs']) assert(!existsSync('docs/'+name))
console.log(data.people + ' profiles, ' + data.photos + ' album entries, ' + data.paths.length + ' media references checked.')
