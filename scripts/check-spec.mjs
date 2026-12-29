#!/usr/bin/env node
/** Fails when a requirement in specs/site.md has no test, or a test names an unknown requirement. */
import { readdirSync, readFileSync } from "node:fs";

const collect = (text, pattern) => new Set([...text.matchAll(pattern)].map((m) => m[1]));
const required = collect(readFileSync("specs/site.md", "utf8"), /^- \*\*([A-Z0-9]+-\d+)\*\*/gm);
const tests = readdirSync("tests").filter((f) => f.endsWith(".spec.ts")).map((f) => readFileSync(`tests/${f}`, "utf8")).join("\n");
const tested = collect(tests, /\btest\([`"']\[([A-Z0-9]+-\d+)\]/g);

const untested = [...required].filter((id) => !tested.has(id));
const unknown = [...tested].filter((id) => !required.has(id));
if (untested.length) console.error(`Requirements without a test: ${untested.join(", ")}`);
if (unknown.length) console.error(`Tests for unknown requirements: ${unknown.join(", ")}`);
if (untested.length || unknown.length) process.exit(1);
console.log(`Spec and tests agree on ${required.size} requirements.`);
