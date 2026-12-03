// Chapter content for all seven cards. Every number comes from the linked repository at the time of
// writing (file or release named in `source`); `note` carries the measurement conditions shown on the card.
// Mechanism diagrams use small illustrative examples; result diagrams plot the recorded numbers.

const r = (a, b) => a / b;

export const pagesift = {
  slug: 'pagesift', seconds: 4.6, offset: 0, name: 'PageSift', tag: 'FROM BYTES TO EVIDENCE',
  stat: 'pagesift 1.8.0', statNote: 'native Rust · crawl → extract → context → verify',
  chapters: [
    {
      chip: 'THE STACK', source: 'pagesift 1.8.0', title: 'Six crates of my own, one engine',
      result: 'HTML · PDF · Office · code → Markdown + evidence', kind: 'flow',
      data: {
        caption: 'every parser underneath is one of my crates',
        nodes: [[18, 160, 92, 24, 'HTML', false, 0], [18, 190, 92, 24, 'PDF · scans', false, 0], [18, 220, 92, 24, 'Office · mail', false, 0], [18, 250, 92, 24, 'source code', false, 0],
          [136, 160, 104, 16, 'yolowhtml', true, 1], [136, 180, 104, 16, 'yolowpdf', true, 1], [136, 200, 104, 16, 'yolowdoc', true, 1], [136, 220, 104, 16, 'yolowsyntax', true, 1], [136, 240, 104, 16, 'yolowzstd', true, 2], [136, 260, 104, 16, 'yolow64', true, 2],
          [266, 160, 96, 24, 'crawl · rank', false, 3], [266, 190, 96, 24, 'extract', false, 3], [266, 220, 96, 24, 'Context', true, 4], [266, 250, 96, 24, 'Resolve', true, 4]],
        arrows: [[112, 217, 132, 217], [242, 217, 262, 217]],
      },
      take: 'PageSift crawls, extracts, and turns pages into versioned context with checked claims. Every parser underneath is one of my crates.',
      note: 'Rust crate, CLI, HTTP and MCP servers, C ABI, Python and Node.js.',
    },
    {
      chip: 'MY DESIGN', source: 'focus/facet.rs · 0.81.0', title: 'Rank pages by facet, not word count',
      result: 'AUC 0.789 → 0.864 on held-out sites', kind: 'bars',
      data: {
        caption: 'relevance AUC, held-out universities (axis from 0.70)',
        rows: [['useful: old', r(0.789 - 0.7, 0.25), '0.789', 'muted'], ['useful: new', r(0.864 - 0.7, 0.25), '0.864', true], ['on-topic: old', r(0.859 - 0.7, 0.25), '0.859', 'muted'], ['on-topic: new', r(0.915 - 0.7, 0.25), '0.915', true]],
      },
      take: 'Units are query terms plus word pairs that co-occur beyond chance on that site; title, heading and body evidence are weighted by site IDF.',
      note: '1,833 pages judged by content: 61 universities × 5 topics, split by name hash, half held out.',
    },
    {
      chip: 'MY MEASUREMENT', source: 'docs/history 0.70', title: 'Pin workers to NUMA nodes, not cores',
      result: '+8.63% vs global pool · per-core −33.9%', kind: 'bars',
      data: {
        caption: 'pages/s, 10,000,000 pages per run, median of 4',
        rows: [['per-core pin', r(433558, 712643), '433.6k', 'muted'], ['global pool', r(656052, 712643), '656.1k', 'blue'], ['NUMA node set', 1, '712.6k', true]],
        footer: 'within a node the kernel picks cores · steal locally first',
      },
      take: 'Workers bind to their node\'s CPU set, steal from the same node first and park on their own. I also tested exact per-core pinning: it lost a third.',
      note: 'GCP c4-highcpu-192 (192 vCPU, 4 NUMA nodes), benchmark runner against a loopback origin, failed = 0.',
    },
    {
      chip: 'MY DESIGN', source: 'alloc.rs · 0.81.0', title: 'A NUMA-sharded small-object cache',
      result: 'RSS 188 → ~75 MB · 1,087 → 1,253 pages/s', kind: 'cols',
      data: {
        caption: 'local crawl gate, before → after', legend: ['before', 'after'],
        groups: [['peak RSS (MB)', 188, 75, '188', '~75'], ['crawl (pages/s)', 1087, 1253, '1,087', '1,253'], ['PDF sample (ms)', 42.6, 36.6, '42.6', '36.6']],
      },
      take: 'Per-thread LIFO free lists per size class, a global pool sharded by NUMA node, thread caches capped at their share of L2, and a fixed mmap threshold.',
      note: '20 sites × 60 pages. The RSS cut costs ~8% CPU; its machine is not stated in the repo.',
    },
    {
      chip: 'MY DESIGN', source: 'release 1.6.0', title: 'Context: rebuild only what changed',
      result: 'edits 4.37× faster · 710 of 720 assets reused', kind: 'cells',
      data: { caption: '720 derived assets after a one-document edit', total: 720, cols: 48, size: 6, gap: 1, hot: 10, result: '10 rebuilt · 3,440 µs vs 15,041 µs full rebuild' },
      take: 'Units keep their identity across versions via bounded unbalanced optimal transport; dependency stamps pick what to rebuild.',
      note: 'My synthetic set: 60 resources, 180 units, fixed seed; i7-10700. Ambiguous matches are kept, not guessed.',
    },
    {
      chip: 'MY DESIGN', source: 'release 1.7.0', title: 'Resolve: count sources, not mirrors',
      result: 'mirror false support 1.00 → 0.00 · live re-check 4.47×', kind: 'bars',
      data: {
        caption: 'false-support rate, lower is better',
        rows: [['keyword (E1)', 0.8333, '0.83', 'muted'], ['substr. (E1)', 0.3333, '0.33', 'muted'], ['Resolve (E1)', 0, '0.00', true], ['naive (E2)', 1, '1.00', 'muted'], ['Resolve (E2)', 0, '0.00', true]],
      },
      take: 'Sources that share a root fold into one before support is counted; a minimal cut set decides it, and live re-checks stop as soon as the answer is fixed.',
      note: 'My adversarial sets: 64 claim traps (E1), 20 mirror scenarios (E2). Live 7,504 µs vs 33,550 µs.',
    },
    {
      chip: 'MY DESIGN', source: 'docs/benchmarks.md', title: 'Learn which URL patterns are traps',
      result: 'coverage 0.736 vs 0.529 · waste 0.120 vs 0.392', kind: 'bars',
      data: {
        caption: 'coverage, 40 simulated sites, polite mode',
        rows: [['PageSift', 0.736, '0.736', true], ['Crawl4AI', 0.529, '0.529', 'muted'], ['Spider', 0.47, '0.470', 'muted'], ['crw', 0.367, '0.367', 'muted'], ['Scrapy', 0.197, '0.197', 'muted']],
        footer: 'robots violations: PageSift 0 · Crawl4AI 60',
      },
      take: 'Tracking parameters, session IDs, endless calendars and sort or filter combinations are learned per site as URL templates and pruned from the frontier.',
      note: 'My simulated web: 40 sites × 60 pages, seed 2. Competitor runs are from Oct 2026, not re-run.',
    },
    {
      chip: 'MY RULE', source: 'docs/history 0.83', title: 'Calibrate, and publish the misses',
      result: 'quality score Brier 0.0364 vs 0.0468 baseline', kind: 'bars',
      data: {
        caption: 'Brier score, 3-fold cross-fit, lower is better',
        rows: [['constant', 0.0468 / 0.05, '0.0468', 'muted'], ['calibrated', 0.0364 / 0.05, '0.0364', true]],
        footer: 'difference −0.0104 · 90% CI −0.0144 to −0.0068',
      },
      take: 'A Firth-corrected logistic score, calibrated by isotonic regression on separate folds. It compares two candidates for the same page; it is not a probability.',
      note: '1,828 pages, 3-fold cross-fit; one fold missed reliability. Five failed attempts are published too.',
    },
  ],
};

export const yolow64 = {
  slug: 'yolow64', seconds: 3.4, offset: 2.0, name: 'yolow64', tag: 'SIMD BASE64',
  stat: '109.1 GB/s decode', statNote: '16 KiB · one Zen 5 core (VM)',
  chapters: [
    {
      chip: 'THE RESULT', source: 'README · cross-arch.md', title: 'Base64 at cache speed',
      result: '109.1 GB/s decode · 147.0 GB/s encode', kind: 'bars',
      data: {
        caption: 'GB/s on one Zen 5 core, v0.5.2',
        rows: [['768 B dec', r(74.7, 147), '74.7', 'blue'], ['16 KiB dec', r(109.1, 147), '109.1', true], ['16 KiB enc', 1, '147.0', true], ['64 KiB dec', r(90.6, 147), '90.6', 'blue'], ['4 MiB enc', r(41.4, 147), '41.4', 'blue']],
      },
      take: 'AVX-512 VBMI, AVX2, NEON and scalar kernels, picked at run time from CPUID, with software pipelining and streaming stores past the cache.',
      note: 'AMD Zen 5, 4-core VM, one pinned core, median of 3 processes, Rust 1.99.0.',
    },
    {
      chip: 'MY FINDING', source: 'CHANGELOG 0.5.2', title: 'Zen 5: stop paying for masked stores',
      result: '768 B decode 29.5 → 74.7 GB/s (+153%)', kind: 'lanes',
      data: { caption: 'found with perf stat on Zen 5', top: 'before: masked / overlapping stores', stall: 'ROB drain 24–49 cyc', bottom: 'after: zero-mask, contiguous stores' },
      take: 'Masked or page-crossing overlapped stores stalled the core, and masks over an unmapped page cost ~750 cycles. Every VBMI path now stores without masks.',
      note: 'Zen 5 VM vs my v0.5.1; vs base64-turbo 1.21× → 2.93×. Decode packing changed in the same release.',
    },
    {
      chip: 'MY DERIVATION', source: 'research/encode-counters.md', title: 'Stream once 7N/3 outgrows the LLC',
      result: '16 MiB encode 7.36 → 13.0 GB/s (1.77×)', kind: 'cols',
      data: {
        caption: 'cached stores vs streaming stores', legend: ['cached', 'stream'],
        groups: [['DRAM bytes per input byte', 3.667, 2.333, '3.667', '2.333'], ['16 MiB encode, GB/s', 7.36, 13.0, '7.36', '13.0']],
      },
      take: 'Encode reads N and writes 4N/3; a cached store also reads every output line first. Past N ≥ 3·LLC/7, non-temporal stores win, with three lines prefetched per loop.',
      note: 'i7-10700 (16 MiB L3), AVX2 encode, median of 3 processes; v0.2-era kernel. LLC size is read from CPUID.',
    },
    {
      chip: 'MY DERIVATION', source: 'avx512/decode.rs · 0.5.0', title: 'Align any output with a mod-64 inverse',
      result: 'decode_streaming 11.9 → 17.6–19.3 GB/s', kind: 'dial',
      data: {
        caption: 'decode writes 3 bytes per 4 chars', r: 58, q: 2,
        lines: [['3q ≡ −r  (mod 64)'], ['3⁻¹ ≡ 43, since 3·43 = 129'], ['q = (−r)·43 mod 64'], ['r = 58  →  q = 2', 'hot'], ['then 64 B streaming stores', 'small']],
      },
      take: 'Streaming stores need 64-byte alignment but decode advances 3 bytes at a time. Since gcd(3, 64) = 1, one multiply finds the peel count for every offset.',
      note: 'i7-10700, warm buffers, +46–62%; the release also changed NT packing. Every peel class is tested.',
    },
    {
      chip: 'MY ENGINEERING', source: 'CHANGELOG 0.5.0', title: 'Straight-line kernels for short inputs',
      result: 'short encode latency −17.6% to −33.2%', kind: 'cols',
      data: {
        caption: 'encode latency in ns, v0.4.0 → v0.5.0', legend: ['v0.4', 'v0.5'],
        groups: [['8 B', 6.56, 4.38, '6.56', '4.38'], ['12 B', 6.05, 4.16, '6.05', '4.16'], ['32 B', 7.9, 5.69, '7.90', '5.69'], ['128 B', 11.6, 9.56, '11.60', '9.56']],
      },
      take: 'Fixed-length kernels in pure asm, no black_box, XMM only for 8 bytes (no vzeroupper), and no padding writes past the output.',
      note: 'i7-10700, one pinned core. On Zen 5 the 8–128 B kernels lead all 18 sizes tested.',
    },
    {
      chip: 'MY DESIGN', source: 'avx2/decode_asm.rs · 0.3.0', title: 'AVX2 decode in four shuffles',
      result: 'bulk decode +5.3% to +8.5% → 21.7 GB/s', kind: 'flow',
      data: {
        caption: 'two nibble lookups decide validity for 32 bytes',
        nodes: [[22, 160, 104, 26, 'V = lo[c & 0xF]', false, 0], [22, 200, 104, 26, 'H = hi[c ≫ 4]', false, 1], [158, 180, 84, 26, 'vpandn', true, 2], [272, 180, 90, 26, 'error lanes', true, 3], [22, 246, 340, 24, '"/" → 66 → vpminub 63 → 63', false, 4]],
        arrows: [[128, 173, 156, 189], [128, 213, 156, 197], [244, 193, 270, 193]],
      },
      take: 'bad = ¬V ∧ H costs one vpandn; vpminub clamps "/" into range; errors add with saturation so they run on ports 0/1, not the shuffle port.',
      note: 'i7-10700, 8 KiB–1 MiB, vs my v0.3.0. Nibble validation idea from moego, credited in the repo.',
    },
    {
      chip: 'MY PROOF', source: 'research/decode.md', title: 'A shortcut that cannot exist',
      result: 'self-validating two-shuffle table: UNSAT', kind: 'unsat',
      data: { caption: 'every two-shuffle table pair, searched exhaustively', result: 'all branches UNSAT' },
      take: 'A self-validating two-table decode looked tempting; exhaustive search and a solver showed it is impossible, so validation stays explicit.',
      note: 'Exhaustive DFS plus z3 over the two-shuffle table forms.',
    },
    {
      chip: 'MY METHOD', source: 'research/turbo-check.md', title: 'Compare against full checking',
      result: 'Turbo-Base64 default checks ~25% → use FULLCHECK=1', kind: 'cells',
      data: { caption: '64 blocks of input: which ones the default build validates', total: 64, cols: 16, size: 17, gap: 3, hot: 16, result: 'every comparison uses its FULLCHECK=1 build' },
      take: 'A fair benchmark validates every byte. Turbo-Base64\'s default build checks only part of the input, so its numbers are taken with full checking on.',
      note: 'Schematic of the default check ratio; all yolow64 kernels validate every byte.',
    },
  ],
};

export const yolowzstd = {
  slug: 'yolowzstd', seconds: 5.2, offset: 2.0, name: 'yolowzstd', tag: 'ZSTANDARD IN RUST',
  stat: '7.74× C libzstd', statNote: '64 B frames · decode',
  chapters: [
    {
      chip: 'MY DESIGN', source: 'dec/mod.rs · 0.3.1', title: 'Tiny frames skip the machinery',
      result: '64 B decode 18,355 MB/s = 7.74× C libzstd', kind: 'bars',
      data: {
        caption: '64 B frame decode, MB/s',
        rows: [['mine, 0.3.1', 1, '18,355', true], ['mine, 0.3.0', r(1 / 6.06, 1), '3,029', 'muted'], ['C libzstd', r(1 / 7.74, 1), '2,371', 'blue']],
        footer: '64 B encode L3: 242 MB/s = 3.77× C',
      },
      take: 'A single-frame, single raw block of up to 255 bytes skips the state machine: one range check, the magic and descriptor bits, one copy.',
      note: 'dickens prefix, one pinned core, median of 5 batches, same C-made frames. 1–64 KiB still trails C.',
    },
    {
      chip: 'MY DESIGN', source: 'mt.rs · pool.rs', title: 'Parallel decode with no zero-fill',
      result: 'L9 decode 6,779 MB/s = 5.69× C (1 thread)', kind: 'cols',
      data: {
        caption: 'L9, MB/s', legend: ['C', 'mine'],
        groups: [['decode (C 1 thread)', 1192.3, 6779.2, '1,192', '6,779'], ['encode (C 8 threads)', 88.4, 263.1, '88.4', '263.1']],
      },
      take: 'Block headers give exact frame bounds, so threads decode into disjoint slices of one uninitialised buffer, then a single set_len. Headers cap forged sizes.',
      note: 'Asymmetric: C libzstd decodes on one thread. Ratio cost at L9: 3.38 vs 3.58.',
    },
    {
      chip: 'MY DESIGN', source: 'row.rs · 0.3.0', title: 'Row hash with SWAR tag compares',
      result: 'L9 encode 2.37× my old hash chain', kind: 'swar',
      data: { caption: 'a row of eight one-byte tags vs tag 0x2A', tags: ['2A', '19', '2A', '04', 'B3', '2A', '12', '88'], target: '2A', result: 'mask 10100100 → verify 3 candidates', footer: 'tags, heads and positions share one cache line' },
      take: 'Set-associative rows replace hash chains; tags, head and positions share one 64 or 128 B line that is prefetched, with a 4-byte near table.',
      note: 'One core: 52.6 MB/s at 3.52 vs C libzstd 63.7 MB/s at 3.59, still behind. 2.37× machine not stated.',
    },
    {
      chip: 'MY GATE', source: 'huff.rs', title: 'Two symbols per lookup, when it pays',
      result: 'pair table only if P(L₀ + L₁ ≤ 12) ≥ 42%', kind: 'window',
      data: { caption: '12-bit window into the Huffman bitstream', codes: [['010', 'a'], ['1101', 'b'], ['01100', null]], result: '1 lookup → 2 symbols · 7 bits', gauge: ['P(pair fits) · example 62%', 0.62, 0.42, 'gate 42%'] },
      take: 'The gate is computed exactly from the code tree; the 12-bit pair table is built lazily and reused by Repeat blocks.',
      note: 'Shipped with refill and checksum changes: L19 decode +29.5% together; no single-item number.',
    },
    {
      chip: 'MY PARSER', source: 'CHANGELOG 0.1.3', title: 'An optimal parser in ⅛-bit prices',
      result: 'L19 ratio 3.46 → 3.56 (C libzstd 4.01)', kind: 'dag',
      data: { caption: 'positions with cheapest known cost (⅛ bit)', costs: ['0', '9', '17', '21', '30', '34'], edges: [[0, 2, 'match 17', false], [1, 4, 'match 26', false], [0, 3, 'match 21', true], [3, 5, 'rep 13', true]], footer: 'Pareto pruning · chunks sized for L2' },
      take: 'A shortest path over positions, priced from live statistics in eighth-bit units, replaced my earlier parser.',
      note: 'vs my old parser, multi-core L19. C libzstd still compresses better at L19.',
    },
  ],
};

export const yolowhtml = {
  slug: 'yolowhtml', seconds: 3.9, offset: 1.9, name: 'yolowhtml', tag: 'HTML → CLEAN TEXT',
  stat: '0.19 ms/page', statNote: 'HTML → Markdown · one core',
  chapters: [
    {
      chip: 'MY DESIGN', source: 'dates/ · 0.1.0', title: 'Publication dates in one pass',
      result: 'F1 0.945 at 0.31 ms/page · 13× htmldate', kind: 'bars',
      data: {
        caption: 'ms per page, lower is better',
        rows: [['yolowhtml', r(0.31, 11.74), '0.31', true], ['htmldate fast', r(2.0, 11.74), '2.00', 'muted'], ['htmldate ext', r(4.04, 11.74), '4.04', 'muted'], ['trafilatura', r(9.79, 11.74), '9.79', 'muted'], ['newspaper4k', 1, '11.74', 'muted']],
      },
      take: 'One scan checks eight numeric date forms at once, natural-language dates are searched only near four-digit years, and ~20 languages of month names are built in.',
      note: 'htmldate set, 1,000 held-out pages, i7-10700. F1 ties htmldate extensive (0.945).',
    },
    {
      chip: 'MY DESIGN', source: 'markdown/escape.rs · math.rs', title: 'Escape only what would format',
      result: 'structure F1 1.000 · 0.19 ms · 10.3× Turndown', kind: 'bars',
      data: {
        caption: 'structure F1 on 15 element types',
        rows: [['yolowhtml', 1, '1.000', true], ['markdownify', 0.936, '0.936', 'muted'], ['Defuddle', 0.912, '0.912', 'muted'], ['html2text', 0.852, '0.852', 'muted'], ['Turndown', 0.799, '0.799', 'muted']],
      },
      take: 'A character is escaped only if Markdown would really read it as syntax in that position. MathML becomes LaTeX; tables and code stay intact.',
      note: 'My generated set: 600 documents, 15 structure types; a saturated score, i7-10700.',
    },
    {
      chip: 'MY MODEL', source: 'CHANGELOG 0.1.3 · 0.2.0', title: 'A two-stage block model',
      result: 'WebMainBench F1 0.8530 → 0.8677 → 0.8795', kind: 'delta',
      data: { caption: 'WebMainBench 545, paired tests', range: [0.84, 0.885], rows: [['0.1.3', 0.853, 0.8677, '0.0004'], ['0.2.0', 0.8677, 0.8795, '0.0038']] },
      take: 'Stage 1 scores each block from 122 features; stage 2 pulls neighbours and template groups together by tree distance before the cut.',
      note: '0.2.0 also changed features and training data. p from paired bootstrap and sign-flip tests.',
    },
    {
      chip: 'MY RULE', source: 'article.rs · lib.rs', title: 'Narrow only when it is safe',
      result: 'narrowing helps above 0.5× of the reference', kind: 'bars',
      data: {
        caption: 'F1 by narrowed length ÷ reference length',
        rows: [['cut, ≥ 0.5×', 0.685, '0.67–0.70', 'blue'], ['keep, ≥ 0.5×', 0.565, '0.56–0.57', 'muted'], ['cut, < 0.5×', 0.24, '0.24', 'muted'], ['keep, < 0.5×', 0.5, '0.50', 'blue']],
        footer: 'below half the reference length, narrowing cuts too much',
      },
      take: 'Each cascade stage may only rule pages out, never confirm them; narrowing to the article happens only where the measurements said it helps.',
      note: 'Older version: 368 pages where both modes differ (WebMainBench 800, WCXB 2,006).',
    },
    {
      chip: 'MY ESTIMATE', source: 'CHANGELOG 0.1.2', title: 'Bound <noscript> before re-parsing',
      result: '410 KB app shell: 1.14 → 0.48 ms/page', kind: 'cols',
      data: { caption: 'ms per page, same output', legend: ['before', 'after'], groups: [['410 KB app shell', 1.14, 0.48, '1.14', '0.48']] },
      take: 'First bound how many words <noscript> could add; if it cannot reach the threshold, the page is not parsed again.',
      note: 'Output identical before and after.',
    },
    {
      chip: 'MY INDEX', source: 'outline.rs', title: 'Subtrees as pre-order intervals',
      result: 'perf gate: blog −19%, wiki −31%', kind: 'cols',
      data: { caption: 'relative time, same output bytes', legend: ['before', 'after'], groups: [['blog', 1, 0.81, '1.00', '0.81'], ['wiki', 1, 0.69, '1.00', '0.69']] },
      take: 'Each node stores [pre, end), so "is inside" becomes two integer compares instead of a subtree walk.',
      note: 'Repository perf gate, output bytes identical.',
    },
    {
      chip: 'MY CALIBRATION', source: 'text.rs', title: 'Token counts without a tokenizer',
      result: '80% of pages within 0.79–1.29× of o200k', kind: 'band',
      data: {
        caption: 'estimate ÷ o200k_base count', range: [0.6, 1.4], ref: 1, refLabel: '1×', ticks: [0.75, 1.25],
        rows: [['Latin', 0.79, 1.29, 1.07, '80% of pages · median ~7% high'], ['CJK', 0.75, 1.25, null, '96% of pages within ±25%']],
      },
      take: 'A per-script estimate, calibrated against o200k_base, sizes context budgets without loading a tokenizer.',
      note: 'Evaluation set of 581 pages; figures from the source comments.',
    },
  ],
};

export const yolowpdf = {
  slug: 'yolowpdf', seconds: 4.3, offset: 1.7, name: 'yolowpdf', tag: 'PDF → MARKDOWN',
  stat: '2,636.6 pages/s', statNote: 'born-digital · exploratory run',
  chapters: [
    {
      chip: 'THE RESULT', source: 'report 2026-12-02 §1', title: 'Born-digital PDF at 2,636 pages/s',
      result: '402× pymupdf4llm · score 0.695 vs 0.489', kind: 'bars',
      data: {
        caption: 'olmOCR-bench, 1,269 pages',
        rows: [['yolowpdf', 1, '2,637 p/s', true], ['pymupdf4llm', r(1, 402), '6.6 p/s', 'muted'], ['score: mine', 0.695, '0.695', true], ['score: pymu', 0.489, '0.489', 'muted']],
        footer: 'peak memory 23.95 MB · 25× less',
      },
      take: 'Native Rust parsing, fonts and layout; OCR only where a page needs it. CPU and GPU produce identical scores.',
      note: '0.481 s for 1,269 pages. Exploratory: uses the unverified FAST_MATH prefilter.',
    },
    {
      chip: 'MY GEOMETRY', source: 'math/spatial.rs', title: 'Rebuild math from 2-D geometry',
      result: 'arxiv_math 0.088 → 0.651', kind: 'flow',
      data: {
        caption: 'glyph boxes + a rule → LaTeX',
        nodes: [[40, 162, 70, 24, 'a + b', false, 0], [40, 212, 70, 24, 'c', false, 1], [196, 186, 166, 26, '\\frac{a+b}{c}', true, 3]], arrows: [[122, 199, 192, 199]],
        notes: [[30, 205, '──────────', 'hot', 'start', 1], [126, 190, 'bar owns both', 'small', 'start', 2], [22, 262, 'bars recovered from 1×1 ImageMasks stretched by the CTM', 'small', 'start', 4]],
      },
      take: 'Fraction bars are consumed narrowest first, so nesting falls out; the math axis rules out tall brackets; the rebuilt formula goes back in as one glyph.',
      note: 'olmOCR-bench, 1,269 pages; whole 0.2.0 release (with HMM segmentation), not one change.',
    },
    {
      chip: 'MY EXECUTOR', source: 'exec.rs · report §3b', title: 'Keep the whole OCR batch on the GPU',
      result: '2.94–3.77× faster · same weights, same scores', kind: 'cols',
      data: { caption: 'GPU + formula runtime, seconds', legend: ['0.2', '0.3'], groups: [['v2 suite', 367.7, 125.2, '367.7', '125.2'], ['Paddle suite', 882.4, 234.0, '882.4', '234.0']] },
      take: 'One model code path is generic over an executor: on CPU it runs directly, on GPU tensors stay in VRAM and batch sizes come from a dry run of the real forward pass.',
      note: 'GTX 1070 (sm_61), same machine, GPU busy 99.7%. Release-level gain; kernels are my own PTX.',
    },
    {
      chip: 'MY MODELS', source: 'report 2026-11-26', title: 'Smaller models, multi-token decode',
      result: '892 → 109.6 MB · 2.40× faster · −58% memory', kind: 'cols',
      data: { caption: 'upstream suite → v2 suite with MTP-4', legend: ['upstream', 'v2'], groups: [['models (MB)', 892, 109.6, '892', '109.6'], ['GPU run (s)', 882.4, 367.7, '882.4', '367.7'], ['peak (MB)', 2225, 938.5, '2,225', '938.5']] },
      take: 'Retrained layout and formula models; the formula decoder proposes four tokens and verifies them in one pass, matching greedy output.',
      note: 'GTX 1070. The cost, as reported: olmocr-scans score 0.543 → 0.480.',
    },
    {
      chip: 'MY LAYOUT', source: 'report 2026-12-02 §4', title: 'No formulas on plain text pages',
      result: 'false formula boxes 600 → 1 on 98 pages', kind: 'cols',
      data: { caption: 'old_scans, text-only pages', legend: ['v2', 'v4'], groups: [['false $$ boxes', 600, 1, '600', '1'], ['old_scans score', 0.1559, 0.1863, '0.156', '0.186']] },
      take: 'The v4 layout model stops inventing display math on text-only scans, so the formula model is no longer called there.',
      note: 'olmocr-scans, GTX 1070, 0 fallbacks. More conservative on dense exercise pages.',
    },
    {
      chip: 'MY DERIVATION', source: 'timeout.rs', title: 'Timeouts from extreme values',
      result: 'no leave-one-out false kill · margin ≥ 6.6×', kind: 'curve',
      data: {
        caption: 'log tail of parse-time residuals (illustrative)',
        pts: Array.from({ length: 40 }, (_, i) => { const u = i / 39, x = u * 8; return [u, 1 + (x <= 1.97 ? -1.5 * (x / 1.97) ** 2 : -1.5 - (x - 1.97)) / 8]; }),
        mark: [6.57 / 8, 1 - 6.1 / 8, 'q ≈ 6.6 σ (n = 100)'], xlabel: 'residual σ →', ylabel: 'ln P', row: [['threshold u', '1.97 σ'], ['scale m', '1.00 σ'], ['prior', '1,859 runs']],
      },
      take: 'Peaks over a threshold give the tail; the time limit is the quantile at δ/n, so a big document is not killed just for being big.',
      note: 'Prior of 1,859 timed runs; figures from code comments and unit tests.',
    },
    {
      chip: 'MY RULE', source: 'layout/furniture.rs', title: 'Headers that count pages',
      result: 'folio − page index constant ⇒ running header', kind: 'pages',
      data: { caption: 'running headers across consecutive pages', pages: [['§2 · 37', 3], ['§2 · 38', 4], ['§2 · 39', 5], ['§2 · 40', 6]], result: '37 − 3 = 38 − 4 = … = 34 → header' },
      take: 'A line whose number grows with the page index on three or more pages is a header or footer, even when its text changes.',
      note: 'Rule only; the repo has no separate measurement for it.',
    },
    {
      chip: 'MY CHECK', source: 'quality.rs', title: 'Re-route pages by Wilson bound',
      result: 'Wilson lower bound > δ ⇒ OCR re-check', kind: 'intervals',
      data: { caption: 'defect rate k/n per page with its Wilson interval', rows: [['page 1', 0.0, 0.01, 0.04, false], ['page 2', 0.01, 0.05, 0.14, false], ['page 3', 0.09, 0.2, 0.33, true], ['page 4', 0.0, 0.02, 0.06, false]], delta: 0.05, deltaLabel: 'δ' },
      take: 'A page goes back to OCR only if even the lower confidence bound of its defect rate is above δ, so short pages are not re-routed on noise.',
      note: 'Rule only; the repo has no separate measurement for it.',
    },
  ],
};

export const yolowsyntax = {
  slug: 'yolowsyntax', seconds: 5.4, offset: 1.6, name: 'yolowsyntax', tag: 'TREE-SITTER RUNTIME',
  stat: '2.73–5.25× C tree-sitter', statNote: '8 languages · 64 KiB',
  chapters: [
    {
      chip: 'MY REWRITE', source: 'benchmarks/README.md', title: 'From behind C to up to 5× ahead',
      result: 'vs C tree-sitter: 0.83–1.75× → 2.73–5.25×', kind: 'ladder',
      data: {
        caption: 'speed vs C tree-sitter, 8 languages', xs: ['0.1.0', '0.1.2', '0.2.1'], max: 6, tick: 2, base: 1, baseLabel: 'C = 1×',
        series: [['C 5.25×', [1.75, 4.02, 5.25], true], ['Go', [0.87, 2.2, 2.76]], ['Java', [0.83, 2.36, 3.24]], ['Python', [1.0, 2.25, 3.12]], ['JavaScript', [1.01, 2.47, 2.99]], ['TypeScript', [0.94, 2.29, 2.73]], ['Rust', [0.98, 2.6, 3.14]], ['Bash', [1.22, 1.95, 2.98]]],
        notes: [[3.1, 'others ≈3×']],
      },
      take: 'Lexer rebuilt as fused DFAs with SIMD self-loops; an Elkhound-style fast path while only one parse version is alive; AVX2 across the whole loop.',
      note: 'i7-10700, one core, 64 KiB concatenated corpus. In 0.1.0, 4 of 8 languages were slower than C.',
    },
    {
      chip: 'MY DESIGN', source: 'outline() · tests/extract.rs', title: 'Lossless outlines from the arena',
      result: 'extraction overhead 3.1–10.3× smaller', kind: 'cols',
      data: { caption: 'ms on top of parsing, 64 KiB', legend: ['0.1.2', '0.2.1'], groups: [['C', 1.755, 0.509, '1.76', '0.51'], ['Go', 2.08, 0.471, '2.08', '0.47'], ['Rust', 2.603, 0.491, '2.60', '0.49'], ['Bash', 2.055, 0.2, '2.06', '0.20']] },
      take: 'Walk top-level nodes in the parse arena, cut the source into sections that concatenate back to the original byte for byte; 32 languages.',
      note: 'Approximate (outline minus parse time). Real files: up to 18× smaller.',
    },
    {
      chip: 'MY LAYOUT', source: 'CHANGELOG 0.2.0', title: '32-byte nodes, 8-byte stack edges',
      result: 'total peak RSS −12.1% across 41 languages', kind: 'cols',
      data: { caption: 'peak RSS, MiB', legend: ['0.1.2', '0.2.1'], groups: [['41 langs total', 434.6, 381.8, '434.6', '381.8'], ['C#', 16.2, 12.3, '16.2', '12.3'], ['Verilog', 18.2, 13.9, '18.2', '13.9']] },
      take: 'A node is half a cache line, stack edges are 8 bytes and tables stream in on demand.',
      note: 'VmHWM, same harness. 7 of 41 languages rose; still above C tree-sitter.',
    },
    {
      chip: 'MY PIPELINE', source: 'ts-convert · PSLG2', title: 'Parse tables as data, not C',
      result: '41 grammar tables: 9.23 → 4.51 MB', kind: 'bars',
      data: {
        caption: 'all 41 tables: 0.1.0 → 0.1.1 → 0.2.0',
        rows: [['zlib', 1, '9.23 MB', 'muted'], ['zstd 19', r(6.52, 9.23), '6.52 MB', 'blue'], ['yolowzstd 22', r(4.51, 9.23), '4.51 MB', true]],
        footer: '.crate package 6.28 → 3.96 MiB',
      },
      take: 'A converter turns each grammar\'s parser.c into a compact PSLG2 table file, so no C compiler is needed and tables load as data.',
      note: 'Raw .pslg byte-identical across versions; the last step uses my yolowzstd.',
    },
    {
      chip: 'MY TABLE', source: 'html.rs', title: 'HTML tags resolved at compile time',
      result: 'html parse 16.8 → 3.9 ms (4.3×)', kind: 'cols',
      data: { caption: 'parse time, ms, 64 KiB', legend: ['0.1.2', '0.2.1'], groups: [['html', 16.827, 3.909, '16.8', '3.9'], ['vue', 4.101, 1.836, '4.1', '1.8'], ['svelte', 44.388, 23.906, '44.4', '23.9']] },
      take: 'The external scanner looks tag names up in a table built at compile time instead of comparing strings at run time.',
      note: 'Whole-release delta: lexer and parser changed in the same release.',
    },
    {
      chip: 'THE CHECK', source: 'local corpus record', title: 'Every upstream corpus case passes',
      result: '5,875 / 5,875 corpus cases · 41 languages', kind: 'cells',
      data: { caption: 'upstream tree-sitter corpus, one cell per language', total: 41, cols: 14, size: 18, gap: 4, hotColor: 'green', result: '41 / 41 grammars green' },
      take: 'Trees are compared with the upstream corpus for each of the 41 bundled grammars.',
      note: 'Local record, not a CI run.',
    },
  ],
};

export const yolowdoc = {
  slug: 'yolowdoc', seconds: 3.7, offset: 2.9, name: 'yolowdoc', tag: 'OFFICE → MARKDOWN · NO C',
  stat: '2.1–9.3× vs 0.1.1', statNote: '16 workloads · one core',
  chapters: [
    {
      chip: 'THE RESULT', source: 'README · CHANGELOG 0.2.0', title: 'Zero C dependencies, 2.1–9.3× faster',
      result: 'ZIP, Inflate, CRC, SHA-256, XML, OLE, SQLite: mine', kind: 'bars',
      data: {
        caption: 'speedup vs my 0.1.1, selected workloads',
        rows: [['xlsx shared', r(9.28, 9.3), '9.28×', true], ['docx 40 img', r(6.4, 9.3), '6.40×', 'blue'], ['xlsx 4000×8', r(5.26, 9.3), '5.26×', 'blue'], ['csv 10k rows', r(3.01, 9.3), '3.01×', 'blue'], ['csv 64 MB', r(2.61, 9.3), '2.61×', 'blue']],
      },
      take: 'Office, ODF, EPUB, mail, SQLite, archives and old binary formats to Markdown, with every container and decoder written in Rust.',
      note: 'i7-10700, one pinned core, p50; output bytes identical to 0.1.1 on all 16 workloads.',
    },
    {
      chip: 'MY RULE', source: 'csv.rs', title: 'CSV cells that need no escaping',
      result: 'csv_10000r 2.094 → 0.695 ms (3.01×)', kind: 'flow',
      data: {
        caption: 'one SIMD pass gives four bitmaps per 64 B',
        nodes: [[22, 162, 76, 24, 'struct', false, 0], [104, 162, 76, 24, 'quote', false, 0], [186, 162, 76, 24, 'hard', false, 0], [268, 162, 76, 24, 'space', false, 0], [22, 214, 322, 26, 'hard & M = 0  ∧  no double space  →  copy', true, 2]],
        arrows: [[183, 190, 183, 210]],
        notes: [[22, 262, 'identical output, so no escape scan', 'small', 'start', 3]],
      },
      take: 'If a field has no hard bytes and no doubled spaces, its Markdown equals its input, so it is copied with memcpy. Fields across 64 B windows join two bitmaps.',
      note: 'Whole CSV pipeline vs 0.1.1, not this rule alone. i7-10700, one core.',
    },
    {
      chip: 'MY BUDGET', source: 'budget.rs · md.rs', title: 'One output budget for every format',
      result: '64 MB CSV returns in 37 ms under a 16 MiB budget', kind: 'cols',
      data: { caption: 'csv_1M_rows, 0.1.1 → 0.2.0', legend: ['0.1.1', '0.2.0'], groups: [['latency (ms)', 97.3, 37.3, '97.3', '37.3']] },
      take: 'One thread-local byte counter for the whole conversion; when it runs out, the XML reader reports end of document and every format stops naturally.',
      note: 'A 434 KB DOCX can expand to 81 MB of Markdown; truncation keeps table rows whole.',
    },
    {
      chip: 'MY PROOF', source: 'xlsx/numfmt.rs', title: 'Skip the float round-trip',
      result: 'XLSX 4.57–5.26× vs 0.1.1', kind: 'cols',
      data: { caption: 'XLSX latency, ms', legend: ['0.1.1', '0.2.0'], groups: [['200×6', 0.603, 0.132, '0.60', '0.13'], ['4000×8', 15.212, 2.89, '15.2', '2.89'], ['25000×4', 46.726, 9.799, '46.7', '9.80']] },
      take: 'With ≤ 14 significant digits, half an ULP stays below half a unit in the 15th digit, so normalising the decimal string equals parse-then-format.',
      note: 'Whole XLSX pipeline. Equality is checked by a test against the f64 path.',
    },
    {
      chip: 'MY SCHEDULE', source: 'hw/sha256.rs', title: 'Sort before multi-buffer SHA-256',
      result: 'docx with 40 images 2.720 → 0.425 ms (6.40×)', kind: 'cols',
      data: { caption: 'media_40img: DOCX with 40 × 16 KiB PNG, ms', legend: ['0.1.1', '0.2.0'], groups: [['latency (ms)', 2.72, 0.425, '2.720', '0.425']] },
      take: 'Inputs are sorted by length and grouped by lane count so no lane idles; machines with SHA-NI hash one input at a time instead.',
      note: 'Includes my ZIP, Inflate and CRC in the same number. i7-10700 has no SHA-NI.',
    },
  ],
};

export const crates = [yolow64, yolowzstd, yolowhtml, yolowpdf, yolowsyntax, yolowdoc];
