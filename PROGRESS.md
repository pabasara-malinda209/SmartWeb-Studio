# SmartWeb Studio — Progress

Updated: 2027-01-03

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


---

## User specification tracker — 2027-01-03

Status meanings: **Done and tested** = implementation and relevant test evidence exist; **Done but not tested** = code is present but real user/live behaviour is not verified; **Not started** = not implemented or not evidenced. A feature is not marked tested merely because a component or route exists.

### MUST HAVE

| Stage | Requirement | Status | Evidence / remaining check |
|---|---|---|---|
| 3 | Sign up | Done but not tested | Gmail-only signup action/form exists; live signup not verified. |
| 3 | Log in | Done but not tested | Login action and confirmation guard exist; live login not verified. |
| 3 | Log out | Done but not tested | Logout server action exists; live session test pending. |
| 3 | Forgot password | Not started | No verified password-recovery flow. |
| 4 | Edit account | Not started | No verified account-edit screen/action. |
| 4 | Delete account | Not started | No verified account deletion flow or safe confirmation. |
| 2, 5 | Restaurant template | Not started | Existing homepage demo cards are not selectable working templates. |
| 2, 5 | Salon template | Not started | No verified working template. |
| 2, 5 | Shop template | Not started | No verified working template. |
| 2, 5 | Tuition class template | Not started | No verified working template. |
| 5 | Add pages | Not started | No verified pages CRUD in current route inventory. |
| 5 | Edit pages | Not started | No verified pages CRUD in current route inventory. |
| 5 | Delete pages | Not started | No verified pages CRUD in current route inventory. |
| 5 | Add categories | Not started | No verified categories CRUD. |
| 5 | Edit categories | Not started | No verified categories CRUD. |
| 5 | Delete categories | Not started | No verified categories CRUD. |
| 5 | Add items | Not started | No verified items CRUD. |
| 5 | Edit items | Not started | No verified items CRUD. |
| 5 | Delete items | Not started | No verified items CRUD. |
| 5 | Logo upload | Not started | No separate, verified logo upload flow. |
| 5 | Photo upload | Done but not tested | Existing editor image/upload implementation is present; phone and live Storage tests pending. |
| 5 | Color customization | Done but not tested | Existing editor theme/color controls are present; end-to-end save/publish test pending. |
| 5, 6 | Preview | Done but not tested | Existing block editor preview is present; responsive and content parity checks pending. |
| 5, 6 | Publish | Done but not tested | Existing publish flow is present; live public result not re-verified. |
| 5, 6 | Unpublish | Not started | No verified unpublish flow. |
| 5 | Auto-save with save status | Not started | Current editor has manual Save and feedback; auto-save is not evidenced. |
| 6 | Responsive client website | Done but not tested | Existing public website routes/styles exist; full phone testing pending. |
| 6 | Call button | Not started | No verified public call action. |
| 6 | WhatsApp button | Not started | No verified public WhatsApp action. |
| 6 | Contact details | Done but not tested | Existing public content/contact block support exists; end-to-end display not verified. |
| 5, 6, 7 | Owner-only database access | Done but not tested | RLS is enabled in checked migration definitions; live two-user isolation test is pending. |
| 6 | Visitors see only published content | Done but not tested | Publish state exists in the app/schema; live anonymous access test is pending. |
| 6, 8 | Spam limits on forms | Done but not tested | Contact form validation and honeypot are present; server-side rate limiting and abuse tests are not yet evidenced. |
| 2, 8 | Privacy Policy | Not started | No verified policy page. |
| 2, 8 | Terms | Not started | No verified terms page. |
| 8 | Data backup | Done but not tested | Backup approach is documented; a complete restorable database + Storage backup has not been confirmed. |
| 2, 8 | Error pages | Not started | No verified custom error page. |
| 2, 8 | 404 page | Not started | No verified custom not-found page. |

### SHOULD HAVE

| Stage | Requirement | Status | Evidence / remaining check |
|---|---|---|---|
| 3 | Email verification | Done but not tested | /verify OTP route and guards exist; SMTP/hook/template and live delivery are not configured or tested. |
| 3 | Google login | Not started | No verified Google OAuth flow. |
| 5, 6 | Photo compression | Not started | No verified client-side compression flow. |
| 5 | Reorder items | Not started | Existing block drag-and-drop does not prove item reordering. |
| 5 | Duplicate items | Not started | No verified item duplication action. |
| 6 | Sold out label | Not started | No verified item availability label. |
| 6 | Search | Not started | No verified public site search. |
| 6 | Map | Not started | No verified map feature. |
| 6 | Opening hours | Not started | No verified opening-hours editor/display. |
| 6 | Social links | Not started | No verified social link settings/display. |
| 6 | Share button | Not started | No verified share action. |
| 6 | QR code | Not started | No verified QR generation. |
| 2, 5, 6 | Sinhala / Tamil / English | Not started | Sinhala font is loaded; this is not a complete three-language UI/content system. |
| 2, 6 | SEO titles | Not started | No verified per-page/site SEO editor. |
| 2, 6 | SEO descriptions | Not started | No verified per-page/site SEO editor. |
| 4, 6 | Contact messages in dashboard | Done but not tested | Messages inbox route and implementation exist; live message delivery/display not verified. |
| 4, 8 | Notifications | Not started | No verified notification delivery or unread state. |
| 8 | Visitor count | Not started | No verified analytics/counting implementation. |
| 7 | Admin panel: view users | Not started | No verified admin-only user management. |
| 7 | Admin panel: view sites | Not started | No verified admin-only site management. |
| 7 | Admin panel: block abusive sites | Not started | No verified moderation/suspension workflow. |
| 7 | Admin panel: manage templates | Not started | No verified template management. |

### Stage 1 audit — design system and menu

**Implemented in PR #2 (code present; user phone review still pending):**
- Noto Sans Sinhala and Manrope loaded with next/font in src/app/layout.tsx.
- Shared blue design tokens and responsive navigation styles added in src/app/globals.css.
- Shared marketing header and phone slide-out menu added in src/components/site-header.tsx.
- Theme toggle control is connected to a shared app-level ThemeProvider; selected light/dark mode persists in localStorage across route changes and refreshes.
- Existing app features, auth actions and database files were not intentionally changed in Stage 1.
- GitHub Actions run 53304572060 passed TypeScript, production build and Custom Code iframe security tests for commit 32b3a219.

**Missing / not yet meeting the full specification:**
- Shared theme state is now provided at the root and persists across routes. Some legacy dashboard/editor/client-site components still use hard-coded dark colors, so complete visual parity in those screens remains for their own stages.
- The homepage still contains the full templates, features, how-it-works and CTA sections. These need to become separate public pages in Stage 2; current menu anchors are not separate pages.
- The Templates menu currently points to a homepage anchor, not a dedicated Templates page.
- The Stage 1 changes do not establish a single consistent design system across existing dashboard, editor, auth and client-site screens; those screens need a stage-by-stage audit and alignment.
- Loading, empty, success and error states have not been comprehensively audited across the app.
- No horizontal-scroll, keyboard-accessibility, screen-reader, reduced-motion or real-device phone review evidence is recorded yet.
- No proof yet that all tap targets meet the intended large-touch-target standard on every existing screen.
- Existing homepage template cards are illustrative only; they must not be presented as working template selection.
- The shared header links to /help; verify that route exists and is usable before treating Help as complete.
- Stage 1 has not been approved by the user and must remain unmerged.

**Stage 1 verification and deployment status:**
- GitHub Actions run 53304572060 passed for the earlier Stage 1 code commit. A fresh CI run is required for the shared-theme follow-up commits.
- Netlify Deploy Preview comments show previews for PR #2, including https://deploy-preview-2--ksoxoaoxoso.netlify.app, https://deploy-preview-2--mellifluous-brioche-b2e257.netlify.app, and https://deploy-preview-2--neon-speculoos-4c4670.netlify.app. These are preview URLs, not production deployments.
- Cloudflare PR build for commit 624fe52 reported Failed / Not deployed. Do not claim a Cloudflare preview exists.
- PR #2 remains open and must not be merged or deployed to production without the user's explicit permission.
- The CI run passed on code commit 32b3a219; the later PROGRESS.md-only commit 624fe52 did not change application code.

### Safety gates and later scope
- Before Stage 5, inspect live Supabase migration history and compare it with repository migrations; back up database and Storage; verify two-user RLS isolation and anonymous published-only access. Do not change schema/data or run migrations without explicit permission.
- Existing block editing, drag-and-drop and sandboxed Custom Code are required to be preserved and regression-tested in Stage 5.
- Later-only items explicitly excluded from current implementation: custom domains, online orders, online payments and paid plans.
- Never merge a stage or deploy production without the user's explicit permission.


### Stage 1 follow-up — shared theme
- Added `src/components/theme-provider.tsx` and mounted it in `src/app/layout.tsx`.
- The homepage and shared header now use the same theme state; light/dark choice is persisted as `smartweb-theme` in browser localStorage.
- Added the light browser color-scheme declaration. This does not change authentication, database data, or existing editor functionality.
- The shared theme foundation is now global, but full visual light-mode parity for legacy dashboard/editor/client-site screens remains to be checked and aligned in their respective stages.
- Awaiting CI for the follow-up code commits and the user's phone review. Do not merge or deploy.

### Stage 1 verification correction — 2027-01-03
- Latest PR head checked: `26cb2fc96ca7d4fdea2cc42fe3428757caddc89a`.
- GitHub Actions run `53340867644` completed successfully for this exact PR head (SmartWeb Studio CI).
- The earlier notes saying the follow-up CI was still pending are superseded by this result.
- The Stage 1 implementation is present in PR #2 and remains unmerged. The successful CI verifies automated checks only; it does not replace real-device phone review.
- Stage 1 gaps remain as listed in the audit above. Dedicated public pages belong to Stage 2; dashboard/editor/client-site visual alignment and their states belong to their respective later stages.


### Stage 1 implementation follow-up — 2027-01-03
- Added semantic shared surface, border, text, accent and control-height tokens for the design system.
- Added complete light-mode token values for the shared design tokens; the existing persisted theme toggle remains the theme controller.
- Added responsive overflow protection and 44px minimum mobile control targets, plus consistent disabled-control behaviour and keyboard focus treatment.
- Latest implementation commits: `47e3c4f0954203a885adb380fb9193f157293472` and `3170026fdad72d829b61c6eff454de436f3f9f6b`.
- The latest GitHub Actions run must finish successfully before Stage 1 can be called build-verified. Automated CI is not a substitute for the user's phone review.
- Stage 1 phone test: open the PR preview on a phone; check the header menu opens/closes, Escape closes it where a keyboard is available, all menu links navigate, theme toggle changes and persists after refresh, and there is no sideways page scrolling at narrow width. Check the home page in both themes.
- Stage 1 remains unmerged and undeployed. Do not proceed to Stage 2 until the user confirms Stage 1 with “හරි”.


### Stage 2 — public pages (implementation submitted; verification pending)
- User explicitly approved starting Stage 2 on 2027-01-03. Stage 2 work is on a separate branch based on the unmerged Stage 1 branch; PR must target Stage 1 branch, not main.
- Replaced the crowded homepage with a short hero, one primary “Create your website” action, and four separate destination cards.
- Added dedicated public routes: /templates, /features, /how-it-works and /help. Updated the shared header to link to those routes.
- Added /privacy-policy and /terms starter pages. The operator must review and complete these legal drafts before commercial public launch.
- Added custom not-found and error boundaries with safe, non-technical messages.
- Added a shared public footer with navigation to public information and legal pages.
- The Templates page describes restaurant, salon, shop, tuition class and small-business categories. It does not claim one-click template selection or preview import exists; those are not implemented yet.
- No Supabase schema, authentication actions, account data, existing editor or publishing logic were changed.
- Stage 2 is not yet marked tested: check mobile/desktop layout, all public links, light/dark mode, error/404 pages and existing login/signup navigation after CI.
- No merge or production deployment is authorised.
