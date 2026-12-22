-- SiteSathi Multi-Tenant SaaS Schema
-- Supabase SQL Editor

-- 1. Plans (subscription tiers)
create table plans (
  id uuid default gen_random_uuid() primary key,
  name text not null, -- free, pro, enterprise
  price_monthly decimal not null,
  max_sites int,
  max_team_members int,
  max_projects int,
  features jsonb default '{}',
  created_at timestamptz default now()
);

-- 2. Organizations (tenants)
create table organizations (
  id uuid default gen_random_uuid() primary key,
  name text not null,
  slug text unique not null, -- for subdomain or URL
  phone text unique not null,
  whatsapp_phone text,
  email text,
  category text default 'construction',
  plan_id uuid references plans(id) default (select id from plans where name = 'free' limit 1),
  business_verified boolean default false,
  settings jsonb default '{}', -- brand colors, logo, working hours
  subscription_status text default 'active',
  trial_ends_at timestamptz,
  created_at timestamptz default now()
);

-- 3. Sites
create table sites (
  id uuid default gen_random_uuid() primary key,
  org_id uuid references organizations(id) on delete cascade not null,
  name text not null,
  address text,
  city text,
  state text,
  pincode text,
  status text default 'active',
  progress_percent int default 0,
  created_at timestamptz default now()
);

-- 4. Floors
create table floors (
  id uuid default gen_random_uuid() primary key,
  site_id uuid references sites(id) on delete cascade not null,
  name text not null,
  level int, -- 1, 2, 3... for ordering
  status text default 'active',
  created_at timestamptz default now()
);

-- 5. Team members / Users
create table team_members (
  id uuid default gen_random_uuid() primary key,
  org_id uuid references organizations(id) on delete cascade not null,
  site_id uuid references sites(id) on delete set null,
  user_id uuid references auth.users(id) on delete set null,
  name text not null,
  email text,
  phone text,
  role text not null, -- super_admin, owner, supervisor, storekeeper, contractor
  avatar_url text,
  invited_at timestamptz,
  joined_at timestamptz,
  last_active timestamptz,
  is_active boolean default true,
  created_at timestamptz default now()
);

-- 6. Invites
create table invites (
  id uuid default gen_random_uuid() primary key,
  org_id uuid references organizations(id) on delete cascade not null,
  site_id uuid references sites(id) on delete set null,
  email text,
  phone text,
  role text not null,
  token text unique not null,
  invited_by uuid references team_members(id),
  expires_at timestamptz not null,
  accepted_at timestamptz,
  created_at timestamptz default now()
);

-- 7. Worker types
create table worker_types (
  id uuid default gen_random_uuid() primary key,
  org_id uuid references organizations(id) on delete cascade not null,
  name text not null,
  daily_rate decimal default 0,
  category text, -- skilled, semi-skilled, unskilled
  created_at timestamptz default now()
);

-- 8. Attendance
create table attendance (
  id uuid default gen_random_uuid() primary key,
  org_id uuid references organizations(id) on delete cascade not null,
  site_id uuid references sites(id) on delete cascade not null,
  floor_id uuid references floors(id) on delete set null,
  worker_type_id uuid references worker_types(id) on delete cascade not null,
  date date not null,
  count int not null,
  overtime text,
  notes text,
  recorded_by uuid references team_members(id),
  created_at timestamptz default now()
);

-- 9. Materials
create table materials (
  id uuid default gen_random_uuid() primary key,
  org_id uuid references organizations(id) on delete cascade not null,
  name text not null,
  unit text default 'bags',
  category text, -- cement, steel, sand, aggregate, other
  low_stock_threshold int default 50,
  created_at timestamptz default now()
);

-- 10. Material requests
create table material_requests (
  id uuid default gen_random_uuid() primary key,
  org_id uuid references organizations(id) on delete cascade not null,
  site_id uuid references sites(id) on delete cascade not null,
  floor_id uuid references floors(id) on delete set null,
  material_id uuid references materials(id) on delete cascade not null,
  requested_by uuid references team_members(id),
  approved_by uuid references team_members(id),
  quantity decimal not null,
  needed_by date,
  notes text,
  priority text default 'normal', -- low, normal, urgent
  status text default 'pending',
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

-- 11. Stock levels
create table stock (
  id uuid default gen_random_uuid() primary key,
  org_id uuid references organizations(id) on delete cascade not null,
  site_id uuid references sites(id) on delete cascade not null,
  floor_id uuid references floors(id) on delete set null,
  material_id uuid references materials(id) on delete cascade not null,
  quantity decimal default 0,
  last_delivery_date date,
  last_updated timestamptz default now()
);

-- 12. Deliveries
create table deliveries (
  id uuid default gen_random_uuid() primary key,
  org_id uuid references organizations(id) on delete cascade not null,
  site_id uuid references sites(id) on delete cascade not null,
  material_id uuid references materials(id) on delete cascade not null,
  challan_number text,
  challan_bags decimal not null,
  received_good decimal not null,
  torn_or_wet decimal default 0,
  shortage decimal default 0,
  photo_urls text[],
  notes text,
  voice_note_url text,
  logged_by uuid references team_members(id),
  created_at timestamptz default now()
);

-- 13. Daily reports
create table daily_reports (
  id uuid default gen_random_uuid() primary key,
  org_id uuid references organizations(id) on delete cascade not null,
  site_id uuid references sites(id) on delete cascade not null,
  floor_id uuid references floors(id) on delete set null,
  submitted_by uuid references team_members(id),
  progress_notes text,
  progress_percent int,
  photo_urls text[],
  voice_note_url text,
  date date not null,
  created_at timestamptz default now()
);

-- 14. Labour bills
create table labour_bills (
  id uuid default gen_random_uuid() primary key,
  org_id uuid references organizations(id) on delete cascade not null,
  site_id uuid references sites(id) on delete cascade not null,
  worker_type_id uuid references worker_types(id) on delete cascade not null,
  worker_name text not null,
  start_date date not null,
  end_date date not null,
  days_worked int not null,
  daily_rate decimal not null,
  subtotal decimal not null,
  tds_percent decimal default 1,
  tds_amount decimal not null,
  total_amount decimal not null,
  status text default 'pending',
  approved_by uuid references team_members(id),
  paid_at timestamptz,
  utr_number text,
  payment_method text,
  created_at timestamptz default now()
);

-- 15. Worker ledger (running account per worker)
create table worker_ledger (
  id uuid default gen_random_uuid() primary key,
  org_id uuid references organizations(id) on delete cascade not null,
  site_id uuid references sites(id) on delete cascade not null,
  worker_name text not null,
  worker_type text,
  month date not null,
  total_days int default 0,
  total_amount decimal default 0,
  paid_amount decimal default 0,
  pending_amount decimal default 0,
  last_payment_date date,
  updated_at timestamptz default now()
);

-- 16. Subcontractor bills
create table subcontractor_bills (
  id uuid default gen_random_uuid() primary key,
  org_id uuid references organizations(id) on delete cascade not null,
  site_id uuid references sites(id) on delete cascade not null,
  contractor_name text not null,
  work_description text,
  amount decimal not null,
  tds_percent decimal default 1,
  tds_amount decimal not null,
  total_amount decimal not null,
  status text default 'pending',
  approved_by uuid references team_members(id),
  paid_at timestamptz,
  utr_number text,
  created_at timestamptz default now()
);

-- 17. Notifications
create table notifications (
  id uuid default gen_random_uuid() primary key,
  org_id uuid references organizations(id) on delete cascade not null,
  user_id uuid references team_members(id) on delete cascade,
  type text not null, -- approval, shortage, bill, reminder, system
  title text not null,
  message text,
  data jsonb,
  read boolean default false,
  sent_via text[], -- whatsapp, sms, push
  created_at timestamptz default now()
);

-- 18. WhatsApp messages log
create table whatsapp_messages (
  id uuid default gen_random_uuid() primary key,
  org_id uuid references organizations(id) on delete cascade not null,
  direction text not null,
  phone text not null,
  message_type text,
  template_name text,
  content text,
  status text default 'sent',
  error text,
  sent_at timestamptz default now()
);

-- 19. WhatsApp sessions
create table whatsapp_sessions (
  id uuid default gen_random_uuid() primary key,
  org_id uuid references organizations(id) on delete cascade not null,
  phone_number text unique not null,
  display_name text,
  phone_id text,
  access_token text,
  status text default 'connecting',
  webhook_url text,
  connected_at timestamptz,
  created_at timestamptz default now()
);

-- 20. Audit log
create table audit_log (
  id uuid default gen_random_uuid() primary key,
  org_id uuid references organizations(id) on delete cascade not null,
  user_id uuid references team_members(id),
  action text not null, -- create, update, delete, approve, reject
  entity_type text not null, -- attendance, delivery, bill, etc.
  entity_id uuid,
  changes jsonb,
  ip_address text,
  user_agent text,
  created_at timestamptz default now()
);

-- 21. Subscription invoices
create table invoices (
  id uuid default gen_random_uuid() primary key,
  org_id uuid references organizations(id) on delete cascade not null,
  plan_id uuid references plans(id),
  amount decimal not null,
  tax decimal default 0,
  total decimal not null,
  status text default 'pending', -- pending, paid, failed, cancelled
  paid_at timestamptz,
  payment_method text,
  razorpay_order_id text,
  created_at timestamptz default now()
);

-- Seed plans
insert into plans (name, price_monthly, max_sites, max_team_members, max_projects, features) values
  ('Free', 0, 1, 5, 10, '{"attendance": true, "delivery": true, "stock": true, "bills": true, "whatsapp": true, "support": "email"}'),
  ('Pro', 999, 5, 25, 50, '{"attendance": true, "delivery": true, "stock": true, "bills": true, "whatsapp": true, "subcontractor": true, "reports": true, "support": "priority"}'),
  ('Enterprise', 2999, 999, 999, 999, '{"all": true, "api": true, "white_label": true, "support": "dedicated"}');

-- RLS
alter table plans enable row level security;
alter table organizations enable row level security;
alter table sites enable row level security;
alter table floors enable row level security;
alter table team_members enable row level security;
alter table invites enable row level security;
alter table worker_types enable row level security;
alter table attendance enable row level security;
alter table materials enable row level security;
alter table material_requests enable row level security;
alter table stock enable row level security;
alter table deliveries enable row level security;
alter table daily_reports enable row level security;
alter table labour_bills enable row level security;
alter table worker_ledger enable row level security;
alter table subcontractor_bills enable row level security;
alter table notifications enable row level security;
alter table whatsapp_messages enable row level security;
alter table whatsapp_sessions enable row level security;
alter table audit_log enable row level security;
alter table invoices enable row level security;

-- Helper
create or replace function user_org_id()
returns uuid as $$
  select org_id from team_members where user_id = auth.uid() limit 1;
$$ language sql stable;

create or replace function is_super_admin()
returns boolean as $$
  select exists (
    select 1 from team_members
    where user_id = auth.uid() and role = 'super_admin'
  );
$$ language sql stable;

-- Policies (org-scoped)
create policy "plans_read" on plans for select using (true);
create policy "org_read" on organizations for select using (is_super_admin() or id = user_org_id());
create policy "org_write" on organizations for insert with check (is_super_admin() or auth.uid() is not null);
create policy "sites_read" on sites for select using (is_super_admin() or org_id = user_org_id());
create policy "sites_write" on sites for all using (is_super_admin() or org_id = user_org_id());
create policy "floors_read" on floors for select using (is_super_admin() or site_id in (select id from sites where org_id = user_org_id()));
create policy "floors_write" on floors for all using (is_super_admin() or site_id in (select id from sites where org_id = user_org_id()));
create policy "team_read" on team_members for select using (is_super_admin() or org_id = user_org_id());
create policy "team_write" on team_members for all using (is_super_admin() or org_id = user_org_id());
create policy "invites_read" on invites for select using (is_super_admin() or org_id = user_org_id());
create policy "invites_write" on invites for all using (is_super_admin() or org_id = user_org_id());
create policy "worker_types_read" on worker_types for select using (is_super_admin() or org_id = user_org_id());
create policy "worker_types_write" on worker_types for all using (is_super_admin() or org_id = user_org_id());
create policy "attendance_read" on attendance for select using (is_super_admin() or org_id = user_org_id());
create policy "attendance_write" on attendance for all using (is_super_admin() or org_id = user_org_id());
create policy "materials_read" on materials for select using (is_super_admin() or org_id = user_org_id());
create policy "materials_write" on materials for all using (is_super_admin() or org_id = user_org_id());
create policy "material_requests_read" on material_requests for select using (is_super_admin() or org_id = user_org_id());
create policy "material_requests_write" on material_requests for all using (is_super_admin() or org_id = user_org_id());
create policy "stock_read" on stock for select using (is_super_admin() or org_id = user_org_id());
create policy "stock_write" on stock for all using (is_super_admin() or org_id = user_org_id());
create policy "deliveries_read" on deliveries for select using (is_super_admin() or org_id = user_org_id());
create policy "deliveries_write" on deliveries for all using (is_super_admin() or org_id = user_org_id());
create policy "daily_reports_read" on daily_reports for select using (is_super_admin() or org_id = user_org_id());
create policy "daily_reports_write" on daily_reports for all using (is_super_admin() or org_id = user_org_id());
create policy "bills_read" on labour_bills for select using (is_super_admin() or org_id = user_org_id());
create policy "bills_write" on labour_bills for all using (is_super_admin() or org_id = user_org_id());
create policy "worker_ledger_read" on worker_ledger for select using (is_super_admin() or org_id = user_org_id());
create policy "worker_ledger_write" on worker_ledger for all using (is_super_admin() or org_id = user_org_id());
create policy "subcontractor_bills_read" on subcontractor_bills for select using (is_super_admin() or org_id = user_org_id());
create policy "subcontractor_bills_write" on subcontractor_bills for all using (is_super_admin() or org_id = user_org_id());
create policy "notifications_read" on notifications for select using (is_super_admin() or user_id in (select id from team_members where org_id = user_org_id()));
create policy "notifications_write" on notifications for all using (is_super_admin() or org_id = user_org_id());
create policy "whatsapp_read" on whatsapp_messages for select using (is_super_admin() or org_id = user_org_id());
create policy "whatsapp_sessions_read" on whatsapp_sessions for select using (is_super_admin() or org_id = user_org_id());
create policy "whatsapp_sessions_write" on whatsapp_sessions for all using (is_super_admin() or org_id = user_org_id());
create policy "audit_read" on audit_log for select using (is_super_admin() or org_id = user_org_id());
create policy "audit_write" on audit_log for insert with check (is_super_admin() or org_id = user_org_id());
create policy "invoices_read" on invoices for select using (is_super_admin() or org_id = user_org_id());
create policy "invoices_write" on invoices for all using (is_super_admin() or org_id = user_org_id());
