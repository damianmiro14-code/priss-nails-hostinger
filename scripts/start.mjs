/**
 * Cross-platform production start.
 *
 * Hostinger typically injects PORT; we respect it and bind to 0.0.0.0 by default.
 */
import { spawn } from "node:child_process";
import { createRequire } from "node:module";
import process from "node:process";

const require = createRequire(import.meta.url);
const nextBin = require.resolve("next/dist/bin/next");

const port = Number.parseInt(process.env.PORT ?? "3000", 10);
const host = process.env.HOST ?? "0.0.0.0";

const child = spawn(process.execPath, [nextBin, "start", "-H", host, "-p", String(port)], {
  stdio: "inherit",
  env: process.env
});

child.on("exit", (code) => process.exit(code ?? 1));
