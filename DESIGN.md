# Commandr · A development environment you can put down

**Design decision and prototype results · 13 December 2026**

Build a small, replaceable client over **Herdr Core**. Keep classic Herdr as a supported host through its own plugin pane. Put the same review interaction on a workstation and a phone. Use an existing terminal transport and leave processes on the machine where the work lives.

The project is worth pursuing if it makes returning to interrupted work noticeably easier. A person opening Moshi at a café should see what requires a decision, what changed while they were away, and which machine would receive their next keystroke. Squeezing a desktop split into a phone screen is a poor way to do that.

## What the prototype proves

The replay starts with six sessions on three simulated hosts. A coding agent is asking about refresh-token reuse. Another agent is testing the same checkout. A third has updated the guide on a different host. All three share an explicit task label.

Mark the first report seen. An edit to the test changes the checkout fingerprint even though the question stays the same. The session returns to the queue with a short example of the new diff line. On the next event, the question changes. Commandr can show the previous wording too. Disconnect the VPS and its data becomes stale. The session cannot be opened until the host returns.

That is the useful unit of work here. **The user reviews a specific state of a task.** Acknowledgment never sends text or answers an approval. A terminal can remain blocked after its report has been seen. Tab shows unreviewed items. The full list remains available.

| Capability | Implemented | Limit |
| --- | --- | --- |
| Cross-host discovery | One Core subscription and its configured machines. Explicit task labels group related terminals. | No independent SSH fleet inventory. Two runtimes require separate clients. |
| Return to work | Digests of terminal facts, Git evidence and co-located live sessions, with local persistence. | Recent question and line comparisons stay in RAM. Concurrent clients can overwrite marks. |
| Git | Trusted roots, staged and unstaged patches, HEAD and file status, shared checkout warning. | The diff belongs to the checkout. It cannot identify the author of a line. Untracked contents are excluded. |
| Handoff | On-demand visible screen, target check, Core observe or attach, classic Herdr focus. | A process can still change between final check and attach. No generic approvals or keystroke injection. |
| Mobile | Narrow layout, touch hit areas, optional Moshi detection, classic pane URL and copy request. | Live Moshi pairing and device input remain unverified. HTML is an offline replay. |
| Extensions | Replaceable provider and Git modules, phone controls, JSON palettes and executable text panels. | Runtime plugins can add views and themes. Changes to transports, routing or built-in controls require a build. |
| Rust | Existing Herdr runtime plus a dependency-free Rust plugin for file-level change volume. | Churn counts staged and unstaged work independently. It measures volume, not risk. |

## Architecture

```mermaid
flowchart TD
  A["Desktop terminal"] --> U["Vercel tui"]
  B["Phone via Moshi"] --> U
  U <--> C["Selection and review state"]
  C --> P["Explicit panel plugins"]
  G["Trusted Git checkouts"] --> C
  C <--> H["Herdr Core provider"]
  C <--> L["Classic Herdr provider"]
  H --> S["Local and remote agents"]
  L --> T["Existing panes and plugins"]
  P --> R["Rust change summary"]
```

Keep the nonreplaceable code small. It owns the active identity, ordered updates, freshness checks and the right to act. An extension may contribute information or ask for an action. The host should decide which terminal can receive it and whether the operator needs to confirm. This gives styling and workflow authors latitude without making every plugin a terminal emulator.

**Where each language belongs.** Use TypeScript for Vercel tui, themes, commands, task relationships and review rules. Keep durable PTYs, backpressure, display facts, screen restoration and machine connectivity in upstream Rust. Use a separate executable for a performance-sensitive or systems-oriented module. The included Rust plugin is small enough to build with rustc. It exercises a real process boundary and works without a JavaScript bridge. A new Rust daemon, native addon ABI, or embedded JS engine would each create another release and debugging problem.

**Loading model.** The trusted binary selects a provider. Worktree readers are functions supplied at startup. Optional plugins add a palette or register a shortcut and command, then stay idle until invoked. The phone module maps taps onto the same actions as keys. A process panel receives either a small session projection or a requested patch on stdin. Its response is inert text. An executable still runs with the user's operating-system privileges. Automatically loading a plugin from an agent-edited checkout would be a serious mistake.

**What should become pluggable next.** Promote the built-in key bindings and detail sections into the same typed contribution registry after the first additional workflow needs them. A plugin should contribute a command, a view and an optional compact presentation with one identifier. A provider should declare observation, interactive attach, focus, structured replies and remote file access separately. Unsupported commands should disappear. Keep theme data and the command registry independent of the agent protocol. Do not implement a second Herdr plugin host.

### Fork, extend or compose

| Option | Upside | Cost | Decision |
| --- | --- | --- | --- |
| Fork classic Herdr | Complete control of a familiar workspace | Own the Rust UI, protocol drift and mobile compatibility while adding a second renderer | Keep upstream intact |
| Ship only a classic Herdr plugin | Shortest route into existing workflows | A pane cannot replace the host layout or see separate Core sessions | Ship the optional pane |
| Compose over Core | Durable terminals, remote machines and official attach with a headless API | Separate client state and protocol checks | Primary route |
| Rebuild a multiplexer | Total control of every frame | PTY correctness, recovery, protocol negotiation, reconnect and operational burden | Reconsider only after proving an upstream gap |

The best fork target, if one becomes necessary, is a focused upstream Rust change such as an atomic expected-incarnation attach. Maintain that change as an upstream proposal before considering a long-lived fork.

## What changed upstream

The following checks distinguish released behavior, source observations and design implications. Dates are the evidence inspected. Preview and main-branch features are labelled separately.

| Project | Evidence | Implication for Commandr |
| --- | --- | --- |
| [Herdr Core 0.1.23](https://releases.herdr.dev/core/latest.json), Dec 1 | [Release source](https://github.com/herdrdev/herdr-core/blob/d21484342a1431b018f41e753b328ad049983649/crates/herdr-core/src/cli.rs#L682-L697), [protocol](https://github.com/herdrdev/herdr-core/blob/master/schema/README.md), [changelog](https://github.com/herdrdev/herdr-core/blob/master/CHANGELOG.md). A kept terminal can recover into a fresh shell or a program-specific resume. | Track the program incarnation separately from the durable terminal address. Prefer the native attach client. |
| [Herdr TUI](https://github.com/herdrdev/herdr/releases) | Stable 0.9.5, Oct 14, and Dec 5 preview. [Protocol 22](https://github.com/herdrdev/herdr/blob/v0.9.5/docs/next/api/herdr-api.schema.json) and [executable plugins](https://herdr.dev/tui/docs/plugins/) are distinct from Core. | Let Herdr run its own plugins. Target stable agent list, visible read and focus. |
| [Pi 1.10.0](https://github.com/earendil-works/pi/releases), Dec 11 | [Extensions](https://docs.pi.dev/latest/extensions) register tools, events, shortcuts and UI. [RPC extension UI](https://docs.pi.dev/latest/rpc-extension-ui) transports a subset of interactive requests. | Make features removable and keep a portable command representation. A custom desktop widget needs a compact fallback. |
| [TUIOS 0.13.3](https://tuios.dev/releases) | [0.13.2](https://tuios.dev/releases/v0-13-2) already advances to the next agent and warns of shared folders. [Inbox source](https://github.com/Gaurav-Gosain/tuios/blob/e743500894400d36564ca0be3aed5d9a89b38e73/internal/app/inbox.go) and [Herdr compatibility](https://tuios.dev/docs/herdr-compatibility) show how much overlaps. | The differentiator to test is a review checkpoint that expires when evidence changes. A reachable compatible socket does not imply attach support. |
| [Agent of Empires 1.28.0](https://github.com/agent-of-empires/agent-of-empires/releases), Dec 11 | [Worktree reconciliation](https://github.com/agent-of-empires/agent-of-empires/blob/90a60873d04cd1f9b3e0df30690919f1a371b526/src/session/worktree_reconcile.rs) distinguishes missing and ambiguous worktree paths. | Never identify a checkout by branch name alone or interpret temporary absence as deletion. |
| [Rex Server 1.0.2-preview.3](https://www.superlogical.com/rex/changelog?platform=server), Dec 10 | [Server API](https://www.superlogical.com/rex/docs/reference/api) separates discovery from a one-use data ticket. The preview also improves program resume and input fidelity. | Treat listing, inspecting and controlling a session as distinct powers. A future Rex provider should acquire data access only for a selected block. |
| [T3 Code 0.1.16](https://github.com/pingdotgg/t3code/releases), Dec 12 | Beta thread groups span projects and hosts. [Grouping implementation](https://github.com/pingdotgg/t3code/blob/0e7f51cc1ba94b34af2ff7a48254f49f75a509b0/packages/client-runtime/src/state/threadGroups.ts) and fixes for [interrupted imports](https://github.com/pingdotgg/t3code/pull/49970) and [uncertain retries](https://github.com/pingdotgg/t3code/pull/49982). | Use an explicit task key. Reattach first. Moving a dirty checkout and conversation requires a recoverable transaction. |
| [Orca 1.4.308](https://github.com/stablyai/orca/releases), Dec 12 | [Predictive remote terminal typing](https://github.com/stablyai/orca/releases/tag/v1.4.305) and its [reconciliation engine](https://github.com/stablyai/orca/blob/413738cde1321ca2bb9423670b8371d3a00ef226/src/shared/terminal/predictive-echo/engine.ts) handle latency, invalidation and excluded input. | Keep list and search local. Delegate terminal bytes and input ownership. |
| [Paseo 0.21.2](https://github.com/getpaseo/paseo/blob/main/CHANGELOG.md), Dec 13 entry | [Creation logic](https://github.com/getpaseo/paseo/blob/ac1f7687733af7d390d6fc194dd6d6e747f43ad5/packages/client/src/creation/index.ts#L200-L216) checks an operation key after disconnection. | Reconcile pending launches by ID. Never silently replay a PTY write after network loss. |
| [Grok Build 2.0.13](https://grok.com/product/build/changelog), Dec 5 | [Agent messages](https://docs.grok.com/build/features/agent-messaging) distinguish steering a turn from queueing work. [Remote control](https://docs.grok.com/build/features/remote-control) documents its client limits. | Separate operator approvals, queued tasks and conversational steering. Keep these agent-specific. |

Pi informed the plugin model. The feedback tool [Pinagent](https://github.com/Pinagent/pinagent) suggests a useful pattern for gathering context. Commandr fetches a terminal screen only when you open its preview.

### X conversations

These observations come from publicly indexed posts. Dates are derived from post IDs in UTC. Individual reports helped shape the design. Integration claims require separate verification.

- On Dec 4, [@Orz_C](https://x.com/Orz_C/status/2128877204016947487) described how difficult it was to find all machines from inside one host's Herdr view. On Dec 5, [@victor_wu](https://x.com/victor_wu/status/2129172211579961571) said Core plus Moshi already covered their needs. Both appeared in [this discussion](https://instalker.org/yetone/status/2128831575148339372). Default to a unified queue, preserve the host on every row and reuse the phone client.
- On Dec 7, [@agrande](https://x.com/agrande/status/2129969935917228267) described using Rex with tui and planning Herdr integration. This is evidence of interest in composition. [Indexed copy](https://instalker.org/agrande).
- On Dec 5, [@ctatedev](https://x.com/ctatedev/status/2129033440440017207) highlighted native startup and MCP. The measurements below are for Commandr itself. [Indexed copy](https://instalker.org/ctatedev/status/2129033440440017207).

## Vercel stack and measured behavior

The npm registry's latest tag and the [upstream manifest](https://github.com/vercel-labs/tui/blob/main/packages/tui/package.json) agreed on **tui 0.5.0**, published Dec 11. The [changelog](https://github.com/vercel-labs/tui/blob/main/CHANGELOG.md) includes the native CLI and lower-level interaction behaviors. Commandr uses the frame renderer, input parser, Unicode handling, test terminal and agent API. The layout uses `split`, `inset` and `align` to place the list, report and controls. A Braille canvas draws the wave. Springs follow host and selection changes. One transition marks new evidence, then the renderer stops requesting frames. The browser preview bundles the same demo and reads cells from `createTestApp`. It has no live I/O adapter.

[JSON Render 0.24.0](https://github.com/vercel-labs/json-render/releases/tag/v0.24.0) added a native terminal renderer and streamed form state. Its [published peer range](https://github.com/vercel-labs/json-render/blob/v0.24.0/packages/tui/package.json) is `tui ^0.2.1`, which excludes 0.5.0. This is a dependency contract mismatch, not a demonstrated runtime failure. Use a separate trial for generated checklists once the range is aligned. Start with suggestions and evidence. Reserve identity, selection, approval and attach for host-owned UI.

The `tui/agent` test gives an agent two navigation keys on a synthetic screen and rejects mark, event and attachment attempts. The live client exposes no MCP listener. A screen snapshot can contain proprietary code even if actions are read-only. A future live agent module should receive a redacted task projection.

### First frame

Debian 13, Linux x86-64, Node 24.24.0, scriptc 0.5.2, Clang 19.1.7. One warm-up per build and 21 interleaved trials in a 112 × 30 pseudo-terminal. Timings start before process creation and end on the first distinctive demo label. Run `python3 scripts/first-frame.py` after building to reproduce. Host load and warm caches matter.

| Build | Median | p95 |
| --- | ---: | ---: |
| TypeScript source with Node | 192.70 ms | 252.94 ms |
| Single-file Node bundle | 87.75 ms | 129.89 ms |
| Native executable, 2,892,320 bytes | 3.43 ms | 5.28 ms |

These numbers exclude daemon readiness, SSH latency, repository reads and agent response time. Use Node for iteration and the portable bundle. Native is attractive for a frequently opened command. The native compiler initially copied mutable state across a boundary, breaking keyboard interaction. Giving the state a single class identity fixed it. Two object-key-order warnings and a dynamic-value performance warning remain. Keep the native build experimental until it passes parity tests on target hosts.

## The hard problems, in order

1. **The right terminal at the moment of action.** Validate machine identity, terminal address, creation, PID where available, current report and the selected evidence. The remaining check-to-attach race needs an upstream compare-and-attach primitive. Never turn a report into consent.
2. **Connections are temporary.** Apply one initial snapshot and ordered facts per connection. A missed notification replaces state. A sequence gap or 35 seconds without a valid message forces a new subscription. Recovery can replace a process without changing the address. Preserve stale context but disable handoff.
3. **Checkout ownership.** An explicit trusted root and same-host path prefix are useful hints. Submodules, symlinks and nested worktrees need stronger identity. Two agents sharing a directory is a warning, not attribution. The next Rust reader should emit canonical worktree and file identities and a bounded change digest on the host that owns them.
4. **A phone and a laptop can both be active.** Keep existing SSH or Mosh routes. [Moshi Core](https://getmoshi.app/docs/herdr-core) lists local spaces through a paired hook per host. [Classic pane links](https://getmoshi.app/docs/notifications) can resume active cards. They cannot choose a host or establish a new connection. For shared checkpoints, investigate Core's versioned documents, with explicit conflict handling and one record per user and task.
5. **Low latency with low idle cost.** A queue change should not cause a screen scrape or remote Git scan. Today machines and opted-in Git roots poll every five seconds in Core mode, classic Herdr every 2.5 seconds. Filesystem invalidation and a bounded Rust worker are justified if monorepo measurements show excessive idle cost. The preview of a patch is capped. Hashes cover the accepted full patch.

## What would justify a stable release

Run the same ten returning-to-work tasks in stock Herdr plus Moshi, TUIOS and Commandr on a laptop and a phone. Include a changed question, a stale remote shell, two agents in one checkout, and a Wi-Fi to cellular handoff. Record time to correct terminal, mistaken targets, unnecessary reopens, idle CPU, bytes over the link and failed resumes. The proposed target is zero wrong-target actions and at least a 30% reduction in median time to the correct working context across both devices.

The local suite passed 30 TypeScript tests and 3 Rust tests. The Node bundle and native build passed the PTY fixture with a real Git repository, including a rejected stale target and two return trips. Four browser sizes matched the terminal cell output across 162 keyboard and touch actions. Upstream CLI binaries and the classic plugin schema were checked. Live daemon pairing, SSH reconnect, plugin registration and Moshi handoff still need host verification. Run `npm run smoke:hc` to check a local Core installation.
