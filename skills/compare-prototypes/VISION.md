# Vision

`compare-prototypes` settles an uncertain design choice with evidence from throwaway prototypes.
The person predicts before any code. The skill records that prediction and does not supply one.

## Rules

Before any code, ask the person for a prediction: which approach wins, by how much, and why.
Record it unchanged.
If they have none, record that.
Never supply one.

Build two to four prototypes that differ in the idea, the simplest first.
Do not build prototypes that differ only in polish.
Never merge or ship them.

Name the check and its pass mark before the first run.
Include today's system as a baseline when there is one.
Name no baseline when there is not.

Check the test before trusting it.
Compare its setup with the real environment and show that it catches a known bad case.
Do not trust a result until the test catches a known bad case.

Give a surprising result one independent check that tries to disprove the first explanation.

Stop when a prototype meets the pass mark, or when another round would not change the choice.
Say which.
Do not stop while the pass mark is unmet and another round could change the choice.

Return one page.
Put the prediction beside the result for each prototype.
Mark a match of result and cause as right, a missed result as wrong, a matching result with a disproved cause as right for the wrong reason, and an unsettled check as not proven.
Leave the choice to the person.

Use it on "compare prototypes", "try a few approaches", "which approach is faster", or after frame-task names a throwaway prototype.
It is not for framing a task (`frame-task`), proving a finished change (`prove-it`) or property tests (`property-tests`).

## Scope

compare-prototypes is a prompt-only package in the `azd325/skills` collection.
This vision covers the compare-prototypes package only; rules shared across the collection's packages live in the collection's AGENTS.md.

A change aligns when it keeps a recorded prediction, a named check or the one-page comparison clearer, and leaves the choice with the person.
A change should be resisted when it supplies a prediction, merges or ships a prototype, trusts an unchecked test, skips the disproof of a surprising result, continues after a stop condition, stops while another round could change the choice, picks the winner, or takes on framing, proof or property tests.
