// ==UserScript==
// @name         vflow.live AI Video Prompt Copilot (Kling 4.5, Seedance 2.6, Hailuo, Runway, Grok, ComfyUI)
// @namespace    https://vflow.live/
// @version      1.0.0
// @description  Floating "Real Video Prompts" drawer inside Kling, Hailuo/MiniMax, Runway, Grok, Dreamina/Seedance, Luma, Pika & ComfyUI — live search 15,770+ verified playable prompts, 1-click cross-model prompt translation, & ComfyUI 8n+1/4n+1 frame math. Zero API keys.
// @author       Kevin (vflow.live)
// @license      MIT
// @homepageURL  https://vflow.live/
// @supportURL   https://github.com/hao11703/vflow-mcp/issues
// @downloadURL  https://raw.githubusercontent.com/hao11703/vflow-mcp/main/userscript/vflow-prompt-copilot.user.js
// @updateURL    https://raw.githubusercontent.com/hao11703/vflow-mcp/main/userscript/vflow-prompt-copilot.user.js
// @match        https://klingai.com/*
// @match        https://app.klingai.com/*
// @match        https://kling.kuaishou.com/*
// @match        https://hailuoai.video/*
// @match        https://www.hailuoai.video/*
// @match        https://app.runwayml.com/*
// @match        https://grok.com/*
// @match        https://dreamina.capcut.com/*
// @match        https://lumalabs.ai/*
// @match        https://pika.art/*
// @match        https://higgsfield.ai/*
// @match        https://app.pixverse.ai/*
// @match        https://www.vidu.com/*
// @match        http://127.0.0.1:8188/*
// @match        http://localhost:8188/*
// @connect      vflow.live
// @grant        GM_xmlhttpRequest
// @grant        GM_setClipboard
// @run-at       document-idle
// ==/UserScript==

(function () {
  'use strict';

  if (window.__VFLOW_COPILOT_MOUNTED__) return;
  window.__VFLOW_COPILOT_MOUNTED__ = true;

  const ORIGIN = 'https://vflow.live';
  const V3_BASE = `${ORIGIN}/data/v3-20261213/all/`;

  // Auto-detect current AI video generator UI
  const HOST = location.hostname.toLowerCase();
  const SITE_DEFAULT_MODEL = (() => {
    if (HOST.includes('kling')) return 'kling';
    if (HOST.includes('hailuo')) return 'minimax-h3';
    if (HOST.includes('grok')) return 'grok-imagine';
    if (HOST.includes('dreamina')) return 'seedance-2-5';
    if (HOST === 'localhost' || HOST === '127.0.0.1') return 'wan-3';
    return 'any';
  })();

  const SITE_CONVERT_TARGET = (() => {
    if (HOST.includes('kling')) return 'kling-4-5';
    if (HOST.includes('hailuo')) return 'minimax-h3';
    if (HOST.includes('dreamina')) return 'seedance-2-6';
    if (HOST === 'localhost' || HOST === '127.0.0.1') return 'ltx-2-5';
    return 'kling-4-5';
  })();

  // Curated verified playable starter prompts (instant offline fallback + zero-latency first paint)
  const FEATURED_PROMPTS = [
    {
      title: '10 Anime Art Style Prompt Modifiers for Kling 4.5',
      model: 'kling',
      camera: 'tracking',
      url: `${ORIGIN}/prompts/kling/anime/10-anime-art-style-prompt-modifiers-for-kling-4-5-965724/`,
      prompt: 'Dynamic cel-shaded anime tracking shot with crisp ink linework, dramatic rim lighting, expressive smear frames during high-speed sword clash, drifting glowing embers, 24fps theatrical anime motion.',
    },
    {
      title: '45s Hyper-Kinetic Anime Giant Squid Crystal Armor Battle',
      model: 'kling',
      camera: 'orbit',
      url: `${ORIGIN}/prompts/kling/anime/45s-hyper-kinetic-anime-giant-squid-crystal-armor-battle-516136/`,
      prompt: '0s-5s: Low-angle sweeping orbit around a crystal-armored hero dodging colossal translucent tentacles in storm rain. 5s-12s: Whip-pan close-up as refractive lightning arcs across shattering crystal shards.',
    },
    {
      title: 'CCTV Cat Kneading Croissant Dough at 3AM',
      model: 'seedance-2-5',
      camera: 'static',
      url: `${ORIGIN}/prompts/seedance-2-5/animal-pet/cctv-cat-kneading-croissant-dough-at-3am-2123351293205033232/`,
      prompt: 'Fixed high-angle grainy infrared CCTV security camera footage inside a closed bakery at 03:14 AM, subtle fisheye lens, monochrome night-vision. A chubby tabby cat hops onto the flour-dusted steel prep table and seriously kneads croissant dough with both paws.',
    },
    {
      title: '15s Oven-Window Directional Browning Study (MiniMax H3 4K)',
      model: 'minimax-h3',
      camera: 'macro',
      url: `${ORIGIN}/prompts/minimax-h3/food-cooking/15s-oven-window-directional-browning-study-minimax-h3-4k-848508/`,
      prompt: 'Fixed 100mm macro lens shooting through a glowing oven window as laminated golden pastry dough rises, blisters, and caramelizes under directional tungsten heat, subtle butter sizzle, razor-thin shallow depth of field.',
    },
    {
      title: 'Giant Dragon Exhales Golden Mist Over Ocean (One-Take)',
      model: 'seedance-2-5',
      camera: 'aerial/drone',
      url: `${ORIGIN}/prompts/seedance-2-5/fantasy-magical/giant-dragon-exhales-golden-mist-over-ocean-one-take-318/`,
      prompt: 'Continuous wide aerial drone pull-back over dark churning ocean waves at twilight as a colossal winged dragon glides low, exhaling luminous golden volumetric mist that illuminates storm clouds below.',
    },
    {
      title: 'Fantasy Marketplace Cowboy vs Armored Beast (Wan 3.0)',
      model: 'wan-3',
      camera: 'tracking',
      url: `${ORIGIN}/prompts/wan-3/fantasy-magical/fantasy-marketplace-cowboy-vs-armored-beast-fairy-combat-622022/`,
      prompt: 'Continuous steadicam tracking shot through a lantern-lit fantasy bazaar as a dust-coated cowboy vaults over wooden stalls to evade an armored beast, cloth and sparks reacting physically in golden volumetric haze.',
    },
    {
      title: '10-Reference Molten Chakrams vs Abyssal Spear Megadam Battle (MAGI-2)',
      model: 'magi-2',
      camera: 'orbit',
      url: `${ORIGIN}/prompts/magi-2/sci-fi-cyberpunk/10-reference-molten-chakrams-vs-abyssal-spear-megadam-ba-145720/`,
      prompt: 'Sweeping high-speed crane arc across a towering concrete megadam in torrential rain as two fighters clash with molten glowing rings and a dark water-charged spear, mist exploding on impact.',
    },
    {
      title: 'Surreal Macro Floating Cinematic Scene (Gemini Omni 1.2 Flash)',
      model: 'gemini-omni-1-2-flash',
      camera: 'push-in',
      url: `${ORIGIN}/prompts/gemini-omni-1-2-flash/surreal-dreamlike/surreal-macro-floating-cinematic-scene-860151/`,
      prompt: 'Ultra-slow macro push-in across weightless glass spheres refracting warm sunset clouds and tiny floating botanical islands, soft volumetric god-rays, delicate ambient chime soundscape.',
    },
    {
      title: '30s Authentic Smartphone Bedroom UGC Cream Testimonial',
      model: 'seedance-2-5',
      camera: 'handheld',
      url: `${ORIGIN}/prompts/seedance-2-5/ugc-social/30s-authentic-smartphone-bedroom-ugc-cream-testimonial-s-101083/`,
      prompt: 'Natural front-facing smartphone handheld shot in a sunlit bedroom, soft morning window light, creator holds skincare jar up to lens with authentic unpolished framing, warm eye contact and natural hand gestures.',
    },
    {
      title: 'Maiden Training Friendly Dragon on Golden Hour Hilltop',
      model: 'seedance-2-5',
      camera: 'orbit',
      url: `${ORIGIN}/prompts/seedance-2-5/fantasy-magical/maiden-training-friendly-dragon-on-golden-hour-hilltop-790656/`,
      prompt: 'Warm 35mm golden-hour orbit shot on a windswept green hillside as a young woman tosses a leather satchel and laughs while a playful young emerald dragon leaps clumsily through tall grass.',
    },
  ];

  // Cross-origin helper (uses GM_xmlhttpRequest when available, falls back to fetch)
  function httpGet(url, responseType = 'text') {
    return new Promise((resolve, reject) => {
      if (typeof GM_xmlhttpRequest === 'function') {
        GM_xmlhttpRequest({
          method: 'GET',
          url,
          responseType,
          timeout: 15000,
          onload: (res) => {
            if (res.status >= 200 && res.status < 300) {
              resolve(responseType === 'arraybuffer' ? res.response : res.responseText);
            } else {
              reject(new Error(`HTTP ${res.status}`));
            }
          },
          onerror: () => reject(new Error('Network error')),
          ontimeout: () => reject(new Error('Timeout')),
        });
      } else {
        fetch(url)
          .then((r) => {
            if (!r.ok) throw new Error(`HTTP ${r.status}`);
            return responseType === 'arraybuffer' ? r.arrayBuffer() : r.text();
          })
          .then(resolve)
          .catch(reject);
      }
    });
  }

  let v3Index = null;
  let v3Search = null;
  const v3Chunks = new Map();

  async function ensureV3() {
    if (v3Index) return v3Index;
    const ab = await httpGet(`${V3_BASE}filter.bin`, 'arraybuffer');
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
    v3Index = { header, n, chunkSize: header.chunkSize || 512, camMask, litMask, catMask, metaPack };
    return v3Index;
  }

  async function searchLiveV3(query, model, camera) {
    const idx = await ensureV3();
    const q = (query || '').trim().toLowerCase();
    if (q && !v3Search) {
      v3Search = (await httpGet(`${V3_BASE}search.txt`, 'text')).split('\n');
    }
    const modIdx = model && model !== 'any' ? idx.header.mod.indexOf(model) : -1;
    const camIdx = camera && camera !== 'any'
      ? idx.header.cam.findIndex((c) => c.toLowerCase().includes(camera.toLowerCase()))
      : -1;
    const cm = camIdx >= 0 ? (1 << camIdx) >>> 0 : 0;

    const hits = [];
    for (let i = 0; i < idx.n; i++) {
      if (modIdx >= 0 && (idx.metaPack[i] & 15) !== modIdx) continue;
      if (cm && (idx.camMask[i] & cm) === 0) continue;
      if (q && v3Search && !(v3Search[i] || '').includes(q)) continue;
      hits.push(i);
      if (hits.length >= 12) break;
    }

    const cs = idx.chunkSize;
    const need = [...new Set(hits.map((i) => Math.floor(i / cs)))];
    await Promise.all(need.map(async (ci) => {
      if (v3Chunks.has(ci)) return;
      const txt = await httpGet(`${V3_BASE}chunks/c-${String(ci).padStart(3, '0')}.json`, 'text');
      v3Chunks.set(ci, JSON.parse(txt));
    }));

    return {
      total: idx.n,
      items: hits.map((rowIdx) => {
        const ci = Math.floor(rowIdx / cs);
        const ch = v3Chunks.get(ci);
        const r = ch.r[rowIdx - ci * cs];
        const mod = idx.header.mod[idx.metaPack[rowIdx] & 15] || 'seedance-2-5';
        const author = ch.a[r[3]] || ['creator', ''];
        const handle = String(author[0] || 'creator').replace(/^@/, '');
        const cats = [];
        let k = idx.catMask[rowIdx];
        while (k) {
          const lsb = k & -k;
          const bit = 31 - Math.clz32(lsb);
          if (idx.header.catslug[bit]) cats.push(idx.header.catslug[bit]);
          k &= k - 1;
        }
        const primaryCat = cats[0] || 'cinematic-realistic';
        return {
          title: r[1],
          model: mod,
          author: `@${handle}`,
          creatorUrl: `${ORIGIN}/creators/${handle.toLowerCase()}/`,
          url: `${ORIGIN}/prompts/${mod}/${primaryCat}/${r[0]}/`,
          altUrls: cats.slice(1).map((c) => `${ORIGIN}/prompts/${mod}/${c}/${r[0]}/`),
          prompt: '',
        };
      }),
    };
  }

  async function fetchFullPromptText(item) {
    if (item.prompt) return item.prompt;
    const urls = [item.url, ...(item.altUrls || [])];
    for (const u of urls) {
      try {
        const html = await httpGet(u, 'text');
        const m = html.match(/<pre class="prompt" id="prompt-body"[^>]*>([\s\S]*?)<\/pre>/);
        if (m) {
          item.url = u;
          item.prompt = m[1]
            .replace(/&amp;/g, '&')
            .replace(/&lt;/g, '<')
            .replace(/&gt;/g, '>')
            .replace(/&quot;/g, '"')
            .replace(/&#39;/g, "'")
            .trim();
          return item.prompt;
        }
      } catch {}
    }
    return item.title;
  }

  function convertPromptClient(raw, target) {
    let text = String(raw || '').trim();
    const negs = [];
    const notes = [];
    text = text.replace(/--no\s+([^\n]+)/gi, (_, g) => { negs.push(g.trim()); return ''; });
    text = text.replace(/(?:negative\s*prompt|avoid)\s*[:：]\s*([^\n]+)/gi, (_, g) => { negs.push(g.trim()); return ''; });
    const ar = text.match(/--ar\s+(\d+:\d+)/i);
    if (ar) {
      text = text.replace(/--(?:ar|v|stylize|chaos|s|c|q|iw)\s+\S+/gi, '');
      notes.push(`Converted --ar ${ar[1]} to natural framing.`);
    }
    if (['ltx-2-5', 'wan-3', 'veo-3', 'muse-video-2', 'sora-2'].includes(target)) {
      let bi = 0;
      const ts = /\b\d+\s*s?\s*[-–]\s*\d+\s*s\s*[:：]?/gi;
      if (ts.test(text)) {
        ts.lastIndex = 0;
        text = text.replace(ts, () => (++bi === 1 ? 'Opening shot:' : 'Then:'));
        notes.push(`Converted timed beats into continuous prose for ${target}.`);
      }
    }
    let negOut = negs.join(', ');
    if (target === 'ltx-2-5') {
      text = text.replace(/^(?:Opening shot|Shot\s*\d+|Then)\s*[:：]\s*/gim, '').replace(/\s+/g, ' ').trim();
      if (!negOut) negOut = 'worst quality, inconsistent motion, blurry, jittery, watermark';
      notes.push('Flattened into single continuous present-tense paragraph (LTX-2.5 8n+1 / 32px).');
    } else if (target === 'wan-3') {
      if (!negOut) negOut = 'blurry, deformed hands, flicker, watermark, subtitle text';
      notes.push('Separated negative prompt for Wan 3.0 / ComfyUI (4n+1 / 16px).');
    } else if (target === 'veo-3') {
      if (negs.length) text = text.replace(/\.$/, '') + '. Clean unobstructed frame, sharp natural focus, physically consistent motion.';
      negOut = '';
      notes.push('Google Veo 3 prefers positive visual clarity instead of "no/don\'t".');
    } else if (target === 'muse-video-2') {
      text = text.replace(/^(?:Opening shot|Then)\s*[:：]\s*/gim, '').replace(/\s+/g, ' ').trim();
      notes.push('Directorial prose ready for Meta Muse Video 2 (add quoted dialogue + ambient foley).');
    } else {
      notes.push(`Cleaned flags & preserved multi-cut pacing for ${target}.`);
    }
    if (ar && !text.includes(ar[1])) text += ` (${ar[1]} framing)`;
    return { positive: text.replace(/\s{2,}/g, ' ').trim(), negative: negOut, notes };
  }

  function calcFramesClient(model, seconds, fps, width, height) {
    const isLtx = model === 'ltx-2-5';
    const step = isLtx ? 8 : 4;
    const resStep = isLtx ? 32 : 16;
    const frames = Math.max(1, Math.round((Math.round(seconds * fps) - 1) / step)) * step + 1;
    const w = Math.max(256, Math.round(width / resStep) * resStep);
    const h = Math.max(256, Math.round(height / resStep) * resStep);
    return { frames, w, h, sec: (frames / fps).toFixed(2), rule: `${step}n+1 · ${resStep}px` };
  }

  function insertIntoActivePromptBox(text) {
    const candidates = [
      document.activeElement,
      ...document.querySelectorAll('textarea:not([disabled]):not([readonly])'),
      ...document.querySelectorAll('[contenteditable="true"]'),
    ].filter((el) => el && el.offsetParent !== null && !el.closest('#vflow-copilot-host'));

    const target = candidates.find((el) => el.tagName === 'TEXTAREA' || el.isContentEditable);
    if (!target) return false;
    target.focus();
    if (target.tagName === 'TEXTAREA') {
      const setter = Object.getOwnPropertyDescriptor(window.HTMLTextAreaElement.prototype, 'value')?.set;
      if (setter) setter.call(target, text);
      else target.value = text;
      target.dispatchEvent(new Event('input', { bubbles: true }));
      target.dispatchEvent(new Event('change', { bubbles: true }));
      return true;
    }
    if (target.isContentEditable) {
      target.textContent = text;
      target.dispatchEvent(new InputEvent('input', { bubbles: true, data: text }));
      return true;
    }
    return false;
  }

  function copyText(text) {
    if (typeof GM_setClipboard === 'function') {
      GM_setClipboard(text, 'text');
      return Promise.resolve();
    }
    return navigator.clipboard?.writeText(text) || Promise.resolve();
  }

  // Mount isolated Shadow DOM UI
  const host = document.createElement('div');
  host.id = 'vflow-copilot-host';
  host.style.cssText = 'position:fixed;bottom:18px;right:18px;z-index:2147483640;font-family:system-ui,-apple-system,Segoe UI,Roboto,sans-serif;';
  const shadow = host.attachShadow({ mode: 'open' });

  shadow.innerHTML = `
    <style>
      * { box-sizing: border-box; }
      .fab {
        display: inline-flex; align-items: center; gap: 8px;
        background: #0f172a; color: #f8fafc; border: 1px solid #10b981;
        border-radius: 999px; padding: 10px 15px; font-size: 13px; font-weight: 600;
        cursor: pointer; box-shadow: 0 8px 24px rgba(0,0,0,0.32);
        transition: transform .15s ease, background .15s ease;
      }
      .fab:hover { background: #1e293b; transform: translateY(-1px); }
      .dot { width: 8px; height: 8px; border-radius: 50%; background: #10b981; }
      .drawer {
        display: none; width: 390px; max-width: calc(100vw - 24px); max-height: 78vh;
        background: #0b1120; color: #e2e8f0; border: 1px solid #334155;
        border-radius: 14px; overflow: hidden; box-shadow: 0 18px 48px rgba(0,0,0,0.55);
        flex-direction: column;
      }
      .drawer.open { display: flex; }
      .hdr {
        display: flex; align-items: center; justify-content: space-between;
        padding: 12px 14px; background: #111827; border-bottom: 1px solid #1f2937;
      }
      .brand { font-size: 14px; font-weight: 700; color: #f8fafc; text-decoration: none; }
      .brand span { color: #10b981; }
      .close { background: none; border: none; color: #94a3b8; font-size: 18px; cursor: pointer; padding: 0 4px; }
      .tabs { display: flex; border-bottom: 1px solid #1f2937; background: #0f172a; }
      .tab {
        flex: 1; padding: 9px 6px; font-size: 12px; font-weight: 600; text-align: center;
        background: none; border: none; color: #94a3b8; cursor: pointer; border-bottom: 2px solid transparent;
      }
      .tab.active { color: #10b981; border-bottom-color: #10b981; }
      .body { padding: 12px; overflow-y: auto; flex: 1; font-size: 12.5px; }
      .row { display: flex; gap: 6px; margin-bottom: 8px; }
      input, select, textarea {
        width: 100%; background: #1e293b; color: #f8fafc; border: 1px solid #334155;
        border-radius: 8px; padding: 7px 9px; font-size: 12.5px; font-family: inherit;
      }
      textarea { min-height: 78px; resize: vertical; }
      .btn {
        background: #10b981; color: #052e16; border: none; border-radius: 7px;
        padding: 6px 10px; font-size: 12px; font-weight: 700; cursor: pointer; white-space: nowrap;
      }
      .btn.sec { background: #1e293b; color: #e2e8f0; border: 1px solid #334155; font-weight: 600; }
      .btn:hover { opacity: .92; }
      .card {
        background: #111827; border: 1px solid #1f2937; border-radius: 10px;
        padding: 10px; margin-bottom: 8px;
      }
      .card-title { font-weight: 700; color: #f8fafc; margin-bottom: 4px; line-height: 1.35; }
      .meta { font-size: 11px; color: #94a3b8; margin-bottom: 6px; display: flex; gap: 6px; flex-wrap: wrap; }
      .badge { background: #1e293b; color: #34d399; padding: 1px 6px; border-radius: 4px; font-size: 10.5px; }
      .actions { display: flex; gap: 6px; flex-wrap: wrap; }
      .actions a { text-decoration: none; }
      .status { font-size: 11.5px; color: #94a3b8; margin-bottom: 8px; }
      .outbox { background: #0f172a; border: 1px solid #1f2937; border-radius: 8px; padding: 8px; margin-top: 8px; white-space: pre-wrap; line-height: 1.4; }
      .ftr {
        padding: 8px 12px; background: #111827; border-top: 1px solid #1f2937;
        display: flex; gap: 10px; flex-wrap: wrap; font-size: 11px;
      }
      .ftr a { color: #34d399; text-decoration: none; }
      .ftr a:hover { text-decoration: underline; }
    </style>

    <button class="fab" id="vf-fab" title="Open vflow.live Real Video Prompts Copilot">
      <span class="dot"></span> 🎬 Real Video Prompts
    </button>

    <div class="drawer" id="vf-drawer">
      <div class="hdr">
        <a class="brand" href="${ORIGIN}/" target="_blank" rel="noopener">vflow<span>.live</span> Prompt Copilot</a>
        <button class="close" id="vf-close" aria-label="Close">×</button>
      </div>
      <div class="tabs">
        <button class="tab active" data-tab="search">Prompts (15.7k)</button>
        <button class="tab" data-tab="convert">Translator</button>
        <button class="tab" data-tab="comfy">ComfyUI Frames</button>
      </div>
      <div class="body">
        <div id="tab-search">
          <div class="row">
            <input id="vf-q" placeholder="Search: cctv, anime, espresso, tracking..." />
            <button class="btn" id="vf-go">Search</button>
          </div>
          <div class="row">
            <select id="vf-model">
              <option value="any">All Models (15,770+)</option>
              <option value="kling">Kling 4.5 / 4.0</option>
              <option value="seedance-2-5">Seedance 2.5 / 2.6</option>
              <option value="wan-3">Wan 3.0</option>
              <option value="minimax-h3">MiniMax H3 (Hailuo)</option>
              <option value="magi-2">MAGI-2</option>
              <option value="gemini-omni-1-2-flash">Gemini Omni 1.2 Flash</option>
              <option value="grok-imagine">Grok Imagine</option>
              <option value="veo-3">Veo 3</option>
              <option value="sora-2">Sora 2</option>
            </select>
            <select id="vf-cam">
              <option value="any">Any Camera</option>
              <option value="tracking">Tracking</option>
              <option value="orbit">Orbit</option>
              <option value="push-in">Push-in</option>
              <option value="handheld">Handheld</option>
              <option value="aerial">Aerial / Drone</option>
              <option value="macro">Macro</option>
            </select>
          </div>
          <div class="status" id="vf-status">Showing curated late-2026 picks · Click Search to query live 15,770+ vflow.live index.</div>
          <div id="vf-results"></div>
        </div>

        <div id="tab-convert" style="display:none">
          <textarea id="vf-conv-in" placeholder="Paste any prompt (e.g. 0s-4s: Tracking shot... --ar 16:9 --no blur)"></textarea>
          <div class="row" style="margin-top:8px">
            <select id="vf-conv-target">
              <option value="kling-4-5">Kling 4.5</option>
              <option value="seedance-2-6">Seedance 2.6</option>
              <option value="wan-3">Wan 3.0 / ComfyUI</option>
              <option value="ltx-2-5">LTX-2.5 (Continuous Prose)</option>
              <option value="muse-video-2">Meta Muse Video 2</option>
              <option value="veo-3">Google Veo 3</option>
              <option value="minimax-h3">MiniMax H3 / Hailuo</option>
              <option value="sora-2">Sora 2</option>
            </select>
            <button class="btn" id="vf-conv-run">Convert</button>
          </div>
          <div id="vf-conv-out"></div>
        </div>

        <div id="tab-comfy" style="display:none">
          <div class="row">
            <select id="vf-c-model">
              <option value="ltx-2-5">LTX-2.5 (8n+1 · 32px)</option>
              <option value="wan-3">Wan 3.0 / 2.2 (4n+1 · 16px)</option>
              <option value="hunyuan">HunyuanVideo (4n+1 · 16px)</option>
            </select>
          </div>
          <div class="row">
            <input id="vf-c-sec" type="number" step="0.5" value="5" placeholder="Seconds" />
            <input id="vf-c-fps" type="number" value="24" placeholder="FPS" />
          </div>
          <div class="row">
            <input id="vf-c-w" type="number" step="16" value="1280" placeholder="Width" />
            <input id="vf-c-h" type="number" step="16" value="720" placeholder="Height" />
          </div>
          <button class="btn" id="vf-c-run" style="width:100%">Compute Legal ComfyUI Frames</button>
          <div class="outbox" id="vf-c-out">LTX-2.5: 121 frames (5.04s @ 24fps) · 1280×704</div>
          <div style="margin-top:8px;font-size:11.5px;color:#94a3b8">
            Need GPU VRAM & block-swap flags? Open the full
            <a href="${ORIGIN}/tools/comfyui-video-calculator/" target="_blank" rel="noopener" style="color:#34d399">vflow.live ComfyUI Calculator ↗</a>
          </div>
        </div>
      </div>
      <div class="ftr">
        <a href="${ORIGIN}/browse/" target="_blank" rel="noopener">Browse 15.7k ↗</a>
        <a href="${ORIGIN}/tools/prompt-builder/" target="_blank" rel="noopener">Prompt Builder ↗</a>
        <a href="${ORIGIN}/arena/" target="_blank" rel="noopener">Blind Arena ↗</a>
        <a href="${ORIGIN}/2026-awards/" target="_blank" rel="noopener">2026 Report ↗</a>
        <a href="${ORIGIN}/ko/" target="_blank" rel="noopener">한국어</a>
        <a href="${ORIGIN}/ja/" target="_blank" rel="noopener">日本語</a>
      </div>
    </div>
  `;

  document.body.appendChild(host);

  const $ = (sel) => shadow.querySelector(sel);
  const fab = $('#vf-fab');
  const drawer = $('#vf-drawer');
  const modelSel = $('#vf-model');
  const convSel = $('#vf-conv-target');
  modelSel.value = SITE_DEFAULT_MODEL;
  convSel.value = SITE_CONVERT_TARGET;

  fab.addEventListener('click', () => {
    fab.style.display = 'none';
    drawer.classList.add('open');
  });
  $('#vf-close').addEventListener('click', () => {
    drawer.classList.remove('open');
    fab.style.display = 'inline-flex';
  });

  shadow.querySelectorAll('.tab').forEach((btn) => {
    btn.addEventListener('click', () => {
      shadow.querySelectorAll('.tab').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      const t = btn.dataset.tab;
      ['search', 'convert', 'comfy'].forEach((k) => {
        $(`#tab-${k}`).style.display = k === t ? 'block' : 'none';
      });
    });
  });

  function renderCards(items) {
    const box = $('#vf-results');
    box.innerHTML = '';
    if (!items.length) {
      box.innerHTML = `<div class="status">No matches. Try a broader term or <a href="${ORIGIN}/browse/" target="_blank" style="color:#34d399">browse all 15,770+ clips ↗</a>.</div>`;
      return;
    }
    items.forEach((item) => {
      const card = document.createElement('div');
      card.className = 'card';
      card.innerHTML = `
        <div class="card-title"></div>
        <div class="meta">
          <span class="badge"></span>
          ${item.author ? `<span>${item.author}</span>` : ''}
        </div>
        <div class="actions">
          <button class="btn js-insert">Insert</button>
          <button class="btn sec js-copy">Copy</button>
          <a class="btn sec" target="_blank" rel="noopener">▶ Watch Video ↗</a>
        </div>
      `;
      card.querySelector('.card-title').textContent = item.title;
      card.querySelector('.badge').textContent = item.model;
      card.querySelector('a').href = item.url;

      const btnInsert = card.querySelector('.js-insert');
      const btnCopy = card.querySelector('.js-copy');

      btnInsert.addEventListener('click', async () => {
        btnInsert.textContent = 'Loading…';
        const txt = await fetchFullPromptText(item);
        const ok = insertIntoActivePromptBox(txt);
        await copyText(txt);
        btnInsert.textContent = ok ? 'Inserted ✓' : 'Copied ✓';
        setTimeout(() => (btnInsert.textContent = 'Insert'), 1800);
      });
      btnCopy.addEventListener('click', async () => {
        btnCopy.textContent = 'Loading…';
        const txt = await fetchFullPromptText(item);
        await copyText(txt);
        btnCopy.textContent = 'Copied ✓';
        setTimeout(() => (btnCopy.textContent = 'Copy'), 1500);
      });
      box.appendChild(card);
    });
  }

  renderCards(FEATURED_PROMPTS);

  async function runSearch() {
    const q = $('#vf-q').value;
    const mod = modelSel.value;
    const cam = $('#vf-cam').value;
    $('#vf-status').textContent = 'Querying live vflow.live V3 bitset index…';
    try {
      const res = await searchLiveV3(q, mod, cam);
      $('#vf-status').textContent = `Showing ${res.items.length} of ${res.total.toLocaleString()} verified playable prompts on vflow.live`;
      renderCards(res.items);
    } catch (err) {
      const ql = q.trim().toLowerCase();
      const fb = FEATURED_PROMPTS.filter(
        (x) => (!ql || `${x.title} ${x.prompt} ${x.model}`.toLowerCase().includes(ql)) && (mod === 'any' || x.model === mod)
      );
      $('#vf-status').textContent = `Live index unavailable (${err.message}); showing curated offline picks.`;
      renderCards(fb);
    }
  }

  $('#vf-go').addEventListener('click', runSearch);
  $('#vf-q').addEventListener('keydown', (e) => { if (e.key === 'Enter') runSearch(); });

  $('#vf-conv-run').addEventListener('click', () => {
    const res = convertPromptClient($('#vf-conv-in').value, convSel.value);
    const out = $('#vf-conv-out');
    out.innerHTML = '';
    const box = document.createElement('div');
    box.className = 'outbox';
    box.textContent = res.positive + (res.negative ? `\n\nNegative: ${res.negative}` : '') + `\n\nNotes: ${res.notes.join(' ')}`;
    const act = document.createElement('div');
    act.className = 'actions';
    act.style.marginTop = '8px';
    const b1 = document.createElement('button');
    b1.className = 'btn';
    b1.textContent = 'Insert Converted';
    b1.onclick = () => { insertIntoActivePromptBox(res.positive); copyText(res.positive); b1.textContent = 'Done ✓'; };
    const a1 = document.createElement('a');
    a1.className = 'btn sec';
    a1.href = `${ORIGIN}/tools/prompt-translator/`;
    a1.target = '_blank';
    a1.rel = 'noopener';
    a1.textContent = 'Full Web Translator ↗';
    act.append(b1, a1);
    out.append(box, act);
  });

  $('#vf-c-run').addEventListener('click', () => {
    const r = calcFramesClient(
      $('#vf-c-model').value,
      Number($('#vf-c-sec').value) || 5,
      Number($('#vf-c-fps').value) || 24,
      Number($('#vf-c-w').value) || 1280,
      Number($('#vf-c-h').value) || 720
    );
    $('#vf-c-out').textContent = `Valid Frames: ${r.frames} (${r.sec}s)\nSnapped Size: ${r.w} × ${r.h}\nRule: ${r.rule}`;
  });
})();
