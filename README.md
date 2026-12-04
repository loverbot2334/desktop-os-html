# NEXUS OS

NEXUS OS is a browser-based desktop environment with a customizable desktop shell and a Supabase-backed community chat.

## Desktop features
- Startup / boot animation and desktop workspace.
- Windowed app interface with unified drag, minimize, maximize / restore and close controls.
- Responsive phone and tablet layouts with touch-sized controls.
- Browser workspace with address/search input, navigation history, reload and open-in-new-tab fallback (sites may block iframe embedding).
- Taskbar, Start menu, quick settings and clock.
- Appearance settings with NEXUS, Windows-inspired, macOS-inspired and Linux desktop families.
- Release-inspired visual presets, eight accent themes, eight built-in SVG wallpapers and custom HTTPS wallpaper URLs.
- Compact, normal and large desktop icon sizing; reduced-motion option.
- Preferences are stored locally in this browser.

## Assets
- `assets/icons/`: original SVG app icons.
- `assets/wallpapers/`: original SVG wallpaper artwork.

## Chat backend
- Supabase anonymous guest sessions, profiles, communities, channels, messages, realtime updates and image uploads.
- Supabase credentials live in `js/config.js`. Keep the public anon/publishable key there; never put a service-role secret in browser code.

## Setup
1. Create a Supabase project and run the complete `supabase/schema.sql` in the SQL Editor. If you already ran an earlier version, run the updated file again so the community-owner membership policy is repaired.
2. Enable Anonymous Sign-Ins in Supabase Authentication.
3. Set the Supabase Project URL and public anon/publishable key in `js/config.js`.
4. Deploy the repository root to Vercel.

## Important scope notes
NEXUS is a browser desktop experience, not a replacement for a computer operating system. Windows/macOS/Linux selections are visual desktop styles, not their proprietary code, kernels, native apps, or ability to run desktop software. The current Files and Browser windows are interface foundations; they are not full filesystem managers or unrestricted web browsers. Notes are local to the browser. A community invite/join workflow, direct messages, voice/video, screen sharing, full file management, and installable third-party apps still need implementation.

## Verification status
The JavaScript files were syntax-checked after this update. The app has not yet been exercised in a real browser against your Supabase project or on a physical phone. Do not treat this commit as production-certified.

## Testing checklist
1. Re-run `supabase/schema.sql` in Supabase SQL Editor.
2. Confirm Anonymous Sign-Ins are enabled in Supabase Authentication.
3. Open the deployed app and check browser console + Supabase Auth / Database logs.
4. Confirm a guest profile and first community are created, then send and receive messages in two separate browser sessions.
5. Test minimize, maximize / restore, close, taskbar restore, and window dragging at desktop size.
6. Test chat navigation, touch targets, settings, and browser on a physical phone and tablet.
7. Test image uploads, permissions, and realtime subscriptions before inviting users.

Vercel should redeploy from the connected GitHub branch. Browser-embedded sites can refuse iframe display; the new-tab fallback is intentional. The Browser is not a full Chromium engine, and Files is still a starter workspace rather than a complete filesystem manager.
