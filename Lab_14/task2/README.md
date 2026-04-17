# Lab 14.2 - Robust Registration Flow and Form Validation

Student Name: Mukhammaddin Turauly
Student ID: 250788
Date: 17.04.2026

## Overview

This Expo React Native task implements a registration form with keyboard-safe layout handling and real-time input validation.

## Files

```text
task2/
  App.tsx
  package.json
  tsconfig.json
  README.md
  AI_REPORT.md
  src/
    screens/
      RegistrationScreen.tsx
```

## Keyboard Handling

- `KeyboardAvoidingView` uses `padding` on iOS and `height` on Android.
- `keyboardVerticalOffset` keeps the form visible under the iOS status/header area.
- `TouchableWithoutFeedback` dismisses the keyboard when the user taps outside the inputs.
- `ScrollView` keeps the form accessible on smaller screens.

## Validation

- Email is validated in real time using a regex.
- The email field uses the email keyboard and disables auto-capitalization.
- Password field uses `secureTextEntry`.
- Submit button stays disabled until the required fields are valid.

## Run

```bash
npm install
npm run start
```

## Submission Notes

- Add iOS and Android screenshots after running the app locally and place them in this task folder before submission.
- Suggested filenames: `ios-screenshot.png` and `android-screenshot.png`.
