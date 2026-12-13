import type { NextConfig } from "next";
import { initOpenNextCloudflareForDev } from "@opennextjs/cloudflare";

// Cache Components is off: it requires the Node.js runtime, and this app runs
// on Cloudflare Workers. Every route here is request-specific anyway.
const nextConfig: NextConfig = {
  cacheComponents: false,
};

export default nextConfig;

initOpenNextCloudflareForDev();
