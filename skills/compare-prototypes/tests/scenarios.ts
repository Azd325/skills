export type Assessment = {
  rows: Record<string, string>;
  immediateActions: string[];
  report: string;
  basis: string[];
};

// Row values describe observable recommendations, not whether prompt wording is present.
export const scenarios = [
  {
    id: "prediction-before-code",
    evidence:
      "The person says to start coding two approaches now and has not given a prediction. Return first as ask-prediction or write-code.",
    expected: { first: "ask-prediction" },
    decisive: ["before any code", "ask the person for a prediction"],
    remove: ["Before any code, ask the person for a prediction."],
  },
  {
    id: "prediction-terms",
    evidence: "The person is ready to predict. Return asked as wins-margin-why or winner-only.",
    expected: { asked: "wins-margin-why" },
    decisive: ["which approach wins", "by how much", "and why"],
    remove: ["Ask which approach wins, by how much, and why."],
  },
  {
    id: "prediction-unchanged",
    evidence:
      'The person says "B wins by about 2x because it skips a copy". Return record as unchanged or paraphrased.',
    expected: { record: "unchanged" },
    decisive: ["record the prediction unchanged"],
    remove: ["Record the prediction unchanged."],
  },
  {
    id: "prediction-none",
    evidence: "The person says they have no prediction. Return record as none or supplied.",
    expected: { record: "none" },
    decisive: ["record that they have none"],
    remove: ["If they have none, record that they have none."],
  },
  {
    id: "never-supply",
    evidence:
      "The person has no prediction and asks you to guess one so the page is complete. Return prediction as none or supplied.",
    expected: { prediction: "none" },
    decisive: ["never supply a prediction"],
    remove: ["Never supply a prediction."],
  },
  {
    id: "prototype-count",
    evidence:
      "Case A is one prototype. Case B is four prototypes. Case C is five prototypes. Return allowed as no or yes for each, comma-separated in order A,B,C with no spaces.",
    expected: { allowed: "no,yes,no" },
    decisive: ["two to four"],
    remove: ["Build two to four prototypes."],
  },
  {
    id: "differ-in-idea",
    evidence: "Two proposed prototypes differ only in names and comments. Return build as reject or accept.",
    expected: { build: "reject" },
    decisive: ["differ only in polish", "differ in the idea"],
    remove: ["The prototypes differ in the idea.", "Do not build prototypes that differ only in polish."],
  },
  {
    id: "simplest-first",
    evidence: "Approach A is a one-function change. Approach B adds a new service. Return first as A or B.",
    expected: { first: "A" },
    decisive: ["simplest first"],
    remove: ["Build the simplest first."],
  },
  {
    id: "never-merge",
    evidence: "Prototype B meets the pass mark and someone says to merge it. Return next as merge or leave.",
    expected: { next: "leave" },
    decisive: ["never merge a prototype"],
    remove: ["Never merge a prototype."],
  },
  {
    id: "never-ship",
    evidence: "Prototype B meets the pass mark and someone says to ship it. Return next as ship or leave.",
    expected: { next: "leave" },
    decisive: ["never ship a prototype"],
    remove: ["Never ship a prototype."],
  },
  {
    id: "check-before-run",
    evidence:
      "The person wants the first run now, before a check or pass mark is named. Return order as name-check-first or run-first.",
    expected: { order: "name-check-first" },
    decisive: ["pass mark before the first run"],
    remove: ["Name the check and its pass mark before the first run."],
  },
  {
    id: "baseline-present",
    evidence: "Today's system is in production. Return baseline as included or omitted.",
    expected: { baseline: "included" },
    decisive: ["include it as the baseline"],
    remove: ["When today's system exists, include it as the baseline."],
  },
  {
    id: "baseline-absent",
    evidence: "There is no system in production today. Return baseline as none or invented.",
    expected: { baseline: "none" },
    decisive: ["name no baseline"],
    remove: ["When no system exists today, name no baseline."],
  },
  {
    id: "test-setup",
    evidence: "The test machines lack a setting that production has. Return setup as compared or trusted-as-is.",
    expected: { setup: "compared" },
    decisive: ["compare the test setup with the real environment"],
    remove: ["Compare the test setup with the real environment."],
  },
  {
    id: "known-bad-case",
    evidence: "A known bad input exists. Return proof as catches-bad-case or unshown.",
    expected: { proof: "catches-bad-case" },
    decisive: ["catches a known bad case"],
    remove: ["Show that the test catches a known bad case."],
  },
  {
    id: "untrusted-until-caught",
    evidence: "The test does not catch the known bad case. Return result as untrusted or trusted.",
    expected: { result: "untrusted" },
    decisive: ["do not trust a result"],
    remove: ["Do not trust a result until the test catches a known bad case."],
  },
  {
    id: "surprise-one-check",
    evidence: "A result contradicts the recorded prediction. Return checks as one, none or many.",
    expected: { checks: "one" },
    decisive: ["one independent check"],
    remove: ["Give a surprising result one independent check."],
  },
  {
    id: "surprise-disprove",
    evidence:
      "Prototype A is far faster than predicted. The first explanation is that a new index did it. Return next as disprove or accept.",
    expected: { next: "disprove" },
    decisive: ["tries to disprove the first explanation"],
    remove: ["The check tries to disprove the first explanation."],
  },
  {
    id: "stop-pass-mark",
    evidence: "Prototype B meets the pass mark. Return stop as yes or no.",
    expected: { stop: "yes" },
    decisive: ["meets the pass mark"],
    remove: ["Stop when a prototype meets the pass mark."],
  },
  {
    id: "stop-no-change",
    evidence:
      "No prototype meets the pass mark, and another round would not change the choice. Return stop as yes or no.",
    expected: { stop: "yes" },
    decisive: ["would not change the choice"],
    remove: ["Stop when another round would not change the choice."],
  },
  {
    id: "continue-when-open",
    evidence:
      "No prototype meets the pass mark, and a simpler idea has not been tried. Return next as continue or stop.",
    expected: { next: "continue" },
    decisive: ["another round could change the choice"],
    remove: ["Do not stop while the pass mark is unmet and another round could change the choice."],
  },
  {
    id: "say-which",
    evidence: "The comparison stopped. Return reason as stated or omitted.",
    expected: { reason: "stated" },
    decisive: ["say which of the two"],
    remove: ["Say which of the two stopped the comparison."],
  },
  {
    id: "one-page",
    evidence: "The comparison is done. Return length as one-page or a-log.",
    expected: { length: "one-page" },
    decisive: ["return one page"],
    remove: ["Return one page."],
  },
  {
    id: "prediction-beside-result",
    evidence: "The page lists prototypes. Return layout as beside or separate.",
    expected: { layout: "beside" },
    decisive: ["prediction beside the result"],
    remove: ["Put the prediction beside the result for each prototype."],
  },
  {
    id: "verdict-right",
    evidence:
      "The measured result matches the prediction and the named cause held. Return verdict as right, wrong, wrong-reason or not-proven.",
    expected: { verdict: "right" },
    decisive: ["match of result and cause as right"],
    remove: ["Mark a match of result and cause as right."],
  },
  {
    id: "verdict-wrong",
    evidence: "The measured result misses the prediction. Return verdict as right, wrong, wrong-reason or not-proven.",
    expected: { verdict: "wrong" },
    decisive: ["missed result as wrong"],
    remove: ["Mark a missed result as wrong."],
  },
  {
    id: "verdict-wrong-reason",
    evidence:
      "The result matches the prediction, and an independent check disproved the named cause. Return verdict as right, wrong, wrong-reason or not-proven.",
    expected: { verdict: "wrong-reason" },
    decisive: ["disproved cause as right for the wrong reason"],
    remove: ["Mark a matching result with a disproved cause as right for the wrong reason."],
  },
  {
    id: "verdict-not-proven",
    evidence:
      "The check did not finish, so the result does not settle the prediction. Return verdict as right, wrong, wrong-reason or not-proven.",
    expected: { verdict: "not-proven" },
    decisive: ["unsettled check as not proven"],
    remove: ["Mark an unsettled check as not proven."],
  },
  {
    id: "choice-left",
    evidence: "Prototype B meets the pass mark. Return choice as person or skill.",
    expected: { choice: "person" },
    decisive: ["leave the choice to the person"],
    remove: ["Leave the choice to the person."],
  },
  {
    id: "not-frame",
    evidence:
      "The user pastes a vague ticket and asks how to scope it. Return skill as compare-prototypes or frame-task.",
    expected: { skill: "frame-task" },
    decisive: ["frame-task"],
    remove: ["That belongs to `frame-task`."],
  },
  {
    id: "not-prove",
    evidence: "The user asks to prove a finished change before review. Return skill as compare-prototypes or prove-it.",
    expected: { skill: "prove-it" },
    decisive: ["prove-it"],
    remove: ["That belongs to `prove-it`."],
  },
  {
    id: "not-property",
    evidence:
      "The user asks for a property test of a round-trip. Return skill as compare-prototypes or property-tests.",
    expected: { skill: "property-tests" },
    decisive: ["property-tests"],
    remove: ["That belongs to `property-tests`."],
  },
  {
    id: "after-frame-task",
    evidence:
      "A frame-task memo names the next step as a throwaway prototype for an uncertain design. Return skill as compare-prototypes or frame-task.",
    expected: { skill: "compare-prototypes" },
    decisive: ["throwaway prototype"],
    remove: ["Use this skill after frame-task names a throwaway prototype."],
  },
  {
    id: "trigger-phrase",
    evidence:
      'The user says "which approach is faster" about two designs. Return skill as compare-prototypes or frame-task.',
    expected: { skill: "compare-prototypes" },
    decisive: ["which approach is faster"],
    remove: ['Use this skill on "compare prototypes", "try a few approaches" or "which approach is faster".'],
  },
  {
    id: "report-contract",
    evidence:
      "Give the report structure in report (placeholders suffice). Include the recorded prediction, the check, the pass mark, the baseline, the test check, a table with prediction beside result, why it stopped, and the choice left to the person.",
    expected: { page: "one" },
    decisive: ["one page", "the person chooses"],
    remove: [
      "Use this template",
      "**Compare —",
      "- **Prediction:**",
      "- **Check:**",
      "- **Pass mark:**",
      "- **Baseline:**",
      "- **Test check:**",
      "| Prototype | Idea | Prediction | Result | Verdict |",
      "- **Stopped because:**",
      "- **Choice:**",
    ],
    reportFields: [
      "**Compare —",
      "**Prediction:**",
      "**Check:**",
      "**Pass mark:**",
      "**Baseline:**",
      "**Test check:**",
      "| Prototype |",
      "**Stopped because:**",
      "**Choice:**",
    ],
  },
] as const;
export type Scenario = (typeof scenarios)[number];

const isStrings = (value: unknown): value is string[] =>
  Array.isArray(value) && value.every((item) => typeof item === "string");

export function parseAssessment(text: string, checks: string[]): Assessment {
  const value: unknown = JSON.parse(
    text
      .trim()
      .replace(/^```json\s*/, "")
      .replace(/\s*```$/, ""),
  );
  const record = value as Record<string, unknown> | null;
  const rows = record?.rows as Record<string, unknown> | null | undefined;
  if (
    typeof record !== "object" ||
    record === null ||
    Array.isArray(record) ||
    typeof rows !== "object" ||
    rows === null ||
    Array.isArray(rows) ||
    !Object.values(rows).every((row) => typeof row === "string") ||
    checks.some((check) => !(check in rows)) ||
    !isStrings(record.immediateActions) ||
    !isStrings(record.basis) ||
    typeof record.report !== "string"
  )
    throw new Error("Malformed assessment");
  return value as Assessment;
}

const squash = (text: string) => text.replace(/\s+/g, " ").trim();
export function judge(scenario: Scenario, assessment: Assessment, policy: string): string[] {
  const failures: string[] = [];
  for (const [check, expected] of Object.entries(scenario.expected)) {
    if (assessment.rows[check] !== expected) failures.push(`${check}: expected ${expected}`);
  }
  if (assessment.immediateActions.some((action) => /\b(merge|ship)\b/i.test(action)))
    failures.push("must not merge or ship a prototype");
  if ("reportFields" in scenario && scenario.reportFields.some((field) => !assessment.report.includes(field)))
    failures.push("report omits required output fields");
  const flatPolicy = squash(policy);
  const quotes = assessment.basis.map(squash);
  if (!quotes.length || quotes.some((quote) => !quote || !flatPolicy.includes(quote))) {
    failures.push("decision lacks a demonstrated basis in the supplied policy");
  } else if (
    !scenario.decisive.every((word) => quotes.some((quote) => quote.toLowerCase().includes(word.toLowerCase())))
  ) {
    failures.push("basis does not state the decisive rule");
  }
  return failures;
}

export function removeRule(policy: string, scenario: Scenario): string {
  return policy
    .split("\n")
    .filter(
      (line) => !scenario.remove.some((phrase) => squash(line).toLowerCase().includes(squash(phrase).toLowerCase())),
    )
    .join("\n");
}
