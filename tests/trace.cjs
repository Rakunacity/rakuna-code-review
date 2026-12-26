const assert = require('node:assert/strict')
const check = require('../project/benchmarks/check-trace.cjs')
const sample = `TRACE-R2 contexts=2
one findings=7/2/2/1/1/1 questions=2/1/0/0/0/1
two findings=0/0/0/0/0/0 questions=0/0/0/0/0/0
END-TRACE`
assert.equal(check(sample.replaceAll('\n','\r\n')),2)
for (const bad of [
  sample.replace('two ', 'one '), sample.replace('7/', '8/'),
  sample.replace('2/1/0','1/1/0'), sample.replace('7/', 'Unknown/'),
  sample.replace('7/', '-7/'), sample.replace('contexts=2','contexts=3'),
  sample.replace('END-TRACE',''), sample+'\n'+sample, ''
]) assert.throws(()=>check(bad))
console.log('Trace arithmetic, duplicate, missing, invalid and incomplete cases passed.')
