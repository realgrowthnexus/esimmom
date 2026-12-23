import "server-only";
import { config, isSupabaseEnabled } from "@/lib/config";
import { edgeStore } from "./edge";
import { localStore } from "./local";
import { supabaseStore } from "./supabase";

// Supabase with the service-role key (direct), else via the `store` Edge Function, else local JSON.
export const store = () =>
  !isSupabaseEnabled() ? localStore : config.supabase.serviceRoleKey ? supabaseStore : edgeStore;
export type * from "./types";
