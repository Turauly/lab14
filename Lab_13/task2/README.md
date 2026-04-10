# Lab 13.2 - Bottom Tab Navigation

Student Name: ____________________
Student ID: ____________________
Date: ____________________

## Overview

This project implements bottom tab navigation combined with native stack navigation in a React Native Expo app.

## Features

- `Tab.Navigator` with `Home`, `Search`, `Notifications`, and `Profile` tabs
- Nested stack navigators inside tabs
- Tab icons using `@expo/vector-icons`
- Notification badge on the tab icon
- Typed route params for stack and tab navigation
- Search and notification demo screens

## Navigation Pattern

- Each tab owns its own stack
- `Home` and `Profile` stacks can navigate to `Settings`
- `Home` stack navigates to `Profile` with a route parameter

## Run

```bash
npm install
npm run start
```

## Notes

- Required dependencies are listed in `package.json`.
- Add screenshots after running the app locally in Expo.
