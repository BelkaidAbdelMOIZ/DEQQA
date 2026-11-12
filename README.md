# DEQQA (دقّة) — Intelligent Bilingual Writing Assistant

**Website Domain Target:** `deqqa.com`  
**Official Slogan:** "Write with precision." / "اكتب بدقّة."

DEQQA is an intelligent bilingual Arabic-English language assistant designed to help writers achieve orthographic, grammatical, and stylistic precision while mastering language skills through educational explanations.

---

## 🌟 Key Capabilities (100% Operational)

1. **Orthographic & Spelling Correction:**
   - Arabic: Full detection of Hamzat Wasl & Qat' rules (خماسي، سداسي، أمر الثلاثي، همزة القطع في الأسماء), Taa Marbuta vs. Haa, Alif Maqsura vs. Ya, Tanween Fath conventions (e.g. شكراً vs شكرأ or شكرن, and absence of extra alif in مساءً).
   - English: Verified spelling checks with context-aware replacement suggestions powered by LanguageTool.

2. **Grammar & Syntax Verification:**
   - Arabic: Five Verbs jussive/subjunctive mood markers (حذف النون بعد أدوات الجزم والنصب مثل "لم يفعلوا"), demonstratives, and preposition concord.
   - English: Subject-verb agreement, indefinite article selection ("a" vs "an"), punctuation, and phrase structure.

3. **Arabic Diacritization (Tashkeel):**
   - Full-text morphological and syntactic vowelization powered by the open Mishkal NLP Engine with graceful syntactic particle fallback.

4. **Clarity & Stylistic Refinement:**
   - Detection of calqued, weak verbal noun constructs (e.g. replacing "قام بإجراء دراسة" with the direct verb "أجرى دراسة", "من الجدير بالذكر أن" with "يُذكر أن").
   - English conciseness streamlining (e.g. "due to the fact that" -> "because").

5. **In-Depth Educational Value:**
   - Every detected issue displays a dedicated card explaining:
     - **What was changed**
     - **Why the correction was made** (the underlying linguistic/grammatical rule)
     - **How to avoid the mistake in the future**

6. **Linguistic & Statistical Analysis:**
   - Real-time word count, character count, sentence count, estimated reading time, readability score (Clarity Index), and lexical richness (Type-Token Ratio).

7. **Bilingual Dual Experience & Themes:**
   - Full Arabic RTL layout with Alexandria Arabic typography.
   - Full English LTR layout with Inter Latin typography.
   - Warm Ivory light theme & Deep Dark Purple dark theme strictly adhering to official DEQQA brand palette.

---

## 🎨 Official Brand Identity & Color Palette

- **Deep Purple:** `#3B075B` (Primary brand color)
- **Dark Purple:** `#26043D` (Dark surfaces & emphasis)
- **Elegant Gold:** `#D5A52E` (Accent color)
- **Soft Gold:** `#E8C66B` (Secondary accents)
- **Warm Ivory:** `#FAF8F0` (Main light background)
- **White:** `#FFFFFF` (Cards and surfaces)
- **Charcoal:** `#292630` (Main text)
- **Muted Gray:** `#77717D` (Secondary text)
- **Light Gray:** `#F1EFF3` (Borders and subtle surfaces)
- **Soft Purple:** `#EEE9F5` (Highlighted surfaces)
- **Success Green:** `#27845C` (Success states)
- **Error Red:** `#C64B50` (Error states)

The official brand logo is integrated in `public/brand/deqqa-logo.jpg` and displayed with strict preservation of composition and aspect ratio.

---

## 🛠️ Architecture & Connected Free Engines

- **Frontend:** Next.js (App Router), React, TypeScript, Tailwind CSS, Lucide React.
- **English Language Engine:** Public LanguageTool API (`https://api.languagetool.org/v2/check`) with fallback heuristic engine.
- **Arabic Orthographic & Grammar Engine:** DEQQA deterministic rule-based Arabic NLP analyzer.
- **Arabic Tashkeel Engine:** Open Mishkal Vocalization Engine (`http://tahadz.com/mishkal/`).
- **Optional Generative AI:** Support for Google Gemini or OpenAI via user Bring-Your-Own-Key (BYOK) stored exclusively in the browser's local storage.
- **Text Retention Policy:** 0% permanent storage. All requests processed in-memory.

---

## 🚀 How to Run the Project Locally

### Prerequisites
- Node.js (v18.0 or newer, tested on Node.js v26.13)
- npm (v9.0 or newer)

### Installation & Execution

```bash
# Navigate to project directory
cd C:\Users\A\.gemini\antigravity\scratch\deqqa

# Install dependencies (if not already installed)
npm install

# Start local development server
npm run dev
```

Open your browser at:
`http://localhost:3000`

### Build for Production

```bash
npm run build
npm run start
```
