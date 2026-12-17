/**
 * Zero-dependency V3 Columnar Bitset Client for vflow.live (15,171 playable prompts)
 * Reads Cloudflare-cached static assets directly — $0 backend, <1ms local filtering.
 */
const ORIGIN = process.env.VFLOW_ORIGIN || 'https://vflow.live';
const V3_BASE = `${ORIGIN}/data/v3-20261213/all/`;

let cachedIndex = null;
let cachedSearch = null;
const chunkCache = new Map();
let cachedTools = null;
let cachedSkills = null;

export async function loadV3Index() {
  if (cachedIndex) return cachedIndex;
  const res = await fetch(`${V3_BASE}filter.bin`);
  if (!res.ok) throw new Error(`Failed to fetch vflow V3 index: HTTP ${res.status}`);
  const ab = await res.arrayBuffer();
  const dv = new DataView(ab);
  const hdrLen = dv.getUint32(0, true);
  const hdrPad = dv.getUint32(4, true);
  const header = JSON.parse(new TextDecoder().decode(new Uint8Array(ab, 8, hdrLen)));
  const n = header.n;
  let off = 8 + hdrLen + hdrPad;
  const camMask = new Uint32Array(ab, off, n); off += n * 4;
  const litMask = new Uint32Array(ab, off, n); off += n * 4;
  const catMask = new Uint32Array(ab, off, n); off += n * 4;
  const metaPack = new Uint16Array(ab, off, n);
  cachedIndex = { header, n, chunkSize: header.chunkSize || 512, camMask, litMask, catMask, metaPack };
  return cachedIndex;
}

async function loadSearchLines() {
  if (cachedSearch) return cachedSearch;
  const res = await fetch(`${V3_BASE}search.txt`);
  if (!res.ok) throw new Error(`Failed to fetch search.txt: HTTP ${res.status}`);
  cachedSearch = (await res.text()).split('\n');
  return cachedSearch;
}

async function loadChunk(ci) {
  if (chunkCache.has(ci)) return chunkCache.get(ci);
  const name = `c-${String(ci).padStart(3, '0')}.json`;
  const res = await fetch(`${V3_BASE}chunks/${name}`);
  if (!res.ok) throw new Error(`Failed to fetch chunk ${name}: HTTP ${res.status}`);
  const data = await res.json();
  chunkCache.set(ci, data);
  return data;
}

export async function searchVideoPrompts({ query = '', model = '', camera = '', lighting = '', category = '', limit = 8 } = {}) {
  const idx = await loadV3Index();
  const q = String(query || '').trim().toLowerCase();
  const searchLines = q ? await loadSearchLines() : null;
  const modIdx = model ? idx.header.mod.indexOf(model.toLowerCase()) : -1;
  const camIdx = camera ? idx.header.cam.findIndex((x) => x.toLowerCase().includes(camera.toLowerCase())) : -1;
  const litIdx = lighting ? idx.header.lit.findIndex((x) => x.toLowerCase().includes(lighting.toLowerCase())) : -1;
  const catIdx = category ? idx.header.catslug.findIndex((x) => x.toLowerCase().includes(category.toLowerCase())) : -1;
  const cm = camIdx >= 0 ? (1 << camIdx) >>> 0 : 0;
  const lm = litIdx >= 0 ? (1 << litIdx) >>> 0 : 0;
  const km = catIdx >= 0 ? (1 << catIdx) >>> 0 : 0;
  const cap = Math.max(1, Math.min(25, Number(limit) || 8));

  const hits = [];
  for (let i = 0; i < idx.n; i++) {
    if (modIdx >= 0 && (idx.metaPack[i] & 15) !== modIdx) continue;
    if (cm && (idx.camMask[i] & cm) === 0) continue;
    if (lm && (idx.litMask[i] & lm) === 0) continue;
    if (km && (idx.catMask[i] & km) === 0) continue;
    if (q && searchLines && !(searchLines[i] || '').includes(q)) continue;
    hits.push(i);
    if (hits.length >= cap) break;
  }

  const cs = idx.chunkSize;
  const chunksNeeded = [...new Set(hits.map((i) => Math.floor(i / cs)))];
  await Promise.all(chunksNeeded.map(loadChunk));

  const results = hits.map((rowIdx) => {
    const ci = Math.floor(rowIdx / cs);
    const ch = chunkCache.get(ci);
    const r = ch.r[rowIdx - ci * cs];
    const author = ch.a[r[3]] || ['creator', ''];
    const mod = idx.header.mod[idx.metaPack[rowIdx] & 15] || 'seedance-2-5';
    const catCandidates = [];
    let k = idx.catMask[rowIdx];
    while (k) {
      const lsb = k & -k;
      const bit = 31 - Math.clz32(lsb);
      if (idx.header.catslug[bit]) catCandidates.push(idx.header.catslug[bit]);
      k &= k - 1;
    }
    const primaryCat = catCandidates[0] || 'cinematic-realistic';
    const videoUrl = r[4] ? (r[4].startsWith('http') ? r[4] : `https://video.twimg.com${r[4]}`) : '';
    return {
      title: r[1],
      model: mod,
      categories: catCandidates.length ? catCandidates : [primaryCat],
      author_handle: `@${author[0]}`,
      duration_sec: r[6] || null,
      published_date: r[5] ? String(r[5]).replace(/^(\d{4})(\d{2})(\d{2})$/, '$1-$2-$3') : null,
      vflow_url: `${ORIGIN}/prompts/${mod}/${primaryCat}/${r[0]}/`,
      alternate_category_urls: catCandidates.slice(1).map((c) => `${ORIGIN}/prompts/${mod}/${c}/${r[0]}/`),
      video_url: videoUrl,
    };
  });

  return { total_indexed: idx.n, returned: results.length, results };
}

export async function getPromptDetail(url) {
  const safe = String(url || '').trim();
  if (!safe.startsWith(`${ORIGIN}/prompts/`)) {
    throw new Error(`URL must start with ${ORIGIN}/prompts/`);
  }
  const res = await fetch(safe);
  if (!res.ok) throw new Error(`HTTP ${res.status} fetching ${safe}`);
  const html = await res.text();
  const promptMatch = html.match(/<pre class="prompt" id="prompt-body"[^>]*>([\s\S]*?)<\/pre>/);
  const titleMatch = html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/);
  const decode = (s) => String(s || '').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;/g, "'");
  return {
    url: safe,
    title: decode((titleMatch?.[1] || '').replace(/<[^>]+>/g, '').trim()),
    prompt: decode(promptMatch?.[1] || '').trim(),
  };
}

export function convertPromptModel({ prompt = '', target = 'veo-3' } = {}) {
  let text = String(prompt || '').trim();
  const t = String(target || 'veo-3').toLowerCase();
  const notes = [];
  let negative_prompt = null;

  const negs = [];
  text = text.replace(/--no\s+([^\n]+)/gi, (_, g) => { negs.push(g.trim()); return ''; });
  text = text.replace(/(?:negative\s*prompt|avoid)\s*[:：]\s*([^\n]+)/gi, (_, g) => { negs.push(g.trim()); return ''; });
  const arMatch = text.match(/--ar\s+(\d+:\d+)/i);
  if (arMatch) {
    text = text.replace(/--(?:ar|v|stylize|chaos|s|c|q|iw)\s+\S+/gi, '');
    notes.push(`Converted --ar ${arMatch[1]} to natural framing spec.`);
  }
  if (['veo-3', 'ltx-2-5', 'sora-2', 'wan-3', 'seedance-2-0'].includes(t)) {
    let bi = 0;
    const tsRe = /\b\d+\s*s\s*[-–]\s*\d+\s*s\s*[:：]?/gi;
    if (tsRe.test(text)) {
      tsRe.lastIndex = 0;
      text = text.replace(tsRe, () => (++bi === 1 ? 'Opening shot:' : 'Then:'));
      notes.push(`Converted second-level timestamps to sequential beats for ${t}.`);
    }
  }
  if (t === 'veo-3') {
    text = text.replace(/(?:^|(?<=[.!?])\s*)(?:(?:no|don't|do\s+not|without|avoid)\s+[^.!?\n]+[.!?]?)/gi, (m) => {
      if (/(?:blur|watermark|subtitle|caption|text|logo|distort|jitter|artifact)/i.test(m)) {
        negs.push(m.trim());
        return '';
      }
      return m;
    }).replace(/\s{2,}/g, ' ').trim();
    if (negs.length) {
      text += (text.endsWith('.') ? '' : '.') + ' Clean unobstructed frame, sharp natural focus, consistent physical motion.';
      notes.push('Google Veo 3 warns against "no/don\'t" — replaced negative clauses with positive visual clarity.');
    }
  } else if (t === 'ltx-2-5') {
    text = text.replace(/^(?:Opening shot|Shot\s*\d+|Then)\s*[:：]\s*/gim, '').replace(/\n+/g, ' ').replace(/\s{2,}/g, ' ').trim();
    notes.push('Flattened into a single continuous present-tense paragraph for LTX-2.5.');
  } else if (t === 'wan-3') {
    negative_prompt = negs.length ? negs.join(', ') : 'blurry, deformed hands, flicker, watermark, subtitle text';
    notes.push('Separated negative_prompt parameter for Wan 3.0 / ComfyUI.');
  }
  if (arMatch && !text.includes(arMatch[1])) text += ` (${arMatch[1]} framing)`;
  return { target: t, converted_prompt: text.trim(), negative_prompt, notes, web_tool: `${ORIGIN}/tools/prompt-translator/` };
}

export function calculateComfyUIVideo({ model = 'ltx-2-5', seconds = 5, fps = 24, width = 1280, height = 720, precision = 'fp8', gpu_vram_gb = 16 } = {}) {
  const specs = {
    'ltx-2-5': { step: 8, rem: 1, resStep: 32, baseGb: { fp16: 22, fp8: 13, gguf: 8.5 } },
    'wan-3':   { step: 4, rem: 1, resStep: 16, baseGb: { fp16: 28, fp8: 16, gguf: 10.5 } },
    'wan-5b':  { step: 4, rem: 1, resStep: 16, baseGb: { fp16: 12, fp8: 8, gguf: 6 } },
    'hunyuan': { step: 4, rem: 1, resStep: 16, baseGb: { fp16: 26, fp8: 15, gguf: 10 } },
  };
  const m = specs[model] || specs['ltx-2-5'];
  const rawF = Math.round((Number(seconds) || 5) * (Number(fps) || 24));
  const frames = Math.max(1, Math.round((rawF - m.rem) / m.step)) * m.step + m.rem;
  const w = Math.max(256, Math.round((Number(width) || 1280) / m.resStep) * m.resStep);
  const h = Math.max(256, Math.round((Number(height) || 720) / m.resStep) * m.resStep);
  const base = m.baseGb[precision] ?? m.baseGb.fp8;
  const estVram = +(base + ((w * h) / (1280 * 720)) * (frames / 121) * 4.2).toFixed(1);
  const gpu = Number(gpu_vram_gb) || 16;
  return {
    model,
    valid_frames: frames,
    stride_rule: `${m.step}n+${m.rem}`,
    actual_seconds: +(frames / (Number(fps) || 24)).toFixed(2),
    snapped_width: w,
    snapped_height: h,
    precision,
    estimated_peak_vram_gb: estVram,
    fits_gpu: estVram <= gpu - 1.5,
    recommended_flags: estVram <= gpu - 1.5 ? ['sage_attention'] : ['block_swap', 'vae_tiling', 'cpu_offload'],
    web_calculator: `${ORIGIN}/tools/comfyui-video-calculator/`,
  };
}

export async function searchVideoToolsAndSkills({ query = '', kind = 'all', no_key_only = false, limit = 10 } = {}) {
  const q = String(query || '').trim().toLowerCase();
  const cap = Math.max(1, Math.min(25, Number(limit) || 10));
  const out = [];
  if (kind === 'all' || kind === 'tools') {
    if (!cachedTools) cachedTools = await fetch(`${ORIGIN}/data/tools-directory-v3.json`).then((r) => r.json());
    for (const x of cachedTools) {
      if (no_key_only && !x.nk) continue;
      if (q && !`${x.n} ${x.repo} ${x.job} ${(x.mod || []).join(' ')}`.toLowerCase().includes(q)) continue;
      out.push({ kind: 'tool', name: x.n, stars: x.st, license: x.lic, no_key_flagged: x.nk, job: x.job, vflow_url: `${ORIGIN}/tools/${x.s}/`, github_url: x.u });
    }
  }
  if (kind === 'all' || kind === 'skills') {
    if (!cachedSkills) cachedSkills = await fetch(`${ORIGIN}/data/skills-directory-v3.json`).then((r) => r.json());
    for (const x of cachedSkills) {
      if (no_key_only && !x.nk) continue;
      if (q && !`${x.n} ${x.repo} ${x.job} ${(x.mod || []).join(' ')}`.toLowerCase().includes(q)) continue;
      out.push({ kind: 'skill', name: x.n, stars: x.st, license: x.lic, no_key_flagged: x.nk, job: x.job, vflow_url: `${ORIGIN}/skills/${x.s}/`, github_url: x.u });
    }
  }
  out.sort((a, b) => (b.stars || 0) - (a.stars || 0));
  return { total_matches: out.length, results: out.slice(0, cap) };
}
