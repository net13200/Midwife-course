/* TOC: the headings of each source book, extracted from the PDF by tools/highlights/toc.py.
   { [source id]: [ { h: heading, p: PDF page, l: level } ] }. Headings only, never body text.
   build.py checks that every heading is covered by some lesson section (`covers`), and writes
   build/coverage.txt. An unmapped heading fails the build. */
const TOC = {};
