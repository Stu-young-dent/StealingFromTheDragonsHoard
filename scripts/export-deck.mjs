import { spawn } from "node:child_process";
import chromium from "@sparticuz/chromium";

const format = process.argv[2] ?? "pdf";
const extension = format === "pptx" ? "pptx" : format;
// Slidev defaults to one slide per click step for PPTX and one page per slide
// for PDF. Make that explicit so PowerPoint keeps the reveal sequence.
const withClicks = format === "pptx" ? "true" : "false";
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
    "--with-clicks=" + withClicks,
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
