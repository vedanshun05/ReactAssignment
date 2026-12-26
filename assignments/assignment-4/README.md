# CampusStore · Accounts and profiles

[Repository](https://github.com/vedanshun05/ReactAssignment) · [Course requirements](https://github.com/mrinal1224/React-Native-2028/blob/main/assignments/4.md) · [Cart milestones](../assignment-3/README.md)

Use Node 22.14+ and run `npm ci`. Run the schema, seed and permissions SQL in database/ in that order in a fresh Supabase development project. Enable the Data API for public. Copy .env.example to .env, supply the URL and publishable key, and run `npm start`. Use `npm run web` for the browser.

## A16 · Account form

Home opens /signup. Signup checks a trimmed name and email, an eight-character minimum and exact confirmation. Sign-in requires an email and a nonempty password. Passwords are never trimmed. Mode changes discard sensitive fields and feedback. A16 validates locally only.

## A17 · Auth

The form sends email and password to Supabase Auth. Signup includes the trimmed full_name in user metadata. A synchronous guard and disabled controls protect against overlapping submissions. Only a session opens the profile route. A confirmation-required response leaves the user on the form with instructions.

## A18 · Protected profile

The account icon opens /profile. The screen checks getSession on focus and redirects guests. getUser verifies the user with the server before any details appear. Only display fields reach the UI. Missing metadata falls back to Campus shopper. The client guard controls navigation, while table grants and row-level security enforce database access.
