# 💰 ExpenseTracker

> A beautiful, modern, and intuitive expense tracking application built with **React Native** and **Expo**. Take control of your finances with ease.

![Project Status](https://img.shields.io/badge/status-active-success.svg)
![License](https://img.shields.io/badge/license-MIT-blue.svg)
![Platform](https://img.shields.io/badge/platform-iOS%20%7C%20Android%20%7C%20Web-lightgrey.svg)

## 📱 About The Project

ExpenseTracker is designed to help you monitor your spending habits and manage your budget effectively. With a sleek user interface and powerful features, it makes financial tracking simple and engaging.

### Key Features

*   **📊 Interactive Charts**: Visualize your spending patterns with beautiful charts and graphs using `react-native-svg`.
*   **💸 Transaction Management**: Easily add, edit, and delete income and expense transactions.
*   **🍱 Budgeting**: Set budgets and track your progress to avoid overspending.
*   **🌓 Modern UI**: A clean, responsive design tailored for the best user experience.
*   **💾 Local Persistence**: Your data is safe and stored locally on your device using `AsyncStorage`.
*   **🚀 Fast & Smooth**: Powered by `Expo Router` and `Reanimated` for seamless navigation and interactions.

## 🛠 Built With

This project relies on a robust stack of modern technologies:

*   [![React Native](https://img.shields.io/badge/React_Native-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)](https://reactnative.dev/)
*   [![Expo](https://img.shields.io/badge/Expo-000020?style=for-the-badge&logo=expo&logoColor=white)](https://expo.dev/)
*   [![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
*   **Expo Router**: For file-based routing.
*   **NativeWind / Tailwind**: For utility-first styling (implied).
*   **AsyncStorage**: For unencrypted, asynchronous, persistent, key-value storage system.

## 🚀 Getting Started

Follow these steps to get a local copy up and running.

### Prerequisites

*   Node.js (LTS recommended)
*   npm or yarn

### Installation

1.  **Clone the repository**
    ```sh
    git clone https://github.com/yourusername/expensetracker.git
    cd expensetracker
    ```

2.  **Install dependencies**
    ```sh
    npm install
    # or
    yarn install
    ```

3.  **Start the application**
    ```sh
    npx expo start
    ```

4.  **Run on your device**
    *   Download the **Expo Go** app on iOS or Android.
    *   Scan the QR code shown in the terminal.

## 📂 Project Structure

Here's an overview of the project's organization:

```
ExpenseTracker/
├── app/                 # Expo Router screens and layouts
│   ├── _layout.tsx      # Root layout definition
│   ├── index.tsx        # Home screen
│   ├── charts.tsx       # Analytics & Charts screen
│   └── ...
├── components/          # Reusable UI components
├── constants/           # App-wide constants (Colors, Layout)
├── context/             # React Context for state (TransactionContext)
├── hooks/               # Custom React hooks
├── assets/              # Images, fonts, and icons
└── package.json         # Dependencies and scripts
```

## 🤝 Contributing

Contributions are what make the open source community such an amazing place to learn, inspire, and create. Any contributions you make are **greatly appreciated**.

1.  Fork the Project
2.  Create your Feature Branch (`git checkout -b feature/AmazingFeature`)
3.  Commit your Changes (`git commit -m 'Add some AmazingFeature'`)
4.  Push to the Branch (`git push origin feature/AmazingFeature`)
5.  Open a Pull Request

## 📝 License

Distributed under the MIT License. See `LICENSE` for more information.

---

<p align="center">
  Built with ❤️ by You
</p>
