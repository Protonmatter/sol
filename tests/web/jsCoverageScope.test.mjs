import assert from "node:assert/strict";
import test from "node:test";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import {spawnSync} from "node:child_process";
import {fileURLToPath} from "node:url";
import {
  GENERATED_MODULES,
  relativeRuntimeModules,
  absoluteRuntimeModules,
  addUnexecutedCoverage,
} from "../../tools/js_coverage_scope.mjs";
import coverageModule from "istanbul-lib-coverage";

test("unexecuted handwritten workers and historical modules remain counted at zero", async () => {
  const coverage = coverageModule.createCoverageMap({});
  const files = absoluteRuntimeModules();
  await addUnexecutedCoverage(coverage, files);
  assert.equal(coverage.files().length, files.length);
  for (const file of files) {
    assert.equal(coverage.fileCoverageFor(file).toSummary().lines.covered, 0, file);
    assert.ok(coverage.fileCoverageFor(file).toSummary().lines.total > 0, file);
  }
  const before = coverage.toJSON();
  await addUnexecutedCoverage(coverage, files);
  assert.deepEqual(coverage.toJSON(), before);
});

test("browser coverage scope cannot silently omit a new application module", () => {
  const all = relativeRuntimeModules({ includeGenerated: true });
  const handWritten = relativeRuntimeModules();
  assert.ok(all.includes("app.js"));
  assert.ok(all.includes("engine.js"));
  assert.ok(all.includes("sw.js"));
  assert.ok(handWritten.includes("sw.js"));
  assert.ok(all.includes("js/orrery.js"));
  assert.ok(all.includes("js/sky.js"));
  assert.ok(all.includes("js/starcatalog.js"));
  assert.deepEqual(
    all.filter((file) => !handWritten.includes(file)).sort(),
    [...GENERATED_MODULES].sort(),
  );
  for (const generated of GENERATED_MODULES) {
    assert.ok(all.includes(generated), `${generated} must still be required to load in Chromium`);
    assert.ok(!handWritten.includes(generated), `${generated} must not inflate the logic percentage`);
  }
});

test("a single Node capture seeds the full runtime report without counting generated modules", t => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "sol coverage "));
  t.after(() => fs.rmSync(dir, {recursive: true, force: true}));
  const raw = fs.mkdtempSync(path.join(dir, "raw-"));
  const env = {...process.env};
  delete env.NODE_TEST_CONTEXT;
  delete env.NODE_V8_COVERAGE;
  const collect = () => spawnSync(process.execPath, [
    fileURLToPath(new URL("../../tools/collect_node_coverage.mjs", import.meta.url)),
    `--from-node-gate=${dir}`, `--output-dir=${dir}`,
  ], {env, encoding: "utf8"});
  assert.match(collect().stderr, /empty Node gate raw coverage/);
  const child = spawnSync(process.execPath, ["--input-type=module", "-e",
    'import "./apps/web/js/constellations.js"; import {clamp} from "./apps/web/js/format.js"; clamp(0,1,2);'],
    {env: {...env, NODE_V8_COVERAGE: raw}, encoding: "utf8"});
  assert.equal(child.status, 0, child.stderr);
  const result = collect();
  assert.equal(result.status, 0, result.stderr);
  const report = JSON.parse(fs.readFileSync(path.join(dir, "coverage-final.json"), "utf8"));
  assert.deepEqual(Object.keys(report).sort(), absoluteRuntimeModules().sort());
  const executed = Object.keys(report).filter(file => Object.values(report[file].s).some(n => n > 0));
  assert.deepEqual(executed, [path.resolve("apps/web/js/format.js")]);
  fs.mkdtempSync(path.join(dir, "raw-"));
  assert.match(collect().stderr, /expected exactly one Node gate raw coverage directory/);
});
