// @vitest-environment node
import { ESLint } from "eslint";
import { describe, expect, it } from "vitest";

// Proves the section boundary rule in platform/eslint.config.mjs is active.
const eslint = new ESLint({ overrideConfigFile: "platform/eslint.config.mjs" });
const errors = async (filePath: string, code: string) => {
  const [result] = await eslint.lintText(code, { filePath });
  return result.messages.filter((m) => m.ruleId === "no-restricted-imports").length;
};

describe("section boundaries", () => {
  it("allows entry imports in the right direction", async () => {
    expect(await errors("ui/x.ts", 'import { useInView } from "@core";\nimport { NAV } from "@content";\nexport const x = [useInView, NAV];\n')).toBe(0);
    expect(await errors("core/x.ts", 'import { NAV } from "@content";\nexport const x = NAV;\n')).toBe(0);
  });

  it("rejects deep imports into a section", async () => {
    expect(await errors("ui/x.ts", 'import { useInView } from "@core/use-in-view";\nexport const x = useInView;\n')).toBe(1);
  });

  it("rejects relative imports into another section", async () => {
    expect(await errors("ui/sections/x.ts", 'import { NAV } from "../../content/copy";\nexport const x = NAV;\n')).toBe(1);
  });

  it("rejects imports against the direction", async () => {
    expect(await errors("core/x.ts", 'import { Nav } from "@ui";\nexport const x = Nav;\n')).toBe(1);
    expect(await errors("content/x.ts", 'import { useCoarse } from "@core";\nexport const x = useCoarse;\n')).toBe(1);
    expect(await errors("ui/x.ts", 'import { securityHeaders } from "@platform";\nexport const x = securityHeaders;\n')).toBe(1);
  });
});
