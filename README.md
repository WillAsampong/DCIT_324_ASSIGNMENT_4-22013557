# Pokédex

An Expo / React Native app with nested navigation (Drawer → Bottom Tabs → Stack) and live data from [PokeAPI](https://pokeapi.co/).

## Run it

```bash
npm install
npx expo start
```

Then press `a` (Android), `i` (iOS), or `w` (web) in the terminal, or scan the QR code with Expo Go.

## Project structure

```
pokedex/
├── App.js                    # Drawer → Bottom Tabs → Stack setup
├── index.js                  # registers App as the root component
├── components/
│   └── PokemonCard.js        # reusable card (name, image, number, favourite toggle)
├── screens/
│   ├── HomeScreen.js         # fetches + lists Pokémon
│   ├── DetailsScreen.js      # fetches one Pokémon's type/height/weight
│   ├── AboutScreen.js
│   └── InfoScreen.js         # shared layout for Settings / Help and Support / Logout
└── constants/
    └── typeColors.js         # flat colour palette per Pokémon type
```

## Navigation structure

- **Drawer (outermost):** Pokédex (the tabs below), Settings, Help and Support, Logout
- **Bottom Tabs (middle):** Home, About
- **Stack (innermost, inside the Home tab):** PokemonList → Details

## How the pieces fit together

- `HomeScreen` fetches `GET /pokemon?limit=20` from PokeAPI, then fetches each result's
  detail endpoint (for sprite + types) with `Promise.all`, showing a spinner while loading
  and a message if the request fails.
- Each result renders as a `PokemonCard`, which holds its own favourite-toggle state
  (`useState`) — tapping the heart doesn't affect navigation state.
- Tapping a card navigates to `Details`, passing the Pokémon's `url` and `name` as route params.
- `DetailsScreen` fetches that specific `url` and displays type, height, and weight.
- `App.js` wraps everything in `GestureHandlerRootView`, which the Drawer navigator needs
  to handle swipe gestures correctly.
