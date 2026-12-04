# NEXUS Chat

A real-time community chat application built with vanilla HTML, CSS and JavaScript, powered by Supabase Auth, Postgres, Realtime and Storage.

## Stack
- Frontend: HTML, CSS, JavaScript (no build step)
- Auth/data/realtime/storage: Supabase
- Hosting: Vercel (or any static host that supports SPA rewrites)
- Source control: GitHub

## Setup
1. Create a Supabase project.
2. In Supabase SQL Editor, run `supabase/schema.sql`.
3. Copy `.env.example` values into `js/config.js` (the browser anon/publishable key is expected to be public; never put a service-role key in frontend code).
4. In Supabase Authentication settings, enable email/password. Configure your deployed URL and local redirect URLs.
5. Deploy this repository to Vercel and set the root directory to the repository root.
6. For file uploads, create the public `chat-uploads` bucket or use the SQL policy setup included in schema.sql.

## Important
This is a real application scaffold, not a hosted service by itself. Supabase project credentials and deployment are required before accounts, live chat, and persistent data can work. Do not expose Supabase service-role secrets in browser code.

## Included
- Responsive multi-column chat interface
- Email sign-up/sign-in and session persistence
- Server/channel browsing and creation
- Realtime channel messages
- Message reactions and replies
- Member presence indicator (best-effort realtime presence)
- Profile editing and avatar upload
- SQL schema and row-level security policies
