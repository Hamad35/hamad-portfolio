create extension if not exists pgcrypto;

create table if not exists public.leads (
  id uuid primary key default gen_random_uuid(),
  intake_type text not null check (intake_type in ('service_request', 'consultation_call', 'course_enrollment', 'general_lead')),
  name text not null,
  email text not null,
  phone text,
  company text,
  message text not null,
  source text not null default 'portfolio',
  status text not null default 'new' check (status in ('new', 'contacted', 'qualified', 'closed', 'archived')),
  metadata jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);

create table if not exists public.service_requests (
  id uuid primary key default gen_random_uuid(),
  lead_id uuid not null references public.leads(id) on delete cascade,
  service text not null,
  budget text,
  timeline text,
  created_at timestamptz not null default now()
);

create table if not exists public.consultation_bookings (
  id uuid primary key default gen_random_uuid(),
  lead_id uuid not null references public.leads(id) on delete cascade,
  preferred_date timestamptz not null,
  timezone text not null default 'Asia/Karachi',
  topic text not null,
  created_at timestamptz not null default now()
);

create table if not exists public.course_enrollments (
  id uuid primary key default gen_random_uuid(),
  lead_id uuid not null references public.leads(id) on delete cascade,
  course text not null,
  experience_level text not null default 'Beginner',
  created_at timestamptz not null default now()
);

create index if not exists leads_created_at_idx on public.leads(created_at desc);
create index if not exists leads_email_idx on public.leads(email);
create index if not exists leads_intake_type_idx on public.leads(intake_type);
create index if not exists service_requests_lead_id_idx on public.service_requests(lead_id);
create index if not exists consultation_bookings_lead_id_idx on public.consultation_bookings(lead_id);
create index if not exists course_enrollments_lead_id_idx on public.course_enrollments(lead_id);

alter table public.leads enable row level security;
alter table public.service_requests enable row level security;
alter table public.consultation_bookings enable row level security;
alter table public.course_enrollments enable row level security;

drop policy if exists "No public lead reads" on public.leads;
drop policy if exists "No public service request reads" on public.service_requests;
drop policy if exists "No public consultation reads" on public.consultation_bookings;
drop policy if exists "No public course enrollment reads" on public.course_enrollments;

create policy "No public lead reads" on public.leads for select using (false);
create policy "No public service request reads" on public.service_requests for select using (false);
create policy "No public consultation reads" on public.consultation_bookings for select using (false);
create policy "No public course enrollment reads" on public.course_enrollments for select using (false);
