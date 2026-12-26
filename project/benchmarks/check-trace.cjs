// Offline arithmetic only. Never execute commands or resolve paths from a review.
const fs = require('node:fs')
function checkTrace(text, { solo = false } = {}) {
  const lines = text.split(/\r?\n/).map(s=>s.trim())
  const starts = lines.filter(line=>line.startsWith('TRACE-R2 '))
  if (starts.length !== 1) throw Error('Expected one TRACE-R2 section')
  const count = /^TRACE-R2 contexts=(\d+)$/.exec(starts[0])
  if (!count) throw Error('Missing context count')
  const start = lines.indexOf(starts[0])
  const end = lines.indexOf('END-TRACE', start+1)
  if (end < 0) throw Error('Incomplete trace section')
  const seen = new Set()
  for (const line of lines.slice(start+1,end)) {
    const row = /^(\S+) findings=(\S+) questions=(\S+)$/.exec(line)
    if (!row || seen.has(row[1])) throw Error('Invalid or duplicate reviewer row')
    seen.add(row[1])
    for (const field of row.slice(2)) {
      const values = field.split('/')
      if (values.length !== 6 || values.some(v=>!/^\d+$/.test(v))) throw Error('Unknown or invalid count')
      const [received,...parts] = values.map(BigInt)
      if (received !== parts.reduce((a,b)=>a+b,0n)) throw Error('Unbalanced counts for '+row[1])
    }
  }
  if (seen.size !== Number(count[1])) throw Error('Context count mismatch')
  if (solo && (seen.size !== 1 || !seen.has('solo'))) throw Error('Expected one solo reviewer context')
  return seen.size
}
if (require.main === module) {
  try {
    const args = process.argv.slice(2)
    if (args.length > 1 || (args.length && args[0] !== '--solo')) throw Error('Expected optional --solo')
    const contexts = checkTrace(fs.readFileSync(0,'utf8'), {solo: args[0] === '--solo'})
    console.log('Counts balance for '+contexts+' reported contexts. Evidence and execution remain unchecked.')
  } catch (error) {
    console.error(error.message)
    process.exitCode = 1
  }
}
module.exports = checkTrace
