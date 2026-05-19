# expo-ai-keto-scanner

MVP keto food tracker. Photograph a meal, get net carbs / macros / keto rating from a Vision LLM. Daily macro dashboard, freemium gate (5 scans/day), RevenueCat-ready paywall.

## Stack

- Expo (managed) + Expo Router + TypeScript
- expo-camera + expo-image-manipulator (downscale before upload)
- OpenAI Vision OR Anthropic Claude Vision via pluggable provider
- Zustand store, AsyncStorage persistence
- RevenueCat-ready paywall surface (mocked entitlement so the gate is exercised end-to-end)

## Flow

1. Onboarding sets daily net-carb goal.
2. Camera tab captures meal.
3. Image downscaled then sent to Vision API.
4. Provider returns JSON `{ name, carbs, fat, protein, calories, netCarbs }`.
5. Keto rating computed: green if `netCarbs <= remaining`, amber if within 1.5x, red otherwise.
6. Free users: 5 scans/day. Premium: unlimited.

## Provider plug

`src/ai/provider.ts` defaults to `mock` so the app runs without keys. Set `EXPO_PUBLIC_AI_PROVIDER=openai|anthropic` and `EXPO_PUBLIC_AI_KEY` to wire real Vision.

## Keywords

React Native, Expo, TypeScript, iOS, Android, Cross-platform, Expo Router, AI, OpenAI Vision, Claude Vision, Anthropic, Nutritionix, Food Recognition, Camera, expo-camera, expo-image-manipulator, Keto, Macros, Net Carbs, Calorie Tracking, Macro Tracking, Daily Dashboard, Freemium, Daily Quota, Paywall, RevenueCat, In-App Purchase, Subscription, Health, Wellness, Diet, Zustand, AsyncStorage, Mobile
