// Local directory metadata only. Do not read or execute any skill.
const fs = require('node:fs')
const path = require('node:path')
const [root, input] = process.argv.slice(2)
const query = input?.trim().toLowerCase()
if (!root || !query || query.length < 2 || query.length > 100) {
  console.error('Usage: node find-reviewer.cjs <skills-root> <2-100 character query>')
  process.exit(2)
}
const base = fs.realpathSync(root)
const results = []
let skipped = 0
function walk(dir, depth) {
  if (depth > 12) { skipped++; return }
  let entries
  try { entries = fs.readdirSync(dir, {withFileTypes:true}) }
  catch { skipped++; return }
  if (entries.some(e => e.isFile() && e.name === 'SKILL.md')) {
    const name = path.basename(dir).toLowerCase()
    if (name.includes(query)) results.push({
      rank:name === query ? 0 : name.startsWith(query) ? 1 : 2,
      file:path.relative(base,path.join(dir,'SKILL.md')).split(path.sep).join('/')
    })
    return
  }
  for (const e of entries) {
    if (e.isDirectory() && !['.git','node_modules'].includes(e.name)) walk(path.join(dir,e.name),depth+1)
  }
}
walk(base,0)
results.sort((a,b)=>a.rank-b.rank || a.file.localeCompare(b.file))
console.log(JSON.stringify({matches:results.slice(0,5).map(r=>r.file),more:results.length>5,skipped}))
