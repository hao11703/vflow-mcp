# 2026–2027 AI Video Model Prompt Syntax Cheatsheet

Quick side-by-side reference maintained by **[vflow.live](https://vflow.live/)**. Test conversions live in the [Cross-Model Prompt Translator](https://vflow.live/tools/prompt-translator/) or run `npx -y --package=github:hao11703/vflow-mcp vflow-prompts cheatsheet`.

| Model | Max Duration | Native Audio | Multi-Ref | Optimal Prompt Structure | ComfyUI Frame / Grid Rule | Playable Examples |
|---|---:|:---:|:---:|---|---|---|
| **Kling 4.5** | 45s | Yes | Yes | Timed beats (`0s-5s / 5s-12s`) + explicit physical momentum & lens specs | Cloud API | [vflow.live/prompts/kling/](https://vflow.live/prompts/kling/) |
| **Seedance 2.6 / 2.5** | 30s | Yes (lip-sync) | Yes | Multi-ref anchors (`Image 1` character, `Image 2` set) + timed beats + quoted dialogue | Cloud API | [vflow.live/prompts/seedance-2-5/](https://vflow.live/prompts/seedance-2-5/) |
| **Wan 3.0 / Happy Wan** | 45s | Yes | Yes | Continuous cinematic prose + separate `negative_prompt` parameter | **`4n+1` frames · `16px`** | [vflow.live/prompts/wan-3/](https://vflow.live/prompts/wan-3/) |
| **Meta Muse Video 2** | 15s | Yes (dialogue) | No | Natural directorial paragraph with quoted speech & diegetic foley | Cloud API | [Muse Skill](../skills/muse-video-prompt-skill/SKILL.md) |
| **LTX-2.5 (22B)** | 20s | Yes | No | Single continuous present-tense paragraph (6-part Lightricks order, no `0s-4s:` headers) | **`8n+1` frames · `32px`** | [LTX-2.5 Guide](https://vflow.live/guides/ltx-2-5-prompts/) |
| **Gemini Omni 1.2 Flash** | 30s | Yes | Yes (6 refs) | Reference-anchored scene + iterative multi-turn dialogue edits | Cloud API | [Gemini Omni Prompts](https://vflow.live/prompts/gemini-omni-1-2-flash/) |
| **MAGI-2** | 30s | Yes | Yes (`image` + `last_image`) | First/last-frame transition + sweeping physical choreography | Cloud API / OSS | [MAGI-2 Prompts](https://vflow.live/prompts/magi-2/) |
| **MiniMax H3 (Hailuo)** | 15s | Yes | Yes | Direct camera verbs (`[Push in]`, `[Static macro]`) + tactile surface lighting | Cloud API | [MiniMax H3 Prompts](https://vflow.live/prompts/minimax-h3/) |
| **Google Veo 3** | 16s | Yes | Yes | Positive visual clarity only (avoid `"no blur / don't add text"`) + foley cues | Cloud API | [Veo 3 Prompts](https://vflow.live/prompts/veo-3/) |
| **OpenAI Sora 2** | 20s | Yes | Yes | Shot-list or continuous 35mm cinema prose with lighting motivation & ambient audio | Cloud API | [Sora 2 Prompts](https://vflow.live/prompts/sora-2/) |

- **Compare Models**: https://vflow.live/compare/ai-video-generators/
- **Playable Blind Model Test**: https://vflow.live/arena/
- **2026 Prompt Data Report (`n = 15,773`)**: https://vflow.live/2026-awards/
