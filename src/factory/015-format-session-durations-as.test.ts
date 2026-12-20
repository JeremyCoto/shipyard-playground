import { readFileSync } from "node:fs"
import { expect, it } from "vitest"

// Written by the simulated model client for the gate-fail scenario of issue #15.
it("the build note for #15 lists its checks", () => {
  const note = readFileSync("docs/factory/015-format-session-durations-as.md", "utf8")
  expect(note).toContain("## Checks")
})
