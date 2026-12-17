import type { NextConfig } from "next";
import { securityHeaders } from "./platform";

const nextConfig: NextConfig = {
  // Next 16 otherwise writes AGENTS.md/CLAUDE.md into the project root on every `next dev`.
  agentRules: false,
  // Put the (small, Tailwind) CSS in the HTML so it does not block first paint.
  // Most visitors are first-time visitors, so a cached stylesheet would not help them.
  experimental: { inlineCss: true },
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
};

export default nextConfig;
