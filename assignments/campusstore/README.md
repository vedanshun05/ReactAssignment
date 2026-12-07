# CampusStore

<img src="assets/brand/campusstore-app-icon.png" alt="Ivory tote with an open-book cutout on an emerald background" width="88" />

**Between classes, find what you need.**

CampusStore is an Expo and React Native app for browsing campus essentials at the fictional North Campus Student Centre. The current Home screen puts the slogan in an emerald banner with a mint accent and uses the tote-and-book mark in the header. The same mark is configured for app icons, the splash screen, and the web favicon.

## What you can do

- Browse eight products across Lecture Supplies, Between-Class Snacks, Study Desk, and Refill Essentials.
- Try the assignment’s Home search preview. Typing `bottle` shows **Searching for: bottle** and leaves the category grid in place. Open **Refill Essentials** to find the Steel Water Bottle.
- Open a category to see its product count and two-column grid. **ADD** shows a product-specific **Cart coming soon** alert.

<details>
<summary>CampusStore logo</summary>

The ivory tote and open-book mark was created with the built-in ImageGen tool. The transparent mark, launcher icons, and favicon are in [assets/brand](assets/brand).

> Create one polished, original logo mark for CampusStore, a student essentials shopping app. A minimal flat vector-style emblem in solid warm ivory (#F8F5EB) on a truly transparent square canvas. Combine a campus bookstore tote and an open book in one silhouette: the bag is a single solid softly rounded trapezoid with a thick, softly rounded inverted-U handle, and the open book is formed by a compact, broad cut-out in the middle of the bag, with two symmetrical pages meeting in a distinct central crease. The tote and book should read instantly as one mark, with the visual simplicity of a modern mobile app icon. Center the mark optically and leave generous even clear space. Use filled shapes, smooth crisp outlines and generous negative space that remains legible at 24 pixels. No letters, wording, text, gradients, shadows, extraneous lines, or background tile. The cream mark will be placed on deep emerald #184333.

</details>

## Run locally

Install dependencies from the project directory.

```sh
npm ci
```

- **Android emulator** — Start a virtual device in Android Studio’s Device Manager, then run `npm run android`. If tapping the search field leaves the keyboard hidden, enable **Show on-screen keyboard** in the virtual device’s physical keyboard settings.
- **iOS Simulator** — On a Mac with Xcode and an iOS Simulator runtime installed, run `npm run ios`. [Expo iOS Simulator setup](https://docs.expo.dev/workflow/ios-simulator/)
- **Physical iPhone** — Use a client compatible with Expo SDK 58 and connect it to the project’s development server. [Expo Go compatibility and iPhone setup](https://docs.expo.dev/troubleshooting/expo-go-version-mismatch/#physical-iphone-or-ipad)
- **Web browser** — Run `npm run web` to preview the same catalog in a browser.

Run `npm run typecheck` and `npm run lint` to check the source.

## Screenshot

CampusStore Home and its app-drawer entry on the Pixel 6 Android 15 emulator.

<img src="evidence/current/android-home-and-drawer.png" alt="CampusStore Home on the left, with the CampusStore icon and label in the Android app drawer on the right" width="660" />

## Assignment 1

The static Home screen introduces CampusStore with a campus location, tagline, search field, and “Shop by Category” section. The screen uses a safe area, a scroll view, and native React Native components.

To verify this milestone, launch Home on a narrow phone viewport, check that the app name and search field fit, and type into the field with the keyboard open.

## Assignment 2

Home now has a controlled search field, a Clear button, and a live preview. Category cards come from the typed `Category` array. Each card opens a native alert with its category name.

Type a word, try a whitespace-only value, and tap Clear. The preview appears for nonblank text, and the four cards stay visible. Tap each card to check its alert.

## Assignment 3

Home and Explore are native tabs inside a root Stack. A category card now opens the shared `/category/[id]` screen. The screen reads the ID, looks up the category, and shows its name and a “Products coming next” message. An unknown ID shows “Category not found.”

Open each category and check its title, then go Back to Home and switch to Explore. Open `/category/999` to check the invalid route and its Back button.

## Assignment 4

Four categories now have two products each. Each detail screen filters the typed `Product` array by `categoryId` and renders reusable product cards in a scroll view. ADD shows the selected product’s name and “Cart coming soon.”

Check that every category shows its own two products. Tap ADD on different products and check the name in each alert. Try the unknown ID again.

## Assignment 5

Category details now use a two-column `FlatList`. Its header shows the category and item count. A known category with zero products shows “No products yet.” An unknown ID shows “Category not found.” The ADD alert stays product-specific.

### Navigation

```text
Root Stack
├── (tabs)
│   ├── Home (/)
│   └── Explore (/explore)
└── Category (/category/[id])
```

Home sends the selected category ID to the category route. The route uses `find` to look up the category and `filter` to collect its products. Back returns to Home.

### Source tree

```text
assets/catalog/               Bundled catalog photos
src/
├── app/
│   ├── _layout.tsx           Root Stack
│   ├── (tabs)/
│   │   ├── _layout.tsx       Home and Explore tabs
│   │   ├── index.tsx        Home
│   │   └── explore.tsx
│   └── category/[id].tsx
├── components/
│   ├── app-tabs.tsx
│   ├── app-tabs.web.tsx
│   ├── CategoryCard.tsx
│   └── ProductCard.tsx
├── constants/theme.ts
└── data/
    ├── catalog-images.ts
    ├── categories.ts
    └── products.ts
```

### TypeScript models

```ts
type Category = { id: string; name: string; image: string };

type Product = {
  id: string;
  categoryId: string;
  name: string;
  price: number;
  quantity: string;
  image: string;
};
```

Each `Product.categoryId` matches a `Category.id`. Image strings reference bundled photo keys. The price stays numeric until the card displays it with the ₹ symbol.

### Test scenarios

| Action | Expected result |
| --- | --- |
| Enter `bottle`, enter whitespace only, then clear | A preview appears for `bottle`. Whitespace shows Clear without a preview. Clearing resets the field. All four categories remain. |
| Open each category | The title matches the selected card. Two matching products appear in one row and the header says “2 items.” |
| Tap ADD on each item | The alert title is the selected product’s name and the message says “Cart coming soon.” |
| Go Back, then switch between Home and Explore | Back restores Home. Both tabs are reachable. |
| In a temporary Home button, push `/category/999`, then tap Back | The screen shows “Category not found,” and Back returns to Home. |
| Temporarily omit both products from one existing category, open it, then restore the catalog | The valid category shows “0 items” and “No products yet.” |

### Viva notes

- The search field is controlled because `value` reads `searchQuery` and `onChangeText` updates it.
- `ProductCard` calls `onAdd(product)`. Its prop type ensures the parent receives a `Product`.
- The router passes an ID to `category/[id].tsx`. Each category uses the same screen.
- `FlatList` passes each item to `renderItem`, and `keyExtractor` identifies it by its stable ID.

### Submission evidence

The screenshots and demos were captured on the CampusStore Pixel 6 Android 15 virtual device.

| Version | Screenshots | Demo |
| --- | --- | --- |
| [Assignment 1](https://github.com/vedanshun05/campusstore-mobile/tree/assignment-1) | [Home](evidence/assignment-1/home.png) · [Search field](evidence/assignment-1/search-input.png) | [Video](evidence/assignment-1/demo.mp4) |
| [Assignment 2](https://github.com/vedanshun05/campusstore-mobile/tree/assignment-2) | [Category grid](evidence/assignment-2/home.png) · [Search preview](evidence/assignment-2/search-preview.png) | [Video](evidence/assignment-2/demo.mp4) |
| [Assignment 3](https://github.com/vedanshun05/campusstore-mobile/tree/assignment-3) | [Home](evidence/assignment-3/home.png) · [Category route](evidence/assignment-3/category.png) | [Video](evidence/assignment-3/demo.mp4) |
| [Assignment 4](https://github.com/vedanshun05/campusstore-mobile/tree/assignment-4) | [Home](evidence/assignment-4/home.png) · [ADD alert](evidence/assignment-4/add-alert.png) | [Video](evidence/assignment-4/demo.mp4) |
| [Assignment 5](https://github.com/vedanshun05/campusstore-mobile/tree/assignment-5) | [Home](evidence/assignment-5/home.png) · [Product grid](evidence/assignment-5/product-grid.png) | [Video](evidence/assignment-5/demo.mp4) |

<details>
<summary>Catalog image credits</summary>

I generated one contact sheet with the built-in ImageGen tool and cropped its twelve cells into the JPEGs in [assets/catalog](assets/catalog).

> Create one edge-to-edge 4-column by 3-row contact sheet for a mobile CampusStore catalog, 12 equal square cells, no borders, no gutters, no text, strict exact equal spacing and alignment. Each cell is its own centered realistic overhead studio photograph with full subject within central 70% so it can be cropped independently. Soft daylight and subtle shadows, pale muted solid backgrounds in sage greens, warm cream, ochre, coral. Row 1 left-to-right category group photos: a ruled notebook and pens; roasted chana and peanut chikki; index cards and sticky tabs; a matte steel bottle and bottle brush. Row 2 left-to-right singles: terracotta A5 lined notebook; three black gel pens; a paper cup of roasted chana; stacked square peanut chikki brittle. Row 3 left-to-right singles: stack of off-white lined index cards; muted colorful page-marker sticky tabs; matte sage steel reusable bottle; narrow handled bottle-cleaning brush. Authentic campus store goods, tactile and clean, no writing, no logos, no decorative clutter. Fill each cell background to its edges, every object safely centered in its own cell. Deliver a landscape grid sheet.

</details>
