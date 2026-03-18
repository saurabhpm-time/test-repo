# Mini Games Hub

A lightweight React Native CLI app with four mini-games:

- Flip a Coin
- Spin the Bottle
- Guess the Number
- Rock Paper Scissors

## Tech stack

- React Native CLI
- JavaScript with functional components and hooks
- React Navigation native stack
- `react-native-vector-icons`
- Animated API for simple game motion

## Project structure

```text
src/
  assets/
  components/
  navigation/
  screens/
  utils/
App.js
index.js
```

## Install

If you want a clean native shell generated first, create the React Native CLI project in an empty directory and then copy this source tree into it:

```bash
npx @react-native-community/cli@latest init MiniGamesHub
```

If you are using this repository directly, make sure your machine already has the native toolchain installed for React Native CLI, then install dependencies:

```bash
npm install
```

### React Navigation and vector icons packages

```bash
npm install @react-navigation/native @react-navigation/native-stack
npm install react-native-screens react-native-safe-area-context react-native-gesture-handler
npm install react-native-vector-icons
```

For iOS:

```bash
cd ios
pod install
cd ..
```

## Run the app

Start Metro:

```bash
npm start
```

Run Android:

```bash
npm run android
```

Run iOS:

```bash
npm run ios
```

## Notes

- The app uses icon-based artwork for the bottle and other game visuals to keep the project lightweight.
- `react-native-vector-icons` should autolink in modern React Native versions. If fonts do not appear, rebuild the app after installing dependencies.
- This repository currently contains the complete JavaScript app layer. In a truly empty repo, React Native native folders such as `android/` and `ios/` must be generated with the CLI init command above.
