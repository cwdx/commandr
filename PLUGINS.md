# Extending Commandr

Keep the core responsible for selection, identity, event ordering and input ownership. Treat the rest as replaceable parts.

| Part | Integration point | Deployment |
| --- | --- | --- |
| Terminal provider | Implement `Source` in `src/sources.ts`. Supply a stream or list, identity lookup, preview and either focus or attach. | Compile into the trusted host |
| Worktree reader | A function returning `Promise<Checkout>`, supplied by the entrypoint. No root means no reader. | Compile into the trusted host |
| Mobile | `src/phone.ts` supplies a strip of actions and provider-specific routes. The renderer handles terminal cells and hit areas. | Compile into the trusted host |
| Scene | `src/scene.ts` receives the frame, evidence and current selection. It owns animation state per client. | Compile into the trusted host |
| Theme | Add a JSON manifest overriding named colors | Load at startup |
| Text panel | Add a JSON manifest pointing to an executable. Press its key or select it in Modules. | Load at startup, run only on demand |
| Classic Herdr | The included `herdr-plugin.toml` contributes one pane | Herdr owns lifecycle and permissions |

There is one controller and one terminal event loop. Plugins do not nest TUIs. The extension boundary is intentionally narrower than Pi’s general-purpose API. Core and classic Herdr are separate built-in provider plugins. Third parties can currently add panels and palettes at runtime. There is no plugin marketplace, automatic directory discovery or provider hot reload.

## Theme plugin

```json
{
  "name": "lagoon",
  "theme": { "accent": "#52e5fb", "active": "#14334a" }
}
```

Other keys inherit Tide. See `src/themes.ts` for bg, panel, line, active, accent, text, secondary, muted, warning, error and info. Use six-digit hex values. The diff overview uses panel and line for its background and visible range. Override sky, sunset and water to tint the three wave strands, and sun to color the highlight. All four inherit Tide if omitted. Load with `--plugin /path/to/plugin.json --theme lagoon`. The theme joins the **t** cycle. The included Orchid theme is a working example.

## Terminal graphics

The built-in scene uses `createCanvas('braille')` and `drawCanvas` for eight dots per cell. Two springs move the selection highlight and change the wave profile on host switches. A single transition carries a pulse through the wave and highlights changed sessions by identity. Position changes, filter changes and local marks cannot create a new report. The overview in `src/patch.ts` uses `drawShader` for two vertical samples per terminal row. It uses the same wrapped lines and scroll offset as the text.

Keep animation on the TUI frame clock. No terminal I/O, Git work, provider requests or persistent writes belong in a scene. The offline browser maps cells onto a physical pixel grid, leaving the text selectable. Its animation loop advances the same TUI clock only while a frame is requested.

## Process plugin

```json
{
  "name": "churn",
  "key": "x",
  "command": ["./churn"],
  "input": "patch"
}
```

One manifest, one command. The working directory is the directory containing the manifest. Arguments are literal. Use a lowercase plugin name up to 20 characters and a free shortcut from `a c e g h i l s u v w x z`. Repeat `--plugin` for multiple modules. Key collisions are rejected.

| Input | Stdin |
| --- | --- |
| `patch` | The selected trusted checkout's staged and unstaged Git patch, or synthetic demo patch. No untracked file bodies. Unavailable for remote terminals. |
| `session` | JSON with address, host, optional task, state, online and changes. No terminal output, prompts, arguments or paths. |

Stdin ends at EOF. The process receives PATH and COMMANDR_COLS for formatting. Output is plain UTF-8 text. Return exit code zero on success. Commandr strips VT controls and clips displayed text. Each invocation has a 2.5 s timeout and 64 KiB output limit. The process runs outside the rendering loop. Results are scoped to the selected evidence and marked outdated after changes.

**Trust** matters. A plugin is executable code with the same user rights as Commandr. The limited stdin and environment make accidental disclosure less likely. They provide no OS sandbox. A trusted plugin could still open files, fork or use a network. No plugin is discovered in a workspace or fetched from an agent response. A panel's output cannot trigger terminal input.

## What to promote next

Move commands and key registration into a small shared registry when a second independent workflow needs them. Model a new action as a typed request carrying target identity and freshness. Render it through native controls on both wide and phone layouts. Keep input, confirmation and final execution in the host. Never forward a generated key string to a pane.
