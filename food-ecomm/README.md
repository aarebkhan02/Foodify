# MasalaDiaries

MasalaDiaries is a modern food ordering and restaurant discovery web app built with React and Vite. It includes a landing page, category browsing, food menu filtering/search, cart management, and checkout flow with a responsive mobile-first UI.

## Features

- Hero section with rotating promotional carousel
- Restaurant-style category cards
- Food menu with search, category filter, and sorting
- Add-to-cart functionality with quantity management
- Persistent cart using localStorage
- Responsive navigation for desktop and mobile
- Auth page and order placement flow

## Tech Stack

- React 19
- Vite
- React Router DOM
- Tailwind CSS
- Framer Motion
- React Icons / Lucide React
- LocalStorage for cart persistence

## Project Structure

```bash
food-ecomm/
├── public/
│   ├── hero/
│   └── Products/
├── src/
│   ├── assets/
│   ├── components/
│   ├── context/
│   ├── data/
│   ├── pages/
│   ├── App.css
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── eslint.config.js
├── index.html
├── package.json
├── vite.config.js
├── README.md
└── .gitignore
```

## Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn

### Installation

```bash
npm install
```

### Run the app locally

```bash
npm run dev
```

Then open the local URL shown in the terminal, usually:

```bash
http://localhost:5173
```

### Build for production

```bash
npm run build
```

### Preview production build

```bash
npm run preview
```

## Available Scripts

```bash
npm run dev      # start the Vite development server
npm run build    # build the production bundle
npm run preview  # preview the production build locally
npm run lint     # run ESLint checks
```

## App Overview

The app is structured around a food e-commerce flow:

- Home page showcases the brand and featured categories
- Menu page allows users to browse and filter dishes
- Cart page manages selected items and quantity adjustments
- Place order page handles checkout flow
- Auth page provides login/signup access

## Notes

This project uses static demo food data stored in the app and local storage for cart persistence, making it suitable for frontend learning, UI prototyping, or restaurant app mockups.

## License

This project is for educational/demo purposes.
