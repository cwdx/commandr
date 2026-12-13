# Commandr

See which coding agents need you, what changed since you last looked, and where your next keystroke will go. Commandr runs in your terminal on top of [Herdr](https://herdr.dev/), with a compact layout for a phone connected over SSH or Mosh.

![Commandr showing the question, shared worktree and related session](docs/desktop.png)

[Phone](docs/phone.png) · [Motion](docs/commandr.gif) · [HD recording](docs/commandr.mp4) · [Download the interactive demo](https://github.com/cwdx/commandr/raw/refs/heads/main/Commandr.html)

## Try it

With Node.js 24.12 or newer, run the bundled CLI straight from the checkout. The demo uses simulated sessions and works offline.

```sh
git clone https://github.com/cwdx/commandr.git
cd commandr
node commandr.mjs --demo
```

Press **?** for help or **q** to quit. To try it in a browser, open `Commandr.html` locally and choose **Play demo**. A key or tap returns control to you. The offline preview runs the same TUI with simulated events and cannot reach your terminals.

## The 30-second test

1. In the first session, notice which task is on another host and which test agent shares your checkout.
2. Press Space to mark this exact report seen. Press **n**. A checkout change resurfaces the same session. Look for the added test line, then press **d** for the full tracked diff preview.
3. Press Esc, then **n**. Read the changed question and the previous one. Press **f** to follow this task across machines.
4. Press Esc and then **n** twice to disconnect and recover the VPS. Try **t** for a different palette and **b** for a phone layout. The simulation never types into a terminal.

## Motion and small screens

The session list stays on the left. The selected agent’s message gets the brightest text on the right. Tap the file count or press **d** for paths and patches. Search with **/** to highlight matches in the list.

The small wave shifts as you switch hosts. A ripple passes through it when a new report arrives, and the affected rows briefly brighten. Marking an item seen won't trigger the ripple. Selection takes effect on the keystroke, even while the highlight is moving.

Press **.** to cycle through motion, still and compact. You can also use **Modules** or tap the wave. The preview starts in still mode if your browser asks for reduced motion. The CLI starts compact when NO_COLOR is set.

```sh
node commandr.mjs --demo --still
node commandr.mjs --demo --plain
```

Still mode skips intermediate frames. Compact mode also removes the scene and the diff overview. Use compact mode on a slow connection, on a screen reader or in terminals without Braille glyphs. The header automatically shrinks on short screens. The TUI requests frames only while something is moving. Live providers continue their normal polling and event subscriptions.

For long patches on wide terminals, click the miniature diff at the right to jump to that part of the preview. Small terminals retain the full text width and a tappable scroll arrow. The tally counts changed lines inside ordinary Git hunks across the staged and unstaged sections. It excludes combined conflicts, binary payloads and untracked file contents. A patch over the 64,000-character preview limit shows “partial diff” instead of an incomplete count.

## Connect

| Existing setup | Command from this directory |
| --- | --- |
| Herdr Core on this host | `node commandr.mjs` |
| Core and one trusted local worktree | `node commandr.mjs --repo /absolute/path/to/checkout` |
| Existing Herdr TUI session | `node commandr.mjs --herdr` |
| Phone through an existing SSH or Mosh connection | `node commandr.mjs --phone` or `node commandr.mjs --herdr --phone` |

Run on the host where you already have the intended user and session. Core mode invokes the official `hc` CLI and may start its daemon. Set `COMMANDR_HC` to an absolute path if your executable is called `herdr-core` or another program owns `hc`. Use `hc --version` and `hc machine ls` to check. Machines already registered with that Core appear together. To group related existing terminals deliberately, give them the same task label using Core, for example `hc label t7 task=auth` on a terminal you own. Commandr reads these labels and never adds them.

For the classic TUI, [LEGACY.md](LEGACY.md) explains the plugin pane, config, and optional Moshi shortcut. Run one provider at a time. A Herdr TUI pane and a Core terminal have different lifecycles. Repeating `--repo` adds trusted local checkouts. Avoid passing an untrusted checkout, since Git can honor local configuration. No Git process is started from a path reported by an agent.

### Phone

In Moshi on your usual route to the host, open a shell and start the phone command. Commandr switches automatically for terminals narrower than 88 columns or with `MOSHI_CLIENT=1`. The latter requires Moshi's optional Export ENV switch.
On a phone, the current report opens first. Tap **Sessions** or press **Left** to open the list. Tap a session or press **Enter** to return to its report. Tap the review count to filter the list. The bottom arrows move directly between reports. Use **More** for the theme, task filter, phone handoff and installed panels. The small arrow along the right edge pages through long reports.

Taps require a terminal that forwards mouse presses. Keyboard controls work independently.

For a Core session use **Peek**, then **Watch** or **Attach**. Detach with Ctrl+backslash. In a classic Herdr tab use **Peek**, then **Focus**. Press **m** for the active-card URL and **y** to request a clipboard copy when supported. For a named Moshi card, add `--moshi-session NAME` to Herdr mode. It describes the card and cannot change the connected server. No links are sent, and Core has no such URL.

## Controls

| Key | Effect |
| --- | --- |
| j / k, arrows, Home / End | Select a session or scroll an open view |
| Left, Enter on a phone | Show the session list, choose a session |
| /, Enter, Esc | Search all words, apply, clear |
| Tab | Toggle unseen issues, changes and completions |
| f | Follow the selected task label across hosts |
| Space | Mark this evidence seen or reopen it locally |
| d | Inspect staged and unstaged changes |
| Enter or p | Read the current screen on demand. Use p again to refresh |
| Enter from a current preview | Revalidate, then attach through Core or focus a classic pane |
| o from a Core preview | Observe with no typing or resizing |
| PgUp / PgDn | Scroll details |
| t, b, m | Theme, phone layout, handoff |
| . | Motion, still, compact |
| ; or ? | Modules and actions, or keyboard help |
| r, n | Refresh live sources, or step the demo |
| q | Leave Commandr. Existing work stays with its runtime |

Local seen marks store digests under `$XDG_STATE_HOME/commandr` or `~/.local/state/commandr`. The last 20 short comparisons stay in process memory only. Marks are per user, provider and session scope. Concurrent clients can overwrite one another's marks. Use the same host to continue later.

## Compose your own setup

Three built-in themes ship with the client. Pass `--theme tide`, `--theme ember` or `--theme paper`. A fourth demonstrates adding a palette without rebuilding the app.

```sh
node commandr.mjs --demo --plugin plugins/orchid/plugin.json --theme orchid
```

The optional Rust panel ranks the tracked files with the most added and removed lines across index and working tree. A line can count once per pass. It reads a patch from stdin. The panel never needs a Git path. Compile it on the machine where Commandr runs using rustc 1.85 or newer. No crates or npm packages are needed.

```sh
npm run rust
node commandr.mjs --demo --plugin plugins/churn/plugin.json
```

Press **x**. For real work, swap `--demo` for `--repo /your/trusted/checkout`. See [PLUGINS.md](PLUGINS.md) before loading other executable plugins. They run with your OS privileges.

## Work on the source

```sh
npm ci
npm run check
npm run rust
npm run test:rust
npm test
npm run smoke
npm run bundle
npm run preview
```

Development dependencies include a large native compiler. For just the TypeScript application use `npm ci --omit=dev` and `npm run demo`. Rebuild `commandr.mjs` after source changes to update the Herdr plugin. The included bundle runs without npm install.

For a local native build, install Clang and a linker, then run `npm run native`. Check `npx tui doctor` if the compiler is missing. Run `python3 scripts/tty-smoke.py ./commandr-native` and `python3 scripts/first-frame.py` on macOS or Linux. These use a local pseudo-terminal. The first supplies a fixture CLI, the second measures the simulated UI.

On a normal POSIX machine with an installed Core 0.1.x, `npm run smoke:hc` starts a new random Core session with temporary state, opens a short Node job, verifies the event stream, machine list, identity and screen, then stops that test session. It does not validate phone transport or interactive handoff. Live daemon pairing and Moshi handoff still need testing on a connected device.

[Read the design memo](DESIGN.md) for upstream research, limitations, and the proposed production architecture.
