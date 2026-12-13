# Commandr in Herdr TUI

Use this mode for agents already running in Herdr TUI 0.9.5. In a shell inside the intended Herdr session, change to the unpacked Commandr directory. The bundle needs Node 24.12+ on the host's PATH.

```sh
herdr agent list
node commandr.mjs --herdr
```

To keep Commandr in its own Herdr tab, link the directory once and open the pane. Keep the directory in place while linked. The plugin uses it as the working directory.

```sh
herdr plugin link "$PWD"
herdr plugin pane open --plugin commandr --entrypoint desk
```

To unregister Commandr, close its tab and run `herdr plugin unlink commandr`.

## Open Commandr from Moshi

On Android or iOS, connect to the host with your existing [OpenSSH route over Tailscale](https://getmoshi.app/docs/tailscale). Select the running [Herdr workspace](https://getmoshi.app/guides/herdr) in Moshi Pro, or run `herdr` from a plain SSH shell for the default session. Swipe to the Commandr tab. Use the arrows to choose an agent, press `p` to preview, then Enter to focus it.

For a launcher, add this binding to `~/.config/herdr/config.toml` after linking Commandr. Check that `prefix+i` is free in your own configuration. Run `herdr config check` and reload with the default Ctrl+B then Shift+R.

```toml
[[keys.command]]
key = "prefix+i"
type = "shell"
command = '"$HERDR_BIN_PATH" plugin pane open --plugin commandr --entrypoint desk --focus'
description = "Open Commandr"
```

In Moshi, create an [advanced shortcut](https://getmoshi.app/docs/keyboard) with `C-b, i` for the default Herdr prefix. Each invocation opens a new Commandr tab. Use the tab switcher to return to an existing one.

For an already active or minimized **Herdr TUI** card, Moshi 3.13+ accepts [pane links](https://getmoshi.app/docs/notifications) such as `moshi://herdr?session=dev&workspace=w1&tab=w1%3At1&pane=w1%3Ap2`. Use the actual session name and URL-encode each ID from `herdr agent list`. Links cannot create a connection or select a host. Identical session names on multiple hosts can be ambiguous. Exact pane selection needs a current `moshi-hook` daemon and may fall back to the tab or workspace.

For **Herdr Core**, skip the multiplexer picker and run `node commandr.mjs` from the Commandr folder in a plain SSH shell. Preview with `p`, press Enter to attach, and detach with Ctrl+backslash. [Moshi's Core integration](https://getmoshi.app/docs/herdr-core) supports direct navigation from agent Inbox events through a paired `moshi-hook`. There is no Core session URL. Run `moshi-hook mux ls --json` on each host to check what the picker sees.

## What the adapter does

Commandr uses the inherited `HERDR_BIN_PATH` and session socket. It lists recognized agents in that session, reads visible text, and requests focus by pane ID. Focusing marks a completion seen on the server. Reading leaves that state alone. Herdr owns the keyboard, plugin execution and mobile connection. Commandr sends no prompts, approvals or takeover requests.

The adapter tracks `terminal_id` separately from the current pane address. A state change can resurface an item. A redraw alone cannot. Each CLI call has a three-second deadline and a 1 MiB output limit. Run this mode on the machine hosting the session. Herdr Core machine discovery belongs to the separate Core mode.

## Verification

The Herdr 0.9.5 Linux binary reported protocol 22 and accepted the launcher configuration. Its exported schema validated the manifest's pane and platform values. A subprocess fixture exercises argument handling, response mapping and failures. The test environment denied Unix sockets, so live linking, focus and the phone shortcut remain unverified.

See the [plugin contract](https://herdr.dev/tui/docs/plugins/), [CLI reference](https://herdr.dev/tui/docs/cli-reference/) and [plain-text read implementation](https://github.com/herdrdev/herdr/blob/v0.9.5/src/cli.rs#L86-L95).
