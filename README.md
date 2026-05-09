# 🛍️ Product Explorer

A React Native mobile application that allows users to browse products fetched from a public API, view detailed product information, and manage a persistent favorites list — built as part of an internship project.

## 📲 Download APK

> Try the app directly on your Android device — no build required!

[![Download APK](https://img.shields.io/badge/Download-APK-brightgreen?style=for-the-badge&logo=android)](https://drive.google.com/file/d/1dmZ4akAe3FPh0cWI8aluoI7PYj2jv2N5/view?usp=sharing)

**[⬇️ Click here to download the latest APK](https://drive.google.com/file/d/1dmZ4akAe3FPh0cWI8aluoI7PYj2jv2N5/view?usp=sharing)**

> _Requires Android 7.0 (API 24) or higher. Enable "Install from unknown sources" in your device settings before installing._

---

## 📱 Screenshots

> _Run the app to see it in action on your Android device or emulator._

---

## ✨ Features

- 📦 **Product Listing** — Browse a list of products fetched from a REST API
- 🔍 **Product Detail** — View full product details including image, price, category, and description
- ❤️ **Favorites** — Save and persist favorite products using AsyncStorage
- 🔄 **Pull to Refresh** — Refresh the product list at any time
- ⚠️ **Error Handling** — Graceful error states with retry capability
- 🧠 **Redux State Management** — Centralized state with Redux Toolkit
- 💾 **Offline Persistence** — Favorites persist across app restarts

---

## 🏗️ Tech Stack

| Technology | Version | Purpose |
|---|---|---|
| React Native | 0.76.5 | Cross-platform mobile framework |
| TypeScript | 5.0.4 | Type safety |
| Redux Toolkit | ^2.3.0 | State management |
| React Navigation | ^6.x | Screen navigation |
| Axios | ^1.7.9 | HTTP client for API calls |
| AsyncStorage | ^1.23.1 | Local data persistence |
| React Native Screens | 3.35.0 | Native navigation containers |
| React Native Safe Area Context | ^4.12.0 | Safe area handling |

---

## 📂 Project Structure

```
ProductExplorer/
├── src/
│   ├── api/              # Axios API calls (productsApi.ts)
│   ├── components/       # Reusable UI components (ProductCard, ErrorView, etc.)
│   ├── constants/        # App-wide constants
│   ├── hooks/            # Custom React hooks
│   ├── navigation/       # React Navigation stack setup
│   ├── screens/          # App screens (ProductList, ProductDetail)
│   ├── store/            # Redux store, slices, selectors
│   ├── types/            # TypeScript type definitions
│   └── utils/            # Utility functions (storage, helpers)
├── android/              # Android native project
├── __tests__/            # Jest unit tests
├── App.tsx               # Root component
└── index.js              # Entry point
```

---

## 🚀 Getting Started

### Prerequisites

- **Node.js** >= 18
- **JDK** 17
- **Android Studio** with:
  - Android SDK (API 35)
  - Android Emulator configured (or physical device)
- **React Native CLI** environment set up → [Official Guide](https://reactnative.dev/docs/environment-setup)

### Installation

```bash
# Clone the repository
git clone https://github.com/VishuMittal004/Product-app.git
cd Product-app

# Install dependencies
npm install
```

### Running on Android

```bash
# Terminal 1 — Start Metro bundler
npm start

# Terminal 2 — Build and install on device/emulator
npm run android
```

> **Note:** Make sure your Android emulator is running or a physical device is connected before running `npm run android`.

---

## 🏭 Building a Release APK

```bash
# Step 1 — Bundle JavaScript
mkdir android/app/src/main/assets -p
npx react-native bundle \
  --platform android \
  --dev false \
  --entry-file index.js \
  --bundle-output android/app/src/main/assets/index.android.bundle \
  --assets-dest android/app/src/main/res

# Step 2 — Build APK
cd android
./gradlew assembleRelease
```

The release APK will be at:
```
android/app/build/outputs/apk/release/app-release.apk
```

---

## 🧪 Testing

```bash
# Run all unit tests
npm test

# Run with coverage
npm test -- --coverage

# Type checking
npm run type-check

# Linting
npm run lint
```

---

## 🌐 API

This app uses the [FakeStore API](https://fakestoreapi.com/) — a free public REST API for e-commerce data.

| Endpoint | Description |
|---|---|
| `GET /products` | Fetch all products |
| `GET /products/:id` | Fetch product by ID |
| `GET /products/categories` | Fetch all categories |

---

## 📋 Scripts

| Script | Command | Description |
|---|---|---|
| Start Metro | `npm start` | Starts the Metro bundler |
| Run Android | `npm run android` | Builds and installs on Android |
| Test | `npm test` | Runs Jest unit tests |
| Lint | `npm run lint` | Runs ESLint |
| Type Check | `npm run type-check` | TypeScript type checking |

---

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch: `git checkout -b feature/my-feature`
3. Commit your changes: `git commit -m 'feat: add my feature'`
4. Push to the branch: `git push origin feature/my-feature`
5. Open a Pull Request

---

## 📄 License

This project is for educational/internship purposes.

---

## 👤 Author

**Vishu Mittal**
- GitHub: [@VishuMittal004](https://github.com/VishuMittal004)
