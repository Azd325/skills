---
name: compare-prototypes
description: >
  Settles an uncertain design choice with evidence from throwaway prototypes.
  Asks for a prediction before any code, builds two to four prototypes that
  differ in the idea, names the check and its pass mark before the first run,
  checks the test itself, and returns one page that leaves the choice to the
  person. Use on "compare prototypes", "try a few approaches", "which approach
  is faster", or after frame-task names a throwaway prototype. Not for framing
  a task (frame-task), proving a finished change (prove-it) or property tests
  (property-tests).
license: MIT
metadata:
  author: Tim Kleinschmidt (Azd325)
---

# Compare Prototypes

An uncertain design choice is settled by measured prototypes, not by argument.
This skill builds throwaway prototypes and compares them. It does not pick the winner.

Not for framing a task. That belongs to `frame-task`.
Not for proving a finished change. That belongs to `prove-it`.
Not for property tests. That belongs to `property-tests`.
Use this skill on "compare prototypes", "try a few approaches" or "which approach is faster".
Use this skill after frame-task names a throwaway prototype.

## 1. Prediction first

Before any code, ask the person for a prediction.
Ask which approach wins, by how much, and why.
Record the prediction unchanged.
If they have none, record that they have none.
Never supply a prediction.

## 2. Prototypes

Build two to four prototypes.
The prototypes differ in the idea.
Do not build prototypes that differ only in polish.
Build the simplest first.
Never merge a prototype.
Never ship a prototype.

## 3. Name the check first

Name the check and its pass mark before the first run.
When today's system exists, include it as the baseline.
When no system exists today, name no baseline.

## 4. Check the test

Compare the test setup with the real environment.
Show that the test catches a known bad case.
Do not trust a result until the test catches a known bad case.

## 5. A surprising result

Give a surprising result one independent check.
The check tries to disprove the first explanation.

## 6. Stop

Stop when a prototype meets the pass mark.
Stop when another round would not change the choice.
Do not stop while the pass mark is unmet and another round could change the choice.
Say which of the two stopped the comparison.

## 7. One page

Return one page.
Put the prediction beside the result for each prototype.
Mark a match of result and cause as right.
Mark a missed result as wrong.
Mark a matching result with a disproved cause as right for the wrong reason.
Mark an unsettled check as not proven.
Leave the choice to the person.

## Report

Use this template. One page. The person chooses.

```markdown
**Compare — <choice in one line>**

- **Prediction:** <their words, unchanged, or none>
- **Check:** <name>
- **Pass mark:** <mark>
- **Baseline:** <today's system, or none>
- **Test check:** <setup against the real environment; known bad case caught or not>

| Prototype | Idea                   | Prediction  | Result     | Verdict                                                   |
| --------- | ---------------------- | ----------- | ---------- | --------------------------------------------------------- |
| <name>    | <how the idea differs> | <unchanged> | <measured> | <right, wrong, right for the wrong reason, or not proven> |

- **Stopped because:** <met the pass mark, or another round would not change the choice>
- **Choice:** left to you
```
