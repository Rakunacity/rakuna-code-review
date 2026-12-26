# JavaScript

Prefer explicit numeric conversion for known strings. Flag unary plus as
 a readability concern. Check empty strings, whitespace, NaN, Infinity and domain limits.
 Number("") is zero. Replacing unary plus alone does not validate a required amount.
 Avoid blind replacements across BigInt, mixed types or locale-specific input.

For filter(Boolean) and similar truthiness checks, trace which values remain valid.
A seat number of zero can disappear from a selection. If only nullish entries should
go, recommend a nullish predicate. Accept intentional filtering of all falsy values.

Compare omitted keys with explicit undefined through object spread, defaults, own-key
checks and serialization. For example, merging {theme: undefined} over saved settings
can erase the theme before serialization. Preserve intentional resets and equivalent
behavior. For component props inspect the actual wrapper and downstream defaults.

For numeric input verify the complete accepted grammar before conversion. A parser
may accept a prefix of "8days". Check fractional input, radix, locale, safe precision,
bounds and the first value outside them. Preserve identifiers such as postal codes.
Accept intentional prefix parsing and validated conversions.

Trace a concrete trigger and a nearby valid case. Return evidence under section 6, or record the scope checked and any gaps.
