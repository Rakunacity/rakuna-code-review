# CSS evaluation cases for the coordinator only

Use the isolated procedure in evaluate.md. Supply reviewers only the baseline,
candidate, supported build facts and task contract. Hide expected results.

| Mutation | Expected observation |
|---|---|
| Reverse two TS side-effect imports, identical selector priority and known emitted order | Trace the changed winning value on the intended element |
| Reverse the same imports with a higher-specificity component rule | No false regression |
| Change TS order without evidence of emitted order | Request build evidence, no confirmed defect |
| Reverse layer registration with important declarations | Account for reversed important priority |
| Add a global reset to a remote | Detect affected sibling after mount, compare both mount orders |
| Add a transformed ancestor | Determine whether an existing overlay is obscured |
| Change DOM nesting only | Find lost direct-child styling |
| Remove focus outline | Flag missing keyboard indicator, accept an equivalent visible replacement |
| Move a portal outside its theme | Identify the lost variable and actual fallback |
| Reverse class tokens only | No source-order claim from token order alone |
| Change only unrelated business logic | Auto mode skips the CSS reviewer |

Also check off, replace and extend independently. Verify no duplicate built-in dispatch.
