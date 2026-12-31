# Installing `vflow-mcp` in Cline (Zero API Keys, Zero Dependencies)

`vflow-mcp` is a zero-dependency Node.js (`>= 18.0.0`) stdio MCP server backed by **15,789 verified playable AI video prompts** on [vflow.live](https://vflow.live/developers/). It requires **no API keys, no account registration, and no `npm install` step**.

## Autonomous Setup Steps for Cline

1. Verify Node.js `>= 18` is available (`node -v`).
2. Add the following entry to Cline's `cline_mcp_settings.json` (no environment variables required):

```json
{
  "mcpServers": {
    "vflow": {
      "command": "npx",
      "args": [
        "-y",
        "github:hao11703/vflow-mcp"
      ],
      "disabled": false,
      "autoApprove": [
        "search_video_prompts",
        "get_prompt_detail",
        "convert_prompt_model",
        "lint_video_prompt",
        "get_model_prompt_cheatsheet",
        "get_trending_prompt_templates",
        "calculate_comfyui_video",
        "search_video_tools_and_skills"
      ]
    }
  }
}
```

### Offline / Cloned Alternative (Zero `npx` Network Overhead)
If you prefer cloning directly into the MCP servers directory:

```bash
git clone https://github.com/hao11703/vflow-mcp.git
```

Then configure `cline_mcp_settings.json`:

```json
{
  "mcpServers": {
    "vflow": {
      "command": "node",
      "args": ["/ABSOLUTE/PATH/TO/vflow-mcp/bin/vflow-mcp.mjs"],
      "disabled": false
    }
  }
}
```

## Verification Test
After enabling the server, call `calculate_comfyui_video` with `{"model": "wan-3", "duration_sec": 5, "fps": 16}` or `search_video_prompts` with `{"query": "cyberpunk rain", "limit": 3}` to confirm healthy JSON responses.

Maintained by Kevin (`support@vflow.live`). MIT License.
