-- Run as the project owner to inspect the effective privileges of the API roles.
select roles.role_name, tables.table_name,
  has_table_privilege(roles.role_name, tables.table_name, 'SELECT') as can_select,
  has_table_privilege(roles.role_name, tables.table_name, 'INSERT') as can_insert,
  has_table_privilege(roles.role_name, tables.table_name, 'UPDATE') as can_update,
  has_table_privilege(roles.role_name, tables.table_name, 'DELETE') as can_delete,
  pg_class.relrowsecurity as rls_enabled
from (values ('anon'), ('authenticated')) as roles(role_name)
cross join (values ('public.category'), ('public.products')) as tables(table_name)
join pg_class on pg_class.oid = tables.table_name::regclass
order by roles.role_name, tables.table_name;

select tablename, policyname, roles, cmd, qual
from pg_policies
where schemaname = 'public' and tablename in ('category', 'products')
order by tablename, policyname;
