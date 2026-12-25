---
name: writing-taste
description: "Write or edit messages, documentation, product copy and essays in the author’s preferred style."
disable-model-invocation: true
---

# Writing taste

Write for the person who has to read this. Identify what they need to know, decide or do. Give them that first. Stop when they have it.

## Human messages

- Read the thread. Preserve uncertainty and the occasional dry joke. Never manufacture a personal opinion, experience or endorsement.
- Let a status update stand on its own. Name the owner or deadline only when it helps. Link the issue, diff or evidence where the detail lives.
- Verify the premise before polishing. If two tools share a name, identify which one the reader means. Ask the smallest question that would change the answer.
- Read it as the recipient. If everyone on the team sent ten of these today, could you still find the requests? Cut process narration, generic praise and headings that make ordinary conversation read like a report.

Instead of a deployment recap with a request buried in the middle:

> Can you check whether retries are counted twice before we ship? I saw two events for one request. Trace in the thread.

Use that shape only when the evidence exists. A casual reply can be two words.

## Product copy and errors

- Label actions by their outcome. For an irreversible decision, name the target and consequence before the action. Prefer “Delete 3 drafts” to “Confirm”.
- Say what failed, what happened to the user's work and how to recover. State a cause only when known. Keep system messages calm and joke-free.
- Example, only if edits really are safe: “Couldn’t sync. Your edits are saved on this device. Reconnect and try again.”

## Durable writing

- For decisions, let readers skim the answer and its strongest evidence together. Put any limit that could change the answer beside it. “Faster on warm starts” needs that qualifier even when the full benchmark is linked.
- Give each section a new question to answer. Keep exact figures, assumptions and sources together for readers who need to check the result.
- For a change, explain why the old behavior hurt and why this tradeoff wins. Put the reasoning where future readers will look for the change.
- For a guide, give the shortest working path, the sign it worked and the recovery path. Link the source that owns changing facts. Avoid maintaining a prose copy of the code.
- Write each doc for one reader. Contributors need to land a change; maintainers need to ship one. Keep release steps out of contributor and agent guides.
- Use a visual when it makes a relationship easier to trace or a comparison easier to scan. For timing, show a sequence or recording. For choices, compare the same facts side by side. Cut prose that reads the labels back.

For essays, match the author's rhythm and the publication's visual conventions. Use standard grammar and capitalization, including “I”. Preserve the author's humor without adding punchlines.

Check names, claims, links and attribution. Remove any sentence the reader can lose without losing meaning, context or voice.

## Technical essays

Decide what the reader should understand differently by the end. Use this arc when it helps, without turning the beats into mandatory headings.

1. Lead with the technical problem and its consequence. An example can be a failing check, a configuration or a diagram. Use a personal story only when the author supplied it and it explains a decision. Never invent history to make a point relatable.
2. Follow one example through the choices. Explain why the obvious fix falls short, when an alternative would win and what made the author choose this path.
3. Show what changed and how the author checked it. Keep each limitation beside the claim it qualifies. Distinguish an experiment from everyday practice.
4. When the contrast matters, show the result using the same labels as the opening diagram. Can a reader see what changed from the two pictures alone?
5. Stop when the reader can make the decision. A limitation or a way to verify the result can be the last line.
