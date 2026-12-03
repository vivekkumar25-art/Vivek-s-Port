create table if not exists public.feedback_messages (
  id uuid primary key default gen_random_uuid(),
  name text not null check (char_length(trim(name)) between 1 and 100),
  email text not null check (
    char_length(trim(email)) between 3 and 254
    and email ~* '^[^[:space:]@]+@[^[:space:]@]+\.[^[:space:]@]+$'
  ),
  message text not null check (char_length(trim(message)) between 1 and 5000),
  created_at timestamptz not null default now()
);

alter table public.feedback_messages enable row level security;

revoke all on table public.feedback_messages from anon, authenticated;
grant insert on table public.feedback_messages to anon, authenticated;

drop policy if exists "Anyone can submit feedback" on public.feedback_messages;
create policy "Anyone can submit feedback"
  on public.feedback_messages
  for insert
  to anon, authenticated
  with check (true);
