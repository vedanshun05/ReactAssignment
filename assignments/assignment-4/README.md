# CampusStore · Accounts and profiles

[Repository](https://github.com/vedanshun05/ReactAssignment) · [Course requirements](https://github.com/mrinal1224/React-Native-2028/blob/main/assignments/4.md) · [Cart milestones](../assignment-3/README.md) · [Screenshots and checks](evidence/README.md) · [70-second final demo](evidence/assignment-20/demo.mp4?raw=true)

<img src="evidence/assignment-20/basket.png" alt="Guest basket with two products" width="240"> <img src="evidence/assignment-20/profile.png" alt="Verified disposable student profile" width="240">

## Run a fresh copy

1. From the repository root, open `assignments/assignment-4`. Use Node 22.14+ and run `npm ci`.
2. In an empty Supabase development project, run [schema](database/schema.sql), [seed](database/seed.sql), then [permissions](database/permissions.sql) in SQL Editor. Enable the Data API for the public schema. An existing A10 project can reuse its tables and data.
3. Enable email/password Auth. For an immediate session use a separate classroom project with email confirmation off. With confirmation on, follow the email instructions before signing in. Keep production authentication settings intact.
4. Use only one active environment file. Copy [.env.example](.env.example) to `.env`. Set `EXPO_PUBLIC_SUPABASE_URL` and `EXPO_PUBLIC_SUPABASE_KEY` to the project URL and publishable key. Both are visible in Expo bundles. Never use an admin key or database password. Restart Expo with `npx expo start --clear` after changes.
5. Run `npm start` for a compatible SDK 58 Expo Go client, or `npm run web`. For local Supabase on the Android emulator, use `adb reverse tcp:54321 tcp:54321` and `http://127.0.0.1:54321`. Use the local project's own publishable key.
6. Run `npm run lint`, `npx tsc --noEmit` and `npm test`. Use [verify-schema.sql](database/verify-schema.sql) and [verify-permissions.sql](database/verify-permissions.sql) to check the database. The [Postman collection](postman/CampusStore.postman_collection.json) takes local variables `baseUrl` and `publishableKey`.

## Navigation and state

```text
CartProvider → root Stack
  ├─ (tabs) → Home ⇄ Explore
  │           ├─ category/[id] → product cards
  │           ├─ /cart ← View Cart from Home or category
  │           └─ /profile → session check → getUser → verified profile
  └─ /signup ← guest or logout
       ├─ signed in with session → replace with /profile
       └─ no session → stay on form
```

The public category table has a generated integer ID, unique name, image and timestamp. Each product belongs to one category through products.category_id. The foreign key restricts deletion of referenced categories. Products store a nonnegative decimal price, image and pack description. Both tables use RLS and grant SELECT to anon and authenticated. Client roles have no catalogue write privileges.

The catalogue normalizes IDs to strings. The shared cart stores one product snapshot and count per ID. Product quantity describes a pack. Count tracks how many packs the shopper selected. Cards, the floating summary and cart rows read the same state. The provider derives totals in paise. Adding a product never writes to the database.

## A16 · Account form

Home opens /signup. Signup checks a trimmed name and email, an eight-character minimum and exact confirmation. Sign-in requires an email and a nonempty password. Passwords are never trimmed. Mode changes discard sensitive fields and feedback. A16 validates locally only.

## A17 · Auth

The form sends email and password to Supabase Auth. Signup includes the trimmed full_name in user metadata. A synchronous guard and disabled controls protect against overlapping submissions. Only a session opens the profile route. A confirmation-required response leaves the user on the form with instructions.

## A18 · Protected profile

The account icon opens /profile. The screen checks getSession on focus and redirects guests. getUser verifies the user with the server before any details appear. Only display fields reach the UI. Missing metadata falls back to Campus shopper. The client guard controls navigation, while table grants and row-level security enforce database access.

## A19 · Session lifetime

The SDK uses AsyncStorage on native and browser storage on web. The root listener starts native refresh on foreground and stops it in the background. The SDK manages the session. AsyncStorage is unencrypted classroom storage and needs further security work before production. A cold launch can restore a session but always starts a fresh in-memory basket. Sign Out ends only the current session. Signing out or changing accounts clears the basket. A failed logout offers another attempt.

## A20 · Integration and verification

| Check | Observed result |
| --- | --- |
| Fresh local Supabase project | Five categories, 15 products. Seven schema checks passed, plus 13 assertions across seven Newman requests. |
| Guest and authenticated access | Both roles read both tables. Same-name PATCH returned 401 for guests and 403 for signed-in users. Re-reads matched the original rows. [API results](evidence/assignment-20/roles.txt) · [SQL privileges](evidence/assignment-20/permissions.txt) |
| Guest shopping through logout | The basket went from ₹223 to ₹144 after one decrement. Signing up preserved ₹144 on Home. Signing out cleared it. |
| Authentication | Real signup, incorrect credentials, returning sign-in, session reload, two users and logout passed. Test identities were checked against local Supabase Auth records. |
| Controlled failures | Missing key, offline reads, no-session signup, failed logout and a rejected profile check showed the intended recovery states. [Observed cases](evidence/assignment-20/checks.txt) |
| [Android API 35](evidence/README.md#android--expo-go-on-api-35) | Expo Go restored the same profile after a force-stop. Sign Out cleared the two-item ₹130 basket and returned to signup. |
| Static checks | ESLint, TypeScript and seven automated cart and form tests passed. Expo web export succeeded. |

A failed Home request previously required a remount. Retry now starts a fresh read without discarding search text or cart state. The browser test aborted the first request, restored connectivity and confirmed that the categories returned. The profile also guards repeated logout attempts and rechecks the session on focus.

### Limits

The search box previews text. Images depend on external URLs and some rows use labeled placeholders. The basket is temporary, with no checkout, orders or payments. Confirmation email delivery and production security are outside this project. The lockfile update resolved the critical cross-spawn finding. Three moderate npm audit findings remain in Expo's minimatch dependency chain.
