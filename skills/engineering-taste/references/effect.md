# Effect and lifetimes

Read the installed version's guide and source before choosing APIs. Check the lockfile and the nearest good use in the project. A blog post about a different major version is a lead.

- Decode external data at entry. Derive domain types from schemas. Reuse a Standard Schema boundary when the ecosystem supports it. Avoid a second hand-maintained interface for the same data.
- Prefer composable effects, typed recoverable failures and explicit services for real capabilities. Preserve causes. Keep runtime execution at application or host boundaries. Inspect failures from background work even when the host only expects a promise.
- Let the runtime own scope, interruption, timeouts, retries and resource release. Before replacing custom machinery, demonstrate equivalent behavior under cancellation, partial output, cleanup failure and process exit.
- Start with tagged states and pure transitions. Reach for a statechart when independent events can race, work can resume, or nested states affect what is legal. Invoke effects in actors. Model-check consequential interleavings and replay counterexamples in the implementation.

## Worked example: replacing an installed application

An update has a staged copy, a live copy and a backup. Protect the transition starting with the **first** rename. Protecting only the second leaves a cancellation window with no live app.

Keep download and verification interruptible. Make the swap short and bounded. Report both failures if installation and rollback fail. Preserve the recoverable copy. On restart, reconcile leftover state before deleting anything: an interruption mask cannot prevent a process crash.

Exercise success, interruption on either side of the first rename, failure to install, and failure to restore. Inspect the final paths and contents. A logged attempt to restore proves very little.
