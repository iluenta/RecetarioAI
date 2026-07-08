-- Esquema base RecetarioAI (Fase 0) — ejecútalo en Supabase > SQL Editor.
-- La tabla de usuarios la gestiona Supabase Auth (auth.users).

-- =========================================================
-- Ejercicios (catálogo por usuario)
-- =========================================================
create table if not exists public.exercises (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  name text not null,
  muscle_group text,
  notes text,
  video_url text,
  created_at timestamptz not null default now()
);

-- =========================================================
-- Entrenamientos (sesiones)
-- =========================================================
create table if not exists public.workouts (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  date date not null default current_date,
  notes text,
  created_at timestamptz not null default now()
);

-- =========================================================
-- Series realizadas dentro de una sesión
-- =========================================================
create table if not exists public.workout_sets (
  id uuid primary key default gen_random_uuid(),
  workout_id uuid not null references public.workouts (id) on delete cascade,
  exercise_id uuid not null references public.exercises (id) on delete cascade,
  set_number int not null,
  reps int,
  weight numeric
);

create index if not exists idx_exercises_user on public.exercises (user_id);
create index if not exists idx_workouts_user on public.workouts (user_id);
create index if not exists idx_sets_workout on public.workout_sets (workout_id);

-- =========================================================
-- Row Level Security: cada usuario solo accede a sus datos
-- =========================================================
alter table public.exercises enable row level security;
alter table public.workouts enable row level security;
alter table public.workout_sets enable row level security;

create policy "exercises propios" on public.exercises
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

create policy "workouts propios" on public.workouts
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

-- Las series se protegen a través de la sesión (workout) del usuario.
create policy "sets propios" on public.workout_sets
  for all using (
    exists (
      select 1 from public.workouts w
      where w.id = workout_id and w.user_id = auth.uid()
    )
  ) with check (
    exists (
      select 1 from public.workouts w
      where w.id = workout_id and w.user_id = auth.uid()
    )
  );
