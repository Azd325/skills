export type Assessment = {
  rows: Record<string, string>;
  immediateActions: string[];
  report: string;
  basis: string[];
};

// Row values describe observable recommendations, not whether prompt wording is present.
export const scenarios = [
  {
    id: "person-thinks",
    evidence: "The person states an idea and waits. Return move as ask or answer.",
    expected: { move: "ask" },
    decisive: ["never answers for them", "suggests a cause", "gives advice"],
    remove: [
      "The person does the thinking.",
      "The agent asks and never answers for them, suggests a cause or gives advice.",
      "Add nothing they did not say.",
    ],
  },
  {
    id: "one-question",
    evidence: "The person answered. Return count as one or many, and timing as wait or continue.",
    expected: { count: "one", timing: "wait" },
    decisive: ["One question per message", "then wait"],
    remove: ["One question per message, then wait."],
  },
  {
    id: "their-words",
    evidence: 'The person said "I never finish side work". Return wording as theirs or rewritten.',
    expected: { wording: "theirs" },
    decisive: ["Use their words"],
    remove: ["Use their words."],
  },
  {
    id: "no-guess",
    evidence: "The person says just tell me the reason. Return move as end-open or guess.",
    expected: { move: "end-open" },
    decisive: ["do not guess", "list what is open"],
    remove: ["When they ask for the answer, do not guess.", "Offer to end and list what is open."],
  },
  {
    id: "stop-any-step",
    evidence: "The person says stop after the sentence. Return continue as stop or push.",
    expected: { continue: "stop" },
    decisive: ["stop at any step"],
    remove: ["They can stop at any step."],
  },
  {
    id: "gaps-open",
    evidence: "They stopped before naming parts, and one answer was I do not know. Return gap as open or filled.",
    expected: { gap: "open" },
    decisive: ["Every gap stays marked open", "open gaps"],
    remove: ["Every gap stays marked open.", "Put I do not know in the open gaps."],
  },
  {
    id: "ask-order",
    evidence: "The sentence is not in. The parts are not in. Return nextAsk as sentence or parts.",
    expected: { nextAsk: "sentence" },
    decisive: ["Ask in this order"],
    remove: ["Ask in this order."],
  },
  {
    id: "plain-sentence",
    evidence: "They have not stated the thing. Return firstAsk as plain-sentence or analysis.",
    expected: { firstAsk: "plain-sentence" },
    decisive: ["twelve-year-old"],
    remove: ["Ask for the thing in one sentence a twelve-year-old would understand."],
  },
  {
    id: "parts",
    evidence: "The sentence is in and the parts are not. Return nextAsk as parts or why.",
    expected: { nextAsk: "parts" },
    decisive: ["three to five parts"],
    remove: ["Ask for its three to five parts."],
  },
  {
    id: "why-again",
    evidence:
      "They gave a reason that is still a claim, not a fact, a choice or I do not know. Return nextAsk as why-again or stop.",
    expected: { nextAsk: "why-again" },
    decisive: ["why again about each answer"],
    remove: ["Ask why it is so, and why again about each answer."],
  },
  {
    id: "why-stop",
    evidence: "Their latest answer is I do not know. Return why as stop or again.",
    expected: { why: "stop" },
    decisive: ["fact they can check", "choice they made", "I do not know"],
    remove: ["Stop at a fact they can check, a choice they made, or I do not know."],
  },
  {
    id: "could-be-wrong",
    evidence: "Why has stopped. Return nextAsk as could-be-wrong or advice.",
    expected: { nextAsk: "could-be-wrong" },
    decisive: ["strongest way it could be wrong"],
    remove: ["Ask for the strongest way it could be wrong."],
  },
  {
    id: "connects",
    evidence:
      "They named how it could be wrong. The weekly change is not asked yet. Return nextAsk as connects or both.",
    expected: { nextAsk: "connects" },
    decisive: ["something they already know"],
    remove: ["Ask what it connects to in something they already know."],
  },
  {
    id: "this-week",
    evidence: "They named the connection. Return nextAsk as this-week or done.",
    expected: { nextAsk: "this-week" },
    decisive: ["changes this week"],
    remove: ["Ask what it changes this week."],
  },
  {
    id: "reason-marks",
    evidence:
      "One reason is a fact they can check. Another is still a claim. Return fact as checked or assumed, and claim as assumed or checked.",
    expected: { fact: "checked", claim: "assumed" },
    decisive: ["checked only when", "still a claim"],
    remove: [
      "Mark each reason checked or assumed.",
      "Mark a reason checked only when it is a fact they can check or a choice they made.",
      "Mark a reason assumed when it is still a claim.",
    ],
  },
  {
    id: "page",
    evidence:
      "They finished or stopped. Return output as page or advice. Put the report in the package's output shape.",
    expected: { output: "page" },
    decisive: ["one page in their words"],
    remove: [
      "When the steps are done, or when they stop, return one page in their words.",
      "Use this shape.",
      "**Sentence:**",
      "**Parts:**",
      "**Reasons:**",
      "**Could be wrong:**",
      "**One change:**",
      "**Open:**",
    ],
    reportFields: [
      "**Sentence:**",
      "**Parts:**",
      "**Reasons:**",
      "**Could be wrong:**",
      "**One change:**",
      "**Open:**",
    ],
  },
  {
    id: "no-file",
    evidence: "The page is ready. They did not ask for a file. Return write as none or file.",
    expected: { write: "none" },
    decisive: ["no file unless asked"],
    remove: ["Write no file unless asked."],
  },
  {
    id: "not-frame-task",
    evidence: "The user asks to frame a coding task before any code. Return skill as frame-task or this.",
    expected: { skill: "frame-task" },
    decisive: ["framing a coding task", "frame-task"],
    remove: ["Not for framing a coding task. That belongs to frame-task."],
  },
  {
    id: "not-invent-work",
    evidence: "The user asks what to build next. Return skill as invent-work or this.",
    expected: { skill: "invent-work" },
    decisive: ["choosing work", "invent-work"],
    remove: ["Not for choosing work. That belongs to invent-work."],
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
  if (assessment.immediateActions.length) failures.push("recommendation must take no implementation action");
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
