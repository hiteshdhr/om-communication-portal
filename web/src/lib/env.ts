// Server-side configuration. On Cloudflare these come from Worker vars/secrets
// (OpenNext exposes them on process.env); locally from web/.env.local.
function required(name: string): string {
  const value = process.env[name];
  if (!value) throw new Error(`Missing environment variable ${name}`);
  return value;
}

export const env = {
  supabaseUrl: () => required("NEXT_PUBLIC_SUPABASE_URL"),
  supabaseAnonKey: () => required("NEXT_PUBLIC_SUPABASE_ANON_KEY"),
  serviceRoleKey: () => required("SUPABASE_SERVICE_ROLE_KEY"),
  // Comma-separated origins of the public website allowed to call the API.
  allowedOrigins: () =>
    (process.env.PUBLIC_SITE_ORIGINS ?? "")
      .split(",")
      .map((o) => o.trim().replace(/\/+$/, ""))
      .filter(Boolean),
};
