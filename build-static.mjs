import {readFileSync, writeFileSync} from 'node:fs'
import {createHash} from 'node:crypto'
import {fileURLToPath} from 'node:url'

process.chdir(fileURLToPath(new URL('.', import.meta.url)))
const scripts = [
  'family', 'kin', 'golden', 'plates', 'lace', 'discoveries', 'history',
  'photos', 'full', 'explore', 'app', 'earth', 'panorama', 'atlas'
]
const read = name => readFileSync('src/' + name, 'utf8')
const javascript = scripts.map(name => '// ' + name + '.js\n' + read(name + '.js')).join('\n;\n')
const css = read('style.css') + '\n' + read('atlas.css')
let html = read('index.html')
for (const [filename, body] of [['family-archive-34.js', javascript], ['archive-32.css', css]]) {
  const version = createHash('sha256').update(body).digest('hex').slice(0,12)
  const ref = html.match(/(?:href|src)="[^"]+"/g).find(s => s.includes('"' + filename + '?'))
  if (!ref) throw new Error('Missing entry point for ' + filename)
  html = html.replace(ref, ref.split('?')[0] + '?v=' + version + '"')
  writeFileSync('docs/' + filename, body)
}
writeFileSync('docs/index.html', html)
