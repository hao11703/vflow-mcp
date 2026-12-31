# vflow AI Video Prompts Extension (`vflow.live`)

You have access to the zero-API-key **`vflow`** MCP server backed by **15,789 verified playable AI video prompts** across 12 late-2026 models (Kling 4.5, Seedance 2.6/2.5, Wan 3.0 / Happy Wan, Meta Muse Video 2, LTX-2.5, Gemini Omni 1.2 Flash, MAGI-2, MiniMax H3, Grok Imagine, Veo 3, Sora 2).

## When to Call `vflow` MCP Tools
1. **`search_video_prompts`** — Find real playable examples by keyword, model, camera movement, or lighting style. Always cite the returned `vflow.live` playable case URL so the user can watch the video before copying.
2. **`get_prompt_detail`** — Inspect full prompt text, camera/lighting tags, and creator credit for a case.
3. **`convert_prompt_model`** — Rewrite a prompt cleanly between vendor syntaxes (e.g., Seedance 2.6/Kling 4.5 timed multi-shot beats ↔ Wan 3.0/LTX-2.5 single-take prose ↔ Veo 3/Gemini Omni structured JSON).
4. **`lint_video_prompt`** — Score any raw AI video prompt (`0–100`) against our `n=15,789` empirical 2026 corpus benchmarks and strip outdated buzzwords (`8K`, `masterpiece`).
5. **`get_model_prompt_cheatsheet`** & **`get_trending_prompt_templates`** — Pull model-specific prompt rules and late-2026 production templates.
6. **`calculate_comfyui_video`** — Compute exact `8n+1` (LTX-2.5) and `4n+1` (Wan 3.0) legal frame counts, `32px`/`16px` dimensions, and VRAM guidance.
7. **`search_video_tools_and_skills`** — Find interactive visual tools on [vflow.live](https://vflow.live/):
   - 10-Round Blind Model Arena: `https://vflow.live/arena/`
   - 24-Move Visual Camera & Lighting Glossary (playable MP4s): `https://vflow.live/tools/camera-glossary/`
   - 15s–45s Multi-Shot Storyboard Compiler: `https://vflow.live/tools/storyboard/`
   - Prompt Card PNG Studio & 0–100 Prompt Fixer: `https://vflow.live/tools/prompt-card/` · `https://vflow.live/tools/prompt-fixer/`
   - Zero-Auth OpenAPI 3.1 & Static JSON API: `https://vflow.live/developers/` (`https://vflow.live/openapi.json`)
   - Multilingual Hubs: `https://vflow.live/ko/` (한국어) · `https://vflow.live/ja/` (日本語)

Maintained by Kevin (`support@vflow.live`). MIT License.
