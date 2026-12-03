// Chapter cards: each chapter shows one mechanism, its headline result, a small animated diagram,
// how it works, and the measurement conditions. Standard library only; chapters cycle with CSS keyframes.
// Two layouts share the same diagrams: `card` (380 wide, for the crate grid) and `hero` (800 wide).

const SECONDS = 7;

export function palette(theme) {
  return theme === 'dark'
    ? { bg: '#0d1117', panel: '#161b22', line: '#30363d', text: '#e6edf3', muted: '#9da7b3', accent: '#f0883e', blue: '#58a6ff', green: '#56d364', red: '#ff7b72', soft: '#1f2a37', chip: '#2d1d0f' }
    : { bg: '#ffffff', panel: '#f6f8fa', line: '#d0d7de', text: '#1f2328', muted: '#57606a', accent: '#bc4c00', blue: '#0969da', green: '#1a7f37', red: '#cf222e', soft: '#eaf1fb', chip: '#fff1e5' };
}

export const esc = (x) => String(x).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

// Drawing kit bound to one theme; diagrams receive it so they never hard-code colors.
export function kit(c) {
  const t = (x, y, v, cls = 'body', a = 'start', extra = '') => `<text x="${x}" y="${y}" class="${cls}" text-anchor="${a}"${extra}>${esc(v)}</text>`;
  const rect = (x, y, w, h, fill = c.panel, stroke = c.line, rx = 6, extra = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}" stroke="${stroke}"${extra}/>`;
  const line = (x1, y1, x2, y2, color = c.line, extra = '') => `<path d="M${x1} ${y1}L${x2} ${y2}" stroke="${color}" fill="none" stroke-width="1.4" ${extra}/>`;
  const dot = (x, y, r = 4, color = c.accent, extra = '') => `<circle cx="${x}" cy="${y}" r="${r}" fill="${color}"${extra}/>`;
  const trace = (d, col = c.accent, w = 2.2) => `<path d="${d}" fill="none" stroke="${col}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" class="trace" pathLength="1"/>`;
  const arrow = (x1, y1, x2, y2) => line(x1, y1, x2, y2, c.blue, 'class="signal" marker-end="url(#arrow)"');
  // A box that fades in; `d` staggers it (0..5) inside the chapter.
  const box = (x, y, w, h, v, { hot = false, d = 0, cls } = {}) =>
    `<g class="step d${d}">${rect(x, y, w, h, hot ? c.soft : c.panel, hot ? c.accent : c.line, 5)}${t(x + w / 2, y + h / 2 + 4.5, v, cls || (hot ? 'hot' : 'mono'), 'middle')}</g>`;
  const step = (inner, d = 0) => `<g class="step d${d}">${inner}</g>`;
  const meter = (x, y, w, h, fill) => `<g class="meter">${rect(x, y, Math.max(w, 0.01), h, fill, 'none', 3)}</g>`;
  const vmeter = (x, y, w, h, fill) => `<g class="vmeter">${rect(x, y, w, Math.max(h, 0.01), fill, 'none', 3)}</g>`;
  const pulse = (inner) => `<g class="pulse">${inner}</g>`;
  return { c, t, rect, line, dot, trace, arrow, box, step, meter, vmeter, pulse };
}

const LAYOUTS = {
  card: { W: 380, H: 414 },
  hero: { W: 800, H: 340 },
};

function css(c, n, hero) {
  const total = n * SECONDS;
  let s = `.bg{fill:${c.bg};stroke:${c.line}}text{font-family:system-ui,-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif;fill:${c.text}}`
    + `.name{font-size:19px;font-weight:700;letter-spacing:-.4px}.tag{font:600 9.5px ui-monospace,SFMono-Regular,Menlo,monospace;letter-spacing:1.4px;fill:${c.accent}}`
    + `.chip{font:600 10px ui-monospace,SFMono-Regular,Menlo,monospace;letter-spacing:.6px;fill:${c.accent}}.cite{font-size:11px;fill:${c.muted}}`
    + `.heading{font-size:16.5px;font-weight:650;letter-spacing:-.3px}.result{font:650 12.5px ui-monospace,SFMono-Regular,Menlo,monospace;fill:${c.accent}}`
    + `.body{font-size:12px}.take{font-size:11.6px;fill:${c.text}}.takelabel{font:700 9.5px ui-monospace,monospace;letter-spacing:1.2px;fill:${c.green}}.note{font-size:10px;fill:${c.muted}}`
    + `.small{font-size:10.5px;fill:${c.muted}}.mono{font:11.5px ui-monospace,SFMono-Regular,Menlo,monospace}.hot{font:600 11.5px ui-monospace,SFMono-Regular,Menlo,monospace;fill:${c.accent}}`
    + `.big{font:650 19px ui-monospace,SFMono-Regular,Menlo,monospace}.stat{font:600 11px ui-monospace,monospace;fill:${c.text}}.statmuted{font:11px ui-monospace,monospace;fill:${c.muted}}.bad{font:600 11px ui-monospace,monospace;fill:${c.red}}`
    + `.scene{opacity:0}.scene0{opacity:1}`;
  if (hero) {
    s += `.name{font-size:26px;letter-spacing:-.5px}.tag{font-size:12px;letter-spacing:1.8px}.chip{font-size:11px}.cite{font-size:12px}`
      + `.heading{font-size:20px;letter-spacing:-.4px}.result{font-size:15.5px}.take{font-size:13.6px}.takelabel{font-size:10.5px}.note{font-size:11.5px}.stat{font-size:12.5px}.statmuted{font-size:12.5px}`;
  }
  const f = 1.2;
  for (let i = 0; i < n; i++) {
    const a = (i * 100) / n, b = ((i + 1) * 100) / n;
    const k = i === 0
      ? `0%,${b - f}%{opacity:1}${b}%{opacity:0}${100 - f}%{opacity:0}100%{opacity:1}`
      : `0%,${a}%{opacity:0}${a + f}%,${b - f}%{opacity:1}${b}%,100%{opacity:0}`;
    s += `@keyframes scene${i}{${k}}.scene${i}{animation:scene${i} ${total}s linear infinite}`;
  }
  // Per-chapter staging: steps fade in one after another, meters grow, traces draw.
  const pct = (sec) => (sec * 100) / total;
  s += `@keyframes signalMove{to{stroke-dashoffset:-18}}@keyframes pulse{0%,100%{opacity:1}50%{opacity:.35}}`
    + `.meter{transform-box:fill-box;transform-origin:left center}.vmeter{transform-box:fill-box;transform-origin:center bottom}.trace{stroke-dasharray:1}.signal{stroke-dasharray:5 4;animation:signalMove 2.4s linear infinite}.pulse{animation:pulse 1.6s ease-in-out infinite}`;
  for (let d = 0; d < 6; d++) {
    const st = 0.25 + d * 0.55;
    s += `@keyframes st${d}{0%,${pct(st)}%{opacity:0;transform:translateY(5px)}${pct(st + 0.35)}%,100%{opacity:1;transform:none}}`;
  }
  s += `@keyframes meterGrow{0%,${pct(0.9)}%{transform:scaleX(0)}${pct(2)}%,100%{transform:scaleX(1)}}@keyframes vmeterGrow{0%,${pct(0.9)}%{transform:scaleY(0)}${pct(2)}%,100%{transform:scaleY(1)}}`
    + `@keyframes traceDraw{0%,${pct(0.6)}%{stroke-dashoffset:1}${pct(2.6)}%,100%{stroke-dashoffset:0}}`;
  for (let i = 0; i < n; i++) {
    const delay = i * SECONDS;
    for (let d = 0; d < 6; d++) s += `.scene${i} .d${d}{animation:st${d} ${total}s ${delay}s infinite both}`;
    s += `.scene${i} .meter{animation:meterGrow ${total}s ${delay}s infinite both}.scene${i} .vmeter{animation:vmeterGrow ${total}s ${delay}s infinite both}.scene${i} .trace{animation:traceDraw ${total}s ${delay}s infinite both}`;
  }
  s += `@media(prefers-reduced-motion:reduce){.scene,.scene *{animation:none!important}.scene{opacity:0}.scene0{opacity:1}.trace{stroke-dashoffset:0}.signal{stroke-dasharray:none}}`;
  return s;
}

// Wrap text into at most `max` lines of roughly `width` characters.
function wrap(s, width, max, what) {
  const words = s.split(' '), out = [''];
  for (const w of words) {
    const cur = out[out.length - 1];
    if ((cur + ' ' + w).trim().length > width && cur) out.push(w); else out[out.length - 1] = (cur + ' ' + w).trim();
  }
  if (out.length > max) throw new Error(`${what} too long for ${max} lines of ${width}: ${s}`);
  return out;
}

function resultText(x, y, w, v, base, anchor) {
  const len = [...v].length, fit = Math.floor(w / (base * 0.61));
  const size = len > fit ? (base * fit) / len : base;
  return `<text x="${x}" y="${y}" class="result" text-anchor="${anchor}" style="font-size:${size.toFixed(2)}px">${esc(v)}</text>`;
}

export function renderCard(spec, theme, diagrams, layout = 'card') {
  const hero = layout === 'hero';
  const { W, H } = LAYOUTS[layout];
  const c = palette(theme), k = kit(c), { t, rect, line } = k;
  const n = spec.chapters.length;
  const takeLabel = spec.takeLabel || 'HOW IT WORKS';
  const label = `${spec.name}: ${spec.chapters.map((ch) => `${ch.title} (${ch.result})`).join('; ')}`;
  const desc = spec.chapters.map((ch) => `${ch.title}: ${ch.result}. ${ch.take} ${ch.note}`).join(' ');
  let out = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(label)}">`
    + `<title>${esc(`${spec.name} — ${spec.tag}`)}</title><desc>${esc(desc)}</desc>`
    + `<defs><marker id="arrow" markerWidth="7" markerHeight="7" refX="6" refY="3" orient="auto"><path d="M0 0L6 3L0 6Z" fill="${c.blue}"/></marker></defs>`
    + `<style>${css(c, n, hero)}</style><rect class="bg" x=".5" y=".5" width="${W - 1}" height="${H - 1}" rx="${hero ? 14 : 12}"/>`;
  out += hero
    ? t(27, 38, spec.name, 'name') + t(W - 27, 35, spec.tag, 'tag', 'end') + line(26, 54, W - 26, 54)
    : t(18, 31, spec.name, 'name') + t(W - 18, 29, spec.tag, 'tag', 'end') + line(18, 44, W - 18, 44);

  spec.chapters.forEach((ch, i) => {
    const draw = diagrams[ch.kind];
    if (!draw) throw new Error(`unknown diagram kind ${ch.kind}`);
    const counter = `${String(i + 1).padStart(2, '0')} / ${String(n).padStart(2, '0')}`;
    out += `<g class="scene scene${i}">`;
    if (hero) {
      const chipW = 10 + ch.chip.length * 7.3;
      out += rect(27, 68, chipW, 19, c.chip, 'none', 4) + t(27 + chipW / 2, 81.5, ch.chip, 'chip', 'middle') + t(35 + chipW, 81.5, ch.source, 'cite')
        + t(27, 116, ch.title, 'heading')
        + rect(27, 128, 366, 32, c.panel, c.line, 6) + resultText(39, 149.5, 342, ch.result, 15.5, 'start')
        + t(27, 184, takeLabel, 'takelabel');
      wrap(ch.take, 54, 3, 'take').forEach((ln, j) => { out += t(27, 203 + j * 18, ln, 'take'); });
      wrap(ch.note, 62, 2, 'note').forEach((ln, j) => { out += t(27, 263 + j * 15, ln, 'note'); });
      out += `<g transform="translate(401 -75) scale(1.05)">${draw(k, ch.data || {})}</g>`
        + t(W - 27, 318, counter, 'small', 'end');
      for (let j = 0; j < n; j++) out += rect(W - 27 - 52 - (n - j) * 24 + 4, 313, 20, 4, j === i ? c.accent : c.line, 'none', 2);
    } else {
      const chipW = 8 + ch.chip.length * 6.6;
      out += rect(18, 55, chipW, 17, c.chip, 'none', 4) + t(18 + chipW / 2, 67.5, ch.chip, 'chip', 'middle') + t(24 + chipW, 67.5, ch.source, 'cite')
        + t(18, 95, ch.title, 'heading')
        + rect(18, 105, W - 36, 27, c.panel, c.line, 5) + resultText(W / 2, 123, W - 48, ch.result, 12.5, 'middle')
        + `<g>${draw(k, ch.data || {})}</g>`
        + t(18, 302, takeLabel, 'takelabel');
      wrap(ch.take, 60, 3, 'take').forEach((ln, j) => { out += t(18, 317 + j * 14, ln, 'take'); });
      wrap(ch.note, 68, 2, 'note').forEach((ln, j) => { out += t(18, 363 + j * 12.5, ln, 'note'); });
      out += t(W - 24 - n * 15, 302, counter, 'small', 'end');
      for (let j = 0; j < n; j++) out += rect(W - 18 - (n - j) * 15 + 3, 297, 12, 3, j === i ? c.accent : c.line, 'none', 1.5);
    }
    out += '</g>';
  });
  if (hero) {
    out += line(26, 296, W - 26, 296) + t(27, 318, spec.stat, 'stat') + t(27 + spec.stat.length * 7.7 + 8, 318, spec.statNote, 'statmuted');
  } else {
    out += line(18, 386, W - 18, 386) + t(18, 404, spec.stat, 'stat') + t(18 + spec.stat.length * 6.7 + 6, 404, spec.statNote, 'statmuted');
  }
  return out + '</svg>\n';
}

export const CARD_SIZE = { ...LAYOUTS, SECONDS };
