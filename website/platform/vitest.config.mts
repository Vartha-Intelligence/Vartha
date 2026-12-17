import { fileURLToPath } from "node:url";
import { defineConfig } from "vitest/config";

const at = (p: string) => fileURLToPath(new URL(p, import.meta.url));

export default defineConfig({
  root: at(".."),
  resolve: {
    alias: {
      "@ui": at("../ui/index.ts"),
      "@core": at("../core/index.ts"),
      "@content": at("../content/index.ts"),
      "@platform": at("./index.ts"),
      "next/font/local": at("./tests/unit/next-font-stub.ts"),
    },
  },
  test: {
    environment: "jsdom",
    include: ["platform/tests/unit/**/*.test.{ts,tsx}"],
    setupFiles: ["platform/tests/unit/setup.ts"],
  },
});
