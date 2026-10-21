#!/usr/bin/env node
// vault-get.mjs -- print ONLY the API/upload token of a key in the local token store.
// Exits 1 with no output on any failure. Used by tools/git-askpass-whale.cmd (GIT_ASKPASS).
// Usage: node vault-get.mjs [key]        (default key: github)
//
// 两类凭据别混（2026-10-20 拆开）：
//   站点登录账密  -> ~/.dsh/secrets/sites.json   （mcp-browser/vault.mjs 写，login_sites / autologin 用）
//   API/上传令牌  -> ~/.dsh/secrets/tokens.json  （tools/token-set.mjs 写，本脚本与 gh-* 读）
// 令牌不是网页登录密码：把它写进 sites.json 会让 autologin 拿它去填登录表单。
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

const key = process.argv[2] || 'github';
const store = process.env.DSH_TOKENS_FILE || path.join(os.homedir(), '.dsh', 'secrets', 'tokens.json');
try {
  const j = JSON.parse(fs.readFileSync(store, 'utf8'));
  const rec = (j && j.tokens && j.tokens[key]) || {};
  const token = typeof rec.token === 'string' ? rec.token : '';
  if (token) {
    process.stdout.write(token);
    process.exit(0);
  }
} catch { /* silent by design: never echo file content */ }
process.exit(1);
