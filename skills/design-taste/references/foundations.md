# Foundations

Type, color, spacing and motion. The host product's system wins; use these values only where it is silent.

## Type and grouping

- **Typography for the duration of use.** Default to system type in daily tools. Give custom type room on editorial and brand surfaces. Reserve monospace for content that benefits from alignment or technical distinction.
- **Contrast with hierarchy.** Check where the eye goes first. A stark black-and-white launch page can work beautifully; a dense all-black workspace still needs distinguishable regions, focus and selection.
- **Group with space.** Keep headings closer to their content than to the preceding group. Give equal relationships equal gaps. Let one container own each gap so adjacent margins cannot compound.
- **Icons on the first line.** Center a row's leading icon on the title's first line, so it stays put when the title wraps. Center trailing controls on the whole row. Where the platform states a rule, follow it: [Material 3](https://m3.material.io/components/lists/overview) centers icons in one- and two-line rows and top-aligns them from three lines.

Feeds whose rows wrap put the icon on the title's first line: [Deel activity](https://mobbin.com/screens/34b77080-b18f-47f9-863a-959f6d7d7821), [Hashnode](https://mobbin.com/screens/d66dc826-8734-43c9-a690-d1867d12675d). Short settings rows center it: [Netflix](https://mobbin.com/screens/532d8b54-af9a-4e7f-8dd4-bb2f7d9770ef), [Wise](https://mobbin.com/screens/98a8775d-f61c-4a12-85d4-94c12fd21ad5). On a single line both rules agree.

## Color

- **Tokens by role.** Choose a color for what it means. If selection and success share a green today, selection must still work when success changes. For a missing role, name its published scale step and check each appearance. Without a host palette, use [Radix gray-dark](#dark-mode): gray-1 for the page and gray-2 for cards.
- **Visual meaning.** A dotted message border can imply draft, pending delivery or expiration. If the message is final, put the motif somewhere it cannot impersonate state. Use color, icons and text consistently.

### Dark mode

**Avoid pure white on pure black in a crowded workspace.** It is tiring when every label and control competes for attention. First remove redundant controls and group related actions. Then reserve the strongest contrast for the current task. Check that secondary text stays readable. A sparse title page can carry much stronger contrast.

Without a host palette, use [Radix Colors](https://www.radix-ui.com/colors) gray-dark (3.0). It has six steps between `#111111` and `#3a3a3a`, the range where a dark tool keeps most of its surfaces:

| Role | Step | Value |
| --- | --- | --- |
| Page, wells, code blocks | gray-1 | `#111111` |
| Cards | gray-2 | `#191919` |
| Raised controls, hover, card edges, separators | gray-3 | `#222222` |
| Node and option edges, selected fill | gray-4 | `#2a2a2a` |
| Button edges | gray-5 | `#313131` |
| Diagram wires | gray-7 | `#484848` |
| Focus ring | gray-8 | `#606060` |
| Dots and disabled marks, never text | gray-9 | `#6e6e6e` |
| Secondary text | gray-11 | `#b4b4b4` |
| Primary text | gray-12 | `#eeeeee` |
| Success, info, warning, error | green, blue, amber, red 11 | `#3dd68c`, `#70b8ff`, `#ffca16`, `#ff9592` |

Edges sit on steps 3 to 5, quieter than the 6 to 8 [Radix suggests](https://www.radix-ui.com/colors/docs/palette-composition/understanding-the-scale).

Save brighter color for information: blue for an enabled switch, green for coverage with a numeric equivalent. A single saturated onboarding panel can direct attention across an otherwise neutral dashboard.

Check the result with the accent removed. Selection, focus, disabled controls and progress should still be legible. Check text and interactive contrast separately from decorative dividers. Review both themes with the same content.

## Motion

- **Motion with a job.** Acknowledge input immediately. Let repeated actions finish without waiting for animation. Preserve continuity as content arrives. Watch the first and last frames of loading, interruption and repeated actions. Honor reduced motion. Keep playfulness where it rewards intent.

**Perceived speed.** Watch a message leave the composer, the first response arrive and the loading indicator retire. Preserve the user's place throughout. Acknowledge input before the network responds. Replace a pending row in place. Try interrupting twice. If animation delays the next action, shorten or remove it. Inspect a recording under slow conditions.

For changed motion, replay the interaction frame by frame. Check the first response, intermediate positions and final state. Interrupt or reverse it where possible. Repeat with reduced motion. For example, [a pane can vanish between two correct endpoints](https://github.com/anomalyco/opencode/pull/70913). In a browser, sample its bounds or computed transform on each animation frame. Verify the resulting action separately. Report any gap between the replay and the target device.

## When there’s no system yet

Try this compact desktop starting point, then adjust against real content. These are proposed values, not measurements of the products above.

- Take color from the [Radix palette](#dark-mode). [The specimen](../assets/specimen.html) shows these values on real components.
- Use `system-ui` for controls. Try 13/18 px for labels, 12/16 for supporting metadata, 14–16/20–24 for reading. Use regular and medium first. Prefer alignment and grouping before adding another size or weight. Let text scale.
- Try 4 px within a tight pair, 8 between icon and label, 12–16 inside a region, 20–24 between groups. Reuse the same leading edge across header, filter and rows. Zoom in: optical centers matter more than identical boxes.
- Start with 28–32 px pointer rows. Increase height for wrapping, accessibility settings and touch. On phones, use platform touch targets and Dynamic Type or its equivalent. Collapse low-priority metadata before shrinking text.
- Put a real title, a translated label, an unread count, a missing value and an error on the same screen. Check keyboard, pointer and reduced-motion behavior. Make overflow predictable. Keep essential actions available without hover.
