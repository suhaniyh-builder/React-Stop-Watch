# ⏱️ Stop Watch
<img width="553" height="554" alt="watch" src="https://github.com/user-attachments/assets/db63a7da-b7a0-4d56-88bc-80c8df1a5267" />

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
git clone https://github.com/settimer.git
```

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
