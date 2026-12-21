import { expect, it } from "bun:test"
import { join } from "node:path"

// Bun's module mocks are process-wide. The runner files are not auto-collected.
for (const name of ["owned-instance", "export-controller"]) {
  it(`${name} passes with isolated Solid mocks`, () => {
    const result = Bun.spawnSync({
      cmd: [process.execPath, "test", join(import.meta.dir, `${name}-runner.ts`)],
      cwd: join(import.meta.dir, ".."),
      stdout: "pipe",
      stderr: "pipe",
      timeout: 10_000,
    })
    expect(result.exitCode, result.stdout.toString() + result.stderr.toString()).toBe(0)
  })
}
