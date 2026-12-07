// @vitest-environment node
import { readFileSync } from "node:fs";
import { expect, it } from "vitest";

const css = readFileSync(new URL("../src/styles.css", import.meta.url), "utf8");

/** The declarations inside the first `{ ... }` after `selector`, normalised. */
function block(selector: string): string[] {
  const start = css.indexOf(selector);
  expect(start, `${selector} is in styles.css`).toBeGreaterThan(-1);
  const open = css.indexOf("{", start);
  const close = css.indexOf("}", open);
  return css
    .slice(open + 1, close)
    .split(";")
    .map((d) => d.replace(/\s+/g, " ").trim())
    .filter(Boolean);
}

it("uses the same dark tokens for the visitor's dark scheme and for theme=\"dark\"", () => {
  const scheme = block(':where(.surfbort:not([data-theme="light"])) {');
  const forced = block(':where(.surfbort[data-theme="dark"]) {');
  expect(scheme.length).toBeGreaterThan(5);
  expect(forced).toEqual(scheme);
});
