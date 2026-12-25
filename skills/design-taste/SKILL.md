---
name: design-taste
description: "Design, restyle or critique a screen, flow or diagram using the author’s preferences. Use when the layout, structure or look is open. Skip when the change is already specified or only touches UI code."
---

# Design taste

The host product's design system and conventions win. These preferences fill the gaps.

A new screen or a "make this better" request takes every step. A named fix, such as one size or one label, is made directly, then goes to [Check](#5-check). For a review, use [the critique guide](references/critique.md) and stop at findings. For a diagram, use [the diagram guide](references/diagrams.md).

**The first message** already helps, even when you can't open the screen. From the description, give:

1. the job, marked as your assumption
2. two or three structures that differ in kind, one line each, with what each gives up; today's layout on another screen size is not one of them
3. what a phone leads with, and what it drops or moves
4. how empty, loading, stale, failed and paused look, with red only for something broken
5. your recommendation, then the one question that could change it

Ask for screenshots beside this, never instead of it.

## 1. Job

Write one sentence: who opens this screen, and what they need to know or finish. Try removing a step, a setting or the whole screen before designing it. Protect what people already come for. Prefer an operation in a tool they already use over a new screen. Keep an optional feature quiet and show it at the point of use.

If the sentence is a guess and the answer would change the layout, ask that one question before drawing finished screens.

**Done when** the sentence is confirmed by the user, or by evidence you can name.

## 2. Look

Capture the current screen with real content, on every size it's used at. Find earlier versions the user liked. Then read the one reference that fits:

- [Working tools](references/tools.md): dashboards, settings, lists, desktop apps
- [Sites and docs](references/sites.md): launch pages, personal sites, documentation
- [Foundations](references/foundations.md): color, type, spacing and motion, where the host has no answer

Inspect a product before borrowing from it. Take one specific decision and say where it stops helping.

**Done when** you can name what already works and the awkward moment to fix.

## 3. Explore

Sketch two or three *structures* with the same real content: a table, tiles, a timeline, one sentence. If two sketches differ only in spacing, order or color, they count as one. Draw phone and desktop together. Use the user's design tool, or the cheapest visual they can open.

Judge each sketch against the job. Recommend one and say what it gives up.

**Done when** the user has picked. If nobody can answer, continue with your recommendation and report it as an open choice.

## 4. Develop

Draw the picked direction completely before writing product code: long names, empty, loading, error, stale and heavily used. Expanded, hover and focus states count. Show the pick with its states, then build it from the product's own components.

Keep what the user liked when they reject the rest. If feedback reverses on one property, show both extremes and a midpoint. If two rounds of polish fail, return to step 1; the structure is wrong.

**Done when** every state the product can reach has a drawing.

## 5. Check

Compare the build with the picked design at the same size, content and theme. For a named fix, compare with the screen before the change; only the requested part should differ. Run [the critique guide](references/critique.md) on it. Then use it: keyboard, narrow width, slow or failed loading, reduced motion, and cancel and recovery for anything destructive. Check that the shared component is used, since approved colors on a hand-made button still miss its disabled and focus behavior.

**Done when** each difference is fixed or reported, and you've named what you couldn't test.

## Avoid

- **A landing page on a working surface.** Open on the work, after at most a two-sentence summary.
- **Words the screen already says.** State a unit or label once. Cut captions, instructions and counts that repeat a control or a heading.
- **Boxes inside boxes.** One container level. Separate groups with space first.
- **Alarm without a problem.** Red means broken. Show selection as a fill and status as a dot or a quiet tag.
- **A desktop row squeezed onto a phone.** Lead each item with the value that does the job, then move or drop the rest.
- **Type as costume.** Sentence-case labels, no eyebrows, numbers only for a sequence. An established host style stays.
- **Brand values from memory.** Take them from the host's tokens or a named capture.
- **A generic component gallery.** Start from platform controls and gestures, then give the product character through composition and detail.
