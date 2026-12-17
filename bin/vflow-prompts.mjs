#!/usr/bin/env node
/**
 * vflow-prompts CLI — Query 15,171 playable AI video prompts, convert models, & calculate ComfyUI frames.
 */
import {
  calculateComfyUIVideo,
  convertPromptModel,
  searchVideoPrompts,
  searchVideoToolsAndSkills,
} from '../lib/v3-client.mjs';

const [, , cmd, ...rest] = process.argv;
const flags = {};
const pos = [];
for (let i = 0; i < rest.length; i++) {
  const a = rest[i];
  if (a.startsWith('--')) {
    const k = a.slice(2);
    const nxt = rest[i + 1];
    if (!nxt || nxt.startsWith('--')) flags[k] = true;
    else { flags[k] = nxt; i++; }
  } else pos.push(a);
}

if (cmd === 'search') {
  const res = await searchVideoPrompts({
    query: pos.join(' '),
    model: flags.model,
    camera: flags.camera,
    lighting: flags.lighting,
    category: flags.category,
    limit: flags.limit || 8,
  });
  console.log(JSON.stringify(res, null, 2));
} else if (cmd === 'convert') {
  console.log(JSON.stringify(convertPromptModel({ prompt: pos.join(' '), target: flags.target || 'veo-3' }), null, 2));
} else if (cmd === 'calc') {
  console.log(JSON.stringify(calculateComfyUIVideo({
    model: flags.model || 'ltx-2-5',
    seconds: Number(flags.seconds) || 5,
    fps: Number(flags.fps) || 24,
    width: Number(flags.width) || 1280,
    height: Number(flags.height) || 720,
    precision: flags.precision || 'fp8',
    gpu_vram_gb: Number(flags.vram) || 16,
  }), null, 2));
} else if (cmd === 'tools') {
  console.log(JSON.stringify(await searchVideoToolsAndSkills({ query: pos.join(' '), kind: flags.kind || 'all', no_key_only: Boolean(flags['no-key']), limit: flags.limit || 10 }), null, 2));
} else {
  console.log(`vflow-prompts CLI (https://vflow.live/mcp/)
Usage:
  npx vflow-prompts search "<query>" [--model seedance-2-5] [--camera orbit] [--limit 5]
  npx vflow-prompts convert --target veo-3 "<prompt text>"
  npx vflow-prompts calc --model ltx-2-5 --seconds 5 --fps 24 --vram 16
  npx vflow-prompts tools "<query>" [--kind tools|skills|all] [--no-key]`);
}
