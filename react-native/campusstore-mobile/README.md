# CampusStore

A campus-essentials browsing app built with Expo, React Native and TypeScript for the React Native course. Students can browse stationery, snacks, study gear, bottles and room essentials. It is a browsing interface only: there is no cart, login, backend or storage.

The app was built as five assignments in this one repository. Each milestone is a commit with a tag, `assignment-1` to `assignment-5`.

## Run

```bash
npm install
npx expo start
```

Scan the QR code with Expo Go, or press `a` (Android emulator), `i` (iOS simulator) or `w` (browser).

## Navigation flow

```text
Root Stack (src/app/_layout.tsx)
├── (tabs)                     header hidden
│   ├── Home     /             search + category grid
│   └── Explore  /explore
└── category/[id]              pushed on top of the tabs, has a Back button
        ├── id matches a category with products  -> two-column product list
        ├── id matches a category with none      -> "Nothing here yet"
        └── id matches nothing (e.g. 999)        -> "Category not found"
```

Tapping a category card on Home calls `router.push({ pathname: '/category/[id]', params: { id: category.id } })`. Back returns to Home with the tabs still in place.

## Folder tree

```text
src/
  app/
    _layout.tsx            root Stack
    (tabs)/
      _layout.tsx          tab navigator
      index.tsx            Home
      explore.tsx          Explore
    category/
      [id].tsx             dynamic category screen
  components/
    CategoryCard.tsx
    ProductCard.tsx
    app-tabs.tsx           native tabs (Android, iOS)
    app-tabs.web.tsx       tabs for the browser
  constants/
    theme.ts               colours and spacing
  data/
    categories.ts
    products.ts
```

## TypeScript models

```ts
export type Category = {
  id: string;
  name: string;
  image: string;
};

export type Product = {
  id: string;
  categoryId: string; // matches Category.id
  name: string;
  price: number;      // number in data, "₹" added in the UI
  quantity: string;   // pack size
  image: string;
};
```

Component props:

```ts
type CategoryCardProps = { category: Category; onPress: (category: Category) => void };
type ProductCardProps = { product: Product; onAdd: (product: Product) => void };
```

Data: 6 categories and 12 products. Stationery and Snacks have 3 products each; Study Gear, Bottles and Room Essentials have 2 each; Lab Gear has none, which is the empty-catalogue case.

## What each assignment added

| Tag | Milestone | Main concepts |
| --- | --- | --- |
| `assignment-1` | Static home: header row, search box, "Shop by Category" section | `SafeAreaView`, `View`, `Text`, `TextInput`, `ScrollView`, `StyleSheet`, Flexbox |
| `assignment-2` | Controlled search with Clear button and "Searching for:" preview; category grid from data; alert on tap | `useState`, conditional rendering, `Pressable`, `Image`, typed arrays, props and callbacks, `map`, `flexWrap` |
| `assignment-3` | Root Stack + tabs; one dynamic `category/[id]` screen; not-found message | Expo Router, `useRouter`, `useLocalSearchParams`, `find`, `?.` and `??` |
| `assignment-4` | Product data linked by `categoryId`; reusable `ProductCard`; ADD alert | `filter`, typed `onAdd` callback, `ScrollView` + `map` |
| `assignment-5` | Product list as a two-column `FlatList` with header and empty state | `FlatList`, `renderItem`, `keyExtractor`, `numColumns`, `columnWrapperStyle`, `ListHeaderComponent`, `ListEmptyComponent` |

## Test scenarios

| # | Steps | Expected |
| --- | --- | --- |
| 1 | Open the app | Home shows the header, search box and six category cards, two per row |
| 2 | Type `pens` in the search box | "Searching for: pens" appears and a Clear button shows |
| 3 | Type only spaces | Clear button shows, but no "Searching for:" line |
| 4 | Press Clear | Box empties; preview and Clear button disappear |
| 5 | Tap Stationery | Category screen titled "Stationery" with 3 items in two columns |
| 6 | Tap Snacks | Only the 3 snack products; no stationery items |
| 7 | Press ADD on Blue Gel Pens | Alert "Cart coming soon" naming Blue Gel Pens; nothing else changes |
| 8 | Tap Lab Gear | "Lab Gear", "0 items" and the "Nothing here yet" message |
| 9 | Open `/category/999` | "Category not found"; no crash |
| 10 | Press Back from a category | Returns to Home; search text and tabs are still there |
| 11 | Switch to the Explore tab and back | Both tabs work |

To open scenario 9 on a phone, run `npx uri-scheme open "campusstore://category/999" --android` (or `--ios`), or visit `/category/999` in the browser build.

## Screenshots

Taken from the browser build at phone size (390 × 844).

| Home | Products (FlatList) |
| --- | --- |
| ![Home](docs/screenshots/a5-home.png) | ![Products](docs/screenshots/a5-products-grid.png) |

| Empty category | Unknown category |
| --- | --- |
| ![Empty](docs/screenshots/a5-empty.png) | ![Not found](docs/screenshots/a5-not-found.png) |

Earlier milestones: [A1 home](docs/screenshots/a1-home.png), [A2 grid](docs/screenshots/a2-home-grid.png), [A3 category](docs/screenshots/a3-category.png), [A3 not found](docs/screenshots/a3-not-found.png), [A4 products](docs/screenshots/a4-products.png).

## Notes

- Images are remote placeholder artwork. If one fails to load, the category card shows the first letter of the name instead.
- `Alert` does nothing in a web browser, so test the ADD alert on a phone or emulator.
