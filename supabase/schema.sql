-- NEXUS database schema. Run the entire file in Supabase SQL Editor.
create extension if not exists pgcrypto;
create table if not exists public.profiles (
 id uuid primary key references auth.users(id) on delete cascade,
 username text not null check (char_length(username) between 1 and 32),
 bio text not null default '' check (char_length(bio) <= 120),
 avatar_url text,
 created_at timestamptz not null default now()
);
create table if not exists public.servers (
 id uuid primary key default gen_random_uuid(),
 name text not null check (char_length(name) between 1 and 48),
 description text not null default '',
 owner_id uuid not null references public.profiles(id) on delete cascade,
 created_at timestamptz not null default now()
);
create table if not exists public.server_members (
 server_id uuid not null references public.servers(id) on delete cascade,
 user_id uuid not null references public.profiles(id) on delete cascade,
 role text not null default 'member' check (role in ('owner','admin','member')),
 joined_at timestamptz not null default now(),
 primary key(server_id,user_id)
);
create table if not exists public.channels (
 id uuid primary key default gen_random_uuid(),
 server_id uuid not null references public.servers(id) on delete cascade,
 name text not null check (char_length(name) between 1 and 48),
 topic text not null default '',
 created_by uuid not null references public.profiles(id),
 created_at timestamptz not null default now()
);
create table if not exists public.messages (
 id uuid primary key default gen_random_uuid(),
 channel_id uuid not null references public.channels(id) on delete cascade,
 user_id uuid not null references public.profiles(id) on delete cascade,
 content text not null default '' check (char_length(content) <= 4000),
 image_url text,
 reply_to uuid references public.messages(id) on delete set null,
 reactions_count integer not null default 0,
 created_at timestamptz not null default now(),
 constraint message_has_content check (content <> '' or image_url is not null)
);
create index if not exists messages_channel_created_idx on public.messages(channel_id,created_at);
create index if not exists server_members_user_idx on public.server_members(user_id);
create or replace function public.is_server_member(target_server uuid)
returns boolean language sql stable security definer set search_path=public
as $$ select exists(select 1 from public.server_members where server_id=target_server and user_id=auth.uid()) $$;
create or replace function public.is_server_owner(target_server uuid)
returns boolean language sql stable security definer set search_path=public
as $ select exists(select 1 from public.servers where id=target_server and owner_id=auth.uid()) $;
revoke all on function public.is_server_owner(uuid) from public;
grant execute on function public.is_server_owner(uuid) to authenticated;
create or replace function public.is_channel_member(target_channel uuid)
returns boolean language sql stable security definer set search_path=public
as $$ select exists(select 1 from public.channels c join public.server_members sm on sm.server_id=c.server_id where c.id=target_channel and sm.user_id=auth.uid()) $$;
alter table public.profiles enable row level security;
alter table public.servers enable row level security;
alter table public.server_members enable row level security;
alter table public.channels enable row level security;
alter table public.messages enable row level security;
drop policy if exists "profiles readable by authenticated" on public.profiles;
create policy "profiles readable by authenticated" on public.profiles for select to authenticated using (true);
drop policy if exists "users create own profile" on public.profiles;
create policy "users create own profile" on public.profiles for insert to authenticated with check (id=auth.uid());
drop policy if exists "users update own profile" on public.profiles;
create policy "users update own profile" on public.profiles for update to authenticated using (id=auth.uid()) with check (id=auth.uid());
drop policy if exists "members read servers" on public.servers;
create policy "members read servers" on public.servers for select to authenticated using (public.is_server_member(id));
drop policy if exists "authenticated create servers" on public.servers;
create policy "authenticated create servers" on public.servers for insert to authenticated with check (owner_id=auth.uid());
drop policy if exists "owners update servers" on public.servers;
create policy "owners update servers" on public.servers for update to authenticated using (owner_id=auth.uid()) with check (owner_id=auth.uid());
drop policy if exists "members read memberships" on public.server_members;
create policy "members read memberships" on public.server_members for select to authenticated using (public.is_server_member(server_id) or user_id=auth.uid());
drop policy if exists "users join themselves" on public.server_members;
create policy "users join themselves" on public.server_members for insert to authenticated with check (user_id=auth.uid() and public.is_server_owner(server_id));
drop policy if exists "members read channels" on public.channels;
create policy "members read channels" on public.channels for select to authenticated using (public.is_server_member(server_id));
drop policy if exists "members create channels" on public.channels;
create policy "members create channels" on public.channels for insert to authenticated with check (created_by=auth.uid() and public.is_server_member(server_id));
drop policy if exists "members read messages" on public.messages;
create policy "members read messages" on public.messages for select to authenticated using (public.is_channel_member(channel_id));
drop policy if exists "members send messages" on public.messages;
create policy "members send messages" on public.messages for insert to authenticated with check (user_id=auth.uid() and public.is_channel_member(channel_id));
drop policy if exists "authors delete messages" on public.messages;
create policy "authors delete messages" on public.messages for delete to authenticated using (user_id=auth.uid());
create or replace function public.increment_message_reaction(target_message uuid)
returns void language plpgsql security definer set search_path=public
as $$ begin
 if not public.is_channel_member((select channel_id from public.messages where id=target_message)) then raise exception 'Not a channel member'; end if;
 update public.messages set reactions_count=reactions_count+1 where id=target_message;
end; $$;
revoke all on function public.increment_message_reaction(uuid) from public;
grant execute on function public.increment_message_reaction(uuid) to authenticated;
-- Realtime publication for live channel messages.
do $$ begin
 alter publication supabase_realtime add table public.messages;
exception when duplicate_object then null;
when others then null;
end $$;
-- Storage bucket + policies for authenticated uploads and member-readable images.
insert into storage.buckets(id,name,public,file_size_limit,allowed_mime_types)
values('chat-uploads','chat-uploads',true,8388608,array['image/png','image/jpeg','image/webp','image/gif'])
on conflict(id) do update set public=true,file_size_limit=8388608;
drop policy if exists "authenticated upload chat images" on storage.objects;
create policy "authenticated upload chat images" on storage.objects for insert to authenticated with check (bucket_id='chat-uploads' and (storage.foldername(name))[1]=auth.uid()::text);
drop policy if exists "public read chat images" on storage.objects;
create policy "public read chat images" on storage.objects for select to public using (bucket_id='chat-uploads');