# vflow-mcp — AI Video Prompt MCP Server, Coding-Agent Skills & Browser Copilot

[![vflow-mcp MCP server](https://glama.ai/mcp/servers/hao11703/vflow-mcp/badges/score.svg)](https://glama.ai/mcp/servers/hao11703/vflow-mcp)
[![vflow.live Prompts](https://img.shields.io/badge/vflow.live-15%2C770%2B%20Playable%20Prompts-10b981?style=flat-square)](https://vflow.live/)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg?style=flat-square)](LICENSE)

Zero-API-key **Model Context Protocol (MCP) server**, **CLI**, **Coding-Agent Prompt Skills** (Claude Code / Cursor / Codex / Antigravity), **Browser Userscript Copilot**, and **Curated Late-2026 Playable Prompt Catalog** backed by **[vflow.live](https://vflow.live/)**.

- **Zero API keys, zero login, zero dependencies** (Node.js ≥ 18)
- Queries vflow.live's Cloudflare-cached `~80 KB` Brotli V3 columnar bitset index (`< 1ms` local filtering across **15,770+ verified playable clips**)
- Covers **Kling 4.5**, **Seedance 2.6 / 2.5**, **Wan 3.0**, **Meta Muse Video 2**, **LTX-2.5**, **Gemini Omni 1.2 Flash**, **MAGI-2**, **MiniMax H3**, **Veo 3**, **Sora 2**, and **Grok Imagine**
- Multilingual hubs: [English](https://vflow.live/) · [한국어 (Korean)](https://vflow.live/ko/) · [日本語 (Japanese)](https://vflow.live/ja/)

---

## 1. Quick Install — MCP Server (Claude Code / Cursor / Windsurf / Cline / Gemini CLI / Antigravity)

Add to `mcp.json`, `cline_mcp_settings.json` (see [`llms-install.md`](llms-install.md)), or `claude_desktop_config.json`:

```json
{
  "mcpServers": {
    "vflow": {
      "command": "npx",
      "args": ["-y", "github:hao11703/vflow-mcp"]
    }
  }
}
```

Or install as a **Gemini CLI Extension** in 1 command (zero API keys, via [`gemini-extension.json`](gemini-extension.json)):

```bash
gemini extensions install https://github.com/hao11703/vflow-mcp
```

### Available MCP Tools (8) + Resources + Prompts

| Tool | Description |
|---|---|
| `search_video_prompts` | Filter **15,789 verified playable prompts** by `query`, `model`, `camera`, `lighting`, `category` — returns clickable `vflow_url`, `creator_url`, `citation_markdown`, and MP4 link |
| `get_prompt_detail` | Fetch the full canonical prompt text from any `vflow.live/prompts/...` URL (with automatic multi-category fallback resolution) |
| `convert_prompt_model` | Deterministic vendor-rule syntax translation across **11 models**: `kling-4-5`, `seedance-2-6`, `seedance-2-5`, `wan-3`, `muse-video-2`, `ltx-2-5`, `gemini-omni-1-2-flash`, `magi-2`, `minimax-h3`, `veo-3`, `sora-2` |
| `lint_video_prompt` | Score any AI video prompt `0–100` against our `n=15,789` 2026 corpus (flags dead buzzwords, Midjourney flags, missing camera/lighting/audio cues, & model pitfalls) — pairs with [vflow.live/tools/prompt-fixer/](https://vflow.live/tools/prompt-fixer/) |
| `get_model_prompt_cheatsheet` | Official 2026–2027 duration limits, native audio syntax, multi-reference anchors, ComfyUI frame rules, and playable library URLs |
| `get_trending_prompt_templates` | Copy-ready templates: Timestamped Action Beats, Fake CCTV / Security Camera, Commercial Product Macro, Multi-Reference Lock, LTX-2.5 / Wan 3.0 Long Take |
| `calculate_comfyui_video` | Legal `8n+1` (LTX-2.5) / `4n+1` (Wan 3.0 & HunyuanVideo) frames, `32px`/`16px` snapped dimensions, and GPU VRAM flags |
| `search_video_tools_and_skills` | Search **145 open-source AI video tools** & **133 coding-agent video skills** on `vflow.live` |

---

## 2. 1-Command Coding-Agent Prompt Skills (`skills/`) & Assistant Packs (`agent-packs/`)

Includes 4 focused skills ready for Claude Code, Cursor, Codex, Windsurf, and Antigravity, plus ready-to-paste system prompts in [`agent-packs/`](agent-packs/README.md) for **ChatGPT Custom GPTs** ([`chatgpt-custom-gpt.md`](agent-packs/chatgpt-custom-gpt.md)), **Claude Projects** ([`claude-projects.md`](agent-packs/claude-projects.md)), and **Cursor / Windsurf / Antigravity** ([`cursor-windsurf-antigravity.md`](agent-packs/cursor-windsurf-antigravity.md)):
- [`skills/ai-video-prompts/SKILL.md`](skills/ai-video-prompts/SKILL.md) — Universal 12-model AI video prompting & ComfyUI workflow skill
- [`skills/muse-video-prompt-skill/SKILL.md`](skills/muse-video-prompt-skill/SKILL.md) — **Meta Muse Video 2** native dialogue & diegetic audio skill
- [`skills/kling-4-5-prompt-skill/SKILL.md`](skills/kling-4-5-prompt-skill/SKILL.md) — **Kling 4.5** long-take physics & multi-cut beat skill
- [`skills/seedance-2-6-prompt-skill/SKILL.md`](skills/seedance-2-6-prompt-skill/SKILL.md) — **Seedance 2.6 / 2.5** multi-reference 4K & Fake CCTV skill
- [`.cursor/rules/vflow-video-prompts.mdc`](.cursor/rules/vflow-video-prompts.mdc) — Drop-in Cursor rule

```bash
# Install via Vercel / skills.sh standard:
npx skills add hao11703/vflow-mcp

# Or install directly into Claude Code / Cursor / Codex / Antigravity:
npx -y --package=github:hao11703/vflow-mcp vflow-prompts install-skill --target claude
npx -y --package=github:hao11703/vflow-mcp vflow-prompts install-skill --target cursor
```

---

## 3. Free Open-Source Browser Copilot Userscript (`userscript/`)

Inject a clean floating **`🎬 Real Video Prompts`** drawer directly inside **Kling AI, Hailuo/MiniMax, Runway, Grok, Dreamina/Seedance, Luma, Pika, and ComfyUI**:

**[1-Click Install `vflow-prompt-copilot.user.js` (Tampermonkey / Violentmonkey) ↗](https://raw.githubusercontent.com/hao11703/vflow-mcp/main/userscript/vflow-prompt-copilot.user.js)**

See [`userscript/README.md`](userscript/README.md) for supported generator UIs and features.

---

## 4. Curated Late-2026 Playable Prompt Catalog (`catalog/`)

Auto-generated from verified playable entries in the **15,773-clip** `vflow.live` corpus:
- **[Master Prompt Index & 2026 Corpus Stats](catalog/README.md)**
- **[Kling 4.5 / 4.0 Playable Prompts](catalog/kling-4-5-prompts.md)**
- **[Seedance 2.5 / 2.6 Multi-Reference & Lip-Sync Prompts](catalog/seedance-2-5-2-6-prompts.md)**
- **[Wan 3.0 Continuous Shot Prompts](catalog/wan-3-prompts.md)**
- **[Gemini Omni 1.2 Flash, MAGI-2 & MiniMax H3 Prompts](catalog/gemini-omni-magi-2-minimax-h3-prompts.md)**
- **[Viral Fake CCTV, Commercial Ads & Camera Moves](catalog/fake-cctv-camera-commercial-prompts.md)**
- **[2026–2027 Model Prompt Syntax Cheatsheet](catalog/model-syntax-cheatsheet-2026-2027.md)**

---

## 5. Plug-and-Play Integrations (`integrations/`): n8n, Dify & OpenAPI 3.1

Zero-auth OpenAPI 3.1 endpoints (`https://vflow.live/openapi.json` · docs at **[vflow.live/developers/](https://vflow.live/developers/)**) with ready-to-import automation templates:
- **n8n Workflow JSON**: [`integrations/n8n/vflow-ai-video-prompt-workflow.json`](integrations/n8n/vflow-ai-video-prompt-workflow.json)
- **Dify Agent / OpenAPI YAML**: [`integrations/dify/vflow-video-prompt-assistant.yml`](integrations/dify/vflow-video-prompt-assistant.yml)
- **Custom GPT Actions & Endpoint Guide**: [`integrations/README.md`](integrations/README.md)

## 6. Open Prompt JSON Schema (`schemas/`), 100-Clip Sample Dataset (`dataset/`) & `lint` CLI

- **Open AI Video Prompt JSON Schema (Draft 2020-12)**: [`schemas/ai-video-prompt.schema.json`](schemas/ai-video-prompt.schema.json) + sample [`schemas/example-kling-4-5.json`](schemas/example-kling-4-5.json)
- **100 Verified Playable Clips Dataset (All 12 Models)**: [`dataset/sample-100-verified-2026.jsonl`](dataset/sample-100-verified-2026.jsonl) (each row links directly to `vflow.live/prompts/...` + `vflow.live/creators/...`)
- **Zero-Dependency Prompt Linter & CLI**:

```bash
npx -y github:hao11703/vflow-mcp lint "cyberpunk girl in rain, 8K UHD masterpiece --ar 16:9" --model kling-4-5
npx -y github:hao11703/vflow-mcp search "cctv" --model seedance-2-5 --limit 5
npx -y github:hao11703/vflow-mcp convert --target ltx-2-5 "0s-4s: Slow push-in. --ar 16:9 --no blur"
npx -y github:hao11703/vflow-mcp cheatsheet muse-video-2
npx -y github:hao11703/vflow-mcp templates cctv
npx -y github:hao11703/vflow-mcp calc --model ltx-2-5 --seconds 5 --fps 24 --vram 16
npx -y github:hao11703/vflow-mcp tools "comfyui" --no-key
```

Interactive web equivalents: [Prompt Fixer & 0–100 Scorer](https://vflow.live/tools/prompt-fixer/) · [Downloadable 2026 Prompt Packs](https://vflow.live/packs/)

---

## Companion Free Tools, Model Hubs & ComfyUI Workflows

- **Zero-Auth Open API & Developer Hub**: https://vflow.live/developers/ (`https://vflow.live/openapi.json`)
- **Multi-Shot Storyboard Compiler (10s–45s)**: https://vflow.live/tools/storyboard/
- **Visual Camera & Lighting Glossary (24 Moves, EN/KR/JP)**: https://vflow.live/tools/camera-glossary/
- **AI Video Blind Arena (Guess the Model)**: https://vflow.live/arena/
- **8-Model Side-by-Side Showdown (`/vs/`)**: https://vflow.live/vs/ ([Kling vs Seedance](https://vflow.live/vs/kling-vs-seedance/) · [Wan 3 vs Kling](https://vflow.live/vs/wan-3-vs-kling/) · [Seedance vs Grok](https://vflow.live/vs/seedance-vs-grok-imagine/) · [MiniMax H3 vs Kling](https://vflow.live/vs/minimax-h3-vs-kling/))
- **5-Question AI Video Model Picker Quiz**: https://vflow.live/tools/model-picker/
- **AI Video Prompt Fixer & 0–100 Scorer**: https://vflow.live/tools/prompt-fixer/
- **Prompt Card PNG Studio (Ray.so for AI Video Prompts)**: https://vflow.live/tools/prompt-card/
- **60 Free Downloadable 2026 Prompt Packs**: https://vflow.live/packs/
- **2026 AI Video Prompt Data Report & Top 50 Creators**: https://vflow.live/2026-awards/
- **Zero-Extension Browser Prompt Copilot (Bookmarklet + Userscript)**: https://vflow.live/tools/copilot/
- **Interactive Prompt Builder & Timestamp Shot Sequencer**: https://vflow.live/tools/prompt-builder/
- **2026 AI Video Models Prompt Cheatsheet (12 Models)**: https://vflow.live/guides/ai-video-models-prompt-cheatsheet-2026/
- **Late-Dec 2026 Flagship Model Hubs**: [Kling 4.5](https://vflow.live/prompts/kling-4-5/) · [Seedance 2.6](https://vflow.live/prompts/seedance-2-6/) · [Meta Muse Video 2](https://vflow.live/prompts/muse-video-2/) · [Wan 3.0 / Happy Wan](https://vflow.live/prompts/happy-wan/) · [Fake CCTV Guide](https://vflow.live/guides/fake-cctv-ai-video-prompts/)
- **Cross-Model Prompt Translator**: https://vflow.live/tools/prompt-translator/
- **Embeddable Creator Badges & Mini-Widgets**: https://vflow.live/tools/embed/
- **ComfyUI Frame & VRAM Calculator**: https://vflow.live/tools/comfyui-video-calculator/
- **ComfyUI Custom Nodes + 6 Downloadable Video Workflows**: https://github.com/hao11703/ComfyUI-vflow-prompts (`comfy node install comfyui-vflow-prompts`)
- **Multilingual Hubs & Native Guides**: [English](https://vflow.live/) · [한국어 Hub](https://vflow.live/ko/) ([Seedance·Kling 프롬프트](https://vflow.live/ko/seedance-kling-prompts/) · [프롬프트 가이드](https://vflow.live/ko/prompt-guide/)) · [日本語 Hub](https://vflow.live/ja/) ([Seedance・Klingプロンプト](https://vflow.live/ja/seedance-kling-prompts/) · [プロンプトガイド](https://vflow.live/ja/prompt-guide/))
- **MCP Documentation**: https://vflow.live/mcp/
