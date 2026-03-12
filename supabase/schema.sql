-- Run this script in your Supabase SQL Editor

-- 1. Create the extensions if they don't exist
create extension if not exists "uuid-ossp";

-- 2. Create tables
create table if not exists public.users (
  id uuid references auth.users(id) primary key,
  email text,
  role text default 'user',
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

create table if not exists public.courses (
  id uuid default uuid_generate_v4() primary key,
  title text not null,
  description text,
  price integer null, -- in cents (or grosze)
  stripe_product_id text null,
  thumbnail_url text,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

create table if not exists public.lessons (
  id uuid default uuid_generate_v4() primary key,
  course_id uuid references public.courses(id) on delete cascade not null,
  title text not null,
  description text,
  video_id text, -- Cloudflare Stream Video ID
  "order" integer default 0,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

create table if not exists public.user_courses (
  id uuid default uuid_generate_v4() primary key,
  user_id uuid references public.users(id) on delete cascade not null,
  course_id uuid references public.courses(id) on delete cascade not null,
  granted_at timestamp with time zone default timezone('utc'::text, now()) not null,
  unique (user_id, course_id)
);

-- 3. Set up Row Level Security (RLS)
alter table public.users enable row level security;
alter table public.courses enable row level security;
alter table public.lessons enable row level security;
alter table public.user_courses enable row level security;

-- Course reading is public
create policy "Courses are viewable by everyone" on public.courses for select using (true);
create policy "Lessons are viewable by everyone" on public.lessons for select using (true);

-- Users can view their own profile and courses
create policy "Users can view own profile" on public.users for select using (auth.uid() = id);
create policy "Users can view own courses" on public.user_courses for select using (auth.uid() = user_id);

-- Only admins can modify courses and lessons
-- (This requires setting up a trigger or manually making a user 'admin')
create policy "Admins can do everything on courses" on public.courses
  using (exists (select 1 from public.users where id = auth.uid() and role = 'admin'));

create policy "Admins can do everything on lessons" on public.lessons
  using (exists (select 1 from public.users where id = auth.uid() and role = 'admin'));

create policy "Admins can do everything on user_courses" on public.user_courses
  using (exists (select 1 from public.users where id = auth.uid() and role = 'admin'));

-- 4. Create trigger to automatically add user to public.users on sign up
create or function public.handle_new_user() 
returns trigger as $$
begin
  insert into public.users (id, email)
  values (new.id, new.email);
  return new;
end;
$$ language plpgsql security definer;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();
