# CampusStore · Week 3

CampusStore is a campus essentials catalogue for North Campus · Student Centre. This is the continuation of the [Week 2 app](../assignment-1/README.md) in the [same GitHub repository](https://github.com/vedanshun05/ReactAssignment). Each tag captures the app and database files at that milestone.

## Submission evidence

<img src="evidence/assignment-9/live-home.png" alt="CampusStore Home with categories loaded from Supabase" width="255" /> <img src="evidence/assignment-10/odd-product-grid.png" alt="Lecture Supplies with three products in a two-column grid" width="255" />

| Milestone | Screenshots | Demo | Test results |
| --- | --- | --- | --- |
| [6 · Relational schema](https://github.com/vedanshun05/ReactAssignment/tree/assignment-6/assignments/assignment-2) | [Table Editor](evidence/assignment-6/table-editor.png) · [Schema checks](evidence/assignment-6/schema-checks.png) | [MP4, 46 s](evidence/assignment-6/demo.mp4?raw=true) | [PostgreSQL output](evidence/assignment-6/schema-checks.txt) |
| [7 · Catalogue seed and SQL](https://github.com/vedanshun05/ReactAssignment/tree/assignment-7/assignments/assignment-2) | [Manual insert](evidence/assignment-7/manual-insert.png) · [Query results](evidence/assignment-7/query-results.png) | [MP4, 45 s](evidence/assignment-7/demo.mp4?raw=true) | [SQL output](evidence/assignment-7/query-results.txt) |
| [8 · Read-only Data API](https://github.com/vedanshun05/ReactAssignment/tree/assignment-8/assignments/assignment-2) | [Database privileges](evidence/assignment-8/database-privileges.png) · [Denied write](evidence/assignment-8/denied-write.png) | [MP4, 47 s](evidence/assignment-8/demo.mp4?raw=true) | [Newman run](evidence/assignment-8/newman-results.txt) · [Redacted API responses](evidence/assignment-8/redacted-api-results.txt) |
| [9 · Live Home categories](https://github.com/vedanshun05/ReactAssignment/tree/assignment-9/assignments/assignment-2) | [Live Home](evidence/assignment-9/live-home.png) · [Empty Home](evidence/assignment-9/empty-home.png) | [MP4, 39 s](evidence/assignment-9/demo.mp4?raw=true) | [Expo checks](evidence/assignment-9/expo-checks.txt) |
| [10 · Live products and grid](https://github.com/vedanshun05/ReactAssignment/tree/assignment-10/assignments/assignment-2) | [Odd product grid](evidence/assignment-10/odd-product-grid.png) · [Empty category](evidence/assignment-10/empty-category.png) | [MP4, 35 s](evidence/assignment-10/demo.mp4?raw=true) | [Expo web](evidence/assignment-10/expo-web-checks.txt) · [Android](evidence/assignment-10/expo-android-checks.txt) |

[Evidence index](evidence/README.md) · [Hosted verification report](evidence/hosted-verification.md)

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

## Assignment 10 · Live product catalogue

Home opens `category/[id]` in the root Stack. The category route loads its category and the matching products concurrently. It uses `maybeSingle()` for the category and filters products in Supabase by `category_id`. A new route ID starts a fresh load, and results from a route that has closed are ignored. Numeric IDs become strings for navigation and card keys, and prices stay numeric for display.

The category screen distinguishes loading, read failures, unknown IDs, and valid categories without products. The two-column `FlatList` uses a blank layout cell on odd rows to keep card widths equal. The header counts products. ADD shows the selected product’s name and “Cart coming soon.” Home keeps its search preview, Clear, and Home/Explore tabs.

```text
assignments/assignment-2/
├── database/          Schema, seed, exercises, grants, and verification SQL
├── evidence/          Screenshots, demos, and test results
├── postman/           Read-only API collection
├── utils/supabase.ts  Expo client configuration
├── src/
│   ├── app/           Expo Router Stack, tabs, and category/[id]
│   ├── components/    Reusable CategoryCard and ProductCard
│   └── types/         Category and Product models
└── .env.example       Blank public environment placeholders
```

### Run the live app

From this folder, use Node.js 22.14 LTS or newer supported by Expo SDK 58. Run `npm ci`, then copy `.env.example` to `.env` and fill it as described in Assignment 9. In your Supabase development project, apply `schema.sql` once, then `seed.sql` and `permissions.sql` in that order. Run `npm start` to open Expo Go, or `npm run android` or `npm run web` for a specific target.

To reproduce the local test, start a Supabase CLI development project with Docker in a separate folder. Apply the same SQL in its Studio SQL Editor. Use the local project URL and publishable key reported by `supabase status`. For an Android emulator, forward the local API port with `adb reverse tcp:54321 tcp:54321` and use `http://127.0.0.1:54321` as the project URL.

The original photos use public HTTPS URLs pinned to the Week 2 Git commit. New rows use temporary raster placeholders labeled with product names. Both image hosts require network access. Change a broken or temporary URL in the database to replace it on the next category load.

### Verification

| Scenario | Observed result |
| --- | --- |
| Open all five seeded categories | Each request filters by its generated ID. Each route shows exactly three matching products. |
| Open an odd-count category | The last card matches the first-row widths, and the header counts three products. |
| Open an empty category, an unused numeric ID, and a malformed ID | The empty category shows “0 items” and “No products yet.” Unknown and malformed IDs show “Category not found.” |
| Delay a product read, then simulate a failed read | The loading indicator and the request error appear as separate states. |
| Rename a product and insert a temporary product in Supabase | Both changes appear on reopening the category. The test restores the original catalogue. |
| Tap ADD, use Back, change tabs, and use Home search | Android shows a product-specific alert. Back and tabs work, and Home still previews and clears text. |

See the [odd product grid](evidence/assignment-10/odd-product-grid.png), [empty category](evidence/assignment-10/empty-category.png), [demo](evidence/assignment-10/demo.mp4), [Expo web checks](evidence/assignment-10/expo-web-checks.txt), and [Android checks](evidence/assignment-10/expo-android-checks.txt). The database, API checks, and Expo demos use a local Supabase development project.

### Hosted development verification

The final Expo app was also verified against the hosted Supabase project `campusstore-dev`. The hosted run checked the catalogue counts, read-only permissions, Postman requests, and all five Expo web category routes. See the [hosted verification report](evidence/hosted-verification.md) for the results.

## References

- [Assignment brief](https://github.com/mrinal1224/React-Native-2028/blob/main/assignments/2.md) and [Week 3 notes](https://github.com/mrinal1224/React-Native-2028/blob/main/docs-notes/week3.md)
- [Expo SDK 58](https://docs.expo.dev/versions/v58.0.0/), [Expo environment variables](https://docs.expo.dev/guides/environment-variables/), and [Expo Router parameters](https://docs.expo.dev/router/reference/url-parameters/)
- [React effect cleanup](https://react.dev/reference/react/useEffect#fetching-data-with-effects) and [React Native 0.88 FlatList examples](https://reactnative.dev/docs/0.88/flatlist)
- [Supabase Data API grants and policies](https://supabase.com/docs/guides/api/securing-your-api), [Supabase API keys](https://supabase.com/docs/guides/getting-started/api-keys), and [Supabase maybeSingle](https://supabase.com/docs/reference/javascript/maybesingle)
- [Postman Newman collection runner](https://learning.postman.com/docs/reference/newman-cli/command-line-integration-with-newman/)
