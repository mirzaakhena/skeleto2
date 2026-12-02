// Run by test/merge.test.ts as its own process, the way node runs one test file: writes one case of `implPay` and exits.
import { assertCombination, assertTransition } from "../src/transition.js";

const [root, kind, name] = process.argv.slice(2) as [string, string, string];
let value: string | undefined = "Open";
const observe = (): string | undefined => value;
const act = (): void => void (value = "Paid");
if (kind === "transition") await assertTransition({ root, useCase: "implPay", name, state: "OrderStage", observe, act });
else await assertCombination({ root, useCase: "implPay", name, state: "OrderStage", before: "Open", event: "pays", outcome: "allowed", after: "Paid", observe, act });
