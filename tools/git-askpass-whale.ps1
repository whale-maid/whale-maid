# git-askpass-whale.ps1 -- GIT_ASKPASS helper: prints ONLY the token for a key in the token store.
# Delegates to vault-get.mjs (single reader; UTF-8 safe; silent exit 1 on failure; never echoes file content).
# Token store: ~/.dsh/secrets/tokens.json   (NOT sites.json -- that one is the site-LOGIN vault)
# ASCII-only. Usage: point GIT_ASKPASS at tools\git-askpass-whale.cmd (this .ps1 is the twin/alternative).
# Env: WHALE_VAULT_SITE = token key (default: github)
$ErrorActionPreference = "SilentlyContinue"
$key = if ($env:WHALE_VAULT_SITE) { $env:WHALE_VAULT_SITE } else { "github" }
$reader = Join-Path $PSScriptRoot "vault-get.mjs"
if (-not (Test-Path $reader)) { exit 1 }

$out = & node $reader $key 2>$null
if ($LASTEXITCODE -ne 0) { exit 1 }
if (-not $out) { exit 1 }
Write-Output $out
exit 0
