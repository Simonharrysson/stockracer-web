-- Create a function to get counts securely, bypassing RLS
create or replace function get_platform_stats()
returns json
language plpgsql
security definer
as $$
declare
  game_count integer;
  user_count integer;
  stock_count integer;
begin
  select count(*) into game_count from games;
  select count(*) into user_count from profiles;
  select count(*) into stock_count from symbols;

  return json_build_object(
    'games', game_count,
    'users', user_count,
    'stocks', stock_count
  );
end;
$$;

-- Grant execution to anon (public) and authenticated users
grant execute on function get_platform_stats to anon;
grant execute on function get_platform_stats to authenticated;
