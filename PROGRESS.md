# SmartWeb Studio — Progress

Updated: 2026-12-28

## Current priority
- Authentication hardening requested before continuing editor work.
- Task 1 remains in progress until SQL hook, SMTP, OTP email template, Confirm email setting, and live signup/login tests are completed.
- Do not start Task 2 or Task 3 until the user confirms Task 1 is finished.

## Authentication code committed
- Gmail-only validation in signup form and server actions; login is also restricted to Gmail.
- Added /verify page with 6-digit OTP entry using Supabase verifyOtp.
- Added resend code action with a 60-second UI cooldown; Supabase Auth rate limits remain the server-side enforcement.
- Added checks for email_confirmed_at in middleware, dashboard, and editor.
- Generic auth errors; server-side validation for name, username, email, password, and OTP.
- SQL migration: supabase/migrations/0003_gmail_signup_hook.sql.
- Supabase Auth hook and SMTP are not configured by this code commit. User must configure them in Supabase.
- Confirm email must remain OFF until Gmail SMTP, hook, OTP length, and template are configured and ready; then turn it ON.

## OTP setting
- The /verify form expects exactly 6 digits. Set Supabase Email OTP length to 6 so the page and Supabase match.

## Security review notes
- Existing tables found: profiles, websites, contact_messages. RLS is enabled in the checked migrations.
- Existing Storage bucket: site-media. It is configured public for reading published site assets; uploads/updates/deletes are restricted to each authenticated user's own folder.
- profiles currently allows public SELECT of profile rows (username, full_name, avatar_url). Review whether this public exposure is intended before public launch.
- Two separate migration files both define websites/storage policies (0002_website_builder.sql and 0002_websites_and_storage.sql); reconcile migration history before applying any additional schema changes beyond the new auth hook.
- Live RLS checks against the user's Supabase project have not been run.

## Previous task status
- Existing login/signup/logout code was previously present but not live-tested.
- Real Supabase authentication and SMTP delivery remain untested.
- GitHub Actions build status for the previous auth commit was not confirmed.

## User safety
- Never ask for SMTP App Password in chat. User must paste it only in Supabase.
- Do not ask for Supabase keys or passwords.
- Keep Supabase Auth rate limits enabled.
- Do not enable Confirm email until the code, hook, Gmail SMTP, and email template are ready.

## Remaining project backlog
- Task 1: finish auth configuration and live tests.
- Task 2: create, rename, duplicate, delete websites.
- Task 3: editor edit, drag, image upload, save.
- Task 4: publish, menu links, contact form, messages page.
- Then follow the user's original order for remaining B, D, C, and E tasks.
