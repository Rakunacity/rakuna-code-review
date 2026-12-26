// Exercise the actual offline form's serialization and legacy import logic.
// The lightweight DOM shim is for data-contract tests only, not browser layout/accessibility.
const assert = require('node:assert/strict')
const fs = require('node:fs')
const path = require('node:path')
const vm = require('node:vm')
const html = fs.readFileSync(path.join(__dirname,'../.github/skills/rakuna-frontend-code-review/assets/configure.html'),'utf8')
const script = html.match(/<script>([\s\S]*?)<\/script>/)?.[1]
assert(script,'Missing picker script')
class Element {
  constructor() {
    this.children=[]; this.style={}; this.value=''; this.textContent='';
    this.checked=false; this.hidden=false; this.disabled=false
  }
  append(...nodes){this.children.push(...nodes)}
  replaceChildren(...nodes){this.children=[...nodes]}
  add(node){this.append(node)}
  setAttribute(){}
  addEventListener(){}
}
const elements = new Map()
const element = id => {
  if(!elements.has(id)) elements.set(id,new Element())
  return elements.get(id)
}
const document = {getElementById:element, querySelector:element, createElement:()=>new Element(),addEventListener(){}}
const context = vm.createContext({document, Option:class Option{constructor(text,value){this.text=text;this.value=value}}})
vm.runInContext(script,context)
const run = source => vm.runInContext(source,context)
const read = () => JSON.parse(run('serialize()'))
const set = value => {context.importValue=JSON.stringify(value);run('load(importValue)')}
const first=read()
assert.equal(first.format,'review-selection-v5')
assert.equal(Object.keys(first.checks).length,28)
assert.equal(first.checks.telemetry.mode,'auto')
assert.equal(first.checks.dependencies.mode,'auto')
assert.equal(first.checks.nextjs.mode,'off')
const previous = JSON.parse(JSON.stringify(first))
previous.format='review-selection-v4'
delete previous.checks.telemetry
delete previous.checks.dependencies
previous.checks.naming.mode='off'
set(previous)
const migrated=read()
assert.equal(migrated.format,'review-selection-v5')
assert.equal(migrated.checks.naming.mode,'off')
assert.equal(migrated.checks.telemetry.mode,'auto')
assert.equal(migrated.checks.dependencies.mode,'auto')
const updated = JSON.parse(JSON.stringify(migrated))
updated.checks.dependencies.mode='off'
updated.checks.telemetry.mode='extend'
updated.checks.telemetry.skill='team-telemetry'
updated.checks.telemetry.requireIndependent=true
set(updated)
assert.deepEqual(read(),updated)
const broken = JSON.parse(JSON.stringify(updated))
broken.checks.telemetry.skill=''
set(broken)
assert.match(element('message').textContent,/Invalid/)
assert.deepEqual(read(),updated)
const collision=JSON.parse(JSON.stringify(updated))
collision.custom=[{id:'dependencies',skill:'custom',enabled:true,when:['**/*.ts']}]
set(collision)
assert.match(element('message').textContent,/Invalid/)
assert.deepEqual(read(),updated)
console.log('Validated v5 selection, v4 migration, new defaults, independent extension and atomic rejection.')
