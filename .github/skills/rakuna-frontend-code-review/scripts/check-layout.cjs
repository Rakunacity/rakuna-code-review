// Run manually from a trusted installation. Read metadata without executing it.
const fs = require('node:fs')
const path = require('node:path')
const assert = require('node:assert/strict')
const root = path.resolve(__dirname, '..')
const files = new Set()
function inventory(dir) {
  for (const item of fs.readdirSync(path.join(root,dir),{withFileTypes:true})) {
    const key = path.posix.join(dir,item.name)
    assert(!item.isSymbolicLink(), 'Unexpected link: '+key)
    if (item.isDirectory()) inventory(key)
    else if (item.isFile()) files.add(key)
  }
}
inventory('')
function read(key) {
  assert(files.has(key),'Missing resource: '+key)
  return fs.readFileSync(path.join(root,key),'utf8')
}
assert.equal(path.basename(root),'rakuna-frontend-code-review')
assert.match(read('SKILL.md'),/^---\r?\nname: rakuna-frontend-code-review\r?\n/)
for (const key of ['README.md','assets/configure.html']) {
  assert(read(key).includes('/rakuna-frontend-code-review configure'))
}
const rows = read('configuration/catalog.md').split('\n')
  .filter(line => /^\| \d+ \|/.test(line))
  .map(line => line.split('|').slice(1,-1).map(x=>x.trim()))
assert.equal(rows.length,28)
for (const [i,row] of rows.entries()) {
  assert.equal(row.length,5)
  assert.equal(row[0],String(i+1))
  assert(row[4].startsWith('reviewers/'))
  read(row[4])
}
for (const col of [1,4]) assert.equal(new Set(rows.map(r=>r[col])).size,rows.length)
const ownership = read('orchestration/dispatch.md').split('### Assign work under host limits')[1]
assert(ownership,'Missing reviewer assignment table')
const assigned = ownership.split('\n').filter(line=>/^\| [A-Za-z]+.*? \| [0-9]/.test(line))
  .flatMap(line=>line.split('|')[2].trim().split(', ').flatMap(part=>{
    const [start,end=start]=part.split('–').map(Number)
    return Array.from({length:end-start+1},(_,i)=>start+i)
  }))
assert.deepEqual(assigned.sort((a,b)=>a-b),rows.map(r=>Number(r[0])),'Every check needs one owner')
const sample=JSON.parse(read('configuration/configure.md').split('Use this JSON shape')[1].split('```json')[1].split('```')[0])
for(const reviewer of sample.reviewers) assert(!rows.some(r=>r[1]===reviewer.id),'Built-in ID collision')
const picker = read('assets/configure.html').match(/^const catalog=(\[.*?\]\])/m)
assert(picker,'Missing offline catalog')
assert.deepEqual(JSON.parse(picker[1]),rows.map(row=>row.slice(1,4)))
const visited = new Set()
function walk(key) {
  if (visited.has(key)) return
  visited.add(key)
  const text = read(key)
  for (const [,ref] of text.matchAll(/(?:^|[^A-Za-z0-9_./-])([a-zA-Z0-9_/-]+\.(?:md|html|cjs))\b/gm)) {
    if (ref.endsWith("/SKILL.md")) continue
    const target = ref.includes('/') ? ref : path.posix.join(path.posix.dirname(key),ref)
    assert(files.has(target),key+' points to missing '+target)
    if (target.endsWith('.md')) walk(target)
  }
}
walk('SKILL.md')
for (const key of files) {
  if (key.endsWith('.md') && key!=='README.md') assert(visited.has(key),'Unreachable: '+key)
}
console.log('Validated',rows.length,'reviewers and',visited.size,'reachable Markdown files.')

const version = read('SKILL.md').match(/^  version: "([^"]+)"$/m)?.[1]
assert(version, 'Missing metadata version')
const report = read('reporting/report.md')
assert(!/rakuna|version footer/i.test(report) && !report.includes(version), 'Report branding detected')
assert(report.includes('unbranded') && report.includes('**1)**'))

// Check that the concrete rules are uniquely addressable and that their modules are routed.
// These assertions validate the installation and trace contract, not model compliance.
const rules = new Map()
for (const key of visited) {
  const source = read(key)
  for (const [,id] of source.matchAll(/^\s*- \*\*([A-Z][A-Z0-9]*-\d{2})\s+—/gm)) {
    assert(!rules.has(id),'Duplicate rule ID: '+id)
    rules.set(id,key)
  }
}
for (const [prefix,key,min] of [
  ['REQ','reviewers/core/requirements.md',6],
  ['SRC','knowledge/sources.md',6],
  ['ERR','reviewers/core/errors.md',4],
  ['CON','reviewers/core/concurrency.md',4],
  ['ASYNC','reviewers/frontend/async-ui.md',6],
  ['DS','reviewers/frontend/design-system.md',7],
  ['STORY','reviewers/frontend/testing.md',7],
  ['CSS','reviewers/css/cascade.md',4],
  ['A11Y','reviewers/accessibility/index.md',3],
  ['DEAD','reviewers/dead-code/index.md',6],
  ['NAME','reviewers/naming/index.md',4],
  ['API','reviewers/public-api/index.md',4],
  ['COMMENT','reviewers/comments/index.md',2],
  ['TEL','reviewers/telemetry/index.md',12],
  ['DEP','reviewers/dependencies/index.md',7],
]) {
  for (let i = 1; i <= min; ++i) {
    const id = prefix+'-'+String(i).padStart(2,'0')
    assert.equal(rules.get(id),key,'Missing or misrouted rule: '+id)
  }
}
assert(rows.some(r=>r[1]==='telemetry'&&r[4]==='reviewers/telemetry/index.md'))
assert(rows.some(r=>r[1]==='dependencies'&&r[4]==='reviewers/dependencies/index.md'))
assert(read('configuration/options.md').includes('| `trace` |'))
assert(read('orchestration/trace.md').includes('Disposition matrix'))
assert(report.includes('👺')&&report.includes('🚨'))
console.log('Validated',rules.size,'unique concrete rule IDs, source and naming markers, and trace routing.')
