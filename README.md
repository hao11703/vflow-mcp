# vflow-mcp

[![vflow-mcp MCP server](https://glama.ai/mcp/servers/hao11703/vflow-mcp/badges/score.svg)](https://glama.ai/mcp/servers/hao11703/vflow-mcp)

Zero-API-key **Model Context Protocol (MCP) server** & **CLI** for [vflow.live](https://vflow.live/) — query **15,171 verified playable AI video prompts**, convert cross-model syntax, compute ComfyUI `8n+1`/`4n+1` frame counts, and search **145 open-source AI video tools & 133 coding-agent skills**.

- **Zero API keys, zero login, zero dependencies** (Node.js ≥ 18)
- Reads vflow.live's Cloudflare-cached `~80 KB` Brotli V3 columnar bitset index (`< 1ms` local filtering)

## Quick Install (Claude Code / Cursor / Windsurf / Antigravity)

Add to your MCP config (`mcp.json` or `claude_desktop_config.json`):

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

## Available MCP Tools

| Tool | Description |
|---|---|
| `search_video_prompts` | Filter 15,171 playable prompts by `query`, `model`, `camera`, `lighting`, `category` |
| `get_prompt_detail` | Fetch full canonical prompt text from a `vflow.live/prompts/...` URL |
| `convert_prompt_model` | Deterministic vendor-rule prompt conversion across Veo 3, LTX-2.5, Wan 3.0, Seedance 2.5, Kling, Sora 2 |
| `calculate_comfyui_video` | Legal `8n+1` (LTX-2.5) / `4n+1` (Wan 3.0 & HunyuanVideo) frames, 32px/16px resolution snap & GPU VRAM check |
| `search_video_tools_and_skills` | Search 145 open-source AI video repositories & 133 coding-agent skills |

## Standalone CLI

```bash
npx -y --package=github:hao11703/vflow-mcp vflow-prompts search "dragon" --model seedance-2-0 --limit 5
npx -y --package=github:hao11703/vflow-mcp vflow-prompts convert --target veo-3 "0s-4s: Slow push-in. No watermark. --ar 16:9"
npx -y --package=github:hao11703/vflow-mcp vflow-prompts calc --model ltx-2-5 --seconds 5 --fps 24 --vram 16
npx -y --package=github:hao11703/vflow-mcp vflow-prompts tools "comfyui" --no-key
```

## Links
- Interactive Visual Prompt Builder: https://vflow.live/generator/
- Cross-Model Translator: https://vflow.live/tools/prompt-translator/
- G20 Prompt Checker: https://vflow.live/tools/prompt-checker/
- Documentation: https://vflow.live/mcp/
