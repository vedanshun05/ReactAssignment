# CampusStore · Week 3

CampusStore is a campus essentials catalogue for North Campus · Student Centre. This is the continuation of the [Week 2 app](../assignment-1/README.md) in the [same GitHub repository](https://github.com/vedanshun05/ReactAssignment). Each tag captures the app and database files at that milestone.

## Assignment 6 · Relational schema

Apply [schema.sql](database/schema.sql) once in the SQL Editor of your own Supabase development project. In Data API settings, enable the API and expose the `public` schema. Open Table Editor to inspect `category` and `products`. The tables start with row-level security (RLS) enabled and no catalogue privileges for the client roles.

Each category has one generated integer primary key and a unique name. A product has its own generated key and a required `category_id` pointing to exactly one category. One category can have many products or none. PostgreSQL rejects deleting a category that still has products. Prices use `numeric(10, 2)` for exact rupee amounts, and `quantity` is text so it can describe pack sizes such as `120 pages` or `650 mL`.

Run [verify-schema.sql](database/verify-schema.sql) to check identity generation, uniqueness, required fields, price and foreign-key constraints, restricted deletion, and RLS. It rolls back test rows. Identity sequences advance even when rows are rolled back, so later scripts resolve category IDs from names.

At this milestone the Expo app still reads the Week 2 local catalogue. To run it, install Node.js 22.14+ and run `npm ci` followed by `npm start` from this folder. Use `npm run android`, `npm run ios`, or `npm run web` to open the app for the chosen platform. Run `npm run lint` and `npm run typecheck` for the same static checks used during development.

Evidence from the local Supabase CLI development project includes the [Table Editor](evidence/assignment-6/table-editor.png), [constraint checks screenshot](evidence/assignment-6/schema-checks.png), [demo](evidence/assignment-6/demo.mp4), and [PostgreSQL output](evidence/assignment-6/schema-checks.txt). The local Data API configuration exposes the public schema. The existing app passed lint, type checking, and the Expo web search, category and invalid-route checks before the migration.

## Assignment 7 · Campus catalogue and SQL exercises

In Table Editor, choose `public.category`, select **Insert row**, and add **Residence Essentials** with image `https://placehold.co/640x440/E6F1EB/164939.jpg?text=Residence+Essentials`. Leave the generated ID and timestamp at their defaults. Next run [seed.sql](database/seed.sql). The seed adds the other four categories and all 15 products, using category names to look up generated IDs. It also works on a fresh database. The unique names and category/name pairs prevent duplicate rows on a rerun.

Run [queries.sql](database/queries.sql) in SQL Editor. The recorded dataset has five categories with three products apiece. The Lecture Supplies filter returns the notebook, gel pens, and graph paper pad. The case-insensitive bottle search returns three results, and the price filter returns 12 products under ₹100. The left join returns zero for an empty category in a rollback-only test. The targeted update changes only the image of **Graph Paper Pad**. The Expo app still uses the Week 2 catalogue.

See the [manual insert](evidence/assignment-7/manual-insert.png), [query results screenshot](evidence/assignment-7/query-results.png), [demo](evidence/assignment-7/demo.mp4), and [complete SQL output](evidence/assignment-7/query-results.txt), captured on the local Supabase project.

## References

- [Assignment brief](https://github.com/mrinal1224/React-Native-2028/blob/main/assignments/2.md) and [Week 3 notes](https://github.com/mrinal1224/React-Native-2028/blob/main/docs-notes/week3.md)
- [Expo SDK 58](https://docs.expo.dev/versions/v58.0.0/), [React Native 0.88 FlatList](https://reactnative.dev/docs/0.88/flatlist), and [Supabase RLS](https://supabase.com/docs/guides/database/postgres/row-level-security)
