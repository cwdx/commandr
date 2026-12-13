import type { Desk, Entry } from './model.ts'

// No mobile server. The same frame handles keyboard and single taps in a remote PTY.
export function actions(d: Desk, seen=false) {
  if (d.typing) return [['Clear','escape'],['Find','enter']]
  if (d.pane === 'sessions') return [['Back','escape'],['Up','up'],['Down','down'],[d.unseen?'All':'Review','tab']]
  if (d.pane === 'screen' && d.mode !== 'demo') return d.mode === 'core'
    ? [['Back','escape'],['Reload','p'],['Watch','o'],['Attach','enter']]
    : [['Back','escape'],['Reload','p'],['Focus','enter']]
  if (d.pane === 'extension' && d.panelTitle === 'Phone handoff' && d.mode === 'herdr')
    return [['Back','escape'],['Up','pageup'],['Down','pagedown'],['Copy','y']]
  if (d.pane !== 'brief') return [['Back','escape'],['Up','pageup'],['Down','pagedown'],['Theme','t']]
  return [['↑','up'],['↓','down'],[seen?'Reopen':'Seen',' '],['Diff','d'],['Peek','p'],['More',';']]
}

export function route(row: Entry, mode: string, session: string) {
  if (mode !== 'herdr') return [
    'Moshi  /  Core',
    '',
    'Use this host’s SSH or Mosh session.',
    'Enter to preview, then o to observe.',
    'Enter again to attach. Ctrl+\\ to return.',
    '',
    'Target   '+row.t.address,
    (mode === 'demo' ? 'Example   ' : 'Open in shell   ')+'hc attach '+row.t.address,
    '',
    'The Moshi picker needs moshi-hook on the host running Core.'
  ].join('\n')
  const t = row.t
  if (!t.workspace || !t.tab) return 'Herdr did not report a workspace and tab.'
  const link = 'moshi://herdr?' + (session ? 'session='+encodeURIComponent(session)+'&' : '') +
    'workspace='+encodeURIComponent(t.workspace)+'&tab='+encodeURIComponent(t.tab)+'&pane='+encodeURIComponent(t.address)
  return ['Moshi  /  Herdr TUI', '', link, '', 'y  Copy link', '',
    'For an active or minimized card on this host. Verify the session before using the link.',
    session ? 'Named card   '+session : 'Default card. For a named card use --moshi-session NAME.'].join('\n')
}
