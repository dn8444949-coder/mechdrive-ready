-- MechDrive Ready — Mốc 1: Schema 4 bảng chính cho Supabase (PostgreSQL)
-- Chạy file này trong Supabase SQL Editor để tạo bảng và phân quyền RLS.

create extension if not exists "pgcrypto";

-- 1. Bảng users
create table if not exists public.users (
  id uuid primary key default gen_random_uuid(),
  email text unique,
  phone text unique,
  full_name text not null default '',
  role text not null default 'user' check (role in ('guest', 'user', 'admin')),
  weekly_goal int not null default 6,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- 2. Bảng materials (kèm version & file_hash để kiểm tra bản cập nhật mới)
create table if not exists public.materials (
  id uuid primary key default gen_random_uuid(),
  course_id int not null,
  title text not null,
  file_url text not null,
  file_type text not null default 'pdf' check (file_type in ('pdf', 'slide', 'exam')),
  file_size_bytes bigint not null default 0,
  version int not null default 1,
  file_hash text not null default '',
  updated_at timestamptz not null default now()
);

-- 3. Bảng questions (trắc nghiệm + tự luận)
create table if not exists public.questions (
  id uuid primary key default gen_random_uuid(),
  course_id int not null,
  type text not null check (type in ('mcq', 'essay')),
  prompt text not null,
  options jsonb,
  correct_index int,
  rubric text,
  version int not null default 1,
  updated_at timestamptz not null default now()
);

-- 4. Bảng attempts (kèm sync_status & client_updated_at để đồng bộ theo thứ tự thời gian, tránh ghi đè mù)
create table if not exists public.attempts (
  id uuid primary key,
  user_id uuid not null references public.users(id) on delete cascade,
  course_id int not null,
  question_id uuid references public.questions(id) on delete set null,
  type text not null check (type in ('mcq', 'essay')),
  answer_text text,
  answer_image_url text,
  score numeric(5,2),
  sync_status text not null default 'synced' check (sync_status in ('synced', 'pending')),
  client_updated_at timestamptz not null,
  server_updated_at timestamptz not null default now()
);

-- 5. Bảng courses (danh mục ngành học)
create table if not exists public.courses (
  id int primary key,
  title text not null,
  category text not null,
  description text not null default '',
  category_url text not null default '',
  version text not null default 'v1.0',
  keywords jsonb not null default '[]'::jsonb,
  refs jsonb not null default '[]'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- 6. Bảng certificates (chứng chỉ hoàn thành)
create table if not exists public.certificates (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.users(id) on delete cascade,
  course_id int not null,
  title text not null,
  score numeric(5,2),
  certificate_code text unique,
  status text not null default 'pending' check (status in ('pending', 'issued', 'revoked')),
  issued_at timestamptz,
  created_at timestamptz not null default now()
);

-- 7. Bảng admin_logs (nhật ký quản trị)
create table if not exists public.admin_logs (
  id uuid primary key default gen_random_uuid(),
  admin_id uuid references public.users(id) on delete set null,
  action text not null,
  target_type text not null default '',
  target_id text not null default '',
  details jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);

-- 8. Bảng feedback_reports (báo lỗi câu hỏi & góp ý)
create table if not exists public.feedback_reports (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references public.users(id) on delete set null,
  course_id int,
  question_id uuid references public.questions(id) on delete set null,
  category text not null default 'bug' check (category in ('bug', 'question_error', 'suggestion')),
  message text not null,
  status text not null default 'open' check (status in ('open', 'reviewed', 'resolved')),
  created_at timestamptz not null default now()
);

create index if not exists idx_materials_course on public.materials(course_id);
create index if not exists idx_questions_course on public.questions(course_id);
create index if not exists idx_attempts_user_time on public.attempts(user_id, client_updated_at asc);
create index if not exists idx_certificates_user on public.certificates(user_id);
create index if not exists idx_certificates_code on public.certificates(certificate_code);
create index if not exists idx_feedback_status on public.feedback_reports(status, created_at desc);

-- Bật Row-Level Security (RLS)
alter table public.users enable row level security;
alter table public.materials enable row level security;
alter table public.questions enable row level security;
alter table public.attempts enable row level security;
alter table public.courses enable row level security;
alter table public.certificates enable row level security;
alter table public.admin_logs enable row level security;
alter table public.feedback_reports enable row level security;

-- Trigger tự động tạo hồ sơ public.users khi có tài khoản mới trong auth.users
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.users (id, email, phone, full_name, role)
  values (
    new.id,
    nullif(new.email, ''),
    nullif(new.phone, ''),
    coalesce(new.raw_user_meta_data ->> 'full_name', ''),
    'user'
  )
  on conflict (id) do nothing;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- Ngăn user tự nâng quyền role trên public.users
create or replace function public.prevent_user_role_escalation()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
declare
  jwt_role text := coalesce(auth.jwt() ->> 'role', '');
  app_role text := coalesce(auth.jwt() -> 'app_metadata' ->> 'role', '');
begin
  if new.role is distinct from old.role
     and jwt_role <> 'service_role'
     and app_role <> 'admin' then
    raise exception 'Không được phép tự thay đổi vai trò (role).';
  end if;
  new.updated_at := now();
  return new;
end;
$$;

drop trigger if exists trg_prevent_user_role_escalation on public.users;
create trigger trg_prevent_user_role_escalation
  before update on public.users
  for each row execute function public.prevent_user_role_escalation();

-- Ngăn user tự sửa điểm (score) trên attempts
create or replace function public.prevent_attempt_score_tampering()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
declare
  jwt_role text := coalesce(auth.jwt() ->> 'role', '');
  app_role text := coalesce(auth.jwt() -> 'app_metadata' ->> 'role', '');
begin
  if jwt_role <> 'service_role' and app_role <> 'admin' then
    if tg_op = 'INSERT' then
      new.score := null;
    elsif tg_op = 'UPDATE' and new.score is distinct from old.score then
      raise exception 'Không được phép tự chỉnh sửa điểm (score).';
    end if;
  end if;
  new.server_updated_at := now();
  return new;
end;
$$;

drop trigger if exists trg_prevent_attempt_score_tampering on public.attempts;
create trigger trg_prevent_attempt_score_tampering
  before insert or update on public.attempts
  for each row execute function public.prevent_attempt_score_tampering();

-- View công khai cho câu hỏi (ẩn correct_index và rubric)
create or replace view public.questions_public
with (security_invoker = false) as
  select id, course_id, type, prompt, options, version, updated_at
  from public.questions;

grant select on public.questions_public to anon, authenticated;

-- RPC chấm điểm trắc nghiệm phía server
create or replace function public.grade_mcq_attempt(
  p_question_id uuid,
  p_selected_index int
)
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
declare
  v_correct int;
  v_is_correct boolean;
begin
  if auth.uid() is null then
    raise exception 'Yêu cầu đăng nhập để chấm bài.';
  end if;

  select correct_index into v_correct
  from public.questions
  where id = p_question_id and type = 'mcq';

  if not found then
    raise exception 'Không tìm thấy câu hỏi trắc nghiệm.';
  end if;

  v_is_correct := (v_correct is not null and p_selected_index = v_correct);
  return jsonb_build_object(
    'is_correct', v_is_correct,
    'score', case when v_is_correct then 10 else 0 end
  );
end;
$$;

grant execute on function public.grade_mcq_attempt(uuid, int) to authenticated;

-- Chính sách RLS
drop policy if exists "Users select own profile" on public.users;
create policy "Users select own profile" on public.users
  for select using (auth.uid() = id);

drop policy if exists "Users insert own profile" on public.users;
create policy "Users insert own profile" on public.users
  for insert with check (auth.uid() = id and role = 'user');

drop policy if exists "Users update own profile" on public.users;
create policy "Users update own profile" on public.users
  for update using (auth.uid() = id) with check (auth.uid() = id);

drop policy if exists "Users delete own profile" on public.users;
create policy "Users delete own profile" on public.users
  for delete using (auth.uid() = id);

drop policy if exists "Public read materials" on public.materials;
create policy "Public read materials" on public.materials for select using (true);

-- Không mở SELECT trực tiếp trên public.questions; client đọc qua public.questions_public
drop policy if exists "Public read questions" on public.questions;

drop policy if exists "Users manage own attempts" on public.attempts;
drop policy if exists "Users select own attempts" on public.attempts;
create policy "Users select own attempts" on public.attempts
  for select using (auth.uid() = user_id);

drop policy if exists "Users insert own attempts" on public.attempts;
create policy "Users insert own attempts" on public.attempts
  for insert with check (auth.uid() = user_id and score is null);

-- Chính sách RLS cho courses, certificates, admin_logs, feedback_reports
drop policy if exists "Public read courses" on public.courses;
create policy "Public read courses" on public.courses for select using (true);

drop policy if exists "Admins manage courses" on public.courses;
create policy "Admins manage courses" on public.courses
  for all to authenticated
  using ((auth.jwt() -> 'app_metadata' ->> 'role') = 'admin')
  with check ((auth.jwt() -> 'app_metadata' ->> 'role') = 'admin');

drop policy if exists "Users select own certificates" on public.certificates;
create policy "Users select own certificates" on public.certificates
  for select to authenticated
  using (auth.uid() = user_id or (auth.jwt() -> 'app_metadata' ->> 'role') = 'admin');

drop policy if exists "Eligible users insert own certificate" on public.certificates;
create policy "Eligible users insert own certificate" on public.certificates
  for insert to authenticated
  with check (
    auth.uid() = user_id
    and status = 'issued'
    and certificate_code is not null
    and (
      select count(*)
      from public.attempts a
      where a.user_id = auth.uid()
        and a.course_id = public.certificates.course_id
    ) >= 7
  );

drop policy if exists "Admins manage certificates" on public.certificates;
create policy "Admins manage certificates" on public.certificates
  for all to authenticated
  using ((auth.jwt() -> 'app_metadata' ->> 'role') = 'admin')
  with check ((auth.jwt() -> 'app_metadata' ->> 'role') = 'admin');

-- RPC xác thực chứng chỉ công khai (cho nhà tuyển dụng / quét QR không cần đăng nhập)
create or replace function public.verify_certificate_public(p_code text)
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
declare
  v_row record;
begin
  if p_code is null or btrim(p_code) = '' then
    return jsonb_build_object('valid', false, 'status', 'empty_code');
  end if;

  select
    c.certificate_code,
    c.title,
    c.score,
    c.issued_at,
    c.status,
    coalesce(nullif(u.full_name, ''), split_part(u.email, '@', 1), 'Học viên MechDrive') as holder_name
  into v_row
  from public.certificates c
  left join public.users u on u.id = c.user_id
  where upper(c.certificate_code) = upper(btrim(p_code))
  limit 1;

  if not found then
    return jsonb_build_object('valid', false, 'code', btrim(p_code), 'status', 'not_found');
  end if;

  return jsonb_build_object(
    'valid', v_row.status = 'issued',
    'code', v_row.certificate_code,
    'holder_name', v_row.holder_name,
    'title', v_row.title,
    'score', v_row.score,
    'issued_at', v_row.issued_at,
    'status', v_row.status
  );
end;
$$;

grant execute on function public.verify_certificate_public(text) to anon, authenticated;

drop policy if exists "Admins read admin_logs" on public.admin_logs;
create policy "Admins read admin_logs" on public.admin_logs
  for select to authenticated
  using ((auth.jwt() -> 'app_metadata' ->> 'role') = 'admin');

drop policy if exists "Admins insert admin_logs" on public.admin_logs;
create policy "Admins insert admin_logs" on public.admin_logs
  for insert to authenticated
  with check ((auth.jwt() -> 'app_metadata' ->> 'role') = 'admin');

drop policy if exists "Authenticated users insert own feedback" on public.feedback_reports;
create policy "Authenticated users insert own feedback" on public.feedback_reports
  for insert to authenticated
  with check (user_id is null or auth.uid() = user_id);

drop policy if exists "Users select own feedback" on public.feedback_reports;
create policy "Users select own feedback" on public.feedback_reports
  for select to authenticated
  using (auth.uid() = user_id or (auth.jwt() -> 'app_metadata' ->> 'role') = 'admin');

drop policy if exists "Admins update feedback" on public.feedback_reports;
create policy "Admins update feedback" on public.feedback_reports
  for update to authenticated
  using ((auth.jwt() -> 'app_metadata' ->> 'role') = 'admin')
  with check ((auth.jwt() -> 'app_metadata' ->> 'role') = 'admin');

-- Storage buckets: materials (tài liệu công khai), essay-submissions & mechdrive-essay-images (ảnh bài làm riêng tư)
insert into storage.buckets (id, name, public)
values
  ('materials', 'materials', true),
  ('essay-submissions', 'essay-submissions', false),
  ('mechdrive-essay-images', 'mechdrive-essay-images', false)
on conflict (id) do nothing;

drop policy if exists "Public read materials bucket" on storage.objects;
create policy "Public read materials bucket"
  on storage.objects for select
  using (bucket_id = 'materials');

drop policy if exists "Admins manage materials bucket" on storage.objects;
create policy "Admins manage materials bucket"
  on storage.objects for all to authenticated
  using (bucket_id = 'materials' and (auth.jwt() -> 'app_metadata' ->> 'role') = 'admin')
  with check (bucket_id = 'materials' and (auth.jwt() -> 'app_metadata' ->> 'role') = 'admin');

drop policy if exists "Authenticated users manage own essay submissions" on storage.objects;
create policy "Authenticated users manage own essay submissions"
  on storage.objects for all to authenticated
  using (
    bucket_id = 'essay-submissions'
    and (storage.foldername(name))[1] = auth.uid()::text
  )
  with check (
    bucket_id = 'essay-submissions'
    and (storage.foldername(name))[1] = auth.uid()::text
  );

drop policy if exists "Authenticated users manage own essay images" on storage.objects;
create policy "Authenticated users manage own essay images"
  on storage.objects for all to authenticated
  using (
    bucket_id = 'mechdrive-essay-images'
    and (storage.foldername(name))[1] = auth.uid()::text
  )
  with check (
    bucket_id = 'mechdrive-essay-images'
    and (storage.foldername(name))[1] = auth.uid()::text
  );

-- =====================================================================
-- MỞ RỘNG ĐỒNG BỘ MÁY CHỦ CHUNG (BẢNG XẾP HẠNG & BẢNG TIN TOÀN HỆ THỐNG)
-- =====================================================================
alter table public.users add column if not exists avg_score numeric(5,2) not null default 0;
alter table public.users add column if not exists completed_count int not null default 0;
alter table public.users add column if not exists locked boolean not null default false;
alter table public.users add column if not exists cheat_count int not null default 0;
alter table public.users add column if not exists avatar_url text not null default '';

-- Bảng tin dùng chung (Thông báo, Sự kiện, Tuyển dụng)
create table if not exists public.announcements (
  id text primary key,
  title text not null,
  level text not null default 'Bình thường',
  content text not null default '',
  created_at timestamptz not null default now()
);

create table if not exists public.events (
  id text primary key,
  name text not null,
  time text not null default '',
  location text not null default '',
  description text not null default '',
  created_at timestamptz not null default now()
);

create table if not exists public.recruitments (
  id text primary key,
  position text not null,
  company text not null default '',
  type text not null default 'Full-time',
  salary_req text not null default '',
  created_at timestamptz not null default now()
);

alter table public.announcements enable row level security;
alter table public.events enable row level security;
alter table public.recruitments enable row level security;

grant select on public.announcements to anon, authenticated;
grant select on public.events to anon, authenticated;
grant select on public.recruitments to anon, authenticated;

drop policy if exists "Public read announcements" on public.announcements;
create policy "Public read announcements" on public.announcements for select using (true);

drop policy if exists "Public read events" on public.events;
create policy "Public read events" on public.events for select using (true);

drop policy if exists "Public read recruitments" on public.recruitments;
create policy "Public read recruitments" on public.recruitments for select using (true);

-- RPC công khai lấy Bảng xếp hạng dùng chung (ẩn email/phone, tự động loại tài khoản bị khóa)
create or replace function public.get_public_leaderboard()
returns table (
  id uuid,
  full_name text,
  role text,
  avg_score numeric,
  completed_count int,
  avatar_url text
)
language sql
security definer
set search_path = public
as $$
  select id, full_name, role, avg_score, completed_count, avatar_url
  from public.users
  where coalesce(locked, false) = false
  order by avg_score desc, completed_count desc, created_at asc
  limit 25;
$$;

grant execute on function public.get_public_leaderboard() to anon, authenticated;

-- RPC đồng bộ hồ sơ học viên lên Bảng xếp hạng chung
create or replace function public.sync_leaderboard_member(
  p_identifier text,
  p_full_name text,
  p_avg_score numeric default 0,
  p_completed_count int default 0,
  p_locked boolean default false,
  p_cheat_count int default 0,
  p_avatar_url text default ''
)
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
declare
  v_norm text := lower(trim(coalesce(p_identifier, '')));
  v_is_email boolean := position('@' in v_norm) > 0;
  v_id uuid;
begin
  if v_norm = '' then
    return jsonb_build_object('ok', false, 'reason', 'empty_identifier');
  end if;

  if v_is_email then
    select id into v_id from public.users where lower(email) = v_norm limit 1;
  else
    select id into v_id from public.users where phone = v_norm limit 1;
  end if;

  if v_id is null then
    insert into public.users (email, phone, full_name, role, avg_score, completed_count, locked, cheat_count, avatar_url)
    values (
      case when v_is_email then v_norm else null end,
      case when not v_is_email then v_norm else null end,
      left(coalesce(nullif(trim(p_full_name), ''), 'Học viên'), 80),
      'user',
      greatest(0, least(10, coalesce(p_avg_score, 0))),
      greatest(0, coalesce(p_completed_count, 0)),
      coalesce(p_locked, false),
      greatest(0, coalesce(p_cheat_count, 0)),
      left(coalesce(p_avatar_url, ''), 40000)
    )
    returning id into v_id;
  else
    update public.users
    set full_name = coalesce(nullif(trim(p_full_name), ''), full_name),
        avg_score = greatest(0, least(10, coalesce(p_avg_score, avg_score))),
        completed_count = greatest(0, coalesce(p_completed_count, completed_count)),
        locked = coalesce(p_locked, locked),
        cheat_count = greatest(cheat_count, coalesce(p_cheat_count, 0)),
        avatar_url = case when coalesce(p_avatar_url, '') <> '' then left(p_avatar_url, 40000) else avatar_url end,
        updated_at = now()
    where id = v_id;
  end if;

  return jsonb_build_object('ok', true, 'id', v_id);
end;
$$;

grant execute on function public.sync_leaderboard_member(text, text, numeric, int, boolean, int, text) to anon, authenticated;
