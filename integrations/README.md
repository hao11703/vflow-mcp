# Plug-and-Play Integrations: n8n, Dify & ChatGPT Custom GPT Actions (`$0`, Zero Auth)

Connect **n8n**, **Dify**, **ChatGPT Custom GPT Actions**, **LangChain**, or any HTTP workflow directly to **[vflow.live](https://vflow.live/developers/)**'s static, zero-API-key OpenAPI 3.1 endpoints:

- **Developer Hub & Interactive Previewer**: https://vflow.live/developers/
- **OpenAPI 3.1.0 Spec URL**: `https://vflow.live/openapi.json`
- **Static JSON Endpoints (`GET`, zero auth, Cloudflare edge-cached)**:
  - `https://vflow.live/api/v1/benchmarks-2026.json` — `n=15,789` empirical 2026 corpus stats & Top 50 creators
  - `https://vflow.live/api/v1/models.json` — 12+ late-2026/2027 video models, duration limits, prompt syntax & hub URLs
  - `https://vflow.live/api/v1/camera-glossary.json` — 24 camera & lighting moves (EN / 한국어 / 日本語) with playable clip links
  - `https://vflow.live/api/v1/featured-prompts.json` — 60 curated verified playable prompts across all 12 models

---

## 1. n8n Workflow (1-Click Import)
1. Download [`n8n/vflow-ai-video-prompt-workflow.json`](n8n/vflow-ai-video-prompt-workflow.json) (raw: `https://raw.githubusercontent.com/hao11703/vflow-mcp/main/integrations/n8n/vflow-ai-video-prompt-workflow.json`).
2. In n8n: **Workflows → Import from File / URL**.
3. Set `target_model` (`kling-4-5`, `seedance-2-6`, `wan-3`, `ltx-2-5`) & `keyword`, then click **Execute workflow**.

## 2. Dify Agent / Chatflow (Zero-Auth OpenAPI Tool)
1. Import [`dify/vflow-video-prompt-assistant.yml`](dify/vflow-video-prompt-assistant.yml) in **Dify Studio → Import DSL**, OR
2. Go to **Dify → Tools → Custom → Create Custom Tool → Import from URL**, paste `https://vflow.live/openapi.json`, set Authentication to **None**, and attach to any Chatflow / Agent!

## 3. ChatGPT Custom GPT Actions (30 Seconds)
1. Open **ChatGPT → Explore GPTs → Create → Configure → Actions → Create new action**.
2. Click **Import from URL** and paste: `https://vflow.live/openapi.json`
3. Leave **Authentication = None** and paste the system instructions from [`../agent-packs/chatgpt-custom-gpt.md`](../agent-packs/chatgpt-custom-gpt.md).

---

## Companion Interactive Tools on vflow.live
- **Multi-Shot AI Video Storyboard Compiler (10s–45s)**: https://vflow.live/tools/storyboard/
- **Visual Camera & Lighting Glossary (24 Moves, Real Clips)**: https://vflow.live/tools/camera-glossary/
- **AI Video Prompt Fixer & 0–100 Scorer**: https://vflow.live/tools/prompt-fixer/
- **Prompt Card PNG Studio**: https://vflow.live/tools/prompt-card/
- **8-Model Side-by-Side Showdown**: https://vflow.live/vs/
