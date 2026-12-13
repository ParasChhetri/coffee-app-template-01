# Welcome to your Expo app 👋

This is an [Expo](https://expo.dev) project created with [`create-expo-app`](https://www.npmjs.com/package/create-expo-app).

## Get started

1. Install dependencies

   ```bash
   npm install
   ```

2. Start the app

   ```bash
   npx expo start
   ```

In the output, you'll find options to open the app in a

- [development build](https://docs.expo.dev/develop/development-builds/introduction/)
- [Android emulator](https://docs.expo.dev/workflow/android-studio-emulator/)
- [iOS simulator](https://docs.expo.dev/workflow/ios-simulator/)
- [Expo Go](https://expo.dev/go), a limited sandbox for trying out app development with Expo

You can start developing by editing the files inside the **src/app** directory. This project uses [file-based routing](https://docs.expo.dev/router/introduction).

## Modular folder structure

The project keeps routing, UI and shared code in separate folders. Everything inside `src/` can be imported with the `@/` alias (for example `@/theme/Colors`).

```
coffee-app-template-01/
├── assets/
│   ├── expo.icon/              # Expo app icon source
│   ├── fonts/                  # Fraunces font files (.ttf)
│   └── images/                 # App icon, Android icons, splash icon, favicon
├── src/
│   ├── app/                    # Expo Router routes only
│   │   ├── _layout.tsx         # Root Stack navigator
│   │   ├── index.tsx           # Entry screen
│   │   └── (auth)/             # Auth route group
│   │       ├── _layout.tsx
│   │       ├── welcome-screen.tsx
│   │       ├── login-screen.tsx
│   │       └── signup-screen.tsx
│   ├── modules/                # Feature UI, grouped by feature
│   │   └── auth/
│   │       └── screens/
│   │           └── WelcomeScreen.tsx
│   ├── theme/                  # Design tokens in one place
│   │   ├── Colors.ts           # Light / dark color palettes and gradients
│   │   ├── Typography.ts       # Font families, sizes, line heights, letter spacing
│   │   ├── Spacing.ts          # Spacing scale
│   │   └── BorderRadius.ts     # Border radius scale
│   └── types/                  # Shared TypeScript types
│       └── theme.types.ts      # Types for the theme tokens
├── app.json                    # Expo app config
├── tsconfig.json               # TypeScript config and the @/ path alias
└── package.json
```

### What each folder is for

1. **app** – only for routing. Each file is a screen route and `_layout.tsx` files define navigators. Don't write UI here; a route file just renders the matching screen from `modules`.

2. **modules** – the UI part of the app: screens, animations, feature components and any new UI updates, grouped by feature (for example `modules/auth/screens`).

3. **components** – shared components, divided into two sub-folders: `ui` (basic building blocks) and `common` (reusable pieces made from them).

4. **hooks** – custom hooks, divided according to their functionality.

5. **theme** – the app theme in one place: colors, typography, spacing and border radius.

6. **styles** – shared styles, divided according to where they are used.

7. **types** – TypeScript types, divided according to the need (for example `theme.types.ts`).

8. **store** – state management.

9. **dummy** – dummy data used in the app.

10. **assets** – local images and the font family files (can be deleted or changed according to your needs).
