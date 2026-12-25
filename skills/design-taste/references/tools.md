# Working tools

For dashboards, settings, lists and desktop apps. Observations and starting experiments; match the platform, input method and density of the host.

## Settings and dashboards: dense inside, spacious outside

[OpenCode Console](https://opencode.ai/console) changes width with the job. These are observations from the desktop console at a 3144 CSS px viewport, not breakpoints:

- **Change a setting.** Settings and Billing center a 640 px column. Related rows share one surface with 20 px padding and inset dividers. Keep the name and consequence together; align the controls at the trailing edge. Stack them before labels collide.
- **Compare.** The API model table gets 960 px. Search and view controls sit above the columns they affect. A 32 px header and 56 px rows leave room for a second price line. Give repeated values a common baseline and unit. Spend extra width only on useful comparisons.
- **Configure.** Controls pairs a 960 px work area with a dismissible 352 px template rail. An empty group explains the current behavior and offers the first action. Add a rail when users need the reference while they work. Otherwise reveal help at the point of use.
- **Guide.** Activity numbers each setup step on a connecting line, with one action under each. A rail keeps progress in view: "0 of 3 required · 0 of 2 optional".
- **Inspect.** My usage gives the time series 1376 px. A range picker offers common periods in place. Console search filters destinations as you type, arrow keys change selection and Escape dismisses it. Keep a temporary choice cheap to visit and leave.
- **Glance.** [Cursor Bugbot](https://cursor.com/bugbot) gives three totals a short strip of equal cells. Keep values near their labels. A shared scale and exact values matter more than a chart per item.

Console gets hierarchy from spacing and weight with a small type range. On desktop, settings text used Inter at 13/20 px and page headings at 15/20 px. Header controls were 28 px high. Groups had 6 px corners. Try the host’s own type first. At narrow widths, protect the action and its label before shrinking either.

## Focused work and interactive plans

**[OpenCode desktop](https://opencode.ai/) — one place to act.** The composer gives the prompt room, puts model and send controls at its edge and leaves project context just below. Keep the action beside the thing it affects. Let secondary context stay visible without competing with the input.

**[Grok Build](https://grok.com/product/build) — show the result first.** A short summary leads into a compact list of changed files with a review action. Keep the result and its evidence in the same reading flow. A repository switcher earns its width when people switch repositories, rarely when they’re settling one decision.

**[Cursor Plan Mode](https://cursor.com/blog/plan-mode) — revise in place.** Show the proposal, the work it implies and a way to change it together. Preserve the user’s edits and place while they inspect a detail. Distinguish a proposed answer from a decision and a reviewed task from a completed one.

For a design choice, let the reader try the consequence before answering. For example, hide an export window, reopen it and see whether progress continued. Keep a request trace available for the timing question it answers. A long explanation can use reading type even when the controls around it are compact.

## Daily desktop tools

**[Darkline](https://github.com/anomalyco/darkline/blob/dev/DESIGN.md) — keep reading fast.** Step through ten search hits. Each should land immediately. When a change from one column to two moves the same pages, brief motion can help the reader keep their place. Check the final layout with reduced motion too.

**[Hex](https://github.com/anomalyco/hex/blob/dev/docs/design-system.md) — separate navigation from commitment.** Picking a settings search result takes you to the row, focuses it and briefly highlights it. Check that the value stays unchanged until you operate the control. Keep search accessible during setup.

**OpenCode Rune — compact, quiet, easy to scan.** A sidebar with fifty sessions should let the title do most of the work. Give icons a consistent column, let long titles use available width, and align occasional actions at the trailing edge. On hover or focus, reveal the action without moving the title. Keep selection, keyboard focus and active work distinguishable.

Rune's [side tab](https://github.com/anomalyco/opencode-rune/blob/da7b49b53561cdc23f8e668c8e6a91617b06a759/apps/desktop/src/shell/view/sidebar/sections/row.rs#L1-L20) uses a 28 pt row, 8 pt inset and gap, a 16 pt leading mark, a medium 13 px label and a 20 pt trailing slot. Its [font setup](https://github.com/anomalyco/opencode-rune/blob/da7b49b53561cdc23f8e668c8e6a91617b06a759/apps/desktop/src/shell/appearance/fonts.rs#L1-L8) pairs Inter with OpenMono. The lesson is the alignment and clear division of labor between UI text and code. System type is my starting point.

**[Cursor’s Agents window](https://cursor.com/blog/cursor-3) — review in context.** Keep the request visible while inspecting the diff, file or running result it describes. Give the evidence more width. Open a second pane when the reader needs both at once. For a quick answer, expand the detail in place.

**[Linear’s 2026 refresh](https://linear.app/now/behind-the-latest-design-refresh) — navigation recedes after arrival.** Dim the sidebar relative to the work. Let tabs fit their labels. Keep icons that distinguish state or destination. In a list, give titles the flexible width and align status and metadata. Test with one item and fifty: can you still find the selected item, the next action and the way back?

**Telegram on macOS — native, still recognizable.** Use platform text behavior, familiar gestures, shortcuts and menus. Spend custom work on what the product uniquely does. Check whether someone can still recognize the app with the logo hidden. A persistent translate bar in a conversation the reader already understands is a tax on every message.

## Worked example: improve a busy activity view

A card per run repeats the same project, time and button labels. The user wants to find the failing run.

1. Capture the current path from opening the view to seeing the failure. Keep the same runs and window size for comparison.
2. Try a compact list grouped by project with aligned status and elapsed time. Compare it with a failure-first queue and a detail pane. One favors orientation; the other favors triage.
3. Show what happens when the selected run recovers, the connection drops or the list reorders. Preserve the selected item by identity. Keep stale data visibly distinct from a successful refresh.
4. Choose by whether the user can identify the failure, inspect it and return without losing their place. Keep the current view if it wins. Record the interaction when motion or timing decides it.
