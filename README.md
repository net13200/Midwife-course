# מיילדות: לומדים מהמקור

A phone-first, installable Hebrew study app for the Israeli accredited post-basic midwifery course (Ministry of Health, Nursing Administration syllabus 2021). It teaches the course materials in Hebrew, and every fact points to its source page: tap a citation and your own copy of the PDF opens at that page with the passage highlighted.

**A study aid, not a clinical reference.**

- **Structure follows the syllabus**: 12 units with their hours. Embryology (unit 1) is being written first; the other units follow, one source at a time.
- **Lessons**: each chapter opens with what it is and why it matters for a midwife, then short cards with diagrams, a "guess first" warm-up where prior knowledge helps, worked examples for new processes, and quick checks.
- **Playful study companion**: a stork mascot greets you on the home screen, a chapter map shows each unit as a winding path with stars per chapter, lessons come one fact per card, answers get mascot feedback, and a finished chapter gets confetti. Counters show days in a row, stars and mastered questions.
- **Read aloud**: every card and question has a speaker button (the browser's own Hebrew voices, female or male). In "הקראה והגדרות" you can turn on automatic reading for lesson cards and for questions separately. Parenthesised English terms are skipped when reading.
- **Review**: mixed quiz, mistakes review, flip cards, glossary (Hebrew term + English term + citation), search.
- **Your PDFs stay with you**: add each source PDF in "המקורות שלי". It's stored in this browser (IndexedDB) and never uploaded or cached by the service worker.
- **Installable, works offline.**

## Build and run

```sh
python3 build.py              # checks citations and coverage, writes dist/ and build/coverage.txt
python3 -m http.server -d dist
```

## Test

```sh
npm install --no-save playwright && npx playwright install chromium
python3 build.py && node tests/test_app.mjs
SOURCE_PDFS="SYL=materials/syllabus.pdf" node tests/test_app.mjs   # also tests the PDF viewer
```

## Deploy

Pushing to `main` runs `.github/workflows/pages.yml`: build, test, then deploy `dist/` to GitHub Pages.
One-time setup: **Settings → Pages → Build and deployment → Source: GitHub Actions**.

## Highlights (regenerate after changing citations)

Put the PDFs in `materials/` (git-ignored), then per source:

```sh
pip install pdfplumber
python3 tools/highlights/blocks.py SYL materials/syllabus.pdf     # PDF -> build/blocks-SYL.json
python3 tools/highlights/match.py SYL                              # -> src/refs.js, build/match-SYL.txt
python3 tools/highlights/check.py materials/syllabus.pdf SYL      # eyeball -> build/check.png
```

`build/match-<ID>.txt` marks weak matches with `!!`: fix the citation's anchor `q`.

## Adding a new source

1. Get the user's approval for the source.
2. Put the PDF in `materials/`. Identify title, edition and authors from the PDF and add them to `src/sources.js` (with the page count).
3. Build the printed→PDF page map (`pdf.map` in `src/sources.js`) from the page numbers printed on the pages, add a font profile to `tools/highlights/toc.py`, then `python3 tools/highlights/toc.py <ID> materials/<file>.pdf` → headings in `src/toc.js`. Review them.
4. Propose a chapter plan and one sample section; write the rest once approved. Map every heading with `covers`.
5. Regenerate highlights (above), build, test, then the audit pass.

## Copyright

Summaries are in our own words with page references. No book text, figures, scans or PDFs are in this repository or the app. The syllabus is published by the Israeli Ministry of Health.
