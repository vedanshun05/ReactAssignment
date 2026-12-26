# Assignment 3 · CampusStore evidence

[Project and setup](../README.md) · [Repository](https://github.com/vedanshun05/ReactAssignment)

The recordings use a 390 × 844 Expo web viewport and a fresh local Supabase project. Playback speed is adjusted for the demo lengths. Additional checks use a 320 × 620 viewport. The catalogue and accounts come from the local API. Fault tests intercept individual requests as described below. Names and example.com addresses belong to disposable test users. All password fields are masked.

| Milestone | Screenshots | Demo | Results |
| --- | --- | --- | --- |
| [11 · Shared basket](https://github.com/vedanshun05/ReactAssignment/tree/assignment-11/assignments/assignment-3) | [Returned](assignment-11/returned.png) · [Selected](assignment-11/selected.png) | [38 s](assignment-11/demo.mp4?raw=true) | [Checks](assignment-11/checks.txt) |
| [12 · Quantity control](https://github.com/vedanshun05/ReactAssignment/tree/assignment-12/assignments/assignment-3) | [Returned](assignment-12/returned.png) · [Selected](assignment-12/selected.png) | [38 s](assignment-12/demo.mp4?raw=true) | [Checks](assignment-12/checks.txt) |
| [13 · Floating summary](https://github.com/vedanshun05/ReactAssignment/tree/assignment-13/assignments/assignment-3) | [Returned](assignment-13/returned.png) · [Selected](assignment-13/selected.png) | [38 s](assignment-13/demo.mp4?raw=true) | [Checks](assignment-13/checks.txt) |
| [14 · Cart review](https://github.com/vedanshun05/ReactAssignment/tree/assignment-14/assignments/assignment-3) | [Basket](assignment-14/basket.png) · [Empty](assignment-14/empty.png) · [Selected](assignment-14/selected.png) | [38 s](assignment-14/demo.mp4?raw=true) | [Checks](assignment-14/checks.txt) |
| [15 · Shopping regression](https://github.com/vedanshun05/ReactAssignment/tree/assignment-15/assignments/assignment-3) | [Basket](assignment-15/basket.png) · [Empty](assignment-15/empty.png) · [Selected](assignment-15/selected.png) | [70 s](assignment-15/demo.mp4?raw=true) | [Checks](assignment-15/checks.txt) |

## Observed results

### A11 · Shared basket

- Empty counts → two notebooks → add snack in another category → notebook count still 2.

### A12 · Quantity control

- ADD → 1 → 2 → 1 → ADD. Five rapid increases after re-adding produced 6, still 6 on return.

### A13 · Floating summary

- ₹79 × 2 + ₹65 = ₹223.00. View Cart and Back retained 3 units. Decrement gave ₹144.00 on Home. Final removals hid the bar.

### A14 · Cart review

- Line ₹158 → ₹237 → ₹158. Removed notebook row, other lines intact. Cancel kept cart, confirm emptied it. Start Shopping restored ADD.

### A15 · Shopping regression

- Line ₹158 → ₹237 → ₹158. Removed notebook row, other lines intact. Cancel kept cart, confirm emptied it. Start Shopping restored ADD.
- Three products from two categories, 4 units ₹258.00. Cart, Home and category agreed after removal. Re-add worked and reload reset the basket.
- 320px width: search preview, Clear, Explore/Home, odd grid and last product reachable above bar.
- Controlled two-row and empty product responses, aborted product fetch and malformed/unknown IDs all produced their respective states.
- Aborted Home request showed read error. Missing client key gave setup instructions.

## Additional cart tests

Run `npm test` in the A15 snapshot or the latest app. All five cart tests passed. Two ₹50 notebooks shared a row, and a different ID with the same name stayed separate. An unknown decrement left the original array untouched. Two notebooks and a ₹30 pen produced ₹130, then ₹80 after one decrement. Two ₹80 units and three ₹25 units produced ₹235, then ₹75 after removing the first row. Three ₹0.10 units produced ₹0.30.

The UI run used the seeded catalogue prices. The two-product grid test shortened the API response in the browser. The empty and failed reads used controlled responses. The actual cart operations only changed React state.
