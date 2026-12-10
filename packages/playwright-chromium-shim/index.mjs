import { chromium as playwrightChromium } from "playwright-core";

// Allow callers (e.g. CI) to add Chromium flags without touching Slidev's
// export command. @sparticuz/chromium needs --no-sandbox outside Lambda.
const extraArgs = (process.env.PLAYWRIGHT_CHROMIUM_EXTRA_ARGS ?? "")
  .split(/\s+/)
  .filter(Boolean);

export const chromium = new Proxy(playwrightChromium, {
  get(target, property) {
    if (property === "launch") {
      return (options = {}) =>
        target.launch({
          ...options,
          args: [...extraArgs, ...(options.args ?? [])],
        });
    }

    const value = Reflect.get(target, property, target);
    return typeof value === "function" ? value.bind(target) : value;
  },
});
