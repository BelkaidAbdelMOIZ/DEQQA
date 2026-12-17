# Security and privacy notes

## Where user text goes
| Feature | Destination |
|---------|-------------|
| Arabic check | DEQQA server only |
| English check / analysis | api.languagetool.org (HTTPS) |
| Diacritization | tahadz.com (HTTPS; text in the query string) |
| Improve, with a Gemini key | Google Generative Language API (HTTPS) |

Retention by these services has not been verified.

## Open
- No rate limiting; size limits missing on /api/analyze and /api/improve (B09).
- Next.js 14.2.35 is outside the patched lines (B10).
- Vercel platform logging settings not reviewed.
