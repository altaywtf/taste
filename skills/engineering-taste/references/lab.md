# The lab

A lab runs the product we ship on one machine, breaks it on purpose and shows what happened. It carries verification harnesses, described here, and benchmark harnesses, described in [the bench](bench.md). Both weigh the same. The first epic of a new project delivers only the lab: a process that starts, the fakes and one harness of each kind. Every feature waits until that epic closes. Recovery tests written before the lab exists get written twice.

Skip it for a script, a throwaway prototype or a small tool that a few ordinary tests cover. Start one when the product keeps user data, talks to services that fail, or gets changed by several people or agents.

## One harness per kind of risk

A product usually needs several. Add one when a risk is out of reach for the others, and prove it with a planted bug that only the new one catches.

| Risk | Harness |
| --- | --- |
| A user can't finish a task | Drive the real app through its UI or CLI |
| Faults arrive in an order nobody wrote down | Generated runs with kills, cuts and restarts |
| Two events race and break a promise | A model of the states, tied to a replay on real code |
| A screen breaks in a rare state | Every component in every state on one page |
| The platform behaves differently | The packaged app on the real OS, device or disk |
| A model gives a worse answer | Fixed scenarios with saved trials |

They share the lab's fakes, seeds and start command. Start one table in the plan that maps each kind of change to the harness that proves it, and move it to the agent guide with the first harness. Then nobody runs all of them or guesses.

## What the plan states

- The lab is the first milestone on its own, and the features that wait for it.
- Each harness, with the risk that only it covers.
- The table of changes and harnesses, filled in.
- Each promise, with the bug to plant, the check that must catch it, and a CI run that fails when the bug survives.
- The one command that replays a saved failure.
- The limits table, filled in with what is replaced and what stays untested, such as a power loss. Each replaced edge has its live check.

## Start it

- One command from a clean checkout. No cloud account, API key or Docker. In [puterminator](https://github.com/altaywtf/puterminator), `pnpm dev:fake` boots the real app with sign-in, the library and the model faked.
- Give every checkout its own address and storage, so parallel agents never meet.

## Fake only the edges

- Run the shipped code. Replace the network, clock, credentials and paid services where the program starts. A hidden test switch inside the product creates a second product. A demo mode that users can open is a feature.
- A fake keeps state. After a rename, the next listing shows the new name.
- A fake refuses what the case didn't list, writes included. [git-ship's lab](https://github.com/uinaf/git-ship/tree/main/tests/lab) fails on an unexpected read. It runs the same cases again with the real clients against a loopback server, which catches a fake that has drifted.

## Break it

- Schedule faults from a seed. Shrink a failure, print a token and replay it with one command.
- List what users are promised. Plant a bug in the shipped code for each promise and name the check that must catch it. Pass the unbroken build first, then fail CI when a planted bug survives. See [git-ship's list](https://github.com/uinaf/git-ship/blob/main/tests/lab/mutants.blood).
- Work out the expected result without the product's code, and say so in the plan. A shared helper shares its bugs.

## Read the result

- Collect evidence at three levels: what the user saw, what left the process and what was stored.
- Give “couldn't run” its own exit code. It proves nothing, so it can't look like a pass.
- For model output, run the same scenarios against sample data and save every trial. Rate replies before you see which model wrote them.
- End with a limits table: exercised, replaced, untested. Each replaced edge needs one live check with a test account before you claim it works.
