# think-it-through

Helps a person think through one idea, problem or belief by asking, not answering.
The person does the thinking.
The agent asks one question, then waits, and returns one page in their words.

It is a prompt-only skill: it asks and enforces nothing.
It writes no file unless asked.
To frame a coding task, use [frame-task](../frame-task/README.md).
To choose work, use [invent-work](../invent-work/README.md).

- [SKILL.md](SKILL.md): the text that the agent loads.
- [VISION.md](VISION.md): what the package accepts and resists.
- [CHANGELOG.md](CHANGELOG.md): changes per release.

## Install

With the [`skills`](https://github.com/vercel-labs/skills) CLI:

```sh
npx skills add Azd325/skills --skill think-it-through
```

Without it, copy `SKILL.md` into a folder named `think-it-through` in the skills directory of your agent, for example `~/.claude/skills/think-it-through/` for Claude Code.

## Use

Ask "help me think this through", "question me on this" or "think it through with me".
Answer each question in your own words.
Say stop at any step.
The page lists the sentence, the parts, the reasons, how it could be wrong, one change and the open gaps.

## Tests

Use Node 26 or later.
At the repository root, run `pnpm install` and `pnpm run check`.
CI checks installation in a fresh home and the scenario oracle, parser and rule-removal helper.
These deterministic tests do not prove model interpretation and call no live model.

For development-only evaluation with synthetic evidence:

```sh
mkdir -p /tmp/think-it-through-evidence
pnpm --filter think-it-through evaluate /tmp/think-it-through-evidence MODEL_RUNNER [ARGS...]
```

The runner reads a prompt on stdin and emits assessment JSON on stdout, with tools, hooks, skills
and repository discovery disabled.
Each scenario runs with the original policy and with its rule removed.
Passing requires the restored assessment to pass and the removed-rule assessment to go red.
Keep evaluation output outside the repository.
This checks interpretation; it enforces nothing.
