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

## Assignment 8 · Read-only Data API

Run [permissions.sql](database/permissions.sql) after seeding, then [verify-permissions.sql](database/verify-permissions.sql). Data API exposure makes the `public` schema reachable. Table grants allow `anon` and `authenticated` to select from the two catalogue tables. RLS policies permit reads of the intentionally public rows. The client roles have no insert, update, or delete privileges. The publishable key identifies a public client. The service-role/secret key can bypass RLS, and the database password grants direct database access. Keep both server-side.

Import the [Postman collection](postman/CampusStore.postman_collection.json). In a local Postman environment set `baseUrl` to the development project URL and `publishableKey` to its publishable key. Run the collection in order. It sends the key as `apikey`, finds actual IDs from the responses, and uses the latest price for the no-op PATCH. A final GET verifies the price. Use Postman Collection Runner or Newman. Keep environment values and unredacted exports outside Git.

The local Supabase run passed all 13 assertions across seven requests. The guest PATCH returned HTTP 401 and PostgreSQL code `42501`. Desk Cable Clips still cost ₹89 on the follow-up GET. See the [effective privileges](evidence/assignment-8/database-privileges.png), [denied request](evidence/assignment-8/denied-write.png), [demo](evidence/assignment-8/demo.mp4), [redacted responses](evidence/assignment-8/redacted-api-results.txt), and [Newman output](evidence/assignment-8/newman-results.txt). At this milestone the app still reads the bundled catalogue.

## Assignment 9 · Live Home categories

Copy [`.env.example`](.env.example) to `.env`. Set `EXPO_PUBLIC_SUPABASE_URL` to your development project URL and `EXPO_PUBLIC_SUPABASE_KEY` to its `sb_publishable_…` key. Expo inlines both values into app bundles. Restart the development server with `npx expo start --clear` when changing the file. Git ignores `.env` and its variants.

The shared [client](utils/supabase.ts) creates one Supabase instance once needed. Home reads `id,name,image` on mount, keeps loading, failure, empty, and success separate, and guards state updates after unmount. It converts each numeric ID to a navigation string. Home still shows the controlled search preview and Clear button. The existing tabs and cards remain in use.

The A9 checkpoint looks up the live category by numeric ID. It matches the original category name or photo filename to keep the original A5 products during migration. New categories show an empty product list at this checkpoint, and changing both matching fields can break the temporary match. A10 moves products to the backend.

See [live Home](evidence/assignment-9/live-home.png), the [controlled empty response](evidence/assignment-9/empty-home.png), [demo](evidence/assignment-9/demo.mp4), and [Expo checks](evidence/assignment-9/expo-checks.txt). The test used the local Supabase Data API and a phone-sized Expo web session. A real database rename was visible on remount, then restored.

## References

- [Assignment brief](https://github.com/mrinal1224/React-Native-2028/blob/main/assignments/2.md) and [Week 3 notes](https://github.com/mrinal1224/React-Native-2028/blob/main/docs-notes/week3.md)
- [Expo SDK 58](https://docs.expo.dev/versions/v58.0.0/), [React Native 0.88 FlatList](https://reactnative.dev/docs/0.88/flatlist), and [Supabase RLS](https://supabase.com/docs/guides/database/postgres/row-level-security)
