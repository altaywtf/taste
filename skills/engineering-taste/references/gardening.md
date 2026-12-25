# Guardrails and gardening

## Establish the floor early

Use the strictest practical compiler, lint and formatting settings. Fail on warnings. Keep exceptions narrow. Put the reason in the tool’s own reason field, or in the commit. Prefer native guarantees; add schema validation, dependency constraints or lint rules where the language leaves gaps.

Declare infrastructure as code. Make a clean checkout boot, verify and tear down through the same commands developers and CI use. Test a cold start. Make configuration errors identify the missing prerequisite. Give each run its own resources and bounded cleanup.

## Prove the risk

Name the failure that matters. Choose the cheapest realistic check that would catch it.

| Risk | Useful proof |
| --- | --- |
| A domain invariant fails for an unfamiliar input | Properties over the pure operation |
| A release installs the wrong artifact | Run the packaged artifact in an isolated environment |
| A user loses work on retry | Exercise failure and recovery through the app, then reopen and inspect persisted state |
| A cancellation races a commit | Explore the state model, replay the failing sequence against real code |

Prefer real filesystems, databases, processes and clients. Fake only an unavoidable boundary. Verify that a deliberately bad input or reverted fix fails the check before claiming protection. Remove tests that repeat implementation or add no distinct failure coverage.

## Keep gardening

- **While working:** clean nearby mechanical issues when the change is safe and independently verifiable. Put larger work in a scoped follow-up with an example and a finish condition.
- **On a maintenance pass:** inspect recurring failures, stale exceptions, drift between local and CI gates, abandoned adapters and checks that no longer fail. Use a schedule only when requested.
- **When something changes:** a new dependency primitive, emerging pattern or idle afternoon can justify reexamining old choices. Compare one real case. Upgrade when it removes an obligation or improves behavior.

Pick one destination. Move owned callers together when affordable. For large migrations, use the new pattern for new work, prevent backsliding and migrate by risk and business priority. Give external users a transition path and a retirement condition. Delete the bridge, stale fixtures and old guidance when the last consumer moves.
