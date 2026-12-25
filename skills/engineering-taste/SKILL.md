---
name: engineering-taste
description: "Build or review code, module interfaces, architecture, infrastructure, test labs, benchmarks and repository setup using the author’s engineering preferences."
disable-model-invocation: true
---

# Engineering taste

Apply these preferences to the requested work. Respect the repository's contracts. For a review, report findings and change nothing.

## Model the domain first

- Name the domain concepts and the decisions they own. A concept deserves a type with one consumer. Two similar loops can stay separate if they change for different reasons.
- Choose representations that rule out lies. A request is idle, loading, failed with a reason, or ready with data. Replace the whole value on transition. If stale data during refresh is useful, model that state explicitly.
- Where data enters, one runtime schema decides what is valid and the type comes from it. A type written beside the validator drifts.
- Compose small functions behind an interface that hides real complexity. Keep policy pure and isolate I/O. A caller should speak the language of the problem.
- Make variation data. Define profiles, targets and infrastructure once, then derive behavior and checks. Use conventions for predictable values. Keep the interpreter small: if configuration needs its own loops and functions, compose in the host language.
- Declare the credentials a program needs. Let the caller choose how to supply them. A contributor with the required environment variables should be able to run the app and its checks without your secret manager or a local `.env` file.
- Use the stack the organization supports. In an existing system, honor its stack and scope migrations separately. Where the choice is open, consider Effect for new TypeScript.
- To design or reshape a module's interface, or make code testable, read [Modules and interfaces](references/modules.md).
- For TypeScript APIs or any language's cancellation, resource ownership, racing states or crash recovery, read [Effect and lifetimes](references/effect.md).

## Decide with evidence

For a consequential choice, look at adjacent systems in the same organization, previous decisions and relevant saved research. Check upstream source, issues, comparable GitHub projects and practitioner discussions, including X when useful. Follow claims back to working examples. Keep private context within its owner and out of public searches and posts.

Prefer a native primitive that composes with the stack. Let a maintained library own hard work when its guarantees, dependencies and upgrade path fit. Build the missing piece only after identifying the gap.

If a prototype can settle the question, try the credible alternatives on the same representative task. Include a failure path. Compare the result, integration burden and what the next maintainer has to own. Keep the winner and explain the deciding observation.

## Set up a project

| Before you | Read |
| --- | --- |
| Plan a new project | [The lab](references/lab.md) and [the bench](references/bench.md) |
| Test a product you can't yet break on purpose | [The lab](references/lab.md) |
| Add a benchmark, claim a speedup or change a hot path | [The bench](references/bench.md) |
| Prepare a repository for agents: guide, lifecycle, gates | [Agent readiness](https://altay.wtf/agent-readiness) |
| Set rulesets, CI, releases or deploys | [GitHub setup](https://altay.wtf/github-setup) |
| Give a task a credential | [Agent secrets](https://altay.wtf/agent-secrets) |

When creating a repository, give it a recognizable project icon. Reuse existing artwork or propose an original illustration. Follow the project’s conventions; use the [repository icon guide](https://design.uinaf.dev/preview/brand-repository-icons.html) as a fallback. Show the preview and wait for approval before adding or publishing it.

## Make the next change cheap

Use [guardrails and gardening](references/gardening.md) when setting up a project, changing infrastructure, planning a migration, gardening or choosing proof. Invest early in a reproducible environment. Keep each mechanism only while it buys confidence.

Before finishing, walk one change through the design. How many independent sources must agree? Which check catches a wrong edit? What can disappear? Prefer names, types and executable examples to commentary. Use a diagram for relationships people need to remember.
