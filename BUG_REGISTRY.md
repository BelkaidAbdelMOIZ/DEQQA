# Bug registry

Source: initial audit, 2026-12-17 (base commit 414fc5d).

| ID | Severity | Summary | Status |
|----|----------|---------|--------|
| B01 | High | Arabic punctuation treated as part of a word | Fixed on branch, unit-tested |
| B02 | High | Context-blind rules corrupt correct text | Mitigated: ambiguous matches are suggestions only; rules still ignore context |
| B03 | High | Very limited grammar coverage | Open |
| B04 | High | Diacritization fallback does nothing but reports success | Fixed on branch (fallback removed); live Mishkal service NOT verified |
| B05 | High | Plain-HTTP transmission and inaccurate privacy text | Fixed on branch; HTTPS support of tahadz.com NOT verified |
| B06 | Medium | Retired Gemini model, silent failure, unused OpenAI option | Partly: OpenAI option text removed, key sent in header; model still to replace |
| B07 | Medium | No accept/reject | Open (items are now labelled applied / suggestion) |
| B08 | Medium | Set-based diff view | Open |
| B09 | Medium | Missing size limits and rate limiting | Partly: internal error details no longer returned |
| B10 | Medium | Next.js 14.2.35 outside patched release lines | Open |
| B11 | Medium | Space-before-punctuation rule never fires | Fixed on branch, unit-tested |
| B12 | Medium | Faulty style replacements | Open |
| B13 | Low | Settings button on privacy page saves nothing | Open |
| B14 | Low | No tests; unmeasured claims | Partly: `npm test` added; "100%" wording remains |
