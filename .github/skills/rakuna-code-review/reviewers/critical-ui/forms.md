# Input and dates

Test autofill without expected events, IME composition, pasted and autofilled OTP,
phone and card masks, whitespace, numeric wheel changes and keyboard submission.
Compare client and server acceptance including long emails, non-Latin names, hyphens
and apostrophes. Check disabled actions explain what is missing. Preserve intentional
spaces and leading zeroes. Avoid changing a business validation rule without evidence.
Separate calendar dates from instants. Trace parse, display, edit and serialization
across positive and negative offsets, UTC day boundaries and daylight saving changes.
Test date-only round trips without blindly converting all timestamps to local dates.

Follow every edited field through previews, switching modes, final confirmation
and submission. Try zero, clear, boundary and just beyond. Switching from delivery
to pickup should not silently submit a previous delivery choice if mutually exclusive.
Compare meaning after permitted normalization. A formatted display may legitimately
differ from its wire representation.
