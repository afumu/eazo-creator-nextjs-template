import { expect, test } from "bun:test";
import { spawnSync } from "node:child_process";
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const check = fileURLToPath(new URL("./check-astryx.mjs", import.meta.url));

test("check business JSX separately from the theme, platform controls and unrelated files", () => {
  const cwd = mkdtempSync(join(tmpdir(), "astryx-test-"));
  const button = 'import {Button as Action} from "@astryxdesign/core/Button";';
  const control = button + 'export default () => <Action label="Read" />;';
  function run(source: string) {
    writeFileSync(join(cwd, "src/app/page.tsx"), source);
    return spawnSync("node", [check], { cwd, encoding: "utf8" });
  }
  try {
    mkdirSync(join(cwd, "src/app"), { recursive: true });
    mkdirSync(join(cwd, "src/components"));
    writeFileSync(join(cwd, "src/app/error.tsx"), control);
    writeFileSync(join(cwd, "src/components/app-agent-button.tsx"), control);
    writeFileSync(join(cwd, "src/components/Book.tsx"), control);
    const bare = run(button + `
      import {Theme} from "@astryxdesign/core/theme";
      import Agent from "@/components/app-agent-button";
      export default () => <Theme><button>Read</button><Agent /></Theme>;
    `);
    expect(bare.status).toBe(1);
    expect(bare.stderr).toContain("No Astryx control");
    expect(run('import Book from "@/components/Book"; export default () => <Book />;').status).toBe(0);
    expect(run("export default () => <canvas />;").status).toBe(0);
  } finally {
    rmSync(cwd, { recursive: true, force: true });
  }
});
