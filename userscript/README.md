# vflow.live AI Video Prompt Copilot (Free Open-Source Userscript)

A zero-dependency, MIT-licensed browser userscript (**$0, zero API keys, zero login**) that injects a floating **`🎬 Real Video Prompts`** drawer inside your favorite AI video web UIs:

- **Kling AI** (`klingai.com`, `app.klingai.com`)
- **Hailuo / MiniMax** (`hailuoai.video`)
- **Runway** (`app.runwayml.com`)
- **Grok Imagine** (`grok.com`)
- **Dreamina / Seedance** (`dreamina.capcut.com`)
- **Luma Dream Machine** (`lumalabs.ai`), **Pika** (`pika.art`), **Higgsfield**, **PixVerse**, **Vidu**
- **Local ComfyUI Web UI** (`http://127.0.0.1:8188`, `http://localhost:8188`)

## 1-Click Install (Tampermonkey / Violentmonkey / Greasemonkey)

1. Install [Tampermonkey](https://www.tampermonkey.net/) or [Violentmonkey](https://violentmonkey.github.io/).
2. Click this direct raw userscript link to trigger the 1-click install prompt:

**[Install `vflow-prompt-copilot.user.js` ↗](https://raw.githubusercontent.com/hao11703/vflow-mcp/main/userscript/vflow-prompt-copilot.user.js)**

## What It Does
1. **Live Search 15,770+ Playable Prompts** — Reads `vflow.live`'s Cloudflare-cached `~80 KB` V3 columnar bitset index, auto-defaults to the generator you're currently using, and lets you **Insert**, **Copy**, or **▶ Watch Video** directly on [vflow.live](https://vflow.live/browse/).
2. **1-Click Cross-Model Syntax Translator** — Strips `--ar`/`--no` flags, flattens timestamps for LTX-2.5, separates Wan 3.0 negative prompts, and cleans Veo 3 negative wording ([web version](https://vflow.live/tools/prompt-translator/)).
3. **Instant ComfyUI Legal Frame Calculator** — Snaps `8n+1`/`32px` (LTX-2.5) and `4n+1`/`16px` (Wan 3.0 / HunyuanVideo) right inside your browser ([full VRAM calculator](https://vflow.live/tools/comfyui-video-calculator/)).
4. **Shadow DOM Isolation** — Zero CSS bleed into host sites, zero tracking, 100% open-source MIT.
