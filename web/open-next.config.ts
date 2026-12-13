import { defineCloudflareConfig } from "@opennextjs/cloudflare";

// No incremental cache: every page and API response here is per-request,
// so an R2 cache bucket would add cost and setup for no benefit.
export default defineCloudflareConfig({});
