# Testing

`npm test` (Node 22+, no extra dependencies).

Every correction rule change needs both directions: a wrong sentence that gets
fixed, and a correct sentence that stays untouched.

Current tests are developer-written regression cases, not an accuracy benchmark:
no precision/recall figures may be quoted from them. The reviewed benchmark
dataset (spelling, grammar, morphology, punctuation, correct and ambiguous
sentences) is still to be built.
