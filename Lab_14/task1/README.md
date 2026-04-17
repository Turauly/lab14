# Lab 14.1 - Performant Infinite List with FlatList

Student Name: Mukhammaddin Turauly
Student ID: 250788
Date: 17.04.2026

## Overview

This Expo React Native task implements an optimized university contacts directory using `FlatList` virtualization instead of `ScrollView`.

## Files

```text
task1/
  App.tsx
  package.json
  tsconfig.json
  README.md
  AI_REPORT.md
  src/
    screens/
      ContactsScreen.tsx
    utils/
      mockData.ts
    types.ts
```

## FlatList Optimization

- `FlatList` renders only visible rows, reducing memory use.
- `getItemLayout` uses a fixed `ITEM_HEIGHT` so React Native can calculate positions without measuring every item.
- `useCallback` keeps `renderItem`, `keyExtractor`, and refresh logic stable between renders.
- `initialNumToRender`, `maxToRenderPerBatch`, `windowSize`, and `removeClippedSubviews` improve scroll performance.

## Features

- 1,000+ mock contact generator
- Pull-to-refresh with `RefreshControl`
- Header showing total users
- Custom item separator
- Empty state component
- Pressable contact rows with email alert

## Run

```bash
npm install
npm run start
```

## Submission Notes

- Add iOS and Android screenshots after running the app locally and place them in this task folder before submission.
- Suggested filenames: `ios-screenshot.png` and `android-screenshot.png`.
