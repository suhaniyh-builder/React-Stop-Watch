# ⏱️ Stop Watch
<img width="305" height="483" alt="watch" src="https://github.com/user-attachments/assets/13285324-8765-48cc-8c25-712a23de4bdb" />


## About

A simple pixel-art stopwatch built with React.

The application allows users to start, stop, and reset a timer with interactive pixel-style buttons and click sound effects. A beginner-friendly guide screen is displayed when the application first opens to explain each button's function.

## Features

-  Start, Stop, and Reset timer
- Pixel-art inspired interface
- Button click sound effects
- Welcome guide screen
- Built with React Hooks (`useState` and `useRef`)

## Built With

- React
- Vite
- JavaScript
- CSS3
- HTML5

## Getting Started

### Clone the repository

```bash
git clone https://github.com/suhaniyh-builder/React-Stop-Watch.git
```
<img width="305" height="483" alt="watch" src="https://github.com/user-attachments/assets/ba31acf8-baf4-4bd4-98a4-3497484e2d8b" />

### Navigate to the project folder

```bash
cd settimer
```

### Install dependencies

```bash
npm install
```

### Run the development server

```bash
npm run dev
```

Open the local development URL shown in the terminal (usually `http://localhost:5173`).

## Project Structure

```text
settimer/
│── public/
│── src/
│   ├── assets/
│   │   ├── audio/
│   │   ├── frame.png
│   │   ├── screen.png
│   │   ├── start.png
│   │   ├── stop.png
│   │   ├── reset.png
│   ├── App.jsx
│   ├── App.css
│   └── main.jsx
│── index.html
│── package.json
│── vite.config.js
│── README.md
```

Made with ❤️ by **Suhani**

# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some Oxlint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the Oxlint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and Oxlint's TypeScript related rules in your project.
