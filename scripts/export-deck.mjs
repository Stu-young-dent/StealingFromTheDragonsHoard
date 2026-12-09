import { spawn } from "node:child_process";
import chromium from "@sparticuz/chromium";

const format = process.argv[2] ?? "pdf";
const extension = format === "pptx" ? "pptx" : format;
const executablePath = await chromium.executablePath();
const command = process.platform === "win32" ? "slidev.cmd" : "slidev";

const child = spawn(
  command,
  [
    "export",
    "--format",
    format,
    "--executable-path",
    executablePath,
    "--with-clicks=false",
    "--output",
    "online-unbounded-knapsack." + extension,
  ],
  {
    cwd: new URL("..", import.meta.url),
    env: process.env,
    stdio: "inherit",
  },
);

child.on("error", (error) => {
  console.error(error);
  process.exitCode = 1;
});

child.on("exit", (code) => {
  process.exitCode = code ?? 1;
});
