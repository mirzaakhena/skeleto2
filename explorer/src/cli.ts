#!/usr/bin/env node
import { run } from "./command.js";

const outcome = run(process.argv.slice(2));
process.stdout.write(outcome.out);
process.stderr.write(outcome.err);
process.exitCode = outcome.code;
