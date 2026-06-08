# List Manager — Next.js App

A dynamic list manager built with **Next.js 14** and **React**. Add, view, and remove items from a list using React state management.

## Features
- Add items with the input field or press **Enter**
- Remove individual items with the ✕ button
- Clear all items at once
- Input validation (no empty or duplicate entries)
- Animated list transitions
- Fully responsive design

## Technologies
- Next.js 14 (App Router)
- React 18
- React Hooks (`useState`)
- CSS Modules

## Getting Started

### 1. Install dependencies
\`\`\`bash
npm install
\`\`\`

### 2. Run the development server
\`\`\`bash
npm run dev
\`\`\`

Open [http://localhost:3000](http://localhost:3000) in your browser.

### 3. Build for production
\`\`\`bash
npm run build
npm start
\`\`\`

## Project Structure
\`\`\`
list-app/
├── app/
│   ├── layout.js        # Root layout (HTML shell, metadata)
│   ├── page.js          # Home page
│   └── globals.css      # Global styles
├── components/
│   ├── ListManager.js   # Main component ('use client')
│   └── ListManager.module.css
├── next.config.js
├── package.json
└── .gitignore
\`\`\`

## Deploying to Vercel
1. Push this repo to GitHub
2. Go to [vercel.com](https://vercel.com) and import the repo
3. Click Deploy — done!
