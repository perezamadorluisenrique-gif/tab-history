// The source of the message keys and the fallback language. Every other file in
// this folder must have exactly these keys and the same {placeholders}; the
// build fails on a missing or extra key and `tests/i18n.test.ts` checks the rest.
// Generated from obsidian-dev/tools/i18n/catalogs/<plugin>.txt by catalogs.mjs.
const en = {
  // Commands
  'command.moveLeft': 'Move tab left',
  'command.moveRight': 'Move tab right',
  'command.moveToPosition': 'Move tab to position {position}',
  'command.moveToLast': 'Move tab to last position',
  'command.toggleMaximize': 'Toggle maximize active tab',
  'command.closeActivateNext': 'Close tab and activate the next one',
  'command.switchPrevious': 'Switch to previous tab (most recently used)',
  'command.showRecent': 'Show recent tabs',
  'command.toggleFocusLock': 'Toggle sidebar focus lock',
  'command.clearHistory': 'Clear back and forward history of all tabs',

  // Notices
  'notice.restoreOff': 'Tab history: this version of Obsidian keeps tab history differently, so saving it is turned off. The tab commands still work.',
  'notice.cleared': 'Tab history: cleared the back and forward history of every tab.',
  'notice.focusLockOn': 'Tab history: sidebars no longer take the focus.',
  'notice.focusLockOff': 'Tab history: sidebars take the focus again.',
  'notice.moveUnsupported': 'Tab history: this version of Obsidian arranges tabs differently, so tabs cannot be moved.',
  'notice.pinned': 'Tab history: this tab is pinned.',
  'notice.maximizeMain': 'Tab history: only tabs in the main area can be maximized.',
  'notice.maximizeOnlyGroup': 'Tab history: this is the only tab group, so there is nothing to hide.',

  // Navigation buttons
  'nav.back': 'Navigate back',
  'nav.forward': 'Navigate forward',
  'nav.backTo': 'Back to {target}',
  'nav.forwardTo': 'Forward to {target}',
  'nav.more': '{head} ({more} more)',

  // Recent tabs
  'recent.placeholder': 'Search open tabs',
  'window.popout': 'Window {n}',
  'window.left': 'Left sidebar',
  'window.right': 'Right sidebar',
  'window.main': 'Main window',

  // Settings
  'setting.persistHistory.name': 'Remember history across restarts',
  'setting.persistHistory.desc': 'Save each tab\'s back and forward history and restore it when Obsidian starts.',
  'setting.maxEntries.name': 'Entries kept per tab',
  'setting.maxEntries.desc': 'The oldest entries are dropped beyond this number (1 to 500).',
  'setting.mouseButtons.name': 'Mouse buttons 4 and 5',
  'setting.mouseButtons.desc': 'Go back or forward in the tab under the pointer when you click its header with the back or forward mouse button.',
  'setting.afterClose.name': 'After closing a tab, activate',
  'setting.afterClose.desc': 'Used by the command that closes a tab and activates another.',
  'setting.afterClose.adjacent': 'The next tab (or the previous at the end)',
  'setting.afterClose.recent': 'The most recently used tab',
  'setting.focusLock.name': 'Sidebar focus lock',
  'setting.focusLock.desc': 'Clicking in a sidebar, or opening a note from one, keeps the focus in the editor so your next keystrokes go to the note. Commands that open a sidebar still show it.',
  'setting.recentSidebars.name': 'Recent tabs: include sidebars',
  'setting.recentSidebars.desc': 'Also track tabs in the left and right sidebars for "Switch to previous tab" and "Show recent tabs".',
  'setting.clear.name': 'Clear history',
  'setting.clear.desc': 'Forget the back and forward history of every open tab and everything saved.',
  'setting.clearButton': 'Clear',
} as const;

export default en;
