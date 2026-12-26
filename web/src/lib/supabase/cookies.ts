// Session cookies: HTTPS-only in production and never sent on cross-site
// requests that change data. They are not httpOnly because the Supabase
// browser client must read them to refresh the session.
export const sessionCookieOptions = {
  path: "/",
  sameSite: "lax" as const,
  secure: process.env.NODE_ENV === "production",
};
