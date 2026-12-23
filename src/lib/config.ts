import "server-only";

// Central place for environment variables. Every feature has a safe local fallback so the
// site runs end to end with no keys at all (mock provider, mock payment, local JSON DB, email outbox).

const env = (name: string) => {
  const v = process.env[name];
  return v && v.trim() !== "" ? v.trim() : undefined;
};

export const config = {
  siteUrl: env("NEXT_PUBLIC_SITE_URL") ?? "http://localhost:3000",
  sessionSecret: env("SESSION_SECRET") ?? "dev-only-insecure-session-secret-change-me",
  adminEmails: (env("ADMIN_EMAILS") ?? "admin@example.com")
    .split(",")
    .map((e) => e.trim().toLowerCase())
    .filter(Boolean),

  provider: (env("ESIM_PROVIDER") ?? "mock") as "mock" | "esimaccess" | "esimhub",
  esimAccess: {
    accessCode: env("ESIMACCESS_ACCESS_CODE"),
    secretKey: env("ESIMACCESS_SECRET_KEY"),
    baseUrl: env("ESIMACCESS_BASE_URL") ?? "https://api.esimaccess.com",
  },
  esimHub: {
    apiKey: env("ESIMHUB_API_KEY"),
    baseUrl: env("ESIMHUB_BASE_URL"),
    webhookSecret: env("ESIMHUB_WEBHOOK_SECRET"),
  },

  pricing: {
    usdToGbp: Number(env("PRICING_USD_TO_GBP") ?? "0.79"),
    markupPercent: Number(env("PRICING_MARKUP_PERCENT") ?? "60"),
    minimumGbp: Number(env("PRICING_MINIMUM_GBP") ?? "2.99"),
  },

  stripe: {
    secretKey: env("STRIPE_SECRET_KEY"),
    webhookSecret: env("STRIPE_WEBHOOK_SECRET"),
  },

  supabase: {
    url: env("SUPABASE_URL"),
    serviceRoleKey: env("SUPABASE_SERVICE_ROLE_KEY"),
    /** Shared secret for the `store` Edge Function; used when no service-role key is set. */
    storeSecret: env("SUPABASE_STORE_SECRET"),
  },

  email: {
    resendKey: env("RESEND_API_KEY"),
    from: env("EMAIL_FROM") ?? "eSIM Mom <orders@esimmom.com>",
  },
};

export const isStripeEnabled = () => !!config.stripe.secretKey;
export const isSupabaseEnabled = () =>
  !!(config.supabase.url && (config.supabase.serviceRoleKey || config.supabase.storeSecret));
export const isResendEnabled = () => !!config.email.resendKey;
