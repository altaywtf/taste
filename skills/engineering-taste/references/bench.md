# The bench

The bench measures the product that [the lab](lab.md) runs. Build the first benchmark in the first epic: every later change needs a baseline to answer to. If the project is too small for a lab, benchmark only a hot path or a speed claim.

Expect several benchmark harnesses. Work counts and speed are the two every product gets. Add scale, long runs or model quality and cost when the product promises them. Each keeps its own baseline and its own place to run.

## Choose the work

- Start from what a user feels: a first run, a run with nothing to do, a restart, an idle hour, the largest input we claim to support. Fix the size and seed of each workload.
- Split a workload into steps and charge work to each one, so a regression names the step that caused it.
- Check the answer before reading the number. A wrong result has no speed.

## Gate twice

| | Work | Speed |
| --- | --- | --- |
| Measures | requests, bytes, disk syncs, file opens, database writes, allocations | time, CPU, peak memory |
| Compares with | a budget saved in the repository | another revision, built with the same toolchain |
| Fails when | a count differs, up or down | the new build loses most paired rounds **and** the median is worse by a set margin |
| Runs | in CI, on every change | on a quiet machine, before a risky change merges |

- A saving updates the budget too. Leave the slack in and the next regression hides there.
- One explicit command accepts a new budget. Run it in the change that causes the cost and give the reason.
- If a count differs between two runs of one build, find the race or drop the count. A wider margin only hides it.
- Alternate the two builds and swap which goes first. Report the median, the range and the rounds lost.
- A target in milliseconds or frames needs a named machine. On a shared CI runner it measures the runner.

The put.io sync lab has both: a [work budget](https://github.com/putdotio/putio-sync-next/blob/main/crates/sync-lab/budget.json) and a [paired timer](https://github.com/putdotio/putio-sync-next/blob/main/crates/sync-lab/src/bin/lab-bench/time.rs).

## Trust it

- Compare a build with itself. It must pass.
- Plant one extra request, disk sync and allocation per item, then a slowdown and a leak. Each must fail the gate that owns it.
- Write down the smallest slowdown the bench can see and what it never measures.

## Compare with an alternative

Use the same input, machine and guarantees. A tool that skips the disk sync wins a race we aren't running. Publish the command and versions so anyone can rerun it, and include the results we lose.
