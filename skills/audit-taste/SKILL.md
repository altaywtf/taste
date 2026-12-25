---
name: audit-taste
description: "Review a specific task or artifact against the relevant engineering, design and writing preferences. Read-only."
disable-model-invocation: true
---

# Audit taste

Read-only review. Use the user's named task, artifact or diff. Infer the target from context when clear. If missing, ask for the target. Respect any narrower focus.

Read the applicable sibling files directly, relative to this file. Follow relevant nested links relative to the file containing each link. Treat build, research, capture and cleanup steps as questions about existing evidence. No second invocation is required.

- [Engineering](../engineering-taste/SKILL.md): implementation, architecture, systems, operational behavior, verification.
- [Design](../design-taste/SKILL.md): whether a feature earns its place, how the flow works and how it looks.
- [Writing](../writing-taste/SKILL.md): anything a person must read, including copy, errors and technical explanations.

If a sibling is unavailable, name the missing coverage. Use what is present. When combining domains, follow one real task across them instead of producing three unrelated reviews.

Use this brief yourself, or pass it with the target, selected guidance including relevant nested references and read-only limits to a reviewer when delegation was requested:

> Establish the intended outcome and local constraints. Inspect the actual artifact. Trace the most consequential path and one plausible failure. Compare the result with the selected preferences. Identify the smallest change that would improve the experience. Look for a reason the existing tradeoff might be right. Distinguish observed behavior, inference and personal preference.

Use existing evidence or safe read-only checks. Leave prototypes, launches, recordings and edits for a separate implementation request. Review a recording before making timing claims. A screenshot cannot establish behavior. Never turn review into a migration, a new dependency, a ticket or a publish action.

Lead with the finding that would most change the decision. For each actionable issue, link the exact location, show what happens, explain who pays and suggest a correction with a way to check it. Merge duplicate symptoms. Mention choices worth preserving when a change could lose them. Say what you couldn't verify. If nothing material surfaced, say so. No score or quota.
