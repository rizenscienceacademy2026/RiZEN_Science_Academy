# Rizen Science Academy Website

React + Vite + Tailwind CSS website for Rizen Science Academy.

## Setup

1. Install Node.js (LTS).
2. Open this project folder in VS Code.
3. Run `npm install`.
4. Run `npm run dev` and open the local URL shown in the terminal.

## Available scripts

- `npm run dev` — start the development server.
- `npm run build` — create a production build.
- `npm run preview` — preview the production build.

## Project structure

```text
Rizen/
├── public/                 # Public images, logo and icons
├── src/
│   ├── assets/             # Imported frontend assets
│   ├── components/         # Reusable UI components
│   ├── data/               # Academy details and course data
│   ├── pages/              # Route-level pages
│   ├── App.jsx             # Application routes and shared layout
│   ├── index.css           # Tailwind CSS entry point
│   └── main.jsx            # React entry point and BrowserRouter
├── index.html
├── package.json
└── vite.config.js
```

## Routes

- `/` — Home
- `/about` — About
- `/courses` and `/all-courses` — Courses
- `/courses/:courseSlug` — Course URL entry point
- `/contact` — Contact
- `/enquiry` — Enquiry form

WhatsApp and Enquire Now floating actions are shared across all routes.
