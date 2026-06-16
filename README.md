# expo-ai-keto-scanner

AI-powered keto food tracker built with **Expo (managed workflow)**, **Expo Router**, and **TypeScript**. Point the camera at a meal, tap "Capture meal", and a pluggable **Vision LLM** (OpenAI GPT-4o-mini or Anthropic Claude Vision) returns macros as strict JSON. Net carbs are compared against the user's daily goal and rated green / amber / red. Free users get 5 scans per day; a **RevenueCat-ready paywall** surface unlocks unlimited scans. State is managed with **Zustand** and persisted to **AsyncStorage**. The app runs fully offline in mock mode - no API key needed to demo the complete flow.

## Demo

![Demo](screenshots/demo.gif)

## Screenshots

| Onboarding | Today (Dashboard) | Scan | History | Paywall |
|---|---|---|---|---|
| ![Onboarding](screenshots/01-onboarding.png) | ![Today](screenshots/02-today.png) | ![Scan](screenshots/03-scan.png) | ![History](screenshots/04-history.png) | ![Paywall](screenshots/05-paywall.png) |

## Features

- Set a daily net-carb goal on first launch (default 20 g, typical strict keto)
- Live camera capture via `expo-camera`; image downscaled to 768 px wide before upload to save tokens
- AI macro analysis: returns `{ name, carbs, fiber, fat, protein, calories, netCarbs }` per meal
- Keto rating badge: GREEN (within goal), AMBER (up to 1.5x goal), RED (over 1.5x goal)
- Today dashboard with an SVG macro ring (react-native-svg) showing net-carb progress
- Calorie, fat, and protein totals on the dashboard
- Meal history list with thumbnail, name, net-carb count, and colour-coded rating badge
- Freemium gate: 5 scans/day for free users; quota resets at midnight
- RevenueCat-ready paywall surface (mock purchase sets `isPremium` flag end-to-end)
- Zustand store persisted to AsyncStorage under key `keto/v1`
- Pluggable AI provider: `mock` (default), `openai`, or `anthropic` via env vars

## Stack

- Expo ~52 (managed workflow) + React Native 0.76
- Expo Router ~4 (file-based navigation, tabs + modals)
- TypeScript ~5.3
- Zustand ^5 for global state
- `@react-native-async-storage/async-storage` for persistence
- `expo-camera` ~16 + `expo-image-manipulator` ~13 for capture and resize
- `react-native-svg` 15 for the MacroRing chart
- `react-native-reanimated` ~3 + `react-native-gesture-handler` ~2
- OpenAI Vision (`gpt-4o-mini`) OR Anthropic Claude Vision (`claude-opus-4-7`) - pluggable
- Jest + jest-expo for unit tests

## Architecture

```
app/
  _layout.tsx          Root Stack (SafeAreaProvider + StatusBar)
  onboarding.tsx       Set daily net-carb goal (modal, shown on first launch)
  paywall.tsx          Upgrade screen (RevenueCat stub)
  (tabs)/
    _layout.tsx        Tab navigator + hydrate-on-mount + onboarding redirect
    index.tsx          Today tab - MacroRing dashboard
    scan.tsx           Scan tab - camera capture + AI analysis
    history.tsx        History tab - FlatList of past meals

src/
  ai/
    provider.ts        Pluggable Vision API (mock / openai / anthropic)
  keto/
    types.ts           Shared types: Profile, MealMacros, MealEntry, KetoRating
    rating.ts          ratingFor(netCarbs, remaining) -> green | amber | red
  store/
    store.ts           Zustand store (profile, entries, isPremium, daily quota)
  ui/
    MacroRing.tsx      SVG ring chart (react-native-svg)
  util/
    totals.ts          todayTotals(entries) - filters + aggregates today's entries

__tests__/
  rating.test.ts       Unit tests for ratingFor
```

```mermaid
flowchart TD
    A[App Launch] --> B{onboarded?}
    B -- no --> C[Onboarding screen\nSet daily carb goal]
    C --> D[Zustand: setProfile]
    B -- yes --> E[Tab Navigator]

    E --> F[Today tab\nDashboard]
    E --> G[Scan tab\nCamera]
    E --> H[History tab\nFlatList]

    G --> I{Free quota\nremaining?}
    I -- no --> J[Paywall modal\nRevenueCat stub]
    J --> K{Purchase?}
    K -- yes --> L[Zustand: setPremium=true]
    I -- yes --> M[expo-camera\ntakePictureAsync]

    M --> N[expo-image-manipulator\nResize to 768 px JPEG]
    N --> O{EXPO_PUBLIC_AI_PROVIDER}
    O -- mock / no key --> P[mockMeal\nrandom sample]
    O -- openai --> Q[OpenAI\ngpt-4o-mini Vision]
    O -- anthropic --> R[Anthropic\nclaude-opus-4-7 Vision]

    P --> S[MealMacros JSON]
    Q --> S
    R --> S

    S --> T[ratingFor\nnetCarbs vs remaining goal]
    T --> U[Zustand: addEntry\nMealEntry saved]
    U --> V[AsyncStorage persist\nketo/v1]
    U --> F
    U --> H
```

## Architecture flow

![Flow](screenshots/flow-diagram.png)

## Mock data

When `EXPO_PUBLIC_AI_PROVIDER` is unset or set to `mock` (and also as the fallback when no API key is provided), `src/ai/provider.ts` returns one of four hard-coded `MealMacros` samples at random:

| Meal | Net carbs | Fat | Protein | Calories |
|---|---|---|---|---|
| Bunless cheeseburger | 5 g | 32 g | 28 g | 430 kcal |
| Caesar salad w/ chicken | 5 g | 22 g | 30 g | 360 kcal |
| Pizza slice | 34 g | 12 g | 14 g | 310 kcal |
| Avocado + eggs | 2 g | 28 g | 14 g | 340 kcal |

The mock bypasses all network calls. Combined with the mocked RevenueCat purchase on the paywall (which simply calls `setPremium(true)`), the entire freemium flow - scan quota gate, paywall, unlimited scans - is exercisable with no server or API key.

User profile defaults to `{ carbGoal: 20, onboarded: false }` and is set on the onboarding screen. All entries and the `isPremium` flag persist via AsyncStorage under key `keto/v1`.

## Run

```bash
# Install dependencies
npm install

# Start Expo dev server (scan QR with Expo Go)
npx expo start

# Run on iOS simulator
npx expo run:ios

# Run on Android emulator
npx expo run:android

# Run unit tests
npm test
```

To use a real Vision model, create `.env.local` at the project root:

```
EXPO_PUBLIC_AI_PROVIDER=openai   # or: anthropic
EXPO_PUBLIC_AI_KEY=sk-...
```

Leave both unset to run entirely on mock data (no key needed).
