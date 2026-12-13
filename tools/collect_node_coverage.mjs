#!/usr/bin/env node

import fs from "node:fs";
import path from "node:path";
import { spawnSync } from "node:child_process";
import {
  ROOT,
  WEB,
  releaseSourceMap,
  absoluteRuntimeModules,
  repositoryRelative,
} from "./js_coverage_scope.mjs";

function argument(name, fallback) {
  const value = process.argv.find((item) => item.startsWith(`--${name}=`));
  return value ? value.slice(name.length + 3) : fallback;
}
const webRoot = path.resolve(argument("web-root", WEB));
// Unit tests execute original sources; this validates their exact association
// with the staged candidate whose Chromium coverage is merged later.
if (webRoot !== WEB && !releaseSourceMap(webRoot)) throw new Error("staged coverage requires a release manifest");
const outputDirectory = path.resolve(argument("output-dir", path.join(ROOT, "coverage", "node")));

const c8 = path.join(ROOT, "node_modules", "c8", "bin", "c8.js");
if (!fs.existsSync(c8)) {
  throw new Error("missing locked dev dependencies; run npm ci");
}

const gateDirectory = argument("from-node-gate", null);
const args = [
  c8,
  "--all",
  "--reporter=json",
  `--reports-dir=${outputDirectory}`,
  ...absoluteRuntimeModules().map((file) => `--include=${repositoryRelative(file)}`),
];
if (gateDirectory !== null) {
  // CI runs the fixed Node-only gate immediately before this step in a clean
  // checkout. Never guess which invocation to use in a shared output folder.
  const directories = fs.readdirSync(gateDirectory, {withFileTypes: true})
    .filter(entry => entry.isDirectory() && entry.name.startsWith("raw-"));
  if (directories.length !== 1) throw new Error("expected exactly one Node gate raw coverage directory");
  const raw = path.resolve(gateDirectory, directories[0].name);
  if (!fs.readdirSync(raw).some(file => file.endsWith(".json"))) throw new Error("empty Node gate raw coverage");
  args.push(`--temp-directory=${raw}`, "report");
} else {
  const tests = fs.readdirSync(path.join(ROOT, "tests", "web"))
    .filter((name) => name.endsWith(".test.mjs"))
    .sort()
    .map((name) => path.join("tests", "web", name));
  args.push("--clean", process.execPath, "--experimental-vm-modules", "--test", ...tests);
}

const result = spawnSync(process.execPath, args, {
  cwd: ROOT,
  encoding: "utf8",
  stdio: "inherit",
});
if (result.error) throw result.error;
if (result.status !== 0) process.exit(result.status ?? 1);

const output = path.join(outputDirectory, "coverage-final.json");
if (!fs.existsSync(output) || fs.statSync(output).size === 0) {
  throw new Error(`c8 did not produce ${output}`);
}
