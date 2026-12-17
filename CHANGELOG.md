# Changelog

## Unreleased

### Fixed
- Words next to Arabic punctuation are now checked (B01).
- Space before punctuation is now removed (B11).
- Overlapping rules can no longer corrupt the output.
- Diacritization reports failure instead of returning unchanged text as success (B04).

### Changed
- Ambiguous and stylistic rules are suggestions and are not applied (B02).
- Latin punctuation is converted only when it follows Arabic text.
- The Mishkal request uses HTTPS only (B05).
- Privacy wording now describes the external services actually used (B05).
- API errors no longer include internal details.
- Only Google keys are sent to the server; the key travels in a header, not the URL.

### Removed
- The local "syntactic particles" diacritization fallback.
