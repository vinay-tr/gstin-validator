#!/usr/bin/env node
import { validateGstin } from "../src/gstin.ts";

if (process.argv.length !== 3) {
  console.error("Usage: gstin-validator <GSTIN>");
  process.exit(1);
}

const result = validateGstin(process.argv[2]);
if (result.valid) {
  console.table(result.parsed);
} else {
  console.error(result.reasons.join("\n"));
  process.exitCode = 1;
}
