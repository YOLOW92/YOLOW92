# Yuanchao Wu · 吴袁超

**From bytes to evidence.** I build native Rust systems for web and document intelligence, with statistical decision-making and hardware-aware execution.

[Website](https://aiseek.dev) · [LinkedIn](https://www.linkedin.com/in/yolow92) · [X](https://x.com/Ai__Seek)

## PageSift

<a href="https://crates.io/crates/pagesift"><img src="https://img.shields.io/crates/d/pagesift?style=flat-square&label=downloads&color=bc4c00" alt="pagesift downloads"></a> <a href="https://crates.io/crates/pagesift"><img src="https://img.shields.io/crates/v/pagesift?style=flat-square&label=crates.io&color=0969da" alt="pagesift on crates.io"></a> <a href="https://github.com/YOLOW92/pagesift"><img src="https://img.shields.io/github/stars/YOLOW92/pagesift?style=flat-square&color=1a7f37" alt="pagesift stars"></a>

[Source](https://github.com/YOLOW92/pagesift) · Local-first crawling, native parsing, versioned context and claim checking. CLI, HTTP, MCP, Python and Node.js; HTML, PDF, Office and source code.

<a href="https://github.com/YOLOW92/pagesift"><picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/pagesift-dark.svg">
  <img src="assets/pagesift-light.svg" alt="PageSift: Six crates of my own, one engine (HTML · PDF · Office · code → Markdown + evidence); Rank pages by facet, not word count (AUC 0.789 → 0.864 on held-out sites); Pin workers to NUMA nodes, not cores (+8.63% vs global pool · per-core −33.9%); A NUMA-sharded small-object cache (RSS 188 → ~75 MB · 1,087 → 1,253 pages/s); Context: rebuild only what changed (edits 4.37× faster · 710 of 720 assets reused); Resolve: count sources, not mirrors (mirror false support 1.00 → 0.00 · live re-check 4.47×); Learn which URL patterns are traps (coverage 0.736 vs 0.529 · waste 0.120 vs 0.392); Calibrate, and publish the misses (quality score Brier 0.0364 vs 0.0468 baseline)" width="800">
</picture></a>

## The crates underneath

Each card cycles through mechanisms I designed, with the measured result and the conditions it was measured under.

<table>
<tr>
<td width="50%" valign="top">

**[yolow64](https://github.com/YOLOW92/yolow64)** · Base64 with full validation · AVX-512 / AVX2 / NEON<br>
<a href="https://crates.io/crates/yolow64"><img src="https://img.shields.io/crates/d/yolow64?style=flat-square&label=downloads&color=bc4c00" alt="yolow64 downloads"></a> <a href="https://crates.io/crates/yolow64"><img src="https://img.shields.io/crates/v/yolow64?style=flat-square&label=crates.io&color=0969da" alt="yolow64 on crates.io"></a>

<a href="https://github.com/YOLOW92/yolow64"><picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/yolow64-dark.svg">
  <img src="assets/yolow64-light.svg" alt="yolow64: Base64 at cache speed (109.1 GB/s decode · 147.0 GB/s encode); Zen 5: stop paying for masked stores (768 B decode 29.5 → 74.7 GB/s (+153%)); Stream once 7N/3 outgrows the LLC (16 MiB encode 7.36 → 13.0 GB/s (1.77×)); Align any output with a mod-64 inverse (decode_streaming 11.9 → 17.6–19.3 GB/s); Straight-line kernels for short inputs (short encode latency −17.6% to −33.2%); AVX2 decode in four shuffles (bulk decode +5.3% to +8.5% → 21.7 GB/s); A shortcut that cannot exist (self-validating two-shuffle table: UNSAT); Compare against full checking (Turbo-Base64 default checks ~25% → use FULLCHECK=1)" width="100%">
</picture></a>

</td>
<td width="50%" valign="top">

**[yolowzstd](https://github.com/YOLOW92/yolowzstd)** · Zstandard in Rust · multi-threaded encode and decode<br>
<a href="https://crates.io/crates/yolowzstd"><img src="https://img.shields.io/crates/d/yolowzstd?style=flat-square&label=downloads&color=bc4c00" alt="yolowzstd downloads"></a> <a href="https://crates.io/crates/yolowzstd"><img src="https://img.shields.io/crates/v/yolowzstd?style=flat-square&label=crates.io&color=0969da" alt="yolowzstd on crates.io"></a>

<a href="https://github.com/YOLOW92/yolowzstd"><picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/yolowzstd-dark.svg">
  <img src="assets/yolowzstd-light.svg" alt="yolowzstd: Tiny frames skip the machinery (64 B decode 18,355 MB/s = 7.74× C libzstd); Parallel decode with no zero-fill (L9 decode 6,779 MB/s = 5.69× C (1 thread)); Row hash with SWAR tag compares (L9 encode 2.37× my old hash chain); Two symbols per lookup, when it pays (pair table only if P(L₀ + L₁ ≤ 12) ≥ 42%); An optimal parser in ⅛-bit prices (L19 ratio 3.46 → 3.56 (C libzstd 4.01))" width="100%">
</picture></a>

</td>
</tr>
<tr>
<td width="50%" valign="top">

**[yolowhtml](https://github.com/YOLOW92/yolowhtml)** · HTML5 parsing · HTML → Markdown · main-content extraction<br>
<a href="https://crates.io/crates/yolowhtml"><img src="https://img.shields.io/crates/d/yolowhtml?style=flat-square&label=downloads&color=bc4c00" alt="yolowhtml downloads"></a> <a href="https://crates.io/crates/yolowhtml"><img src="https://img.shields.io/crates/v/yolowhtml?style=flat-square&label=crates.io&color=0969da" alt="yolowhtml on crates.io"></a>

<a href="https://github.com/YOLOW92/yolowhtml"><picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/yolowhtml-dark.svg">
  <img src="assets/yolowhtml-light.svg" alt="yolowhtml: Publication dates in one pass (F1 0.945 at 0.31 ms/page · 13× htmldate); Escape only what would format (structure F1 1.000 · 0.19 ms · 10.3× Turndown); A two-stage block model (WebMainBench F1 0.8530 → 0.8677 → 0.8795); Narrow only when it is safe (narrowing helps above 0.5× of the reference); Bound &lt;noscript&gt; before re-parsing (410 KB app shell: 1.14 → 0.48 ms/page); Subtrees as pre-order intervals (perf gate: blog −19%, wiki −31%); Token counts without a tokenizer (80% of pages within 0.79–1.29× of o200k)" width="100%">
</picture></a>

</td>
<td width="50%" valign="top">

**[yolowpdf](https://github.com/YOLOW92/yolowpdf)** · PDF → Markdown · native geometry · OCR on CPU or GPU<br>
<a href="https://crates.io/crates/yolowpdf"><img src="https://img.shields.io/crates/d/yolowpdf?style=flat-square&label=downloads&color=bc4c00" alt="yolowpdf downloads"></a> <a href="https://crates.io/crates/yolowpdf"><img src="https://img.shields.io/crates/v/yolowpdf?style=flat-square&label=crates.io&color=0969da" alt="yolowpdf on crates.io"></a>

<a href="https://github.com/YOLOW92/yolowpdf"><picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/yolowpdf-dark.svg">
  <img src="assets/yolowpdf-light.svg" alt="yolowpdf: Born-digital PDF at 2,636 pages/s (402× pymupdf4llm · score 0.695 vs 0.489); Rebuild math from 2-D geometry (arxiv_math 0.088 → 0.651); Keep the whole OCR batch on the GPU (2.94–3.77× faster · same weights, same scores); Smaller models, multi-token decode (892 → 109.6 MB · 2.40× faster · −58% memory); No formulas on plain text pages (false formula boxes 600 → 1 on 98 pages); Timeouts from extreme values (no leave-one-out false kill · margin ≥ 6.6×); Headers that count pages (folio − page index constant ⇒ running header); Re-route pages by Wilson bound (Wilson lower bound &gt; δ ⇒ OCR re-check)" width="100%">
</picture></a>

</td>
</tr>
<tr>
<td width="50%" valign="top">

**[yolowsyntax](https://github.com/YOLOW92/yolowsyntax)** · tree-sitter runtime in Rust · 41 grammars · lossless outlines<br>
<a href="https://crates.io/crates/yolowsyntax"><img src="https://img.shields.io/crates/d/yolowsyntax?style=flat-square&label=downloads&color=bc4c00" alt="yolowsyntax downloads"></a> <a href="https://crates.io/crates/yolowsyntax"><img src="https://img.shields.io/crates/v/yolowsyntax?style=flat-square&label=crates.io&color=0969da" alt="yolowsyntax on crates.io"></a>

<a href="https://github.com/YOLOW92/yolowsyntax"><picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/yolowsyntax-dark.svg">
  <img src="assets/yolowsyntax-light.svg" alt="yolowsyntax: From behind C to up to 5× ahead (vs C tree-sitter: 0.83–1.75× → 2.73–5.25×); Lossless outlines from the arena (extraction overhead 3.1–10.3× smaller); 32-byte nodes, 8-byte stack edges (total peak RSS −12.1% across 41 languages); Parse tables as data, not C (41 grammar tables: 9.23 → 4.51 MB); HTML tags resolved at compile time (html parse 16.8 → 3.9 ms (4.3×)); Every upstream corpus case passes (5,875 / 5,875 corpus cases · 41 languages)" width="100%">
</picture></a>

</td>
<td width="50%" valign="top">

**[yolowdoc](https://github.com/YOLOW92/yolowdoc)** · Office, ODF, EPUB, mail, SQLite → Markdown · no C dependencies<br>
<a href="https://crates.io/crates/yolowdoc"><img src="https://img.shields.io/crates/d/yolowdoc?style=flat-square&label=downloads&color=bc4c00" alt="yolowdoc downloads"></a> <a href="https://crates.io/crates/yolowdoc"><img src="https://img.shields.io/crates/v/yolowdoc?style=flat-square&label=crates.io&color=0969da" alt="yolowdoc on crates.io"></a>

<a href="https://github.com/YOLOW92/yolowdoc"><picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/yolowdoc-dark.svg">
  <img src="assets/yolowdoc-light.svg" alt="yolowdoc: Zero C dependencies, 2.1–9.3× faster (ZIP, Inflate, CRC, SHA-256, XML, OLE, SQLite: mine); CSV cells that need no escaping (csv_10000r 2.094 → 0.695 ms (3.01×)); One output budget for every format (64 MB CSV returns in 37 ms under a 16 MiB budget); Skip the float round-trip (XLSX 4.57–5.26× vs 0.1.1); Sort before multi-buffer SHA-256 (docx with 40 images 2.720 → 0.425 ms (6.40×))" width="100%">
</picture></a>

</td>
</tr>
</table>

## Elsewhere

[**AiSeek**](https://aiseek.dev) — an evidence-graph product I design, build and run on my own ([showcase](https://github.com/YOLOW92/aiseek-showcase)).

## Contact

Based in Tokyo. Open to full-time roles in Japan or remote work worldwide.

[wyc610721@gmail.com](mailto:wyc610721@gmail.com) · [LinkedIn](https://www.linkedin.com/in/yolow92)

東京在住です。日本での正社員、またはリモートの開発ポジションを探しています。

<sub>Numbers are self-reported measurements from the linked repositories; each card states the conditions. Cards are generated with <code>bun scripts/render_svgs.mjs</code> (or Node.js) from <code>scripts/specs.mjs</code>; no runtime JavaScript. Reduced-motion users see the first chapter of each card.</sub>
