-- GADMS rename migration: purani gdms_* tables -> gadms_* (sirf agar purana SQL run hua tha)
-- Supabase SQL Editor me run karein. Data mehfooz rehta hai. Safe to re-run.
do $$
declare r record;
begin
  for r in select tablename from pg_tables
           where schemaname = 'public' and tablename like 'gdms\_%'
  loop
    if not exists (select 1 from pg_tables where schemaname='public'
                   and tablename = 'gadms' || substring(r.tablename from 5)) then
      execute format('alter table public.%I rename to %I',
                     r.tablename, 'gadms' || substring(r.tablename from 5));
    end if;
  end loop;
end $$;
-- Settings keys bhi naye naam par
update public.settings set key = replace(key, 'gdms_', 'gadms_')
 where key like 'gdms\_%' or key like 'owner_gdms\_%';
