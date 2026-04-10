# Lab 13.1 - Stack Navigation

Student Name: ____________________
Student ID: ____________________
Date: ____________________

## Overview

This project implements stack-based navigation with React Navigation in a React Native Expo app.

## Features

- `NavigationContainer` wrapping the app
- `createNativeStackNavigator` for hierarchical navigation
- `Home`, `Profile`, and `Settings` screens
- Route parameter passing from `HomeScreen` to `ProfileScreen`
- Typed navigation with `RootStackParamList`
- Customized navigation header styling
- Back navigation using the native stack header

## Project Structure

```text
task1/
  App.tsx
  package.json
  tsconfig.json
  src/
    navigation/
      types.ts
    screens/
      HomeScreen.tsx
      ProfileScreen.tsx
      SettingsScreen.tsx
```

## Route Parameters

```ts
navigation.navigate('Profile', { userId: '123' });
```

## Run

```bash
npm install
npm run start
```

## Notes

- Required packages are declared in `package.json`.
- Add screenshots before submission after running the app in Expo.
