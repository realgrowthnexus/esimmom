import "server-only";
import { isSupabaseEnabled } from "@/lib/config";
import { localStore } from "./local";
import { supabaseStore } from "./supabase";

export const store = () => (isSupabaseEnabled() ? supabaseStore : localStore);
export type * from "./types";
