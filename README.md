# Template-Vue

A starter for Vue 3 apps built with Vite and TypeScript. It includes routing, a Pinia store, English and Arabic translations, and Tailwind CSS.

## Features

- Vue 3 with TypeScript and `<script setup>`
- Vue Router with a language code in the URL, such as `/en/home` or `/ar/about`
- vue-i18n with English and Arabic messages in `src/locales/`
- A Pinia store that saves the language and sets `dir` on `<html>` for Arabic
- Tailwind CSS
- axios and vee-validate are installed but not used yet

## Tech stack

Vue 3, TypeScript, Vite 5, Vue Router 4, Pinia, vue-i18n, Tailwind CSS

## Getting started

You need Node.js 20 or newer.

```bash
npm install
npm run dev        # start the dev server
npm run build      # type-check and build for production
npm run preview    # serve the production build
```

Open the URL that Vite prints in the terminal.

## Starting a new project from this template

1. Clone the repo, delete the `.git` folder and run `git init`.
2. Change `name` in `package.json`.
3. Replace the sample pages in `src/views/` and add your routes in `src/router/index.ts`.
4. Put your text in `src/locales/en.json` and `src/locales/ae.json` (Arabic).

## Project structure

- `src/main.ts`: app setup (router, Pinia, i18n)
- `src/App.vue`: root component
- `src/router/`: routes
- `src/stores/`: Pinia store
- `src/i18n.ts`: vue-i18n setup
- `src/locales/`: translation files
- `src/views/`: pages

## Author

Andrew Melad: https://github.com/AndrewMelad108
