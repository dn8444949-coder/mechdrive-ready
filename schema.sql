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

create index if not exists idx_materials_course on public.materials(course_id);
create index if not exists idx_questions_course on public.questions(course_id);
create index if not exists idx_attempts_user_time on public.attempts(user_id, client_updated_at asc);

-- Bật Row-Level Security (RLS)
alter table public.users enable row level security;
alter table public.materials enable row level security;
alter table public.questions enable row level security;
alter table public.attempts enable row level security;

-- Chính sách cơ bản: mọi người đọc tài liệu/câu hỏi công khai; user chỉ đọc/sửa hồ sơ và attempt của mình
create policy "Users select own profile" on public.users
  for select using (auth.uid() = id);
create policy "Users update own profile" on public.users
  for update using (auth.uid() = id) with check (auth.uid() = id);
create policy "Public read materials" on public.materials for select using (true);
create policy "Public read questions" on public.questions for select using (true);
create policy "Users manage own attempts" on public.attempts
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
