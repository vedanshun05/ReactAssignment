# Assignment 4 · CampusStore evidence

[Project and setup](../README.md) · [Repository](https://github.com/vedanshun05/ReactAssignment)

The recordings use a 390 × 844 Expo web viewport and a fresh local Supabase project. Playback speed is adjusted for the demo lengths. Additional checks use a 320 × 620 viewport. The catalogue and accounts come from the local API. Fault tests intercept individual requests as described below. Names and example.com addresses belong to disposable test users. All password fields are masked.

| Milestone | Screenshots | Demo | Results |
| --- | --- | --- | --- |
| [16 · Account forms](https://github.com/vedanshun05/ReactAssignment/tree/assignment-16/assignments/assignment-4) | [Guest](assignment-16/guest.png) · [Signin](assignment-16/signin.png) · [Validation](assignment-16/validation.png) | [38 s](assignment-16/demo.mp4?raw=true) | [Checks](assignment-16/checks.txt) |
| [17 · Supabase Auth](https://github.com/vedanshun05/ReactAssignment/tree/assignment-17/assignments/assignment-4) | [Accepted](assignment-17/accepted.png) · [Guest](assignment-17/guest.png) · [Rejected](assignment-17/rejected.png) | [38 s](assignment-17/demo.mp4?raw=true) | [Checks](assignment-17/checks.txt) |
| [18 · Protected profile](https://github.com/vedanshun05/ReactAssignment/tree/assignment-18/assignments/assignment-4) | [Guest](assignment-18/guest.png) · [Profile](assignment-18/profile.png) · [Retry](assignment-18/retry.png) | [38 s](assignment-18/demo.mp4?raw=true) | [Checks](assignment-18/checks.txt) |
| [19 · Session and logout](https://github.com/vedanshun05/ReactAssignment/tree/assignment-19/assignments/assignment-4) | [Guest](assignment-19/guest.png) · [Profile](assignment-19/profile.png) · [Second](assignment-19/second.png) · [Signed Out](assignment-19/signed-out.png) | [38 s](assignment-19/demo.mp4?raw=true) | [Checks](assignment-19/checks.txt) |
| [20 · Integrated app](https://github.com/vedanshun05/ReactAssignment/tree/assignment-20/assignments/assignment-4) | [Basket](assignment-20/basket.png) · [Guest](assignment-20/guest.png) · [Profile](assignment-20/profile.png) · [Signed Out](assignment-20/signed-out.png) | [70 s](assignment-20/demo.mp4?raw=true) | [Checks](assignment-20/checks.txt) |

## Observed results

### A16 · Account forms

- Blocked blank name, malformed email, short and mismatched passwords. Masked input reset on switching modes. Sign-in passed local checks without confirmation.

### A17 · Supabase Auth

- Invalid credentials stayed on form.
- New disposable signup returned a real session and opened the A17 placeholder.

### A18 · Protected profile

- Guest redirected to signup. Real signup displayed verified trimmed name, initials and matching synthetic email.
- Offline user lookup hid profile, Retry restored it.

### A19 · Session and logout

- Guest redirected to signup. Real signup displayed verified trimmed name, initials and matching synthetic email.
- Session survived reload and getUser reverified the same identity.
- Guest basket survived signup and Home navigation. Logout returned to signup. Empty basket on Home, protected deep link redirected.
- Second signup displayed only the second profile.

### A20 · Integrated app

- Guest redirected to signup. Real signup displayed verified trimmed name, initials and matching synthetic email.
- Guest basket survived signup and Home navigation. Logout returned to signup. Empty basket on Home, protected deep link redirected.
- Returning sign-in and second logout worked.
- 320px width: search preview, Clear, Explore/Home, odd grid and last product reachable above bar.
- Controlled two-row and empty product responses, aborted product fetch and malformed/unknown IDs all produced their respective states.
- Home Retry recovered after a failed request.
- Aborted Home request showed read error. Missing client key gave setup instructions.
- Delayed signup with a user but no session stayed on signup. One request, cleared password, confirmation notice.
- Wrong credentials and offline sign-in both showed errors without opening profile.
- Session reverified after reload. Controlled logout failure kept the profile and offered another attempt.
- Logout retry, Back, direct /profile and second account showed no previous identity.
- Simulated 401 from user verification hid protected identity.

## Database verification

The test project ran the tracked schema, seed, schema checks, permissions and privilege checks. Local Auth records were present in auth.users. Both roles fetched five categories and fifteen products. A same-value PATCH was denied on both tables and each re-read matched the original row. See the [SQL privilege report](assignment-20/permissions.txt) and [API results](assignment-20/roles.txt).

## Earlier submission review

All ten prior tags resolved on origin. The A1–A5 snapshots contain the Home, controlled search, dynamic route, filtered cards and FlatList progression. The A6–A10 snapshots include the SQL, API collection, live category migration and live product grid. The ten previous recordings were readable. The A10 checkout passed lint and TypeScript. Read-only requests to the hosted catalogue returned five categories with three matching products each. The local rerun passed all seven schema checks and 13 Newman assertions. Historical UI demos were inspected. The individual historical builds were not rerun.

## Android · Expo Go on API 35

The native run used a clean copy of the same source with only the local project credentials. The floating gear belongs to Expo Go.

1. Loaded the [live catalogue](assignment-20/native-catalogue.png) and created a disposable [test profile](assignment-20/native-profile.png).
2. Force-stopped Expo Go and cold-launched the project. Opening Account showed the [same verified user](assignment-20/native-restored.png) without re-entering credentials.
3. Added two Black Gel Pen Sets. [Home showed two items and ₹130](assignment-20/native-cart.png).
4. Signed out, saw the [empty account form](assignment-20/native-logout.png) and pressed Android Back. [Home had no basket summary](assignment-20/native-after.png).
