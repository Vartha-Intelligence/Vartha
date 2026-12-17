import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

// Section boundaries. Each section is imported only through its entry (@ui, @core,
// @content, @platform), never by a deep or relative path into another section.
// Direction is one way: app -> ui -> core -> content. platform may use all of them.
const DEEP = {
  regex: "^@(ui|core|content|platform)/",
  message: "Import other sections only through their entry: @ui, @core, @content or @platform.",
};
const crossRelative = (self) => ({
  regex: `^(\\.\\./)+(?!${self}/)(app|ui|core|content|platform)(/|$)`,
  message: "Do not reach into another section by relative path. Use its @entry.",
});
const banned = (names, why) => names.map((name) => ({ name, message: why }));

const boundaries = (self, forbidden) => ({
  files: [`${self}/**/*.{ts,tsx,mts,mjs}`],
  rules: {
    "no-restricted-imports": [
      "error",
      {
        paths: banned(forbidden, `${self} must not import this section (allowed: app -> ui -> core -> content).`),
        patterns: [DEEP, crossRelative(self)],
      },
    ],
  },
});

export default defineConfig([
  ...nextVitals,
  ...nextTs,
  globalIgnores([".next/**", "out/**", "build/**", "next-env.d.ts", "playwright-report/**", "test-results/**", ".lighthouseci/**"]),
  boundaries("app", ["@platform"]),
  boundaries("ui", ["@ui", "@platform"]),
  boundaries("core", ["@core", "@ui", "@platform"]),
  boundaries("content", ["@content", "@core", "@ui", "@platform"]),
  boundaries("platform", ["@platform"]),
]);
