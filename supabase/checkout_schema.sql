-- Uitvoeren in Supabase: SQL Editor > New query

create table if not exists bestellingen (
  id              uuid        primary key default gen_random_uuid(),
  email           text        not null,
  status          text        not null default 'pending',
  totaal          numeric(10,2) not null,
  producten       jsonb       not null,
  mollie_payment_id text      unique,
  created_at      timestamptz not null default now(),
  updated_at      timestamptz not null default now()
);

alter table bestellingen enable row level security;
-- Geen publieke policies: alleen service_role key heeft toegang

create table if not exists download_tokens (
  id              uuid        primary key default gen_random_uuid(),
  token           uuid        unique not null default gen_random_uuid(),
  bestelling_id   uuid        not null references bestellingen(id) on delete cascade,
  product_id      text        not null,
  product_naam    text        not null,
  bestand_pad     text        not null,
  keer_gebruikt   integer     not null default 0,
  max_gebruik     integer     not null default 5,
  verloopt_op     timestamptz not null,
  created_at      timestamptz not null default now()
);

alter table download_tokens enable row level security;
-- Geen publieke policies: alleen service_role key heeft toegang

-- Index voor snelle webhook lookups
create index if not exists idx_bestellingen_mollie on bestellingen(mollie_payment_id);
create index if not exists idx_tokens_bestelling  on download_tokens(bestelling_id);
