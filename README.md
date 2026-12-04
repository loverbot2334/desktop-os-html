# NEXUS OS

NEXUS OS is a browser-based desktop environment with a customizable desktop shell and a Supabase-backed community chat.

## Desktop features
- Startup / boot animation and desktop workspace.
- Windowed app interface with drag, minimize, maximize and close controls.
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
1. Create a Supabase project and run `supabase/schema.sql` in the SQL Editor.
2. Enable Anonymous Sign-Ins in Supabase Authentication.
3. Set the Supabase Project URL and public anon/publishable key in `js/config.js`.
4. Deploy the repository root to Vercel.

## Important scope notes
NEXUS is a browser desktop experience, not a replacement for a computer operating system. Windows/macOS/Linux selections are visual desktop styles, not their proprietary code, kernels, native apps, or ability to run desktop software. The current Files and Browser windows are interface foundations; they are not full filesystem managers or unrestricted web browsers. Notes are local to the browser. A community invite/join workflow, direct messages, voice/video, screen sharing, full file management, and installable third-party apps still need implementation.

## Testing
Changes are committed to GitHub and Vercel should redeploy from the connected branch. Test the deployed site in a browser at desktop and mobile widths. Check the browser console and Supabase logs if guest sign-in, message loading, or uploads fail. This repository update has not been verified in your live Vercel browser session.
