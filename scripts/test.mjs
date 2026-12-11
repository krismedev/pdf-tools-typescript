import esbuild from "esbuild";
import { spawnSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const ROOT = process.cwd();
const tmpFile = path.join(os.tmpdir(), `pdf-tools-tests-${Date.now()}.mjs`);

await esbuild.build({
  entryPoints: [path.join(ROOT, "tests/core.test.ts")],
  outfile: tmpFile,
  bundle: true,
  platform: "node",
  format: "esm",
  target: ["node18"],
  external: ["node:*"],
});

const result = spawnSync(process.execPath, ["--test", tmpFile], {
  stdio: "inherit",
});

fs.rmSync(tmpFile, { force: true });
process.exit(result.status ?? 1);
