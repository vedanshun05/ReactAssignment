# Hosted CampusStore verification

The `campusstore-dev` project runs on Supabase Free in Mumbai. The repository schema, seed, SQL exercises, and read policies were applied to its PostgreSQL database.

## Catalogue and permissions

| Category | Products |
| --- | ---: |
| Lecture Supplies | 3 |
| Between-Class Snacks | 3 |
| Study Desk | 3 |
| Refill Essentials | 3 |
| Residence Essentials | 3 |

Both tables have row-level security enabled. The `anon` and `authenticated` roles can select from `public.category` and `public.products`. Neither role has insert, update, or delete privileges. Each table has one SELECT policy for those roles.

The legacy API keys are disabled and the legacy HS256 signing key is revoked. ES256 remains active. The app and collection use the project’s publishable key.

## Postman collection run with Newman

All 13 assertions passed after the legacy key revocation.

| Request | HTTP | Result |
| --- | ---: | --- |
| GET all categories | 200 | 5 categories |
| GET all products | 200 | 15 products |
| GET products by generated category ID | 200 | 3 matching products |
| GET products under ₹100, cheapest first | 200 | 12 matching products |
| GET product price before PATCH | 200 | A5 Ruled Notebook cost ₹79 |
| PATCH same price as guest | 401 | PostgreSQL permission error `42501` |
| GET same product after PATCH | 200 | A5 Ruled Notebook still cost ₹79 |

## Expo web

Home loaded categories from the hosted Data API. Each of the five category routes returned HTTP 200 for its server-filtered product request and displayed three matching cards. The test also verified Back navigation, the Home search preview and Clear, and the missing-category screen.
