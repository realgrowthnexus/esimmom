-- eSIM Mom initial schema. The app talks to these tables only from the server with the service-role key,
-- so RLS is enabled with no policies (anon/authenticated clients get no access).

create extension if not exists "pgcrypto";

create table if not exists customers (
  id uuid primary key default gen_random_uuid(),
  email text not null unique,
  name text,
  password_hash text not null,
  created_at timestamptz not null default now()
);

create table if not exists orders (
  id uuid primary key default gen_random_uuid(),
  access_token text not null,
  customer_id uuid references customers(id) on delete set null,
  email text not null,
  plan_id text not null,
  plan_name text not null,
  destination text not null,
  data_mb integer not null,
  validity_days integer not null,
  provider text not null,
  amount_pence integer not null,
  currency text not null default 'GBP',
  wholesale_usd_cents integer not null,
  status text not null check (status in ('pending_payment','paid','fulfilled','fulfilment_failed','cancelled')),
  payment_method text not null check (payment_method in ('stripe','mock')),
  stripe_session_id text unique,
  provider_order_ref text,
  iccid text,
  lpa text,
  smdp_address text,
  activation_code text,
  error text,
  email_sent_at timestamptz,
  created_at timestamptz not null default now(),
  paid_at timestamptz,
  fulfilled_at timestamptz
);

create index if not exists orders_customer_idx on orders (customer_id);
create index if not exists orders_email_idx on orders (email);
create index if not exists orders_created_idx on orders (created_at desc);

alter table customers enable row level security;
alter table orders enable row level security;
