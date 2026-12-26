# Money, data and recovery

Exercise double-click, Enter plus click, retries, delayed or reordered responses and
navigation during pending actions. Determine whether distinct requests can be created
and whether the server deduplicates the same intent. Missing button disabling alone
does not demonstrate a duplicate charge. A timeout can follow successful settlement.
Check status reconciliation before retry, stable operation identity and stale success.
Trace failed validation, HTTP errors, swallowed exceptions and optimistic rollback.
Compare displayed, confirmed, submitted and persisted amount, currency, unit, rounding,
recipient, quote expiration, fees and account. Check stale confirmations and price changes.
Check unsaved input after Back, rotation, modal dismissal, refresh and expiration.
Verify concurrent tabs cannot silently overwrite edits where version conflicts matter.
Use controlled completion order for races. Check both stale successes and failures.

Check calculations at rounding boundaries, repeated additions and refunds. Use
the specified currency scale and rounding stage. Compare an exact expected result
with the implementation before reporting precision loss. Consider bounded integer
minor units or decimal arithmetic when justified. Avoid assuming two decimal places.
