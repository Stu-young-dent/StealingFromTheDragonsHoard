import { spawn } from "node:child_process";
import chromium from "@sparticuz/chromium";

const format = process.argv[2] ?? "pdf";
const extension = format === "pptx" ? "pptx" : format;
// Slidev defaults to one slide per click step for PPTX and one page per slide
// for PDF. Make that explicit so PowerPoint keeps the reveal sequence.
const withClicks = format === "pptx" ? "true" : "false";
const executablePath = await chromium.executablePath();
const command = process.platform === "win32" ? "slidev.cmd" : "slidev";

const args = [
  "export",
  "--format",
  format,
  "--executable-path",
  executablePath,
  "--with-clicks=" + withClicks,
  // Give complex slides (KaTeX, fonts, images) time to finish rendering before
  // each screenshot, otherwise the first/incomplete pages can be captured early.
  "--timeout",
  "60000",
  "--wait",
  "10000",
  "--output",
  "online-unbounded-knapsack." + extension,
];

// PDF can embed a clickable outline; PPTX has no equivalent option.
if (format === "pdf") {
  args.push("--with-toc");
}

const child = spawn(command, args, {
  cwd: new URL("..", import.meta.url),
  env: process.env,
  stdio: "inherit",
});

child.on("error", (error) => {
  console.error(error);
  process.exitCode = 1;
});

child.on("exit", (code) => {
  process.exitCode = code ?? 1;
});
