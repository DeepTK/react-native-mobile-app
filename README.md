# Expo + Uniwind Route-First App

This project is an Expo Router mobile app with a route-first architecture and a custom UI system using Uniwind.

## Stack

- Expo SDK 54
- Expo Router
- Uniwind + Tailwind v4
- Zustand (theme/onboarding/media state)
- AsyncStorage persistence
- Expo Image Picker
- Expo Notifications

## Run

Install dependencies:

```bash
pnpm install
```

Start development server:

```bash
pnpm start
```

## App Structure

- `app/`
  - Root stack layout
  - Drawer layout
  - Tabs (`posts`, `users`, `albums`)
  - Dedicated detail screens:
    - `posts/[id]`
    - `users/[id]`
    - `albums/[id]`
  - Onboarding screen flow
- `src/components/`
  - Common reusable UI primitives
  - Feature-specific UI blocks
- `src/services/`
  - API services
  - Device utilities (camera, notifications)
  - Storage adapters
- `src/store/`
  - Zustand stores for app-wide state
- `src/constants/`
  - Route helpers, tokens, storage keys
- `src/types/`
  - Domain types

## Product UX Principles

- Route-first interactions (no content modals for posts/users/albums)
- Dedicated detail screens for better context and readability
- Consistent loading/error/empty handling
- Theme persistence and utility tools from drawer

## Useful Commands

```bash
pnpm lint
pnpm exec tsc --noEmit
```
