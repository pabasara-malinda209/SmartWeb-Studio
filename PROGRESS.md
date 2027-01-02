# SmartWeb Studio — Progress

Updated: 2026-12-28

## Current priority
- Task 1: authentication hardening and live verification.
- Do not start Task 2 or Task 3 until Task 1 is fixed, configured, live-tested, and the user confirms.

## Authentication implementation
- Gmail-only checks are present in signup form and server action; login is also restricted to Gmail.
- /verify page accepts the 6-digit OTP through Supabase verifyOtp.
- Resend code action uses a 60-second client cooldown and generic success response to reduce account enumeration.
- Signup, login, OTP verification, logout and generic errors are implemented in server actions.
- Login action refuses unconfirmed users and signs out any returned session.
- Middleware redirects logged-out users away from /dashboard and /editor to /login.
- Middleware, dashboard and editor all redirect unverified users to /verify.
- Before User Created hook SQL is in supabase/migrations/0003_gmail_signup_hook.sql.
- Supabase hook, SMTP and OTP email template are not configured yet. Keep Confirm email OFF until code, hook, Gmail SMTP and template are ready.

## Recovery after accidental regression
- Commit 8de93a9 had removed src/app/verify/page.tsx and the email-confirmation checks in dashboard, editor and middleware.
- Restored /verify/page.tsx from commit 4a51cef.
- Restored unverified-user checks in dashboard and editor.
- Restored middleware authentication redirects for logged-out and unverified users, retaining the later cookie-refresh implementation.
- Kept later improvements: [.] Gmail form validation, generic resend response, and updated login confirmation text.
- Compared 8de93a9 against 4a51cef: the only functional regressions in that commit were the /verify route deletion and the three auth guards above; no other source files were deleted in that commit. Formatting/newline-only changes were also observed in dashboard/editor.

## Verification status
- GitHub Actions production build for recovery commit `8486580994dedabd3821b69147cbb18bdc1d0daa`: **passed** (run `52155100509`).
- Next.js production route output explicitly lists `ƒ /verify` (dynamic server-rendered route, 1.45 kB; First Load JS 108 kB).
- The production route list also includes `/`, `/auth/callback`, `/dashboard`, `/dashboard/messages`, `/editor/[siteId]`, `/login`, `/signup`, `/site/[username]`, and `/site/[username]/[slug]`.
- Live Supabase auth and SMTP delivery have not been tested.
- OTP form expects 6 digits; Supabase Email OTP length must be set to 6.
- Supabase Auth rate limits must remain enabled.

## Security review notes
- Existing tables reviewed: profiles, websites, contact_messages. RLS is enabled in the checked migration definitions, but live RLS behavior has not been tested against the user's Supabase project.
- Storage bucket reviewed: site-media. It is public for published asset reads; write/update/delete policies are scoped to each authenticated user's own folder in the checked migration definitions. Live policy behavior has not been tested.
- profiles currently has a public SELECT policy exposing profile fields (username, full_name, avatar_url); review before public launch.
- Two migration files define website/storage policies (0002_website_builder.sql and 0002_websites_and_storage.sql); reconcile migration history before applying more schema changes.

## Prior work
- Commit 825cb1a89590c645cbfbde4bb1e3ba236eaead83 included editor feedback, published-site section navigation, delete confirmation, loading screens and CSS cleanup.
- Task 1 real signup/login/logout has not yet been live-tested.

## User safety
- Never request SMTP App Password or Supabase secrets in chat.
- User enters the Gmail App Password only inside Supabase.
- Do not enable Confirm email until the code, hook, Gmail SMTP and template are ready.

## Remaining project backlog
- Task 1: finish auth configuration and live tests.
- Task 2: create, rename, duplicate, delete websites.
- Task 3: editor edit, drag, image upload, save.
- Task 4: publish, menu links, contact form, messages page.
- Then follow the user's original order for remaining B, D, C and E tasks.


## Custom Code block implementation
- Added as a native editor block connected to Add Block, layer selection, Save and Publish.
- HTML, CSS and JavaScript are stored in the existing websites.content JSON; no database migration is required.
- Preview and published rendering use srcDoc in an iframe with sandbox="allow-scripts" only; allow-same-origin is never enabled.
- Per-field size limit: 50 KiB; combined limit: 150 KiB. Server-side validation rejects oversized code.
- Automated Playwright browser security test checks that the sandboxed code cannot read the parent cookie, localStorage, or parent DOM.
- Existing non-Custom-Code block save handling remains unchanged.


## Premium redesign — Stage 1 (in progress)
- Started from latest `main` commit `b27f7d1b6df99b5f4e5c43ef06205eeaa8633e40`; no existing application or data files were deleted.
- Created working branch `redesign/stage-1-design-system-menu`.
- Added shared responsive marketing navigation with desktop links and a phone slide-out menu.
- Added Next.js local font loading for Noto Sans Sinhala and Manrope.
- Began the shared blue design tokens and responsive navigation styles.
- GitHub Actions run `53304572060` passed: dependency install, Chromium setup, Custom Code iframe security tests, TypeScript and production build.
- Stage 1 is awaiting phone review; PR #2 remains open and must not be merged without user approval.
- No changes to Supabase data, authentication actions, or production deployment.

## Additional launch requirements confirmed by user
- Add logo image upload, complete light/dark mode, delete confirmations, auto-save, spam/rate limits, database and Storage backup plan, and custom 404/error pages.
- Keep logo upload separate from existing website image upload; validate image type/size and use the existing private ownership-safe Storage path/policies.
- Before Stage 5 (Editor), inspect the live Supabase migration history and compare it with repository migrations; do not apply or repair migrations without explicit approval.
- Before Stage 5, back up database data/schema and Storage objects, then run two-user RLS isolation tests proving User A cannot read/update/delete User B's records and visitors can read only published site content. Record test evidence; never use production data destructively.
- Explain and confirm a restorable backup exists before any schema or data-changing operation. Supabase Free projects do not include automatic backups; use manual off-site exports and separately preserve Storage objects.
- Add spam controls for public forms (server-side rate limits, validation, honeypot/abuse protection), and verify error/404 states.
- Build sequence remains: Stage 1 design/menu; Stage 2 public pages; Stage 3 auth; Stage 4 dashboard; Stage 5 editor; Stage 6 client site; Stage 7 admin; Stage 8 remaining SHOULD HAVE features.
- Do not merge PR #2 or deploy production until the user has tested and approved Stage 1.
