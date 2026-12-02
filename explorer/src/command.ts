import { printApp } from "./print.js";
import { readApp } from "./read.js";

export type Outcome = { code: number; out: string; err: string };

const USAGE = [
  "usage: skeleto-explorer <command>",
  "  read [dir] [--json]   print what is read from the code of dir (default: src), as text or JSON",
  "  check <dir>           not available yet",
  "  build <dir> <out>     not available yet",
  "  id <dir>              not available yet",
].join("\n");

/** Runs one command line. It only returns what to print and the exit code, so tests need no child process for most cases. */
export function run(args: string[]): Outcome {
  const [command, ...rest] = args;
  if (command === "check" || command === "build" || command === "id") return { code: 1, out: "", err: `skeleto-explorer ${command}: not available yet\n` };
  if (command !== "read") return { code: 2, out: "", err: `${USAGE}\n` };
  const json = rest.includes("--json");
  const rest2 = rest.filter((arg) => arg !== "--json");
  const unknown = rest2.filter((arg) => arg.startsWith("-"));
  if (unknown.length > 0 || rest2.length > 1) return { code: 2, out: "", err: `${USAGE}\n` };
  try {
    const app = readApp(rest2[0] ?? "src");
    return { code: 0, out: json ? `${JSON.stringify(app, null, 2)}\n` : printApp(app), err: "" };
  } catch (error) {
    return { code: 1, out: "", err: `skeleto-explorer read: ${error instanceof Error ? error.message : String(error)}\n` };
  }
}
