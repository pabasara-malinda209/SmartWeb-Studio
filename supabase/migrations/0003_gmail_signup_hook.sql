-- SmartWeb Studio: allow only Gmail addresses at the Supabase Auth boundary.
-- Run this SQL in Supabase SQL Editor, then enable the Before User Created hook.

create or replace function public.hook_allow_gmail_signup(event jsonb)
returns jsonb
language plpgsql
as $$
declare
  signup_email text;
begin
  signup_email := lower(trim(coalesce(event->'user'->>'email', '')));

  if signup_email !~ '^[a-z0-9._%+-]+@gmail\\.com$' then
    return jsonb_build_object(
      'error',
      jsonb_build_object(
        'http_code', 403,
        'message', 'Only @gmail.com email addresses are allowed.'
      )
    );
  end if;

  return '{}'::jsonb;
end;
$$;

grant execute on function public.hook_allow_gmail_signup(jsonb) to supabase_auth_admin;
revoke execute on function public.hook_allow_gmail_signup(jsonb) from authenticated, anon, public;
