import { ID_ALPHABET, ID_LENGTH, isId } from "../id.js";
import type { Check, Finding } from "../check.js";

/** Markers that carry an id of their own. A reference `(:<id>)` must land on one of them. */
const WITH_ID = ["Gap", "Decision", "Assumption", "Recommendation"];

const ORIGINS = ["TechDebt", "Assumption", "Recommendation"];

const KIND_WORD: Record<string, string> = { Gap: "TechDebt", Decision: "Decision", Assumption: "Assumption", Recommendation: "Recommendation" };

export const checkIds: Check = (app) => {
  const findings: Finding[] = [];
  const add = (file: string, message: string): void => void findings.push({ severity: "error", file, message });
  const where = (marker: { file: string; line: number; owner?: string }): string => `${marker.file}:${marker.line}${marker.owner === undefined ? "" : ` (${marker.owner})`}`;
  const first = new Map<string, string>();

  for (const marker of app.markers) {
    if (marker.kind === "Malformed") {
      add(marker.file, `${where(marker)}: the comment "${marker.text}" is not a marker: write \`// <Assumption|Recommendation|TechDebt> <id>: text\`, \`// Decision <id> (<TechDebt|Assumption|Recommendation>): question => decision\`, \`// TechDebt Planned <layer>: text\`, \`// TechDebt Shortcut: text\``);
      continue;
    }
    if (!WITH_ID.includes(marker.kind)) continue;
    const id = marker.id ?? "";
    if (!isId(id)) {
      add(marker.file, `${where(marker)}: ${KIND_WORD[marker.kind]} id "${id}" is not ${ID_LENGTH} characters of ${ID_ALPHABET}`);
      continue;
    }
    if (marker.kind === "Decision") {
      if (!ORIGINS.includes(marker.origin ?? "")) add(marker.file, `${where(marker)}: Decision ${id} has origin "${marker.origin}", which must be one of ${ORIGINS.join(", ")}`);
      if (marker.decision === undefined) add(marker.file, `${where(marker)}: Decision ${id} has no "=>" between the question and the decision`);
      else if (marker.decision === "") add(marker.file, `${where(marker)}: Decision ${id} has an empty decision after "=>"`);
      if (marker.text === "") add(marker.file, `${where(marker)}: Decision ${id} has an empty question before "=>"`);
    }
    const before = first.get(id);
    if (before !== undefined) add(marker.file, `${where(marker)}: id ${id} is already used at ${before}`);
    else first.set(id, where(marker));
  }

  for (const reference of app.references) {
    const place = `${reference.file}:${reference.line}`;
    if (reference.colon && !first.has(reference.id)) add(reference.file, `${place}: (:${reference.id}) refers to no Decision, TechDebt, Assumption or Recommendation`);
    else if (!reference.colon && first.has(reference.id)) findings.push({ severity: "warning", file: reference.file, message: `${place}: (${reference.id}) looks like a reference without the colon: write (:${reference.id})` });
  }
  return findings;
};
