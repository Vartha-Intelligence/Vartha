import type { NextConfig } from "next";
import { securityHeaders } from "./platform";

const nextConfig: NextConfig = {
  // Next 16 otherwise writes AGENTS.md/CLAUDE.md into the project root on every `next dev`.
  agentRules: false,
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
};

export default nextConfig;
