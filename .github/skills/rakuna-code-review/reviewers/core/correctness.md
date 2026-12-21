# Correctness

Trace boundary values, invalid inputs, exceptions, resource lifetime and state transitions.

For each changed calculation or removed guard, identify the invariant and
compare old and new results just below, at and above the relevant limit.
Check zero versus absent values, units and rounding where applicable.
Follow the result to the caller or outgoing payload. Avoid guessing downstream effects.

Trace a concrete trigger and a nearby valid case. Return evidence under section 6, or record the scope checked and any gaps.
