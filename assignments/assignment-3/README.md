# CampusStore · Shared cart

[Open the A15 source snapshot](https://github.com/vedanshun05/ReactAssignment/tree/assignment-15/assignments/assignment-3) · [Continue to the account app](../assignment-4/README.md)

[Repository](https://github.com/vedanshun05/ReactAssignment) · [Course brief](https://github.com/mrinal1224/React-Native-2028/blob/main/assignments/3.md) · [Previous milestone](../assignment-2/README.md)

Use Node 22.14+ and run `npm ci` here. In an empty development Supabase project run `database/schema.sql`, `database/seed.sql` and `database/permissions.sql` in order. Enable Data API access to public. Copy `.env.example` to `.env` and fill in the project URL and publishable key. Run `npm start` for Expo Go or `npm run web`. Use `npm test`, `npm run lint` and `npm run typecheck` to check changes.

## A11 · Shared state

The root CartProvider owns one CartItem[] across tabs and stack screens. Each row holds a Product and a selected count. Product.quantity describes one pack, such as 120 pages. addToCart creates a row or increments the existing one by string ID. getProductCount returns zero for absent IDs. Functional updates receive the latest array, so repeated presses compose. A full restart discards this in-memory state. No operation writes to Supabase.

## A12 · Quantity controls

QuantityControl reads the shared count each render. A zero count shows ADD. The plus button adds one, and decrementQuantity drops one unit, removes the last unit or ignores an unknown ID.

## A13 · Cart summary

The provider derives units and value with reduce on every change. Prices are counted in paise. The reusable bar sits below the scrollable area on Home and category screens, above the tabs or bottom inset. It opens /cart and disappears when there are no rows.

## A14 · Review the cart

The /cart FlatList keys rows by product ID and shares QuantityControl with the cards. removeFromCart removes one complete line. Clear Cart asks before clearCart empties the basket. Start Shopping returns to Home.

## A15 · Shopping flow

Home → category → View Cart → Back keeps the same provider. Start Shopping dismisses the cart to Home. Switching categories preserves every selected ID. The two-column list keeps its blank cell on odd rows. The bar occupies its own space so the last product can scroll above it.

The robustness pass keeps all intermediate arithmetic in integer paise until display. The fractional-price test covers three ₹0.10 units, which yield ₹0.30. Narrow controls reserve 44 points for each press target. The catalogue still has independent failure, unknown category and empty states. Search previews input, and the cart stores the price at first add for the current session.

[Milestone screenshots, demos and regression matrix on main](https://github.com/vedanshun05/ReactAssignment/tree/main/assignments/assignment-3/evidence)
