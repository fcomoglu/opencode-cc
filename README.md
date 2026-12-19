# opencode-cc

Claude Code-style UI patch for OpenCode. The stock OpenCode install is left
untouched; the patch produces a separate `opencode-cc.exe`.

> Unofficial community patch. Not affiliated with OpenCode or Anthropic.
> Target version: **OpenCode 2.6.1** (`@opencode/cli-windows-x64`).

## Screenshot

![opencode-cc session with a sample conversation](docs/screenshot.png)

*Sample session with fictional data.*

## Features

- **User messages** — grey strip with a `❯` marker; attachments listed below (`⎿  [Image 1]`)
- **Tool blocks** — shell commands with a `⎿` corner, color-coded by status and a running timer; compact one-line labels (`Read 1 file, ran 2 shell commands`) in low verbosity
- **Status line** — `✽ Meandering… (12s · ↓ 3.2k tokens)` above the prompt while a turn runs
- **Prompt frame** — `❯` caret, `●` answer marker, blinking-dot spinner
- **Mode line** — `⏵⏵ auto mode on (shift+tab to cycle)`
- **Answer footer** — `✽ Baked for 12s · done 19:42`
- **Permission dialog** — vertical numbered list, `1`–`3` select, Enter confirms
- **Side panel** — remaining balance (DeepSeek) / total spend (Meta) under "spent"
- **Auto mode** — permissions are auto-accepted; the bundled config denies destructive commands (`rm`, `git push`, `git reset --hard`, …)

## Requirements

- Windows
- [OpenCode](https://opencode.ai) 2.6.1 from npm (`@opencode/cli`)
- Node.js (to run the patch script)

## Install / re-patch after an update

First make sure the stock install is exactly 2.6.1 (the patch patterns are
version-specific): `npm i -g @opencode/cli@2.6.1`

Close any running `opencode-cc` windows first, then:

```sh
cp opencode-cc-ui.js opencode-cc-status.js bin/* ~/.local/bin/
node opencode-cc-patch.js ~/AppData/Roaming/npm/node_modules/@opencode/cli/bin/opencode.exe ~/.local/bin/opencode-cc.exe
```

Optionally copy `config/opencode.jsonc` to `~/.config/opencode/opencode.jsonc`
(review it first — it contains the deny rules mentioned above). Make sure
`~/.local/bin` comes before the npm `opencode` on your `PATH` if you want
`opencode` to launch the patched copy; `opencode-orig` launches the stock one.

If the script reports `pattern mismatch` / `code not found`, it writes
nothing and the existing `opencode-cc.exe` stays intact — the patterns need
updating for the new version.

## Files

| File | Purpose |
|---|---|
| `opencode-cc-patch.js` | Builds the patched exe: same-length in-place edits of the embedded JS, bytecode of patched modules disabled |
| `opencode-cc-ui.js` | User messages, tool blocks, permission dialog, mode line, balance. Loaded from beside the exe at runtime |
| `opencode-cc-status.js` | The `✽ Meandering…` status line. Loaded at runtime |
| `bin/` | `opencode` → `opencode-cc.exe`, `opencode-orig` → stock npm install |
| `config/opencode.jsonc` | Example `~/.config/opencode/opencode.jsonc` with the auto-mode deny rules |

## Notes

- Patterns depend on minified identifiers in the compiled bundle; they can
  change between minor versions (most names changed in 2.6.4).
- `import.meta.require` crashes Bun, so the side files are loaded via `Function`.
- Elements added to the patched code must be created during draw time, or
  it fails with "No renderer found".
- The patched copy cannot self-update ("Could not detect the installation
  method"). Update via npm, then re-apply the patch.
