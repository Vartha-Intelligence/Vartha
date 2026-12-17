import { basename } from "node:path";
import { fileURLToPath } from "node:url";
import { defineConfig } from "vitest/config";

const at = (p: string) => fileURLToPath(new URL(p, import.meta.url));

export default defineConfig({
  root: at(".."),
  plugins: [
    {
      // Next imports images as { src, width, height }. Give tests the same shape.
      name: "next-static-image",
      enforce: "pre",
      load(id) {
        if (/\.(webp|jpg|png|svg)$/.test(id))
          return `export default { src: "/_next/static/media/${basename(id)}", width: 1, height: 1 };`;
      },
    },
  ],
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
