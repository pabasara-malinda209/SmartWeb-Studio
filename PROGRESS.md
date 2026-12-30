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


## Full interface redesign (2026-12-31)
- Created a redesign branch: `redesign/clean-mobile-workspace`; existing `main` was not overwritten.
- Reworked the Home page into a short hero with one primary Create your website action and four dedicated navigation cards: Templates, Features, How it works and Help. Added separate pages for those four sections.
- Updated the shared visual system toward a blue/white palette, Noto Sans Sinhala typography, consistent cards/buttons, responsive spacing and phone layouts.
- Added persistent global light/dark theme control for app screens; Home also has its own theme control.
- Login and Signup keep their existing server actions, Gmail validation, OTP and verification flow; styling is updated through shared CSS.
- Dashboard keeps website create/edit/rename/duplicate/delete, Messages and sign-out actions. Added dedicated Create and Account screens and a dashboard navigation bar for Websites, Create, Messages, Account and Log out.
- Editor keeps existing block editing, drag reorder, image upload, Save, Publish and Custom Code. Added Pages, Categories, Items, Design, Settings and Publish tabs; only one focused section is shown. Categories and Items tabs currently show an honest not-ready state because category/item management UI is not implemented yet; no fake action buttons were added.
- Public client websites retain existing published block rendering and contact form. Category/item public navigation has not been implemented yet, so no non-working category buttons are displayed.
- Existing database schema, auth actions, website content shape and published URL behavior were not intentionally changed.
- Build and automated tests: pending GitHub Actions run for this redesign branch/PR. Do not call this redesign verified until CI completes successfully.
- Deployment: no Netlify or Cloudflare deployment was triggered.


## Standalone redesign preview (2026-12-31)
- Added `redesign-preview/index.html` as a separate, self-contained responsive design showcase for Home, Login/Signup, Dashboard, Editor and Client Website screens.
- This is a visual preview only. Its sample forms and editor controls are not connected to Supabase or the production editor; the existing application and features are unchanged by this preview file.
- The preview is committed on `redesign/clean-mobile-workspace`; it is not yet deployed. To serve it through the Next.js app it will be available at `/redesign-preview/` after that branch is deployed. A separate Netlify site can also use the repository folder `redesign-preview` as its publish directory with no build command, if configured as a separate site.

- Added `.github/workflows/redesign-preview-pages.yml` to deploy only the standalone `redesign-preview/` folder to GitHub Pages when that folder changes. This is isolated from the existing Netlify production deployment. First deployment still depends on GitHub Pages being enabled for the repository with the source set to GitHub Actions; deployment status must be checked before sharing a live URL.
