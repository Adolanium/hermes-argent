// Hermes Argent • Hermes Desktop (redesigned shell)
// Plain ESM. Hermes owns all interaction, transcript and composer state.
import { THEMES_AREA } from '@hermes/plugin-sdk'

const id = 'hermes-argent'
const sans = '-apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif'
const mono = 'ui-monospace, "SF Mono", Menlo, Consolas, monospace'

function palette(dark) {
  const surface = dark ? '#181818' : '#ffffff'
  const ink = dark ? '#dfdfdf' : '#1a1c1f'
  const muted = dark ? '#303030' : '#f3f3f3'
  const panel = dark ? '#282828' : '#ffffff'
  const stroke = dark ? '#393939' : '#e4e4e4'
  const link = dark ? '#79b8ff' : '#0068b5'
  return {
    background: surface, foreground: ink, card: surface, cardForeground: ink,
    muted, mutedForeground: dark ? '#a3a3a3' : '#707070',
    popover: panel, popoverForeground: ink, primary: dark ? '#ffffff' : '#0d0d0d',
    primaryForeground: surface, secondary: muted, secondaryForeground: ink,
    accent: muted, accentForeground: ink, midground: link, midgroundForeground: surface,
    destructive: dark ? '#ff8585' : '#c13535', destructiveForeground: surface,
    border: stroke, input: stroke, ring: link, composerRing: stroke,
    sidebarBackground: dark ? '#212121' : '#f9f9f9', sidebarBorder: stroke,
    userBubble: muted, userBubbleBorder: muted
  }
}

// Keep all overrides in the SDK's theme stylesheet. Hermes removes it on switch.
const customCSS = `
:root[data-shell="portal"][data-hermes-theme="hermes-argent"] {
  --hc-bg: var(--theme-background-seed);
  --hc-side: var(--theme-sidebar-seed);
  --hc-text: var(--theme-foreground);
  --hc-muted: light-dark(#737373,#a3a3a3);
  --hc-faint: light-dark(#949494,#8f8f8f);
  --hc-panel: var(--theme-elevated-seed);
  --hc-line: light-dark(#e5e5e5,#333);
  --hc-hover: light-dark(#0000000a,#ffffff0d);
  --hc-selected: light-dark(#00000014,#ffffff14);
  --hc-radius: 9px;
  --hc-font: ${sans};
  --dt-font-sans: var(--hc-font) !important;
  --portal-font-body: var(--hc-font) !important;
  --portal-font-display: var(--hc-font) !important;
  --ui-chat-surface-background: var(--hc-bg) !important;
  --ui-editor-surface-background: var(--hc-bg) !important;
  --ui-sidebar-surface-background: var(--hc-side) !important;
  --ui-bg-chrome: var(--hc-side) !important;
  --ui-text-primary: var(--hc-text) !important;
  --ui-text-secondary: var(--hc-muted) !important;
  --ui-text-tertiary: var(--hc-muted) !important;
  --ui-stroke-secondary: var(--hc-line) !important;
  --ui-stroke-tertiary: var(--hc-line) !important;
  --artwork-panel-noise: none !important;
  --noise-opacity-mul: 0 !important;
  --portal-column-conversation: 768px;
  --composer-width: 768px;
  --portal-radius-control: 8px;
  --portal-radius-card: 12px;
  --portal-type-body-size: 14px;
  --portal-type-meta-size: 12px;
  --portal-tracking-ui: normal;
  --hc-row: 32px;

  body, [data-contrib-shell] { font-family: var(--hc-font); background: var(--hc-side) !important; }
  [data-slot=layout-tree], [data-slot=layout-cover] {
    border: 0 !important; box-shadow: none !important; border-radius: 0 !important;
    background: var(--hc-side) !important;
  }
  [data-slot=layout-cover] { margin: 0 !important; }
  [data-tree-group][data-zone-pane]:not([data-zone-pane=sessions]) {
    background: var(--hc-bg) !important; border-inline-start: 1px solid var(--hc-line);
    border-radius: 14px 0 0 14px; overflow: hidden;
  }
  [data-panel-header] {
    background: var(--hc-bg) !important; height: 46px; border: none !important;
    box-shadow: none !important; padding-inline: 8px;
  }
  [data-slot=pane-tab] {
    background: transparent !important; box-shadow: none !important; border: none !important;
    border-radius: 8px !important; color: var(--hc-muted) !important;
  }
  [data-slot=pane-tab]:hover, [data-slot=portal-chat-bar-tools] button:hover { background: var(--hc-hover) !important; }
  [data-slot=pane-tab][data-active=true] { color: var(--hc-text) !important; max-width: 310px; }
  [data-slot=pane-tab-label] > span { font: 500 14px/20px var(--hc-font); text-transform: none; letter-spacing: normal; }
  [data-active=true] [data-slot=pane-tab-label] > span { font-weight: 600; }
  [data-slot=portal-chat-bar-tools] button {
    background: transparent !important; border: none; color: var(--hc-muted);
    box-shadow: none; border-radius: 7px; width: 32px; height: 32px;
  }

  /* The two Hermes sidebars share one column while the chat list is docked.
     Neither tree is moved out of React. The native pane splitter still owns width. */
  @media (min-width: 760px) and (min-height: 540px) {
    &[data-hc-rail] {
      [data-contrib-shell] div:has(> [data-slot=global-nav]) {
        position: absolute !important; inset: 0 auto 0 0; width: var(--hc-width) !important;
        z-index: 12; pointer-events: none;
      }
      [data-slot=global-nav].portal-rail {
        --nav-p: 1 !important;
        width: 100% !important; max-width: none !important; padding: 0 8px 8px !important;
        background: transparent !important; border: 0 !important; gap: 0 !important;
        overflow: visible; pointer-events: none;
      }
      [data-slot=global-nav-resize-handle], .portal-nav-brand, [data-nav-spot=chat] { display: none !important; }
      .portal-nav-header {
        flex: none; height: calc(46px + 2 * var(--hc-row)); position: relative;
        padding: 0; display: block;
      }
      .portal-nav-header::before {
        content: ""; position: absolute; inset: 0 0 auto; height: 45px;
        -webkit-app-region: drag; pointer-events: auto;
      }
      .portal-nav-header > button, .portal-rail-group { pointer-events: auto; -webkit-app-region: no-drag; }
      [data-slot=global-nav-badge] {
        position: absolute; inset: 8px auto auto max(6px,var(--window-native-start,0px));
        width: 30px; height: 30px; background: transparent; border-radius: 7px;
        color: var(--hc-muted);
      }
      [data-slot=global-nav-badge]:hover { background: var(--hc-hover); }
      .portal-nav-wing-glyph { display: none; }
      [data-slot=global-nav-badge]::after {
        content: ""; display: block; width: 16px; height: 14px; border: 1.4px solid;
        border-radius: 3px; background: linear-gradient(currentColor,currentColor) 4px 0 / 1px 100% no-repeat;
      }
      .portal-nav-header > button:last-child {
        position: absolute; inset: auto 0 0; width: 100%; justify-content: flex-start;
      }
      .portal-nav-header > button:last-child::after { content: "Search"; }
      [data-slot=global-nav] .portal-rail-group {
        margin: 0; padding: 0; gap: 0; flex: none; max-height: 24vh; overflow-y: auto;
      }
      @media (max-height: 720px) {
        [data-slot=global-nav] [data-slot=rail-plugins] { max-height: 16vh; }
      }
      [data-slot=global-nav] .portal-rail-foot { margin-top: auto; }
      .portal-nav-row, .portal-nav-header > button:last-child, .portal-new-session > button {
        color: var(--hc-text) !important; font: 450 14px/20px var(--hc-font) !important;
        height: var(--hc-row) !important; min-height: var(--hc-row) !important;
        margin: 0 !important; padding: 0 10px !important; gap: 10px !important;
        border-radius: var(--hc-radius) !important; background: transparent !important;
        box-shadow: none !important; border: none !important;
      }
      .portal-nav-row:hover, .portal-nav-header > button:last-child:hover, .portal-new-session > button:hover {
        background: var(--hc-hover) !important;
      }
      .portal-nav-row-label { opacity: 1; width: auto; max-width: none; }
      .portal-nav-row-icon, .portal-nav-header > button:last-child svg { width: 16px; height: 16px; }
      .portal-sidebar {
        position: relative; padding: 0 !important;
        --hc-chats-top: calc(max(46px + 2 * var(--hc-row), var(--hc-nav-bottom, 0px)) + 8px);
      }
      [data-slot=sidebar-content] {
        padding: var(--hc-chats-top) 8px 82px !important;
        gap: 0; overflow: hidden;
      }
      .portal-new-session {
        position: absolute; inset: 46px 8px auto; height: var(--hc-row); margin: 0;
        background: transparent; box-shadow: none; border: none;
      }
      .portal-new-session-label { font: inherit; }
      [data-slot=new-session-shortcut] { opacity: 0; }
      .portal-new-session:hover [data-slot=new-session-shortcut] { opacity: .75; }
      .portal-sidebar-head { min-height: 32px; padding: 0 6px 0 10px; margin: 0; align-items: center; }
      .portal-sidebar-wordmark { font: 500 13px/20px var(--hc-font); color: var(--hc-muted); letter-spacing: normal; }
      [data-slot=portal-sidebar-head-actions] { gap: 0; }
      [data-slot=portal-sidebar-head-actions] button { width: 26px; height: 26px; background: transparent; box-shadow: none; }
      [data-slot=portal-sidebar-head-actions] button:hover { background: var(--hc-hover); }
      .portal-sidebar-sections { min-height: 0; }
    }
  }

  [data-zone-pane=sessions], .portal-sidebar {
    background: var(--hc-side) !important; box-shadow: none !important; border: none !important;
    --portal-sidebar-chat-row: var(--hc-row); --portal-sidebar-row: var(--hc-row);
    --portal-sidebar-pin-row: var(--hc-row); --portal-sidebar-chat-radius: var(--hc-radius);
    --portal-sidebar-chat-ink: var(--hc-text); --portal-sidebar-meta: var(--hc-muted);
    --portal-sidebar-row-ink: var(--hc-text); --portal-sidebar-row-selected-ink: var(--hc-text);
    --portal-sidebar-row-selected-shadow: none; --portal-sidebar-agent-inset: 0px;
    --portal-sidebar-machine-pad: 0px; --portal-sidebar-bleed: 0px;
  }
  [data-slot=agent-section] > [data-slot=sidebar-section-label] {
    min-height: 27px; height: 27px; padding-inline: 10px 7px;
  }
  .portal-section-label { color: var(--hc-muted); font-size: 12px; }
  .portal-section-count { display: none; }
  [data-slot=gateway-group], [data-slot=gateway-heading], [data-slot=agent-heading],
  .portal-machine-agents, .portal-agent-sessions, .portal-agent-body-clip {
    background: transparent !important; border: none !important; box-shadow: none !important;
    margin: 0 !important;
  }
  [data-slot=gateway-heading] { height: 30px; padding: 0 6px 0 10px; color: var(--hc-muted); }
  .portal-machine-row { padding: 0; font-size: 13px; height: 30px; min-height: 0; }
  .portal-machine-name, .portal-machine-status { font-size: 12px; color: var(--hc-muted); }
  [data-slot=agent-heading] {
    min-height: 32px; padding: 0 6px 0 10px !important; gap: 2px; border-radius: var(--hc-radius);
  }
  [data-slot=agent-heading]::before, [data-slot=agent-heading]::after,
  .portal-session-row::before, .portal-session-row::after { display: none !important; }
  [data-slot=agent-heading]:hover { background: var(--hc-hover) !important; }
  .portal-agent-chat { gap: 9px; min-height: 32px; padding: 0; }
  .portal-agent-name { font-size: 14px; font-weight: 450; color: var(--hc-text); }
  .portal-agent-subtitle { display: none; }
  .portal-agent-orb { width: 16px; height: 16px; min-width: 16px; border-radius: 50%; }
  .portal-agent-sessions { padding: 0 !important; }
  .portal-session-list { gap: 1px; }
  .portal-session-item > .portal-session-row {
    min-height: var(--hc-row); height: var(--hc-row); padding: 0 10px 0 19px;
    font: 400 14px/20px var(--hc-font); gap: 8px; color: var(--hc-text);
    box-shadow: none; border: none; border-radius: var(--hc-radius);
  }
  .portal-session-item:hover > .portal-session-row { background: var(--hc-hover); }
  .portal-session-item > .portal-session-row[aria-current=page] { background: var(--hc-selected); }
  .portal-session-title { font: 400 14px/20px var(--hc-font) !important; letter-spacing: normal; color: inherit; }
  .portal-session-meta { color: var(--hc-muted); font-size: 12px; }

  /* One compact heading for the chat list, retaining group chat and device actions. */
  @media (min-width: 760px) and (min-height: 540px) {
    &[data-hc-rail] .portal-sidebar {
      .portal-sidebar-head { padding-inline-end: 33px; }
      [data-slot=agent-section] > [data-slot=sidebar-section-label] {
        position: absolute; right: 13px; top: calc(var(--hc-chats-top) + 2px);
        width: 24px; padding: 0; z-index: 1;
      }
      [data-slot=agent-section] > [data-slot=sidebar-section-label] .portal-section-title { display: none; }
    }
  }
  .portal-agent-outline { display: none; }
  [data-slot=agent-heading][data-outline-visible]:not(:focus-within) { outline: 0 !important; }

  [data-slot=global-nav] .portal-rail-group:has([data-nav-spot=profiles]) { padding-top: 0 !important; }
  [data-slot=pane-tab][data-active=true] { max-inline-size: min(350px, 55vw) !important; }
  [data-slot=pane-tab][data-active=true] .pane-tab-content { mask: none; }

  /* Chat and tool disclosures */
  [data-chat-surface] {
    --conversation-text-font-size: calc(14px * var(--chat-text-scale-relative, 1));
    --conversation-tool-font-size: calc(13px * var(--chat-text-scale-relative, 1));
    --conversation-scaffold-text: var(--hc-muted);
    --dt-line-height: 1.6; --conversation-turn-gap: 18px;
    --dt-user-bubble: var(--theme-bubble-seed);
    font-family: var(--hc-font);
  }
  [data-slot=aui_thread-content] { max-width: 808px; padding-inline: 20px; padding-top: 22px; }
  [data-slot=aui_assistant-message-content], .aui-md { color: var(--hc-text); font-family: var(--hc-font); }
  .aui-md :is(strong,b) { font-weight: 600; }
  .aui-md :not(pre) > code { background: var(--hc-hover); border: none; padding: 2px 5px; border-radius: 5px; }
  .aui-md a { color: var(--theme-midground); }
  .aui-md [data-slot=code-card] {
    background: light-dark(#f7f7f7,#232323); border-radius: 14px; margin-block: 16px;
  }
  .aui-md [data-slot=code-card-body], .aui-md [data-slot=code-card-body] :is(pre, code, .line) {
    font-family: var(--dt-font-mono); font-size: calc(13px * var(--chat-text-scale-relative, 1)) !important;
    line-height: 1.6 !important;
  }
  .aui-md [data-slot=code-card-body] .aui-shiki { padding: 14px 16px; }
  .aui-md .aui-md-table { border: none; border-radius: 0; margin-block: 18px; }
  .aui-md .aui-md-table thead { background: transparent; color: var(--hc-text); }
  .aui-md .aui-md-table :is(th, td) {
    padding: 9px 8px; border-bottom: 1px solid var(--hc-line); font-size: var(--conversation-text-font-size);
  }
  [data-slot=aui_thinking-disclosure]:not(:hover,:focus-within) [data-slot=aui_thinking-snippet] {
    display: none;
  }
  .composer-human-message {
    background: var(--theme-bubble-seed) !important; color: var(--hc-text); border: none !important;
    box-shadow: none !important; border-radius: 17px !important; padding: 8px 14px !important;
    font-size: var(--conversation-text-font-size); line-height: 1.5;
  }
  [data-slot=aui_turn-work-summary], [data-slot=disclosure-row-toggle] { color: var(--hc-muted); }
  [data-slot=disclosure-row-toggle]:hover { color: var(--hc-text); }

  /* Keep the native multiline editor and all menus intact. */
  [data-slot=composer-dock] { --composer-width: 768px; padding-bottom: 44px !important; }
  [data-portal-composer] {
    --composer-control-size: 30px; --composer-control-primary-size: 30px;
    --composer-fill: var(--hc-panel); border-radius: 22px !important;
  }
  .portal-composer-shell, [data-slot=composer-surface] {
    border-radius: 22px !important; background: var(--hc-panel) !important;
  }
  [data-slot=composer-surface] {
    padding: 9px !important; border: 1px solid light-dark(#dedede,#434343) !important;
    box-shadow: 0 1px 3px #00000008, 0 5px 20px #00000009 !important;
  }
  .portal-composer-edge { display: none; }
  [data-portal-composer] .portal-composer-body:not([data-dictating]):not([data-voice-active]) {
    grid-template-columns: auto minmax(0,1fr) auto !important;
    grid-template-areas: "q q q" "chips chips chips" "field field field" "add . tools" !important;
    row-gap: 3px;
  }
  [data-portal-composer] .portal-composer-field { padding: 0 5px !important; }
  [data-portal-composer] [data-slot=composer-rich-input] {
    font: 400 14px/22px var(--hc-font); padding: 2px 0 !important;
    min-height: 43px; color: var(--hc-text);
  }
  [data-portal-composer] .portal-composer-placeholder {
    inset: 2px 5px auto !important; margin: 0 !important; font: 400 14px/22px var(--hc-font); color: var(--hc-faint);
    text-overflow: ellipsis; overflow: hidden; white-space: nowrap;
  }
  .portal-composer-placeholder:not([data-dictating] *) > span { display: none; }
  .portal-composer-placeholder:not([data-dictating] *)::after { content: "Ask for follow-up changes"; }
  [data-portal-composer] .portal-composer-tools button, .portal-composer-add button {
    color: var(--hc-muted); font: 400 13px/18px var(--hc-font); border-radius: 20px;
    box-shadow: none; background: transparent;
  }
  [data-portal-composer] .portal-composer-model-name { font: inherit; }
  [data-portal-composer] .portal-composer-tools button:hover, .portal-composer-add button:hover { background: var(--hc-hover); }
  [data-portal-composer] .portal-composer-trail button {
    background: var(--theme-primary) !important; color: var(--hc-bg) !important;
    border-radius: 50% !important; height: 30px; width: 30px;
  }
  /* Keep Hermes' placement and notification-strip offsets. Paint outside
     the row so its measured height and drag targets stay unchanged. */
  [data-slot=portal-status-bar] {
    opacity: 1;
    --portal-status-bar-gap: 5px;
    --portal-status-bar-glyph: 14px;
  }
  [data-slot=portal-status-bar][data-open] {
    inset-inline-end: max(14px, var(--portal-workspace-inset-end));
    border-radius: 8px;
    background: light-dark(#f3f3f3,#101010);
    box-shadow: 0 0 0 4px light-dark(#f3f3f3,#101010), 0 0 0 5px var(--hc-line), 0 3px 10px #0001;
  }
  [data-slot=portal-status-bar] [data-slot=portal-status-bar-toggle] {
    border: 0; border-radius: 6px; box-shadow: none;
    color: var(--hc-muted); background: var(--hc-hover);
  }
  [data-slot=portal-status-bar-toggle][aria-expanded=false]:hover {
    color: var(--hc-text); background: var(--hc-selected);
  }
  [data-slot=portal-status-bar][data-open] [data-slot=portal-status-bar-toggle] {
    background: light-dark(#181818,#fafafa); color: light-dark(#fff,#101010);
  }
  [data-slot=portal-status-bar-toggle]:focus-visible {
    outline: 2px solid var(--theme-midground); outline-offset: 2px;
  }

  [data-slot=portal-status-bar-chip] > :is(button,div) {
    border: 0 !important; box-shadow: none !important; background: transparent !important;
    color: var(--hc-muted); font: 400 12px/18px var(--hc-font);
  }

  [data-panel-header]::before, [data-panel-header]::after { display: none; }

  [data-portal-composer] [data-slot=composer-fade] { border-radius: 0 !important; }
  [data-portal-composer] [data-slot=composer-surface] > .pointer-events-none { background: var(--hc-panel) !important; }
  [data-portal-composer] [data-slot=composer-surface] { --composer-input-min-height: 43px; }
  .portal-composer-model button:first-child::after, [data-status-item] button:is([aria-haspopup])::after {
    content: ""; width: 6px; height: 6px; border: solid currentColor; border-width: 0 1.25px 1.25px 0;
    transform: translateY(-1px) rotate(45deg); margin-inline: 3px 1px; flex: none;
  }
  &[data-hc-single] [data-slot=portal-status-bar-items] { overflow: visible !important; }
  @media (max-width: 1260px) {
    &[data-hc-single]:not([data-hc-home]) [data-slot=portal-status-bar][data-open] [data-status-item=workspace-cwd] {
      position: static !important; translate: none; height: 20px !important;
    }
  }
  [data-slot=portal-status-bar-chip] { background: transparent !important; border: none !important; box-shadow: none !important; }
  [data-slot=portal-status-bar-chip] > button:hover { background: var(--hc-hover) !important; }
  /* Position the actual workspace and permission triggers, including their focus
     rings and native menus. Keep the ordinary status row in split view. */
  @supports (anchor-name: --hc-input) {
    &[data-hc-single] {
      [data-chat-surface]:not([data-pane-hidden] *, [data-route-covered] *) [data-slot=composer-surface] { anchor-name: --hc-input; }
      [data-chat-surface]:not([data-pane-hidden] *, [data-route-covered] *) .portal-composer-add { anchor-name: --hc-add; }
      [data-slot=portal-status-bar][data-open] [data-status-item=workspace-cwd] {
        position: fixed; position-anchor: --hc-input; inset: auto;
        top: calc(anchor(bottom) + 9px); left: anchor(left);
        height: 28px; border-radius: 16px; font-size: 13px;
      }
      [data-status-item=workspace-cwd] button, [data-status-item=approval-mode] button {
        padding: 0 10px; border-radius: 16px; font: 450 13px/20px var(--hc-font); gap: 6px;
      }
      [data-status-item=workspace-cwd] button { max-width: 180px; }
      [data-status-item=approval-mode] button { max-width: 135px; }
      [data-slot=portal-status-bar][data-open] [data-status-item=approval-mode] {
        position: fixed; position-anchor: --hc-add; inset: auto;
        top: anchor(center); left: calc(anchor(right) + 3px); translate: 0 -50%; height: 30px;
      }
    }
  }

  @media (min-height: 560px) {
    &[data-hc-home][data-hc-single] [data-slot=portal-status-bar][data-open] [data-status-item=workspace-cwd] {
      inset: auto; bottom: calc(anchor(top) + 24px); left: anchor(center); translate: -50% 0;
      background: var(--hc-hover) !important;
      button { color: var(--hc-text); }
    }
    &[data-hc-home] [data-chat-surface]:has([data-chat-empty-host]) {
      [data-slot=composer-dock] { bottom: max(0px, calc(60% - 120px)); padding-top: 0; }
      /* Only replace the native bot welcome. Other empty-state contributions
         and first-run actions must stay available. */
      [data-chat-empty-host] [data-slot=bot_chat_empty] { display: none; }
      [data-hc-agent]::after {
        content: attr(data-hc-agent); position: absolute; bottom: calc(100% + 24px);
        left: 50%; translate: -50% 0; max-width: 80%; overflow: hidden;
        white-space: nowrap; text-overflow: ellipsis; pointer-events: none;
        color: var(--hc-muted); font: 500 13px/28px var(--hc-font);
      }
      .portal-composer-placeholder:not([data-dictating] *)::after { content: "Ask Hermes anything, @ to add files, / for commands"; }
      [data-slot=composer-root]::before {
        content: "What will you build?"; position: absolute; bottom: calc(100% + 60px);
        width: 100%; text-align: center; color: var(--hc-text);
        font: 500 28px/36px var(--hc-font); letter-spacing: -.8px; pointer-events: none;
      }
    }
    @supports (anchor-name: --hc-input) {
      &[data-hc-home][data-hc-single]:has([data-hc-agent]):has([data-slot=portal-status-bar][data-open] [data-status-item=workspace-cwd]) {
        [data-hc-agent]::after { left: calc(50% - 6px); translate: -100% 0; max-width: 42%; }
        [data-slot=portal-status-bar][data-open] [data-status-item=workspace-cwd] {
          left: calc(anchor(center) + 6px); translate: none;
        }
      }
    }
  }
  [data-hc-connect] { display: none; }
  @media (min-height: 650px) {
    &[data-hc-home] [data-chat-surface]:has([data-chat-empty-host]) [data-hc-connect] {
      display: flex; align-items: center; gap: 10px; border-top: 1px solid var(--hc-line);
      color: var(--hc-muted); font: 400 14px/20px var(--hc-font); cursor: pointer;
      position: absolute; inset: calc(100% - 20px) 6px auto; padding: 12px 14px;
    }
    [data-hc-connect]::before { content: "+"; font-size: 20px; font-weight: 300; }
    [data-hc-connect]:hover { color: var(--hc-text); }
  }
  @media (min-width: 760px) and (min-height: 540px) {
    &[data-hc-rail][data-global-nav-collapsed=true] {
      [data-slot=global-nav] [data-slot=rail-core] { display: none; }
      [data-slot=global-nav] .portal-nav-row-label { opacity: 1; display: block; }
    }
  }

  /* Shared page frame. Leave native sticky positions, scrolling, tab
     indicators and responsive layouts in the hands of Hermes. */
  [data-page-surface]:not([data-hc-settings]) {
    --portal-page-header-gap: 16px;
    --portal-page-title-block: 0px;
    --portal-page-rhythm: 18px;
    --portal-page-description-ink: var(--hc-muted);
    --portal-page-background: var(--hc-bg);
    --portal-surface-field: var(--hc-hover);
    --portal-stroke-field: var(--hc-line);
    --portal-stroke-divider: var(--hc-line);
    --portal-tab-ink: var(--hc-muted);
    --portal-tab-ink-active: var(--hc-text);
    --portal-tab-underline-active: var(--hc-text);
    --portal-surface-row-hover: var(--hc-hover);
    --portal-radius-tile: 12px;
    --portal-radius-settings-card: 12px;
    --portal-type-ui-size: 13px;
    --portal-font-signal: var(--hc-font);
    --portal-text-secondary: var(--hc-muted);
    --hc-card: light-dark(#fff,#202020);
    font-family: var(--hc-font);
    .portal-page-header-title > h1 {
      font: 600 24px/32px var(--hc-font); letter-spacing: -.6px;
      color: var(--hc-text); text-transform: none;
    }
    .portal-page-header-description, [data-slot=empty-state-description] {
      font: 400 14px/21px var(--hc-font); letter-spacing: normal; color: var(--hc-muted);
    }
    .portal-page-header-description { margin-top: 4px; text-wrap: pretty; }
    .portal-page-tabs-list { gap: 20px; }
    .portal-page-tabs-list > [role=tab] { font-size: 13px; letter-spacing: normal; }
    .portal-page-tab-count:not(:has([data-slot=count-skeleton])) {
      font: 500 11px/17px var(--hc-font); font-variant-numeric: tabular-nums;
      border-radius: 6px; padding-inline: 5px; background: var(--hc-hover);
    }
    [aria-selected=true] .portal-page-tab-count:not(:has([data-slot=count-skeleton])) { background: var(--hc-selected); }
    [data-slot=search-field] {
      background: var(--hc-hover); border: 1px solid transparent;
      border-radius: 9px; color: var(--hc-text); font: 400 13px/20px var(--hc-font);
    }
    [data-slot=search-field]:focus-within { border-color: var(--theme-midground); }
    [data-slot=segmented-control] {
      background: var(--hc-hover); padding: 3px; border: 0; border-radius: 9px; box-shadow: none;
      button { font: 500 13px/20px var(--hc-font); border-radius: 7px; box-shadow: none; }
      button[aria-pressed=true] {
        color: var(--hc-text); background: light-dark(#fff,#383838); box-shadow: 0 1px 3px #0002;
      }
    }
    [data-slot=button][data-variant=outline] {
      border: 1px solid var(--hc-line); border-radius: 8px; background: var(--hc-bg);
      box-shadow: 0 1px 2px #00000006; color: var(--hc-text); font-weight: 500;
    }
    [data-slot=button][data-variant=outline]:enabled:hover { background: var(--hc-hover); }
    [data-slot=empty-state-title] { font: 600 15px/22px var(--hc-font); letter-spacing: -.2px; }
    [data-slot=badge] { border-radius: 6px; font: 500 12px/18px var(--hc-font); }
    [data-slot=switch][data-state=checked] { background: #0d82ed; }
    [data-slot=switch-thumb] { background: white; }
    [data-slot=portal-section-head] :is(h2,h3), .catalog-section-heading h2 {
      font: 600 15px/22px var(--hc-font); letter-spacing: -.2px;
    }
    :is(.library-card, .library-table-card, .agent-directory-card, .agent-overview-card,
        .routines-surface-card, .routines-runs-table-card, [data-catalog-card]:not([data-catalog-editorial-art])) {
      background-color: var(--hc-card); border-radius: 12px;
      box-shadow: inset 0 0 0 1px var(--hc-line);
    }
    :is(.library-card, .agent-directory-card, [data-catalog-card]:not([data-catalog-editorial-art])):hover {
      background-color: light-dark(#fafafa,#252525);
      box-shadow: inset 0 0 0 1px light-dark(#ccc,#505050), 0 2px 6px #00000008;
    }
    :is(.library-card-name, .agent-directory-card-name, .routines-row-title, .agent-capability-row-name) {
      font: 550 14px/20px var(--hc-font); letter-spacing: -.15px;
    }
    :is(.library-card-sub, .agent-directory-card-meta, .routines-row-meta, .agent-capability-row-description) {
      font: 400 13px/19px var(--hc-font); color: var(--hc-muted); letter-spacing: normal;
    }
    .library-grid { gap: 12px; }
    .library-table-card { margin-inline: 0; padding-inline: 14px; }
    .library-card-thumb { border-radius: 8px; overflow: hidden; }
    .library-table { min-width: 0; font: 400 13px/20px var(--hc-font); }
    .library-table .library-col-name { width: 28%; }
    .library-table .library-col-location { width: 35%; }
    .library-stage .portal-page-sticky-row { row-gap: 10px; }
    .library-table-card { container: argent-files / inline-size; }
    @container argent-files (max-width: 32rem) {
      .library-table .library-col-location { display: none; }
      .library-table .library-col-name { width: 42%; }
      .library-table .library-col-tag { width: 3rem; }
    }
    .library-table th { text-transform: none; letter-spacing: normal; font-weight: 500; }
    .library-table td { padding-block: 10px; }
    .library-table tbody tr:hover { background: var(--hc-hover); }
    .library-tag, .routines-agent-tag, .agent-management-machine {
      border-radius: 6px; font: 500 12px/18px var(--hc-font); letter-spacing: normal; text-transform: none;
    }
    .agent-management-machine[data-connected=true] {
      color: light-dark(#18734c,#7bd7ac); background: light-dark(#ebf8f1,#183329);
    }
    .agent-directory-grid { gap: 12px; }
    .agent-directory-card { padding: 14px 16px; gap: 12px; }
    .agent-directory-card-chevron { color: var(--hc-muted); }
    .routines-row-schedule { font: 450 12px/18px var(--hc-font); font-variant-numeric: tabular-nums; }
    .agent-capability-row, .routines-row { padding-block: 12px; }
    .agent-capability-row:hover, .routines-row:hover { background-color: var(--hc-hover); }
    .catalog-bento { gap: 14px; }
    [data-catalog-card] .catalog-card-title { font: 600 16px/22px var(--hc-font); letter-spacing: -.3px; }
    [data-catalog-variant=hero] .catalog-card-title { font-size: 20px; line-height: 26px; }
    .catalog-card-description { font: 400 13px/20px var(--hc-font); }
  }

  /* Align the Inbox list with the heading and keep unread and running
     states independent. Rows are still Hermes' own focusable buttons. */
  .inbox-body ul {
    width: 100%; max-width: var(--portal-column-page); gap: 0; padding: 2px 4px 20px;
    li + li { border-top: 1px solid var(--hc-line); }
    [data-slot=row-button] {
      padding: 13px 12px; background-color: transparent; border-radius: 9px;
      font: 400 13px/20px var(--hc-font);
    }
    [role=status] { background: light-dark(#0874d9,#61adff); margin-top: 7px; }
    .truncate { font-size: 14px; color: var(--hc-text); font-weight: 450; }
    [data-slot=row-button]:has([role=status]) .truncate { font-weight: 600; }
    .line-clamp-2 { font: 400 13px/20px var(--hc-font); color: var(--hc-muted); }
    .tabular-nums { font-size: 12px; color: var(--hc-muted); }
  }

  /* Portaled menus live outside page surfaces. Preserve the native
     animation, menu positioning, warning colors and keyboard navigation. */
  :is([data-slot=dropdown-menu-content], [data-slot=context-menu-content],
      [data-slot=dropdown-menu-sub-content], [data-slot=context-menu-sub-content],
      [data-slot=select-content], [data-slot=popover-content], [data-slot=dialog-content]) {
    font-family: var(--hc-font); background-color: var(--hc-panel);
    border: 1px solid var(--hc-line); border-radius: 12px;
    box-shadow: 0 4px 12px #0000000d, 0 12px 32px light-dark(#00000014,#0005);
  }
  :is([data-slot=dropdown-menu-item], [data-slot=context-menu-item], [data-slot=select-item]) {
    font: 400 13px/20px var(--hc-font); border-radius: 7px;
  }
  [data-slot=tooltip-content] {
    color: light-dark(#fff,#171717); background: light-dark(#252525,#f5f5f5);
    border-radius: 7px; font: 450 12px/17px var(--hc-font); padding: 5px 9px;
  }
  [data-slot=tooltip-arrow] { fill: light-dark(#252525,#f5f5f5); }

  /* Scope the page chrome to Hermes settings. The app owns the fields,
     search, focus rings, disclosure state and disabled / destructive states. */
  [data-hc-settings] {
    --portal-settings-top: 48px;
    --portal-settings-inset: 16px;
    --portal-settings-row-pad: 12px;
    --portal-settings-column: 752px;
    --portal-settings-row-label-size: 14px;
    --portal-settings-h1-line: 32px;
    --portal-settings-h1-tracking: -.55px;
    --portal-type-ui-size: 13px;
    --portal-card-pad-block: 0px;
    --portal-radius-settings-card: 13px;
    --portal-stroke-divider: var(--hc-line);
    --portal-text-secondary: var(--hc-muted);
    --ui-text-secondary: var(--hc-muted);
    --ui-bg-card: var(--hc-bg);
    --portal-page-rhythm: 18px;
    --portal-page-description-ink: var(--hc-muted);
    --portal-frame-inset: clamp(14px, 3vw, 36px);
    --portal-surface-field: var(--hc-hover);
    --portal-stroke-field: var(--hc-line);
    --portal-settings-card: var(--hc-bg);
    font-family: var(--hc-font);
    color: var(--hc-text);
    [data-slot=overlay-back] { background: transparent; color: var(--hc-muted); border-radius: 8px; }
    [data-slot=overlay-back]:hover { background: var(--hc-hover); color: var(--hc-text); }
    [data-glass-raised] {
      background: var(--hc-bg) !important; border: 0 !important;
      box-shadow: none !important; border-radius: 0 !important;
    }
  }
  [data-hc-settings-nav] { display: none; }
  @media (min-width: 900px) {
    [data-hc-settings]:has(> [data-hc-settings-nav]) {
      --hc-rail-size: clamp(224px, 21vw, 264px);
      inset-inline-start: 0 !important;
      padding-inline: var(--hc-rail-size) 0 !important;
      padding-block-start: 0 !important;
      background: var(--hc-bg) !important;
      > [data-hc-settings-nav] {
        position: absolute; inset: 0; inset-inline-end: auto;
        width: var(--hc-rail-size); padding: 0 10px 20px;
        display: flex; flex-direction: column; gap: 2px; overflow-y: auto;
        scrollbar-width: thin; border-inline-end: 1px solid var(--hc-line);
        background: var(--hc-side); color: var(--hc-text); z-index: 2;
      }
      [data-hc-settings-nav]::before {
        content: ""; flex: 0 0 max(44px, var(--window-native-top, 0px)); -webkit-app-region: drag;
      }
      [data-hc-settings-nav] button {
        display: flex; align-items: center; gap: 10px; flex: none;
        text-align: start; padding: 6px 10px; min-height: 32px;
        border: none; background: transparent; border-radius: 8px;
        cursor: pointer; color: inherit; font: 400 14px/20px var(--hc-font);
        -webkit-app-region: no-drag; overflow-wrap: anywhere;
      }
      [data-hc-settings-nav] svg { width: 16px; height: 16px; flex-shrink: 0; }
      [data-hc-settings-nav] button:first-child { margin-bottom: 16px; }
      [data-hc-settings-nav] button:hover { background: var(--hc-hover); }
      [data-hc-settings-nav] button[aria-current=page] { background: var(--hc-selected); font-weight: 500; }
      [data-hc-settings-nav] button:focus-visible { outline: 2px solid currentColor; outline-offset: -2px; }
      [data-hc-settings-nav] button[data-break] { margin-top: 12px; }
      [data-slot=overlay-chrome-start] { inset-inline-start: 8px; }
      @media (max-width: 980px) {
        .portal-page-breadcrumb { padding-inline-start: 10px; }
      }
      .settings-home-row-icon { display: none; }
    }
  }
  [data-hc-settings] [data-slot=overlay-main] {
    background: var(--hc-bg);
    .portal-page-header-title > h1 {
      font: 600 24px/32px var(--hc-font) !important;
      color: var(--hc-text); text-transform: none; letter-spacing: -.6px;
    }
    .portal-page-breadcrumb { font: 400 13px/20px var(--hc-font); color: var(--hc-muted); }
    .portal-page-header-description, .settings-home-description, [data-slot=page-description] {
      font: 400 14px/21px var(--hc-font); color: var(--hc-muted);
    }
    .portal-page-header-description { margin-top: 6px; }
    .settings-home, .global-settings-overview { --settings-section-gap: 28px; gap: 28px; }
    .settings-home-banner {
      padding: 16px; gap: 16px; background: var(--hc-hover);
      border-radius: 12px; border: 1px solid var(--hc-line);
    }
    .settings-home-banner-body, .global-settings-link-row-description,
    .portal-section-description, .portal-section-head > p {
      font: 400 13px/19px var(--hc-font); color: var(--hc-muted);
    }
    .settings-home-banner-title, .global-settings-link-row-title {
      font: 500 14px/20px var(--hc-font); color: var(--hc-text);
    }
    .portal-section-head h3, .global-settings-section-head h3 {
      font: 600 16px/22px var(--hc-font); letter-spacing: -.18px;
      text-transform: none; color: var(--hc-text);
    }
    .global-settings-section { gap: 10px; }
    .global-settings-card:not(.global-settings-card *, .global-settings-disclosure-body *) {
      border: 1px solid var(--hc-line); box-shadow: none;
      border-radius: 13px; background: var(--hc-bg);
    }
    .global-settings-link-row, .global-settings-card [data-slot=settings-row] > div {
      min-height: 64px !important; padding-block: 12px;
    }
    .global-settings-card [data-slot=settings-row] > div > div:first-child > div:first-child {
      font-weight: 500 !important; color: var(--hc-text);
    }
    .global-settings-card [data-slot=settings-row] > div > div:first-child > div:nth-child(2) {
      font-size: 13px; line-height: 19px; color: var(--hc-muted); margin-top: 3px;
    }
    .settings-home-search, [data-slot=settings-page-search] [data-slot=search-field] {
      border-radius: 10px; min-height: 34px; background: var(--hc-hover);
      border: 1px solid var(--hc-line); color: var(--hc-muted);
    }
    .settings-home-search:hover { background: var(--hc-selected); }
    [data-slot=button]:is([data-variant=ghost], [data-variant=outline], [data-variant=default]),
    [data-slot=input], [data-slot=select-trigger], [data-slot=segmented-control] { border-radius: 8px; }
    [data-slot=button][data-variant=outline] {
      color: var(--hc-text); background: var(--hc-bg);
      border: 1px solid var(--hc-line); box-shadow: none;
    }
    [data-slot=button][data-variant=outline]:enabled:hover { background: var(--hc-hover); }
    [data-slot=switch] { border-radius: 999px; box-shadow: none; }
    [data-slot=switch][data-state=checked] { background: #0d82ed; }
    [data-slot=switch][data-state=unchecked] { background: light-dark(#c8c8cd,#525255); }
    [data-slot=switch-thumb] { background: white; box-shadow: 0 1px 3px #0002; }
    @media (max-width: 899px) {
      --portal-settings-top: 44px;
      .portal-page-breadcrumb { padding-inline-start: 16px; }
      .settings-home-banner { align-items: start; flex-direction: column; gap: 12px; }
      .settings-home-banner-actions { flex-wrap: wrap; }
    }
  }
  @media (max-height: 720px) { --hc-row: 29px; }
  @media (prefers-reduced-motion: reduce) {
    .portal-composer-shell, .portal-session-row { transition: none !important; }
  }
}
`

// The settings directory is the source of truth for available categories,
// their order and localized labels. Never duplicate an actual settings field.
function settingsRail(document) {
  const paths = {
    back: 'M20 12H4m7-7-7 7 7 7',
    home: 'M3 5h18v14H3zM9 5v14',
    users: 'M15 21v-2a5 5 0 0 0-5-5H7a5 5 0 0 0-5 5v2M12 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0M16 4a4 4 0 0 1 0 7m1 3a5 5 0 0 1 5 5v2',
    coins: 'M4 20V10m6 10V4m6 16v-7m5 7H2',
    archive: 'M3 4h18v4H3zM5 8v12h14V8m-9 4h4',
    upload: 'M12 16V3m-5 5 5-5 5 5M4 15v5h16v-5',
    cpu: 'M5 5h14v14H5zM9 9h6v6H9zm0-7v3m6-3v3m0 14v3m-6-3v3M2 9h3m-3 6h3m14 0h3m-3-6h3',
    zap: 'M14 2 4 14h7l-1 8 10-12h-7z',
    'colors-swatch': 'M3 4h7v14.5a3.5 3.5 0 0 1-7 0zm7 5 5-5 5 5-11 12m7-6h5v7H7m-.5-4v1',
    bell: 'M4 17h16l-2-4V9a6 6 0 0 0-12 0v4zm6 3q2 3 4 0',
    keyboard: 'M2 5h20v14H2zM6 9h.1M10 9h.1M14 9h.1M18 9h.1M6 12h.1M10 12h.1M14 12h.1M18 12h.1M8 15h8',
    server: 'M3 4h18v12H3zM8 20h8m-4-4v4',
    'chart-line': 'M2 12h5l3-9 4 18 3-9h5',
    'circle-info': 'M21 12a9 9 0 1 0-18 0 9 9 0 0 0 18 0M12 11v5m0-9v.5',
    'book-open': 'M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5Q17 3 12 6v14',
    'settings-cog': 'M3 7h4m4 0h10M3 17h10m4 0h4M11 7a2 2 0 1 0-4 0 2 2 0 0 0 4 0m6 10a2 2 0 1 0-4 0 2 2 0 0 0 4 0'
  }
  let surface, nav, signature, pending, timer
  const rowSelector = '[data-slot=settings-home] button.settings-home-row'
  const rowName = row => row.querySelector('.global-settings-link-row-title')?.textContent.trim()
  const chat = () => document.querySelector('[data-slot=global-nav] [data-nav-spot=chat]')
  function cancel() {
    if (timer) clearTimeout(timer)
    timer = pending = null
  }
  function reset() {
    cancel()
    nav?.remove()
    surface?.removeAttribute('data-hc-settings')
    // Retain only the detached menu, so switching color modes mid-page
    // can restore it without navigating away from the current section.
    surface = null
  }
  function navigate(label) {
    cancel()
    const rows = Array.from(surface.querySelectorAll(rowSelector))
    if (rows.length) {
      rows.find(row => rowName(row) === label)?.click()
      return
    }
    // Return via Hermes' own root breadcrumb. Only continue inside this
    // settings surface and only if the requested native row still exists.
    const rootLink = surface.querySelector('.portal-page-breadcrumb-link')
    if (!rootLink) return
    if (label) {
      pending = label
      timer = setTimeout(cancel, 1200)
    }
    rootLink.click()
  }
  function button(label, icon, action) {
    const el = document.createElement('button')
    el.type = 'button'
    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg')
    const line = document.createElementNS(svg.namespaceURI, 'path')
    for (const [attr, value] of Object.entries({
      viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', 'stroke-width': '1.7',
      'stroke-linejoin': 'round', 'stroke-linecap': 'round', 'aria-hidden': 'true'
    })) svg.setAttribute(attr, value)
    line.setAttribute('d', paths[icon] || paths.home)
    svg.append(line)
    el.append(svg, label)
    el.onclick = action
    return el
  }
  function sync(active) {
    const current = active && document.querySelector('[data-slot=global-nav-settings][aria-current=page]')
    const next = current && document.querySelector('[data-slot=overlay-main] > [data-slot=settings-content]')?.closest?.('[data-overlay-surface]')
    if (next !== surface && surface) reset()
    if (!next) return
    surface = next
    if (!surface.hasAttribute('data-hc-settings')) surface.setAttribute('data-hc-settings', '')
    const home = surface.querySelector('[data-slot=settings-home]')
    const title = surface.querySelector('.portal-page-header-title > h1')?.textContent.trim()
    if (home && chat()) {
      const rows = Array.from(surface.querySelectorAll(rowSelector))
      const names = rows.map(rowName)
      const key = JSON.stringify([document.documentElement.lang, names])
      if (names.length && names.every(Boolean) && key !== signature) {
        signature = key
        nav?.remove()
        nav = document.createElement('nav')
        nav.dataset.hcSettingsNav = ''
        nav.lang = document.documentElement.lang
        nav.setAttribute('aria-label', title || 'Settings')
        nav.append(button('Back to app', 'back', () => chat()?.click()))
        const overview = button('Overview', 'home', () => navigate(null))
        overview.dataset.page = ''
        nav.append(overview)
        let group
        for (const [index, row] of rows.entries()) {
          const name = names[index]
          const entry = button(name, row.querySelector('svg')?.dataset.pixelIcon, () => navigate(name))
          entry.dataset.page = name
          if (group && group !== row.parentElement) entry.dataset.break = ''
          group = row.parentElement
          nav.append(entry)
        }
      }
      if (pending) {
        const target = rows.find(row => rowName(row) === pending)
        cancel()
        target?.click()
        return
      }
    }
    if (!nav || nav.lang !== document.documentElement.lang || !chat()) {
      nav?.remove()
      return
    }
    if (nav.parentElement !== surface) surface.append(nav)
    const crumb = surface.querySelector('.portal-page-breadcrumb-step:nth-child(2) :is(button,[aria-current=page])')
    const selected = home ? '' : crumb?.textContent.trim() || title
    for (const item of nav.querySelectorAll('[data-page]')) {
      if (item.dataset.page === selected) {
        if (!item.hasAttribute('aria-current')) item.setAttribute('aria-current', 'page')
      } else item.removeAttribute('aria-current')
    }
  }
  return { sync, reset }
}

function mount(ctx) {
  const settings = settingsRail(document)
  const root = document.documentElement
  let frame = 0
  let sidebar, links, pluginLinks, dock, link, watching = false
  const groups = ['data-hc-rail', 'data-hc-home', 'data-hc-single']
  function updateDock(active) {
    const visible = active ? Array.from(document.querySelectorAll(
      '[data-chat-surface]:not([data-pane-hidden] *, [data-route-covered] *) [data-slot="composer-dock"]:not([data-popped-out])'
    )).filter(el => el.offsetWidth) : []
    const current = visible.length === 1 ? visible[0] : null
    if (dock !== current) {
      link?.remove()
      if (dock) {
        delete dock.dataset.hcAgent
        resize.unobserve(dock)
        const surface = dock.closest('[data-chat-surface]')
        if (surface) resize.unobserve(surface)
      }
      dock = current
      if (dock) {
        resize.observe(dock)
        resize.observe(dock.closest('[data-chat-surface]'))
        link = document.createElement('button')
        link.type = 'button'
        link.dataset.hcConnect = ''
        link.textContent = 'Connect your favorite apps to Hermes'
        link.onclick = () => ctx.runAction('nav.capabilities')
        dock.append(link)
      }
    }
    root.toggleAttribute('data-hc-single', Boolean(dock && dock.offsetWidth > 610))
    const surface = dock?.closest('[data-chat-surface]')
    const empty = surface?.querySelector('[data-chat-empty-host]')
    const agent = empty?.querySelector('[data-slot=bot_chat_empty] .wordmark[aria-label]')?.getAttribute('aria-label')
    if (dock && dock.dataset.hcAgent !== agent) {
      if (agent) dock.dataset.hcAgent = agent
      else delete dock.dataset.hcAgent
    }
    // Drop back to the bottom when attachments, a long draft or approval cards
    // would leave insufficient space for the centered welcome layout.
    root.toggleAttribute('data-hc-home', Boolean(
      empty && !surface.querySelector('.discovery-landing-greeting')?.offsetHeight &&
      !surface.querySelector('[data-approval-stack] [data-stack-count]:not([data-stack-count="0"])') &&
      surface.clientHeight > 500 && dock.offsetHeight < surface.clientHeight * 0.39
    ))
  }
  const resize = new ResizeObserver(schedule)
  function schedule() {
    if (!frame) frame = requestAnimationFrame(sync)
  }
  function sync() {
    frame = 0
    const active = root.dataset.hermesTheme === id && root.dataset.shell === 'portal'
    if (watching !== active) {
      watching = active
      if (active) {
        mutations.observe(document.body, {
          subtree: true, childList: true, attributes: true,
          attributeFilter: ['data-pane-hidden', 'data-route-covered', 'data-popped-out', 'data-window-start', 'data-stack-count', 'aria-label']
        })
      } else {
        mutations.disconnect()
      }
    }
    settings.sync(active)
    const next = active && root.hasAttribute('data-sessions-docked') &&
      document.querySelector('[data-zone-pane="sessions"][data-window-start] [data-slot="sidebar"]')
    const core = next && document.querySelector('[data-slot="rail-core"]')
    const plugins = core && document.querySelector('[data-slot="global-nav"] [data-slot="rail-plugins"]')
    if (plugins !== pluginLinks) {
      if (pluginLinks) resize.unobserve(pluginLinks)
      pluginLinks = plugins
      if (pluginLinks) resize.observe(pluginLinks)
    }
    if (next !== sidebar || links !== core) {
      if (sidebar) resize.unobserve(sidebar)
      if (links) resize.unobserve(links)
      sidebar = next
      links = core
      if (sidebar && links) {
        resize.observe(sidebar)
        resize.observe(links)
      }
    }
    updateDock(active)
    const width = sidebar && sidebar.offsetWidth
    root.toggleAttribute('data-hc-rail', Boolean(width && links))
    if (width && links) {
      root.style.setProperty('--hc-width', width + 'px')
      // Plugins occupy a separate group after the core links and divider.
      // Reserve its visible bounds, even when the group scrolls internally.
      const last = pluginLinks?.offsetHeight ? pluginLinks : links
      root.style.setProperty('--hc-nav-bottom', (last.offsetTop + last.offsetHeight) + 'px')
    } else {
      root.style.removeProperty('--hc-width')
      root.style.removeProperty('--hc-nav-bottom')
    }
  }
  // Ignore typing animations and streamed Markdown. Only shell changes can
  // replace the dock, switch a tab or change the empty state.
  const mutations = new MutationObserver(records => {
    for (const { target, attributeName } of records) {
      if (attributeName === 'aria-label' && !target.matches('[data-slot=bot_chat_empty] .wordmark')) continue
      if (target.closest('[data-slot="aui_assistant-message-content"], .portal-composer-placeholder, .portal-type-slot, [contenteditable=true]')) continue
      schedule()
      break
    }
  })
  const themeChanges = new MutationObserver(schedule)
  themeChanges.observe(root, {
    attributes: true, attributeFilter: ['data-hermes-theme', 'data-shell', 'data-sessions-docked', 'data-route-covered']
  })
  sync()
  ctx.onDispose(() => {
    settings.reset()
    themeChanges.disconnect()
    mutations.disconnect()
    resize.disconnect()
    cancelAnimationFrame(frame)
    link?.remove()
    if (dock) delete dock.dataset.hcAgent
    for (const attr of groups) root.removeAttribute(attr)
    for (const key of ['--hc-width','--hc-nav-bottom']) root.style.removeProperty(key)
  })
}

export default {
  id, name: 'Hermes Argent',
  register(ctx) {
    ctx.register({
      id: 'theme', area: THEMES_AREA,
      data: {
        name: id, label: 'Hermes Argent',
        description: 'A neutral workspace with a unified sidebar and a centered composer.',
        colors: palette(false), darkColors: palette(true),
        typography: { fontSans: sans, fontMono: mono }, customCSS
      }
    })
    mount(ctx)
  }
}
