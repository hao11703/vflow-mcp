#!/usr/bin/env node
/**
 * vflow-mcp — Zero-dependency Model Context Protocol (MCP) Server over stdio (JSON-RPC 2.0)
 * Exposes 5 AI video prompt & workflow tools backed by Cloudflare-cached vflow.live V3 indexes.
 */
import readline from 'node:readline';
import {
  calculateComfyUIVideo,
  convertPromptModel,
  getPromptDetail,
  searchVideoPrompts,
  searchVideoToolsAndSkills,
} from '../lib/v3-client.mjs';

const TOOLS = [
  {
    name: 'search_video_prompts',
    description: 'Search 15,171 verified playable AI video prompts on vflow.live by keyword, model (seedance-2-5, kling, wan-3, magi-2, minimax-h3, sora-2, veo-3, grok-imagine, gemini-omni-1-2-flash), camera movement, lighting, or category.',
    inputSchema: {
      type: 'object',
      properties: {
        query: { type: 'string', description: 'Free-text search term (e.g. "cyberpunk", "espresso", "anime battle")' },
        model: { type: 'string', description: 'Optional model slug (e.g. seedance-2-5, kling, magi-2, wan-3, sora-2, veo-3, minimax-h3)' },
        camera: { type: 'string', description: 'Optional camera movement (e.g. orbit, tracking, push-in, aerial/drone, handheld)' },
        lighting: { type: 'string', description: 'Optional lighting cue (e.g. golden hour, neon, volumetric, rim light)' },
        category: { type: 'string', description: 'Optional category slug (e.g. cinematic-realistic, brand-commercial, anime)' },
        limit: { type: 'number', description: 'Max results (1-25, default 8)' },
      },
    },
  },
  {
    name: 'get_prompt_detail',
    description: 'Fetch the full canonical prompt text for a vflow.live prompt URL returned by search_video_prompts.',
    inputSchema: {
      type: 'object',
      required: ['url'],
      properties: { url: { type: 'string', description: 'Canonical https://vflow.live/prompts/... URL' } },
    },
  },
  {
    name: 'convert_prompt_model',
    description: 'Convert an AI video prompt cleanly to a target model syntax (veo-3, ltx-2-5, wan-3, seedance-2-5, seedance-2-0, kling, sora-2) using official vendor rules.',
    inputSchema: {
      type: 'object',
      required: ['prompt', 'target'],
      properties: {
        prompt: { type: 'string', description: 'Source prompt text' },
        target: { type: 'string', description: 'Target model slug (veo-3, ltx-2-5, wan-3, seedance-2-5, seedance-2-0, kling, sora-2)' },
      },
    },
  },
  {
    name: 'calculate_comfyui_video',
    description: 'Compute legal ComfyUI video frame counts (8n+1 for LTX-2.5, 4n+1 for Wan 3.0 & HunyuanVideo), 32px/16px snapped dimensions, and estimated peak GPU VRAM.',
    inputSchema: {
      type: 'object',
      properties: {
        model: { type: 'string', description: 'ltx-2-5 | wan-3 | wan-5b | hunyuan' },
        seconds: { type: 'number', description: 'Target clip duration in seconds (default 5)' },
        fps: { type: 'number', description: 'Frames per second (default 24)' },
        width: { type: 'number', description: 'Desired width in pixels (default 1280)' },
        height: { type: 'number', description: 'Desired height in pixels (default 720)' },
        precision: { type: 'string', description: 'fp16 | fp8 | gguf (default fp8)' },
        gpu_vram_gb: { type: 'number', description: 'Available GPU VRAM in GB (default 16)' },
      },
    },
  },
  {
    name: 'search_video_tools_and_skills',
    description: 'Search 145 curated open-source AI video tools and 133 coding-agent skills on vflow.live.',
    inputSchema: {
      type: 'object',
      properties: {
        query: { type: 'string', description: 'Search keyword (e.g. comfyui, remotion, upscale, ffmpeg, mcp)' },
        kind: { type: 'string', description: 'all | tools | skills (default all)' },
        no_key_only: { type: 'boolean', description: 'Only return repositories that do not flag an API key requirement' },
        limit: { type: 'number', description: 'Max results (1-25, default 10)' },
      },
    },
  },
];

process.stdout.on('error', (e) => { if (e && e.code === 'EPIPE') process.exit(0); });
function send(msg) {
  process.stdout.write(JSON.stringify(msg) + '\n');
}

async function handle(req) {
  const { id, method, params } = req;
  try {
    if (method === 'initialize') {
      return send({
        jsonrpc: '2.0',
        id,
        result: {
          protocolVersion: '2024-11-05',
          capabilities: { tools: {} },
          serverInfo: { name: 'vflow-mcp', version: '1.0.0' },
        },
      });
    }
    if (method === 'notifications/initialized') return;
    if (method === 'tools/list') return send({ jsonrpc: '2.0', id, result: { tools: TOOLS } });
    if (method === 'tools/call') {
      const { name, arguments: args = {} } = params || {};
      let data;
      if (name === 'search_video_prompts') data = await searchVideoPrompts(args);
      else if (name === 'get_prompt_detail') data = await getPromptDetail(args.url);
      else if (name === 'convert_prompt_model') data = convertPromptModel(args);
      else if (name === 'calculate_comfyui_video') data = calculateComfyUIVideo(args);
      else if (name === 'search_video_tools_and_skills') data = await searchVideoToolsAndSkills(args);
      else throw new Error(`Unknown tool: ${name}`);
      return send({ jsonrpc: '2.0', id, result: { content: [{ type: 'text', text: JSON.stringify(data, null, 2) }] } });
    }
    if (id !== undefined) send({ jsonrpc: '2.0', id, error: { code: -32601, message: `Method not found: ${method}` } });
  } catch (err) {
    if (id !== undefined) send({ jsonrpc: '2.0', id, error: { code: -32000, message: String(err?.message || err) } });
  }
}

const rl = readline.createInterface({ input: process.stdin, crlfDelay: Infinity });
rl.on('line', (line) => {
  const t = line.trim();
  if (!t) return;
  try { handle(JSON.parse(t)); } catch {}
});
