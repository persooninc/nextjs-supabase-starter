import { createBrowserClient } from "@supabase/ssr";

/** Supabase client for Client Components. Reads the public URL and publishable key from env. */
export function createClient() {
  return createBrowserClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!,
  );
}
