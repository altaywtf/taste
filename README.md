<p align="center">
  <img src="assets/banner.png" width="100%" alt="" />
</p>

<h1 align="center">taste</h1>

<p align="center">
  My preferences for how coding agents build software and communicate.
  <br />
  <a href="rules/principles.md"><b>Defaults</b></a> · <a href="skills/">Skills</a> · <a href="#install">Install</a>
</p>

This is my personal setup. Read it or fork it. Installing it gives your agents
my opinions.

| Skill | When to use it |
| --- | --- |
| [engineering-taste](skills/engineering-taste/SKILL.md) | Design an API, handle failures, set up a repository or plan its test lab and benchmarks. |
| [design-taste](skills/design-taste/SKILL.md) | Decide what belongs on a screen and how it should behave. |
| [writing-taste](skills/writing-taste/SKILL.md) | Write a message, guide or product copy for a specific reader. |
| [audit-taste](skills/audit-taste/SKILL.md) | Review any task or artifact without changing it. |

## Install

**Claude Code**

```text
/plugin marketplace add altaywtf/taste
/plugin install taste@altaywtf
```

**Codex CLI**

```sh
codex plugin marketplace add altaywtf/taste
codex plugin add taste@altaywtf
```

Agents load `design-taste` themselves for UI work. Start the others by name,
such as `/taste:engineering-taste` in Claude Code.

The plugin installs the skills. To use the [defaults](rules/principles.md) on
every task, copy them into your `CLAUDE.md` or `AGENTS.md`.

[Adding a preference](CONTRIBUTING.md#garden) · [MIT license](LICENSE)
