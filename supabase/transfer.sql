-- Secure peer-to-peer transfer between AR Global accounts
create or replace function public.ar_transfer(p_to_email text, p_amount numeric, p_note text default null)
returns json language plpgsql security definer set search_path = public as $fn$
declare
  v_from uuid := auth.uid();
  v_to uuid;
  v_bal numeric;
  v_cur text;
  v_from_email text;
begin
  if v_from is null then raise exception 'Not signed in'; end if;
  if p_amount is null or p_amount <= 0 then raise exception 'Enter a valid amount'; end if;
  select id into v_to from public.profiles where lower(email) = lower(trim(p_to_email));
  if v_to is null then raise exception 'No AR Global account found for that email'; end if;
  if v_to = v_from then raise exception 'You cannot send money to yourself'; end if;
  select balance, currency, email into v_bal, v_cur, v_from_email from public.profiles where id = v_from;
  if v_bal < p_amount then raise exception 'Insufficient balance'; end if;
  update public.profiles set balance = balance - p_amount where id = v_from;
  update public.profiles set balance = balance + p_amount where id = v_to;
  insert into public.transactions (user_id, kind, amount, currency, counterparty, status) values
    (v_from, 'sent', p_amount, v_cur, p_to_email, 'completed'),
    (v_to, 'received', p_amount, v_cur, v_from_email, 'completed');
  return json_build_object('ok', true);
end; $fn$;

grant execute on function public.ar_transfer(text, numeric, text) to authenticated;
