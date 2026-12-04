# NEXUS OS

A desktop-style web operating system with a NEXUS community chat app, built with vanilla HTML, CSS and JavaScript. The desktop includes a boot sequence, app launcher, taskbar, movable/minimizable/maximizable app windows, quick notes, calendar, files placeholder, browser placeholder and system settings.

## Stack
- Frontend: HTML, CSS, JavaScript (no build step)
- Chat backend: Supabase Auth (anonymous guest sessions), Postgres, Realtime and Storage
- Hosting: Vercel (or any static host that supports the included rewrite config)
- Source control: GitHub

## Setup
1. Create a Supabase project.
2. In Supabase SQL Editor, run `supabase/schema.sql`.
3. In Supabase Dashboard, open **Authentication → Sign In / Providers** (the label may vary) and enable **Anonymous Sign-Ins**. NEXUS no longer displays an email/password login; it creates a guest session in the background.
4. Copy the Supabase Project URL and the public anon/publishable key into `js/config.js`. The public browser key is expected to be public; never put a service-role/secret key in frontend code.
5. Deploy this repository to Vercel and set the root directory to the repository root.
6. For image uploads, keep the `chat-uploads` storage bucket and policies created by `supabase/schema.sql`.

## Guest-session note
Anonymous sessions let visitors enter without a login form while still giving Supabase an authenticated user ID for row-level security. Guest identity is tied to the browser's stored Supabase session. Clearing browser storage or resetting the guest session can make an earlier guest profile inaccessible. If you later want named accounts and cross-device identity, add account linking or a sign-in option.

## Current app status
- Working foundation: boot animation, desktop shell, taskbar, app windows, chat UI, Supabase guest-session startup, channel/message persistence, realtime message updates, profile editing and image upload.
- Desktop Files, Browser, Calendar and Settings are currently starter interfaces; Notes is a local text area and does not sync to the cloud.
- Community invite/join flow, direct messages, voice/video, screen sharing and moderation tools are not implemented yet.
- Anonymous sign-in must be enabled in Supabase before guest chat can connect.

## Security
The SQL schema enables row-level security. Do not disable RLS to make errors disappear, and never expose service-role secrets in browser code.
