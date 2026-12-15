-- =====================================================================
--  Ritmo Web — esquema inicial
--  Ejecutar completo en Supabase > SQL Editor (o con `supabase db push`).
-- =====================================================================

create extension if not exists pgcrypto;

-- ---------------------------------------------------------------------
--  Roles y perfiles
-- ---------------------------------------------------------------------
do $$ begin
  create type public.app_role as enum ('admin', 'editor');
exception when duplicate_object then null; end $$;

create table if not exists public.profiles (
  id          uuid primary key references auth.users (id) on delete cascade,
  email       text,
  full_name   text,
  role        public.app_role,           -- null = sin acceso al panel
  created_at  timestamptz not null default now()
);

-- Funciones de apoyo para las políticas (security definer evita recursión en RLS)
create or replace function public.current_app_role()
returns public.app_role
language sql stable security definer set search_path = public
as $$ select role from public.profiles where id = auth.uid() $$;

create or replace function public.is_staff()
returns boolean
language sql stable security definer set search_path = public
as $$ select coalesce(public.current_app_role() is not null, false) $$;

create or replace function public.is_admin()
returns boolean
language sql stable security definer set search_path = public
as $$ select coalesce(public.current_app_role() = 'admin', false) $$;

-- Al crear un usuario: el primero en existir es Administrador; los demás quedan
-- sin acceso hasta que un Administrador les asigne un rol desde el panel.
create or replace function public.handle_new_user()
returns trigger
language plpgsql security definer set search_path = public
as $$
begin
  insert into public.profiles (id, email, role)
  values (
    new.id,
    new.email,
    case when exists (select 1 from public.profiles where role = 'admin')
         then null else 'admin'::public.app_role end
  )
  on conflict (id) do nothing;
  return new;
end $$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- updated_at automático
create or replace function public.touch_updated_at()
returns trigger language plpgsql as $$
begin new.updated_at = now(); return new; end $$;

-- ---------------------------------------------------------------------
--  Configuración general (una sola fila)
-- ---------------------------------------------------------------------
create table if not exists public.site_settings (
  id                int primary key default 1 check (id = 1),
  whatsapp          text not null default '527531241652',
  whatsapp_message  text,
  facebook_url      text,
  instagram_url     text,
  messenger_url     text,
  tiktok_url        text,
  email             text,
  location          text not null default 'Lázaro Cárdenas, Michoacán',
  legal_name        text,
  privacy_email     text,
  ga4_id            text,
  meta_pixel_id     text,
  updated_at        timestamptz not null default now()
);

-- Textos por sección (clave -> JSON con los campos)
create table if not exists public.site_content (
  key         text primary key,
  data        jsonb not null default '{}'::jsonb,
  updated_at  timestamptz not null default now()
);

create table if not exists public.faqs (
  id          uuid primary key default gen_random_uuid(),
  question    text not null,
  answer      text not null,
  sort_order  int not null default 0,
  is_visible  boolean not null default true,
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now()
);

create table if not exists public.promo_banner (
  id          int primary key default 1 check (id = 1),
  is_active   boolean not null default false,
  eyebrow     text,
  message     text not null default '',
  cta_label   text,
  cta_url     text,
  starts_at   timestamptz,
  ends_at     timestamptz,
  updated_at  timestamptz not null default now()
);

-- ---------------------------------------------------------------------
--  Catálogo comercial
-- ---------------------------------------------------------------------
create table if not exists public.services (
  id                 uuid primary key default gen_random_uuid(),
  slug               text not null unique,
  name               text not null,
  icon               text not null default 'web',
  short_description  text,
  solves             text,
  ideal_for          text,
  description        text,
  price_from         numeric(10, 2),
  seo_title          text,
  seo_description    text,
  sort_order         int not null default 0,
  is_visible         boolean not null default true,
  created_at         timestamptz not null default now(),
  updated_at         timestamptz not null default now()
);

create table if not exists public.packages (
  id              uuid primary key default gen_random_uuid(),
  slug            text not null unique,
  name            text not null,
  tagline         text,
  kind            text not null default 'package' check (kind in ('package', 'maintenance')),
  regular_price   numeric(10, 2),
  promo_price     numeric(10, 2),
  promo_ends_at   date,
  price_suffix    text,
  features        text[] not null default '{}',
  delivery_time   text,
  is_featured     boolean not null default false,
  badge           text,
  sort_order      int not null default 0,
  is_visible      boolean not null default true,
  created_at      timestamptz not null default now(),
  updated_at      timestamptz not null default now()
);

create table if not exists public.addons (
  id           uuid primary key default gen_random_uuid(),
  name         text not null,
  description  text,
  price        numeric(10, 2),
  price_note   text,
  sort_order   int not null default 0,
  is_visible   boolean not null default true,
  created_at   timestamptz not null default now(),
  updated_at   timestamptz not null default now()
);

-- ---------------------------------------------------------------------
--  Prueba social
-- ---------------------------------------------------------------------
create table if not exists public.testimonials (
  id             uuid primary key default gen_random_uuid(),
  author_name    text not null,
  business_name  text,
  photo_path     text,
  quote          text not null,
  sort_order     int not null default 0,
  is_visible     boolean not null default true,
  created_at     timestamptz not null default now(),
  updated_at     timestamptz not null default now()
);

create table if not exists public.portfolio_items (
  id              uuid primary key default gen_random_uuid(),
  slug            text not null unique,
  title           text not null,
  industry        text,
  city            text,
  service_id      uuid references public.services (id) on delete set null,
  client_url      text,
  summary         text,
  challenge       text,
  solution        text,
  is_example      boolean not null default false,
  is_featured     boolean not null default false,
  mockup          text check (mockup in ('cafe', 'boutique', 'barber', 'pro')),
  testimonial_id  uuid references public.testimonials (id) on delete set null,
  sort_order      int not null default 0,
  is_visible      boolean not null default true,
  created_at      timestamptz not null default now(),
  updated_at      timestamptz not null default now()
);

create table if not exists public.portfolio_images (
  id          uuid primary key default gen_random_uuid(),
  item_id     uuid not null references public.portfolio_items (id) on delete cascade,
  path        text not null,
  kind        text not null default 'otra'
              check (kind in ('antes', 'despues', 'movil', 'escritorio', 'otra')),
  alt         text not null default '',
  sort_order  int not null default 0,
  created_at  timestamptz not null default now()
);
create index if not exists portfolio_images_item_idx on public.portfolio_images (item_id, sort_order);

-- ---------------------------------------------------------------------
--  Prospectos (cotizador y formulario de contacto)
-- ---------------------------------------------------------------------
create table if not exists public.leads (
  id             uuid primary key default gen_random_uuid(),
  created_at     timestamptz not null default now(),
  updated_at     timestamptz not null default now(),
  source         text not null default 'cotizador' check (source in ('cotizador', 'contacto')),
  name           text not null,
  business_name  text,
  industry       text,
  city           text,
  phone          text,
  needs          text[] not null default '{}',
  has_photos     text,
  has_prices     text,
  message        text,
  consent        boolean not null default false,
  status         text not null default 'nuevo'
                 check (status in ('nuevo', 'contactado', 'cotizado', 'cliente', 'descartado')),
  notes          text,
  ip_hash        text,
  user_agent     text
);
create index if not exists leads_created_idx on public.leads (created_at desc);
create index if not exists leads_ip_idx on public.leads (ip_hash, created_at desc);

-- ---------------------------------------------------------------------
--  Versiones publicadas del sitio (lo único que lee el público)
-- ---------------------------------------------------------------------
create table if not exists public.site_snapshots (
  id            bigint generated always as identity primary key,
  data          jsonb not null,
  created_at    timestamptz not null default now(),
  published_by  uuid references auth.users (id) on delete set null
);

-- Triggers updated_at
do $$
declare t text;
begin
  foreach t in array array['site_settings','site_content','faqs','promo_banner','services',
                           'packages','addons','testimonials','portfolio_items','leads']
  loop
    execute format('drop trigger if exists touch_%1$s on public.%1$s', t);
    execute format('create trigger touch_%1$s before update on public.%1$s
                    for each row execute function public.touch_updated_at()', t);
  end loop;
end $$;

-- ---------------------------------------------------------------------
--  Construcción y publicación del sitio
-- ---------------------------------------------------------------------
-- Arma un JSON con todo el contenido visible. Solo personal del panel o el servidor.
create or replace function public.build_site_data()
returns jsonb
language plpgsql stable security definer set search_path = public
as $$
declare result jsonb;
begin
  -- Permitido: personal del panel, el servidor (service_role) o una conexión
  -- directa a la base (SQL Editor / migraciones), que no pasa por la API.
  if not (public.is_staff()
          or coalesce(auth.jwt() ->> 'role', '') = 'service_role'
          or session_user <> 'authenticator') then
    raise exception 'No autorizado' using errcode = '42501';
  end if;

  select jsonb_build_object(
    'settings', (select to_jsonb(s) - 'id' - 'updated_at' from public.site_settings s where s.id = 1),
    'content',  coalesce((select jsonb_object_agg(c.key, c.data) from public.site_content c), '{}'::jsonb),
    'faqs', coalesce((
        select jsonb_agg(jsonb_build_object('id', f.id, 'question', f.question, 'answer', f.answer)
                         order by f.sort_order, f.created_at)
        from public.faqs f where f.is_visible), '[]'::jsonb),
    'banner', (select to_jsonb(b) - 'id' - 'updated_at' from public.promo_banner b where b.id = 1),
    'services', coalesce((
        select jsonb_agg(to_jsonb(s) - 'is_visible' - 'created_at' - 'updated_at'
                         order by s.sort_order, s.name)
        from public.services s where s.is_visible), '[]'::jsonb),
    'packages', coalesce((
        select jsonb_agg(to_jsonb(p) - 'is_visible' - 'created_at' - 'updated_at'
                         order by p.sort_order, p.name)
        from public.packages p where p.is_visible), '[]'::jsonb),
    'addons', coalesce((
        select jsonb_agg(to_jsonb(a) - 'is_visible' - 'created_at' - 'updated_at'
                         order by a.sort_order, a.name)
        from public.addons a where a.is_visible), '[]'::jsonb),
    'testimonials', coalesce((
        select jsonb_agg(to_jsonb(t) - 'is_visible' - 'created_at' - 'updated_at'
                         order by t.sort_order, t.created_at)
        from public.testimonials t where t.is_visible), '[]'::jsonb),
    'portfolio', coalesce((
        select jsonb_agg(
                 (to_jsonb(p) - 'is_visible' - 'created_at' - 'updated_at') || jsonb_build_object(
                   'service_name', (select s.name from public.services s where s.id = p.service_id),
                   'service_slug', (select s.slug from public.services s where s.id = p.service_id and s.is_visible),
                   'images', coalesce((
                       select jsonb_agg(jsonb_build_object('path', i.path, 'kind', i.kind, 'alt', i.alt)
                                        order by i.sort_order, i.created_at)
                       from public.portfolio_images i where i.item_id = p.id), '[]'::jsonb),
                   'testimonial', (
                       select to_jsonb(t) - 'is_visible' - 'created_at' - 'updated_at'
                       from public.testimonials t where t.id = p.testimonial_id and t.is_visible)
                 )
                 order by p.sort_order, p.created_at)
        from public.portfolio_items p where p.is_visible), '[]'::jsonb),
    'published_at', now()
  ) into result;

  return result;
end $$;

-- Publica una nueva versión del sitio. Conserva las últimas 30.
create or replace function public.publish_site()
returns bigint
language plpgsql volatile security definer set search_path = public
as $$
declare new_id bigint;
begin
  if not public.is_staff() then
    raise exception 'No autorizado' using errcode = '42501';
  end if;
  insert into public.site_snapshots (data, published_by)
  values (public.build_site_data(), auth.uid())
  returning id into new_id;

  delete from public.site_snapshots
  where id not in (select id from public.site_snapshots order by id desc limit 30);
  return new_id;
end $$;

revoke all on function public.build_site_data() from public, anon;
revoke all on function public.publish_site() from public, anon;
grant execute on function public.build_site_data() to authenticated, service_role;
grant execute on function public.publish_site() to authenticated;

-- =====================================================================
--  Seguridad por fila (RLS)
-- =====================================================================
alter table public.profiles          enable row level security;
alter table public.site_settings     enable row level security;
alter table public.site_content      enable row level security;
alter table public.faqs              enable row level security;
alter table public.promo_banner      enable row level security;
alter table public.services          enable row level security;
alter table public.packages          enable row level security;
alter table public.addons            enable row level security;
alter table public.testimonials      enable row level security;
alter table public.portfolio_items   enable row level security;
alter table public.portfolio_images  enable row level security;
alter table public.leads             enable row level security;
alter table public.site_snapshots    enable row level security;

-- Permisos de acceso a las tablas. Se dan aquí de forma explícita para no
-- depender de la opción "Grant API access to new tables automatically" del
-- proyecto. Lo que cada quien puede ver o cambiar lo deciden las políticas RLS.
revoke all on all tables in schema public from anon, authenticated;

-- Público: solo la versión publicada del sitio.
grant select on public.site_snapshots to anon, authenticated;

-- Personas del panel (filtradas por rol con RLS).
grant select, insert, update, delete on
  public.site_settings, public.site_content, public.faqs, public.promo_banner,
  public.services, public.packages, public.addons, public.testimonials,
  public.portfolio_items, public.portfolio_images
  to authenticated;
grant select, update, delete on public.profiles, public.leads to authenticated;

-- Servidor (llave service_role): acceso completo.
grant all on all tables in schema public to service_role;
grant usage, select on all sequences in schema public to service_role;

grant execute on function public.current_app_role(), public.is_staff(), public.is_admin()
  to authenticated, service_role;

-- Perfiles: cada quien ve el suyo; el Administrador ve y cambia todos.
drop policy if exists profiles_select on public.profiles;
create policy profiles_select on public.profiles for select to authenticated
  using (id = auth.uid() or public.is_admin());
drop policy if exists profiles_admin_update on public.profiles;
create policy profiles_admin_update on public.profiles for update to authenticated
  using (public.is_admin()) with check (public.is_admin());
drop policy if exists profiles_admin_delete on public.profiles;
create policy profiles_admin_delete on public.profiles for delete to authenticated
  using (public.is_admin());

-- Tablas que puede editar cualquier persona del panel (Administrador y Editor)
do $$
declare t text;
begin
  foreach t in array array['site_content','faqs','promo_banner','testimonials',
                           'portfolio_items','portfolio_images']
  loop
    execute format('drop policy if exists %1$s_staff_all on public.%1$s', t);
    execute format('create policy %1$s_staff_all on public.%1$s for all to authenticated
                    using (public.is_staff()) with check (public.is_staff())', t);
  end loop;
end $$;

-- Tablas que solo edita el Administrador (el Editor puede consultarlas)
do $$
declare t text;
begin
  foreach t in array array['site_settings','services','packages','addons']
  loop
    execute format('drop policy if exists %1$s_staff_read on public.%1$s', t);
    execute format('create policy %1$s_staff_read on public.%1$s for select to authenticated
                    using (public.is_staff())', t);
    execute format('drop policy if exists %1$s_admin_write on public.%1$s', t);
    execute format('create policy %1$s_admin_write on public.%1$s for all to authenticated
                    using (public.is_admin()) with check (public.is_admin())', t);
  end loop;
end $$;

-- Prospectos: solo el Administrador los ve o cambia. Nadie inserta desde el
-- navegador: el formulario pasa por el servidor (/api/leads), que valida,
-- limita envíos y guarda con la clave de servicio.
drop policy if exists leads_admin_select on public.leads;
create policy leads_admin_select on public.leads for select to authenticated
  using (public.is_admin());
drop policy if exists leads_admin_update on public.leads;
create policy leads_admin_update on public.leads for update to authenticated
  using (public.is_admin()) with check (public.is_admin());
drop policy if exists leads_admin_delete on public.leads;
create policy leads_admin_delete on public.leads for delete to authenticated
  using (public.is_admin());

-- Versiones publicadas: lectura pública. Se escriben solo con publish_site().
drop policy if exists snapshots_public_read on public.site_snapshots;
create policy snapshots_public_read on public.site_snapshots for select to anon, authenticated
  using (true);

-- =====================================================================
--  Almacenamiento de imágenes
-- =====================================================================
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('media', 'media', true, 5242880, array['image/webp', 'image/jpeg', 'image/png'])
on conflict (id) do update
  set public = excluded.public,
      file_size_limit = excluded.file_size_limit,
      allowed_mime_types = excluded.allowed_mime_types;

drop policy if exists media_staff_insert on storage.objects;
create policy media_staff_insert on storage.objects for insert to authenticated
  with check (bucket_id = 'media' and public.is_staff());
drop policy if exists media_staff_update on storage.objects;
create policy media_staff_update on storage.objects for update to authenticated
  using (bucket_id = 'media' and public.is_staff());
drop policy if exists media_staff_delete on storage.objects;
create policy media_staff_delete on storage.objects for delete to authenticated
  using (bucket_id = 'media' and public.is_staff());
