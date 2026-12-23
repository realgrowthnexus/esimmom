-- Private key/value config read only by the `store` Edge Function (service role).
-- Holds the SHA-256 of the shared secret the Next.js server sends as `x-store-secret`.
create table if not exists app_config (
  key text primary key,
  value text not null,
  updated_at timestamptz not null default now()
);
alter table app_config enable row level security;
