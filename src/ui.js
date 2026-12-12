/**
 * Shared Tailwind class compositions for GD List Roulette.
 * Pure utility strings only — no custom CSS.
 */

export const cx = (...parts) =>
  parts
    .flatMap((part) => {
      if (!part) return []
      if (typeof part === 'string') return part.split(/\s+/).filter(Boolean)
      if (Array.isArray(part)) return part.flatMap((item) => (item ? String(item).split(/\s+/) : []))
      if (typeof part === 'object') {
        return Object.entries(part)
          .filter(([, on]) => Boolean(on))
          .map(([name]) => name)
      }
      return []
    })
    .join(' ')


const prefixAll = (variant, classNames) =>
  classNames
    .split(/\s+/)
    .filter(Boolean)
    .map((token) => `${variant}:${token}`)
    .join(' ')

/** Resolve legacy semantic class names → Tailwind utilities during migration. */
export const tw = (name) => CLASS_MAP[name] || name

export const classes = (...names) =>
  names
    .flatMap((name) => {
      if (!name) return []
      return String(name)
        .split(/\s+/)
        .filter(Boolean)
        .map((token) => {
          const mapped = CLASS_MAP[token]
          // Keep the semantic token in the class list (no CSS attaches to it)
          // so render tests and DOM queries can still find stable hooks.
          return mapped ? `${token} ${mapped}` : token
        })
    })
    .join(' ')

const field =
  'box-border w-full rounded-lg border border-line-strong bg-canvas px-3.5 py-3 text-base text-ink shadow-[inset_0_1px_0_rgba(255,255,255,0.04)] outline-none transition placeholder:text-ink-faint hover:border-accent/40 focus:border-accent focus:bg-surface-2 focus:ring-2 focus:ring-accent/30'

const btnBase =
  'inline-flex min-h-11 cursor-pointer items-center justify-center gap-2 rounded-lg px-4 py-2.5 text-sm font-semibold transition disabled:cursor-not-allowed disabled:opacity-45'

export const CLASS_MAP = {
  'app-shell':
    'relative mx-auto w-[min(1120px,calc(100%-1.5rem))] pb-16 pt-6 max-md:w-[min(1120px,calc(100%-1rem))] max-md:pb-[calc(2.5rem+env(safe-area-inset-bottom))] max-md:pt-4 max-[380px]:w-[calc(100%-0.75rem)] lg:flex lg:min-h-screen lg:flex-col',
  'preview-active': 'pt-14',
  topbar:
    'mb-5 flex flex-wrap items-center justify-between gap-4 rounded-xl border border-line bg-surface/90 px-4 py-3 backdrop-blur-sm max-md:mb-4 max-md:flex-col max-md:items-stretch',
  'topbar-actions':
    'flex flex-wrap items-center justify-end gap-2 max-md:grid max-md:w-full max-md:grid-cols-2 max-[380px]:grid-cols-1',
  'github-project-link':
    'inline-flex items-center justify-center gap-2 whitespace-nowrap text-ink no-underline max-md:min-h-11 max-md:whitespace-normal [&>svg]:h-4 [&>svg]:w-4 [&>svg]:shrink-0',
  'brand-wrap': 'flex min-w-0 items-center gap-3 max-[380px]:items-start',
  'brand-mark':
    'inline-flex h-10 w-10 shrink-0 flex-col items-center justify-center rounded-lg bg-accent text-[13px] font-bold leading-none tracking-wide text-canvas [&_span]:block',
  'status-pill':
    'flex flex-col items-end gap-0.5 rounded-lg border border-good/30 bg-good/10 px-3 py-2 max-md:w-full max-md:items-start',
  'page-shell': 'flex justify-center lg:min-h-0 lg:flex-1',
  panel:
    'w-[min(920px,100%)] rounded-xl border border-line bg-surface p-6 shadow-sm max-md:p-4 max-sm:p-3.5 lg:self-stretch',
  'hero-panel': 'mx-auto grid w-full max-w-[760px] gap-6',
  'hero-panel-wide': 'max-w-[1080px]',
  'home-page': '',
  'hero-copy': 'grid gap-3 border-b border-line pb-6',
  eyebrow: 'm-0 text-[0.7rem] font-semibold uppercase tracking-[0.14em] text-accent',
  'hero-version': 'ml-2 align-super text-[0.28em] font-semibold tracking-wide text-ink-faint',
  lead: 'm-0 max-w-[52ch] text-[0.98rem] leading-relaxed text-ink-mute lg:max-w-[70ch]',
  'hero-columns': 'grid grid-cols-1 items-start gap-6 lg:grid-cols-2 lg:gap-8',
  'hero-column': 'grid content-start gap-5',
  'hero-column-main': '',
  'setup-form': `grid gap-4 [&_label]:grid [&_label]:gap-2 [&_label]:text-sm [&_label]:text-ink-soft ${prefixAll("[&_input]", field)} ${prefixAll("[&_select]", field)}`,
  'range-row': 'grid grid-cols-1 gap-3 sm:grid-cols-2',
  'range-hint': 'm-0 text-sm text-ink-mute',
  'settings-row': 'flex flex-wrap items-center gap-2 max-md:flex-col max-md:items-stretch max-md:[&>button]:min-h-11 max-md:[&>button]:w-full',
  'settings-summary': 'w-full text-sm text-ink-mute max-md:order-last',
  'primary-button': `${btnBase} border border-accent bg-accent text-canvas hover:bg-accent-soft hover:border-accent-soft`,
  'secondary-button': `${btnBase} border border-line bg-surface-2 text-ink hover:border-line-strong hover:bg-surface-3`,
  'danger-button': `${btnBase} border border-danger/40 bg-danger/10 text-danger hover:bg-danger/20`,
  'small-button': 'min-h-10 px-3 py-2 text-[0.8125rem]',
  'action-row': 'flex flex-wrap gap-2.5 max-sm:flex-col max-sm:[&>button]:w-full',
  'modal-backdrop':
    'fixed inset-0 z-50 flex items-center justify-center bg-canvas/80 p-4 backdrop-blur-[2px] max-sm:items-end max-sm:p-2',
  modal:
    'grid w-[min(420px,100%)] gap-4 rounded-xl border border-line bg-surface p-5 shadow-lg outline-none',
  'modal-wide': 'w-[min(560px,100%)]',
  'modal-actions': 'flex flex-wrap gap-2 max-md:flex-col-reverse max-md:[&>button]:w-full',
  'modal-field': `grid gap-2 ${prefixAll('[&_textarea]', field)} [&_textarea]:min-h-24 [&_textarea]:resize-y [&_textarea]:text-sm`,
  'run-navigation-dialog': '',
  'notification-button': 'relative inline-flex items-center justify-center gap-2 pr-4',
  'notification-badge':
    'absolute -right-1.5 -top-1.5 inline-flex h-5 min-w-5 items-center justify-center rounded-md border border-surface bg-danger px-1.5 text-[0.65rem] font-bold text-white',
  'page-button': `${btnBase} min-h-10 border border-line bg-surface-2 px-3 py-2 text-sm text-ink hover:bg-surface-3`,
  'page-button-active': 'border-accent/50 bg-accent/10 font-semibold text-ink',
  'board-chip': '',
  unread: 'border-accent/35 bg-accent/5',
  pagination: 'flex flex-wrap items-center justify-between gap-2',
  'validation-message':
    'inline-flex max-w-full items-center rounded-lg border border-danger/30 bg-danger/10 px-3 py-2 text-sm text-danger',
  'visually-hidden': 'sr-only',
  'copy-toast':
    'fixed bottom-4 left-1/2 z-50 -translate-x-1/2 rounded-lg border border-line bg-surface-2 px-3 py-2 text-sm text-ink shadow-md max-sm:whitespace-normal',

  // Forms / inputs (applied on wrappers; children get field via descendant where mapped)
  'account-form': `grid gap-3 ${prefixAll("[&_input]", field)}`,
  'account-name-form': `grid gap-3 ${prefixAll("[&_input]", field)}`,
  'result-form': `grid gap-3 ${prefixAll("[&_input]", field)}`,
  'submit-field': `grid gap-2 text-sm text-ink-soft ${prefixAll("[&_input]", field)} ${prefixAll("[&_select]", field)}`,
  'settings-field': `grid gap-2 text-sm text-ink ${prefixAll("[&_input]", field)} ${prefixAll("[&_select]", field)}`,
  'admin-gate': `grid gap-3 ${prefixAll("[&_input]", field)}`,
  'admin-note': `grid gap-2 ${prefixAll("[&_input]", field)}`,
  'admin-search': `grid gap-2 ${prefixAll("[&_input]", field)}`,
  'import-box': `grid gap-2 ${prefixAll("[&_textarea]", field)} [&_textarea]:min-h-28 [&_textarea]:resize-y`,
  'export-box': `grid gap-2 ${prefixAll("[&_textarea]", field)} [&_textarea]:min-h-28 [&_textarea]:resize-y`,
  'export-status': 'text-sm text-ink-mute',
  'import-success':
    'inline-flex w-fit max-w-full items-center rounded-lg border border-good/30 bg-good/10 px-3 py-2 text-sm text-good',

  // Leaderboard
  leaderboard:
    'grid min-h-0 grid-rows-[auto_auto_auto_minmax(0,1fr)_auto_auto] gap-4 rounded-xl border border-line bg-surface-2/60 p-5 max-md:p-3.5 [grid-template-areas:"tabs"_"filters"_"partfilters"_"list"_"note"_"actions"]',
  'lb-tabs': 'flex flex-wrap gap-2 [grid-area:tabs] max-sm:flex-col',
  'lb-filters': 'flex flex-wrap gap-2 [grid-area:filters]',
  'lb-part-filters': 'flex flex-wrap gap-2 [grid-area:partfilters]',
  'lb-filter':
    'inline-flex min-h-9 cursor-pointer items-center justify-center rounded-md border border-line bg-surface px-3 py-1.5 text-[0.78rem] text-ink-soft transition hover:border-line-strong hover:text-ink max-md:min-h-11',
  'lb-filter-active': 'border-accent/50 bg-accent/10 font-semibold text-ink',
  'lb-tab':
    'inline-flex min-h-9 cursor-pointer items-center gap-1.5 rounded-md border border-line bg-surface px-3 py-1.5 text-sm text-ink-soft hover:border-line-strong hover:text-ink max-md:min-h-11 max-md:flex-1 max-md:justify-center max-sm:w-full',
  'lb-tab-active': 'border-accent/50 bg-accent/10 font-semibold text-ink',
  'lb-tab-count': 'rounded-md bg-surface-3 px-1.5 text-[0.7rem] tabular-nums text-ink-soft',
  'lb-badge': 'ml-1.5 rounded-md bg-accent/15 px-1.5 py-px text-[0.72rem] tabular-nums text-ink-soft',
  'lb-empty': 'm-0 self-start text-sm leading-relaxed text-ink-mute [grid-area:list]',
  'lb-list':
    'grid min-h-0 content-start gap-2 overflow-y-auto overscroll-contain pr-1 [grid-area:list] max-md:min-h-0 max-md:overflow-visible',
  'lb-note': 'm-0 text-xs text-ink-faint [grid-area:note]',
  'lb-row':
    'grid grid-cols-[28px_minmax(0,1fr)_auto] items-center gap-3 rounded-lg border border-line/80 bg-surface px-3 py-2.5 transition hover:border-line-strong max-md:grid-cols-[24px_minmax(0,1fr)] max-md:gap-y-2',
  'lb-row-you': 'border-accent/35 bg-accent/5',
  'lb-rank': 'text-sm tabular-nums text-ink-faint',
  'lb-main': 'min-w-0',
  'lb-top': 'flex flex-wrap items-center gap-2',
  'lb-handle': 'truncate font-semibold text-ink',
  'lb-you-tag': 'rounded-md bg-accent/15 px-1.5 text-[0.7rem] font-semibold text-accent',
  'lb-sub': 'truncate text-sm text-ink-mute max-md:whitespace-normal',
  'lb-when': 'text-xs text-ink-faint max-md:whitespace-normal',
  'lb-pct': 'text-right text-sm font-semibold tabular-nums text-ink max-md:col-start-2 max-md:justify-self-start max-md:text-left',
  'lb-status-completed': 'text-good',
  'lb-status-failed': 'text-danger',
  'lb-status-gaveup': 'text-warn',
  'lb-delete':
    'inline-flex min-h-9 cursor-pointer items-center rounded-md border border-line px-2.5 py-1.5 text-xs font-semibold text-ink-mute hover:border-danger/40 hover:text-danger max-md:min-h-11 max-md:col-start-2 max-md:justify-self-start max-sm:col-span-full max-sm:w-full',
  'lb-detail-wrap': 'grid gap-4',
  'lb-detail': 'grid gap-4 rounded-xl border border-line bg-surface-2/60 p-5 max-md:p-3.5',
  'lb-detail-head': 'grid grid-cols-[1fr_auto] items-start gap-3 max-md:grid-cols-1 max-md:justify-items-start',
  'lb-detail-title': 'm-0 text-lg font-semibold text-ink',
  'lb-back':
    'inline-flex min-h-9 cursor-pointer items-center rounded-md border border-line bg-surface px-3 py-1.5 text-sm text-ink-soft hover:text-ink max-md:min-h-11',

  // Board page
  'board-page': 'grid max-w-[1080px] grid-rows-[auto_minmax(0,1fr)_auto] gap-4',
  'board-page-bar': 'flex flex-wrap items-center justify-between gap-4 [&_h2]:m-0 [&_h2]:text-[clamp(1.35rem,2.2vw,1.85rem)] [&_h2]:font-semibold [&_h2]:text-ink',
  'board-body': 'grid min-h-0 gap-3',
  'board-view-tabs': 'flex flex-wrap gap-2 max-md:w-full',
  'board-view-tab':
    'inline-flex min-h-10 flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-md border border-line bg-surface px-3 py-2 text-sm text-ink-soft hover:text-ink max-md:min-h-11',
  'board-view-tab-active': 'border-accent/50 bg-accent/10 font-semibold text-ink',
  'board-personal': 'grid min-h-0 gap-3',
  'board-signed-out-note': 'm-0 text-sm text-ink-mute',
  'board-section': 'grid h-full min-h-0 grid-rows-[minmax(0,1fr)_auto] gap-4',
  'board-chip-active': 'border-accent/50 bg-accent/10',

  // Global board
  'global-board': 'grid min-h-0 gap-4',
  'global-board-bar': 'flex flex-wrap items-center justify-between gap-3',
  'global-board-boards': 'grid gap-3',
  'global-board-message': 'm-0 text-sm text-ink-mute',
  'global-board-source': `grid gap-2 text-sm text-ink-soft max-md:w-full [&_select]:w-full [&_select]:min-w-0 ${prefixAll('[&_select]', field)}`,

  // Stats / history
  'stats-grid': 'grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3',
  'stat-card':
    'rounded-lg border border-line bg-surface-2 px-4 py-3 [&_strong]:block [&_strong]:text-[1.45rem] [&_strong]:font-semibold [&_strong]:tabular-nums [&_strong]:text-ink [&_span]:text-xs [&_span]:uppercase [&_span]:tracking-wide [&_span]:text-ink-faint max-sm:[&_strong]:text-[1.25rem]',
  'stat-value-small': '!text-base',
  'history-list': 'grid gap-2 max-md:overflow-visible',
  'history-item':
    'grid grid-cols-[72px_minmax(0,1fr)_auto] items-center gap-3 rounded-lg border border-line bg-surface px-3 py-2.5 max-md:grid-cols-[64px_minmax(0,1fr)] max-md:grid-rows-[auto_auto_auto] max-md:gap-y-1.5 max-md:[grid-template-areas:"thumb_copy"_"thumb_result"_"time_time"]',
  'history-item-final': 'border-accent/30 bg-accent/5',
  'history-thumb':
    'h-[42px] w-[72px] rounded-lg border border-line-strong bg-canvas object-cover shadow-sm brightness-[0.94] contrast-[0.96] saturate-[0.88] max-md:h-[37px] max-md:w-16 max-md:[grid-area:thumb]',
  'history-thumb-empty': '!border-line !bg-surface-3 !brightness-100 !contrast-100 !saturate-100 !shadow-none',
  'history-index': 'text-xs tabular-nums text-ink-faint max-md:hidden',
  'history-copy': 'min-w-0 max-md:[grid-area:copy] [&_strong]:block [&_strong]:truncate [&_strong]:text-ink [&_small]:text-xs [&_small]:text-ink-mute',
  'history-result': 'justify-self-end rounded-md px-2 py-0.5 text-xs font-semibold max-md:justify-self-start max-md:[grid-area:result]',
  'history-result-success': 'bg-good/15 text-good',
  'history-result-failure': 'bg-danger/15 text-danger',
  'history-result-skipped': 'bg-ink-faint/15 text-ink-mute',
  'history-result-gaveup': 'bg-warn/15 text-warn',
  'history-result-timeout': 'bg-warn/15 text-warn',
  'history-time': 'min-w-[52px] text-right text-sm tabular-nums text-ink-soft max-md:ml-auto max-md:[grid-area:time]',

  // Roulette / level
  'roulette-page': 'w-full',
  'roulette-layout': 'grid grid-cols-1 items-start gap-5 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)]',
  'status-panel': 'grid gap-5',
  'status-header':
    'flex flex-wrap items-center justify-between gap-4 max-md:flex-col max-md:items-start [&_h2]:m-2 [&_h2]:ml-0 [&_h2]:text-[clamp(1.75rem,3vw,2.5rem)] [&_h2]:font-semibold [&_h2]:tracking-[-0.03em] [&_h2]:text-ink',
  'status-actions': 'flex flex-wrap gap-2 max-md:w-full max-md:[&>button]:min-h-12 max-md:[&>button]:flex-1',
  'results-panel':
    'grid gap-5 [&_h2]:mt-2 [&_h2]:text-[clamp(1.75rem,3vw,2.5rem)] [&_h2]:font-semibold [&_h2]:tracking-[-0.03em] [&_h2]:text-ink',
  'timer-badge':
    'inline-flex items-center gap-2 rounded-lg border border-line bg-surface-2 px-3 py-1.5 text-sm text-ink-soft',
  'timer-countdown': 'tabular-nums font-semibold text-ink',
  'timer-countdown-urgent': 'rounded-md border border-danger/40 bg-danger/10 px-1.5 text-danger',
  'level-card': 'grid gap-4 rounded-xl border border-line bg-surface-2/70 p-5 max-md:rounded-xl max-md:p-4',
  'level-badges': 'flex flex-wrap gap-2',
  'level-meta': 'grid gap-1 text-sm text-ink-mute',
  'level-thumbnail-link':
    'block overflow-hidden rounded-xl border border-line-strong bg-canvas shadow-sm ring-1 ring-black/25',
  'level-thumbnail':
    'aspect-video w-full object-cover brightness-[0.94] contrast-[0.96] saturate-[0.88]',
  'level-id-link': 'font-semibold text-accent hover:underline',
  'level-id-button':
    'cursor-pointer rounded-md border border-line bg-surface px-2 py-1 text-xs font-semibold text-ink-soft hover:border-accent/40 hover:text-ink',
  'level-rate': 'rounded-md border border-line bg-surface px-2 py-0.5 text-xs font-semibold text-ink-soft',
  'level-rate-tps': '',
  'level-rate-fps': '',
  'level-version': 'text-xs text-ink-faint',
  'challenge-panel':
    'grid max-h-[70vh] w-full gap-3 self-stretch rounded-xl border border-line bg-surface-2/70 p-4 max-md:max-h-none lg:max-w-none',
  'challenge-header': 'flex items-center justify-between gap-2',
  'challenge-list': 'grid gap-2 overflow-y-auto max-md:h-auto max-md:overflow-visible',
  'challenge-item':
    'grid min-h-0 grid-cols-[72px_minmax(0,1fr)] gap-3 rounded-lg border border-line bg-surface p-2.5 max-md:grid-cols-[60px_minmax(0,1fr)]',
  'challenge-thumb':
    'h-[72px] w-[72px] rounded-lg border border-line-strong bg-canvas object-cover shadow-sm brightness-[0.94] contrast-[0.96] saturate-[0.88] max-md:h-[60px] max-md:w-[60px]',
  'challenge-thumb-empty': '!border-line !bg-surface-3 !brightness-100 !contrast-100 !saturate-100 !shadow-none',
  'challenge-copy': 'min-w-0 [&_strong]:block [&_strong]:truncate [&_strong]:text-ink [&_small]:text-xs [&_small]:text-ink-mute',
  'skip-picker': 'w-[min(380px,100%)]',
  'skip-reason-list': 'mt-1 grid gap-2',
  'skip-reason-button':
    'w-full cursor-pointer rounded-lg border border-line bg-canvas/60 px-4 py-3 text-left font-semibold text-ink hover:border-accent/40 hover:bg-accent/10',
  'skip-breakdown': 'my-0 grid gap-2.5',
  'skip-reason-chips': 'flex flex-wrap gap-2',
  'skip-reason-chip':
    'inline-flex items-center gap-2 rounded-md border border-accent/25 bg-accent/10 px-2.5 py-1 text-sm font-semibold text-ink-soft',
  'skip-reason-chip-count': 'tabular-nums text-accent',
  'recording-reminder':
    'grid gap-1 rounded-lg border border-accent/25 bg-accent/5 px-3.5 py-3 text-sm leading-relaxed text-ink-soft [&_strong]:text-ink',
  'pc-parts-badge':
    'ml-1.5 inline-block whitespace-nowrap rounded-md border border-line bg-surface-3 px-1.5 py-px align-middle text-[0.72rem] font-semibold text-ink-soft',
  'pointercrate-parts': 'm-0 flex flex-col gap-2.5 rounded-lg border border-line p-3.5',
  'pointercrate-parts-hint': 'block text-sm leading-snug text-ink-mute',

  // Results
  'results-page': 'w-full',
  'results-section-label': 'm-0 text-xs font-semibold uppercase tracking-[0.12em] text-ink-faint',
  'result-card': 'grid gap-3 rounded-xl border border-line bg-surface-2/70 p-4',
  'user-results-wrap': 'grid gap-4',

  // Settings / dialogs
  'settings-dialog':
    'grid w-[min(480px,calc(100vw-2rem))] max-h-[min(88vh,820px)] gap-0 overflow-hidden rounded-xl border border-line bg-surface p-0 shadow-lg outline-none',
  'settings-dialog-body': 'grid gap-4 overflow-y-auto p-5',
  'settings-section': 'grid min-w-0 gap-2.5 border-b border-line pb-2.5',
  'settings-note-footer': 'self-start',
  'settings-hint': 'm-0 text-sm leading-snug text-ink-soft',
  'settings-note': 'm-0 text-xs leading-snug text-ink-faint',
  'settings-toggle-row':
    '!flex cursor-pointer items-start gap-3 text-sm text-ink [&_input]:mt-0.5 [&_input]:h-[18px] [&_input]:w-[18px] [&_input]:shrink-0 [&_input]:accent-accent [&_span]:grid [&_span]:gap-1 [&_small]:text-[0.78rem] [&_small]:leading-snug [&_small]:text-ink-mute',
  'settings-censor-warning':
    'm-0 block rounded-lg border border-warn/30 bg-warn/10 px-3 py-2.5 text-sm leading-relaxed text-warn',
  'settings-divider': 'my-1.5 border-0 border-t border-line',
  'account-dialog': 'grid gap-4',
  'account-panel': 'grid gap-3',
  'account-name': 'text-lg font-semibold text-ink',
  'account-handle': 'text-sm text-ink-mute',
  'account-name-actions': 'flex flex-wrap gap-2',
  'account-cooldown': 'text-sm text-ink-mute',
  'account-cooldown-timer': 'font-semibold tabular-nums text-ink',

  // Changelog
  changelog:
    'grid max-h-[min(88vh,720px)] w-[min(520px,100%)] grid-rows-[auto_minmax(0,1fr)_auto] overflow-hidden rounded-xl border border-line bg-surface p-0 shadow-lg max-md:max-h-[88vh]',
  'changelog-head': 'flex items-start justify-between gap-3 border-b border-line px-5 py-4',
  'changelog-list': 'grid gap-4 overflow-y-auto px-5 py-4',
  'changelog-foot': 'border-t border-line px-5 py-3',
  'changelog-close': 'inline-flex h-10 shrink-0 items-center justify-center rounded-lg border border-line bg-surface-2 px-4 text-sm font-semibold text-ink',
  'changelog-entry': 'grid gap-2',
  'changelog-entry-head': 'flex flex-wrap items-baseline gap-2',
  'changelog-version': 'font-semibold text-ink',
  'changelog-summary': 'm-0 text-sm text-ink-mute',
  'changelog-new': 'rounded-md bg-good/15 px-1.5 text-[0.7rem] font-semibold text-good',
  'changelog-play':
    'inline-flex items-center rounded-md border border-line bg-surface-2 px-2.5 py-1 text-xs font-semibold text-ink-soft hover:border-accent/40 hover:text-ink',
  'changelog-play-missing': 'opacity-50 hover:border-line hover:text-ink-soft',
  'changelog-play-note': 'm-0 text-xs text-ink-faint',

  // Language
  'language-picker': 'grid gap-2',
  'language-picker-label': 'text-sm font-semibold text-ink-soft',
  'language-picker-hint': 'm-0 text-xs text-ink-faint',
  'language-picker-options': 'flex flex-wrap gap-2',
  'language-button':
    'inline-flex min-h-10 cursor-pointer items-center rounded-md border border-line bg-surface px-3 py-1.5 text-sm text-ink-soft transition hover:border-line-strong hover:text-ink max-md:min-h-11',
  'language-button-active': 'border-accent/50 bg-accent/10 font-semibold text-ink',

  // Profile / social
  'profile-header': 'flex flex-wrap items-start justify-between gap-4 max-md:[&_button]:min-h-11 max-md:[&_button]:w-full',
  'profile-identity': 'flex min-w-0 items-center gap-3',
  'profile-identity-copy': 'min-w-0',
  'profile-avatar':
    'flex h-16 w-16 shrink-0 items-center justify-center rounded-xl bg-surface-3 text-2xl font-bold text-ink max-[380px]:h-[52px] max-[380px]:w-[52px] max-[380px]:rounded-lg max-[380px]:text-[1.3rem]',
  'profile-card': 'grid gap-4 rounded-xl border border-line bg-surface-2/60 p-4',
  'profile-summary': 'grid gap-2 text-sm text-ink-mute',
  'profile-badges': 'flex flex-wrap gap-2',
  'profile-badge': 'rounded-md border border-line bg-surface px-2 py-1 text-xs font-semibold text-ink-soft',
  'profile-run-panel': 'grid gap-3',
  'profile-run-nav': 'flex flex-wrap items-center gap-2',
  'profile-run-slider': 'w-full accent-accent',
  'profile-run-card': 'grid gap-2 rounded-lg border border-line bg-surface p-3',
  'profile-run-number': 'text-xs font-semibold uppercase tracking-wide text-ink-faint',
  'profile-run-source': 'font-semibold text-ink',
  'profile-run-score': 'text-lg font-semibold tabular-nums text-ink',
  'profile-run-meta': 'text-sm text-ink-mute',
  'user-grid': 'grid grid-cols-1 gap-3 sm:grid-cols-2',
  'user-card':
    'grid cursor-pointer gap-2 rounded-xl border border-line bg-surface p-3 transition hover:border-line-strong max-md:transform-none',
  'user-card-avatar':
    'flex h-10 w-10 items-center justify-center rounded-lg bg-surface-3 text-sm font-bold text-ink',
  'host-list': 'grid gap-2',
  'notification-list': 'grid gap-2',
  'notification-item': 'grid gap-1 rounded-lg border border-line bg-surface p-3 text-sm',
  badge: 'inline-flex items-center rounded-md border border-line bg-surface-3 px-2 py-0.5 text-xs font-semibold text-ink-soft',

  // Custom run
  'custom-run-backdrop':
    'fixed inset-0 z-50 flex items-center justify-center bg-canvas/80 p-4 backdrop-blur-[2px] max-md:items-start max-md:p-2',
  'custom-run-builder':
    'grid w-[min(960px,100%)] max-h-[calc(100dvh-2rem)] grid-rows-[auto_minmax(0,1fr)] overflow-hidden rounded-xl border border-line bg-surface shadow-lg max-md:max-h-[calc(100dvh-1rem)] max-md:rounded-xl',
  'custom-run-builder-head': 'flex flex-wrap items-center justify-between gap-3 border-b border-line px-5 py-4 max-md:p-3.5',
  'custom-run-builder-body': 'grid gap-4 overflow-y-auto p-5 max-md:p-3',
  'custom-run-builder-actions': 'flex flex-wrap gap-2',
  'custom-run-columns': 'grid grid-cols-1 gap-4 lg:grid-cols-2',
  'custom-run-editor': 'grid gap-3',
  'custom-run-order': 'grid gap-2 [&_ol]:m-0 [&_ol]:grid [&_ol]:max-h-80 [&_ol]:list-none [&_ol]:gap-2 [&_ol]:overflow-y-auto [&_ol]:p-0 max-md:[&_ol]:max-h-[260px]',
  'custom-run-order-head': 'flex items-center justify-between gap-2',
  'custom-run-preview':
    'grid grid-cols-[110px_minmax(0,1fr)] gap-3 rounded-lg border border-line bg-surface-2 p-2.5 max-sm:grid-cols-[86px_minmax(0,1fr)] [&_img]:aspect-video [&_img]:h-full [&_img]:w-full [&_img]:rounded-lg [&_img]:border [&_img]:border-line-strong [&_img]:bg-canvas [&_img]:object-cover [&_img]:shadow-sm [&_img]:brightness-[0.94] [&_img]:contrast-[0.96] [&_img]:saturate-[0.88]',
  'custom-run-preview-placeholder':
    'flex aspect-video w-[110px] items-center justify-center rounded-lg border border-line bg-surface-3 text-center text-xs text-ink-faint max-sm:w-[86px]',
  'custom-run-rank-field': 'grid gap-2',
  'custom-run-rules': 'grid gap-3',
  'custom-run-rules-summary':
    'grid grid-cols-1 gap-2.5 sm:grid-cols-2 [&_div]:grid [&_div]:gap-1 [&_div]:rounded-lg [&_div]:border [&_div]:border-line [&_div]:bg-surface-2 [&_div]:p-3.5 [&_span]:text-xs [&_span]:text-ink-mute [&_strong]:text-ink',
  'custom-run-share': `grid min-h-0 gap-3 overflow-y-auto rounded-xl border border-line bg-surface-2/60 p-5 max-sm:p-3.5 [&_h3]:m-0 [&_label]:grid [&_label]:gap-2 [&_label]:text-sm [&_label]:text-ink-soft ${prefixAll('[&_input]', field)}`,
  'custom-run-landing': 'grid max-w-[760px] gap-4 text-left [&_h1]:m-0 [&_h1]:text-ink',

  // Preview banner
  'preview-banner':
    'fixed inset-x-0 top-0 z-40 flex flex-wrap items-center justify-between gap-2 border-b border-warn/30 bg-warn/15 px-4 py-2 text-sm text-ink',
  'preview-dot': 'inline-block h-2 w-2 rounded-full bg-warn',
  'preview-note': 'text-ink-soft',
  'preview-outline': 'font-semibold text-ink',
  'preview-exit':
    'inline-flex min-h-9 cursor-pointer items-center rounded-md border border-warn/40 bg-surface px-3 py-1.5 text-sm font-semibold text-ink hover:bg-surface-2',

  // Worker signal
  'worker-signal':
    'ml-2 inline-flex cursor-help select-none items-center gap-1.5 align-super text-[0.26em] font-semibold text-ink-faint',
  'worker-signal-bars': 'inline-flex h-[18px] items-end gap-0.5 [&_span]:block [&_span]:w-[3px] [&_span]:rounded-[1px] [&_span]:bg-ink-faint/35',
  'worker-signal-text': 'whitespace-nowrap',
  'worker-signal-good': '[&_.lit]:!bg-good [&_.worker-signal-text]:text-good',
  'worker-signal-slow': '[&_.lit]:!bg-warn [&_.worker-signal-text]:text-warn',
  'worker-signal-none': '[&_.lit]:!bg-danger [&_.worker-signal-text]:text-danger',
  'worker-signal-unknown': '',

  // Admin
  'admin-page': 'mx-auto grid w-[min(1100px,calc(100%-1.5rem))] gap-5 py-6',
  'admin-panel': 'grid gap-4 rounded-xl border border-line bg-surface p-5',
  'admin-body': 'grid gap-4 lg:grid-cols-[280px_minmax(0,1fr)]',
  'admin-queue': 'grid gap-2',
  'admin-queue-row':
    'cursor-pointer rounded-lg border border-line bg-surface-2 px-3 py-2.5 text-left transition hover:border-line-strong',
  'admin-queue-row-active': 'border-accent/45 bg-accent/10',
  'admin-detail': 'grid gap-4',
  'admin-detail-head': 'flex flex-wrap items-start justify-between gap-3',
  'admin-facts': 'grid gap-2 text-sm text-ink-mute sm:grid-cols-2',
  'admin-rounds': 'grid gap-2',
  'admin-run-actions': 'flex flex-wrap gap-2',
  'admin-video': 'grid gap-2',
  'admin-video-box': 'overflow-hidden rounded-lg border border-line',
  'admin-video-link': 'text-sm font-semibold text-accent hover:underline',
  'admin-code': 'grid gap-2',
  'admin-code-box': 'rounded-lg border border-line bg-canvas px-3 py-2 font-mono text-sm',
  'admin-remember': 'flex items-center gap-2 text-sm',
  'admin-status-pending': 'text-warn',
  'admin-status-approved': 'text-good',
  'admin-status-rejected': 'text-danger',
  'admin-trash-box': 'grid gap-2 rounded-lg border border-danger/30 bg-danger/5 p-3',
  'admin-trash-head': 'flex items-center justify-between gap-2',
  'admin-trash-flag': 'text-xs font-semibold uppercase tracking-wide text-danger',
  'admin-danger-zone': 'grid gap-3 rounded-lg border border-danger/30 p-3',
  'admin-data-list': 'grid gap-2',
  'admin-data-row': 'grid gap-1 rounded-lg border border-line bg-surface-2 px-3 py-2',
  'admin-data-row-trashed': 'opacity-60',
  'admin-account-list': 'grid gap-2',
  'admin-account-row':
    'cursor-pointer rounded-lg border border-line bg-surface-2 px-3 py-2.5 text-left hover:border-line-strong',
  'admin-account-row-active': 'border-accent/45 bg-accent/10',
  'admin-account-section': 'grid gap-3',
  'admin-account-stats': 'grid grid-cols-2 gap-2 text-sm sm:grid-cols-3',
  'admin-account-username': 'font-semibold text-ink',
  'admin-account-when': 'text-xs text-ink-faint',
  'admin-audit-list': 'grid gap-2',
  'admin-audit-when': 'text-xs text-ink-faint',
  'admin-badges': 'grid gap-3',
  'admin-badge-search': `grid gap-2 ${prefixAll("[&_input]", field)}`,
  'admin-badge-form': `grid gap-3 ${prefixAll("[&_input]", field)} ${prefixAll("[&_textarea]", field)}`,
  'admin-badge-item': 'grid gap-2 rounded-lg border border-line p-3',
  'admin-badge-preview': 'inline-flex items-center rounded-md px-2 py-1 text-xs font-semibold',
  'admin-badge-detail': 'grid gap-2 text-sm text-ink-mute',
  'admin-badge-color-field': 'grid gap-2',
  'submit-panel': 'grid gap-3 rounded-xl border border-line bg-surface-2/60 p-4',
  'submit-proof': 'grid gap-2',
  'submit-picker': 'grid gap-2',
  'source-select': field,
}
