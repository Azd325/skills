# compare-prototypes

Settles an uncertain design choice with evidence from throwaway prototypes.
Before any code, the skill asks for a prediction and records it unchanged.
It builds two to four prototypes that differ in the idea, names the check and its pass mark first, checks the test itself, and returns one page.
The person chooses. The skill does not merge or ship a prototype.

It is a prompt-only skill: it enforces nothing.
To frame one task, use [frame-task](../frame-task/README.md).
To prove a finished change, use [prove-it](../prove-it/README.md).
To write property tests, use [property-tests](../property-tests/README.md).

- [SKILL.md](SKILL.md): the text that the agent loads.
- [VISION.md](VISION.md): what the package accepts and resists.
- [CHANGELOG.md](CHANGELOG.md): changes per release.

## Install

With the [`skills`](https://github.com/vercel-labs/skills) CLI:

```sh
npx skills add Azd325/skills --skill compare-prototypes
```

Without it, copy `SKILL.md` into a folder named `compare-prototypes` in the skills directory of your agent, for example `~/.claude/skills/compare-prototypes/` for Claude Code.

## Use

Ask the agent to "compare prototypes", "try a few approaches" or "which approach is faster".
Also use it after frame-task names a throwaway prototype.
The skill asks which approach wins, by how much, and why, and records the answer unchanged.
If you have no prediction, it records that. It does not supply one.

## Tests

Use Node 26 or later. At the repository root, run `pnpm install` and `pnpm run check`.
CI checks installation in a fresh home and the scenario oracle, parser and rule-removal helper.
These deterministic tests do not prove model interpretation and call no live model.

For development-only evaluation with synthetic evidence:

```sh
mkdir -p /tmp/compare-prototypes-evidence
pnpm --filter compare-prototypes evaluate /tmp/compare-prototypes-evidence MODEL_RUNNER [ARGS...]
```

The runner reads a prompt on stdin and emits assessment JSON on stdout, with tools, hooks, skills
and repository discovery disabled. Each scenario runs with the original policy and with its rule
removed. Passing requires the restored assessment to pass and the removed-rule assessment to go red.
Keep evaluation output outside the repository. This checks interpretation; it enforces nothing.
