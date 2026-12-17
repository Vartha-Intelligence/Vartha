import type { NextConfig } from "next";
import { securityHeaders } from "./security-headers";

const nextConfig: NextConfig = {
  // Next 16 otherwise writes AGENTS.md/CLAUDE.md into the project root on every `next dev`.
  agentRules: false,
  // Put the (small, Tailwind) CSS in the HTML so it does not block first paint.
  // Most visitors are first-time visitors, so a cached stylesheet would not help them.
  experimental: { inlineCss: true },
  // The TypeScript config lives with the other tooling.
  typescript: { tsconfigPath: "platform/tsconfig.json" },
  // Videos imported from content/media resolve to hashed URLs, like images do.
  turbopack: { rules: { "*.mp4": { type: "asset" }, "*.webm": { type: "asset" } } },
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
};

export default nextConfig;
