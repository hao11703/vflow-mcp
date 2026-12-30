#!/usr/bin/env node
/**
 * vflow-prompts CLI v2.0.0 — Query 15,770+ playable AI video prompts, convert models,
 * inspect 2026–2027 model specs, calculate ComfyUI frames, and install coding-agent skills.
 */
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  calculateComfyUIVideo,
  convertPromptModel,
  getModelPromptCheatsheet,
  getTrendingPromptTemplates,
  lintVideoPrompt,
  searchVideoPrompts,
  searchVideoToolsAndSkills,
} from '../lib/v3-client.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = path.resolve(__dirname, '..');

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
} else if (cmd === 'lint') {
  console.log(JSON.stringify(lintVideoPrompt({ prompt: pos.join(' '), model: flags.model || 'kling-4-5' }), null, 2));
} else if (cmd === 'cheatsheet') {
  console.log(JSON.stringify(getModelPromptCheatsheet({ model: pos[0] || flags.model || 'all' }), null, 2));
} else if (cmd === 'templates') {
  console.log(JSON.stringify(getTrendingPromptTemplates({ category: pos[0] || flags.category || 'all' }), null, 2));
} else if (cmd === 'tools') {
  console.log(JSON.stringify(await searchVideoToolsAndSkills({ query: pos.join(' '), kind: flags.kind || 'all', no_key_only: Boolean(flags['no-key']), limit: flags.limit || 10 }), null, 2));
} else if (cmd === 'install-skill') {
  const target = (flags.target || 'claude').toLowerCase();
  const srcSkillsDir = path.join(REPO_ROOT, 'skills');
  if (target === 'cursor') {
    const destDir = path.resolve(process.cwd(), '.cursor', 'rules');
    fs.mkdirSync(destDir, { recursive: true });
    const src = path.join(REPO_ROOT, '.cursor', 'rules', 'vflow-video-prompts.mdc');
    const dest = path.join(destDir, 'vflow-video-prompts.mdc');
    fs.copyFileSync(src, dest);
    console.log(`Installed Cursor rule -> ${dest}`);
  } else {
    const base = target === 'antigravity'
      ? path.join(os.homedir(), '.gemini', 'antigravity', 'skills')
      : target === 'codex'
        ? path.join(os.homedir(), '.codex', 'skills')
        : path.join(os.homedir(), '.claude', 'skills');
    const installed = [];
    for (const name of fs.readdirSync(srcSkillsDir)) {
      const sFile = path.join(srcSkillsDir, name, 'SKILL.md');
      if (!fs.existsSync(sFile)) continue;
      const dDir = path.join(base, name);
      fs.mkdirSync(dDir, { recursive: true });
      fs.copyFileSync(sFile, path.join(dDir, 'SKILL.md'));
      installed.push(path.join(dDir, 'SKILL.md'));
    }
    console.log(`Installed ${installed.length} vflow AI video prompt skills for ${target}:\n` + installed.map((x) => `  - ${x}`).join('\n'));
  }
} else {
  console.log(`vflow-prompts CLI v2.2.0 (https://vflow.live/mcp/)
Usage:
  npx -y github:hao11703/vflow-mcp lint "<prompt text>" [--model kling-4-5|seedance-2-6|ltx-2-5|veo-3]
  npx -y github:hao11703/vflow-mcp search "<query>" [--model kling-4-5|seedance-2-6|wan-3] [--camera orbit] [--limit 5]
  npx -y github:hao11703/vflow-mcp convert --target ltx-2-5 "<prompt text>"
  npx -y github:hao11703/vflow-mcp cheatsheet [kling-4-5|seedance-2-6|muse-video-2|wan-3|all]
  npx -y github:hao11703/vflow-mcp templates [cctv|commercial|multi-reference|all]
  npx -y github:hao11703/vflow-mcp calc --model ltx-2-5 --seconds 5 --fps 24 --vram 16
  npx -y github:hao11703/vflow-mcp tools "<query>" [--kind tools|skills|all] [--no-key]
  npx -y github:hao11703/vflow-mcp install-skill [--target claude|cursor|codex|antigravity]`);
}
