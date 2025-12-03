# Abdurabu Saleh - Portfolio Website

A modern, professional portfolio website built with React, TypeScript, and TailwindCSS. Features bilingual support (English/Arabic), dark mode, and beautiful animations.

## Features

- ✨ Modern and professional design
- 🌓 Dark/Light mode toggle
- 🌍 Bilingual support (English/Arabic with RTL)
- 🎨 Beautiful animations with Framer Motion
- 📱 Fully responsive design
- ⚡ Fast performance with Vite
- 🎯 TypeScript for type safety
- 🎭 Smooth scrolling and transitions

## Tech Stack

- **React 18** - UI library
- **TypeScript** - Type safety
- **Vite** - Build tool
- **TailwindCSS** - Styling
- **Framer Motion** - Animations
- **Lucide React** - Icons

## Getting Started

### Prerequisites

- Node.js 16+ and npm

### Installation

1. Clone the repository
```bash
git clone <repository-url>
cd AbdurabuPortfolio
```

2. Install dependencies
```bash
npm install
```

3. Start the development server
```bash
npm run dev
```

4. Open your browser and visit `http://localhost:3000`

## Build for Production

```bash
npm run build
```

The build output will be in the `dist` directory.

## Preview Production Build

```bash
npm run preview
```

## Project Structure

```
AbdurabuPortfolio/
├── src/
│   ├── components/      # React components
│   ├── contexts/        # React contexts (Theme, Language)
│   ├── i18n/           # Translation files
│   ├── App.tsx         # Main App component
│   ├── main.tsx        # Entry point
│   └── index.css       # Global styles
├── public/             # Static assets
├── index.html          # HTML template
└── package.json        # Dependencies
```

## Customization

### Adding Your Information

1. Update profile image: Replace `4-3248-Edit.jpg` with your photo
2. Edit translations in `src/i18n/translations.ts`
3. Update social links in `Header.tsx` and `Footer.tsx`
4. Modify contact information in `Contact.tsx`

### Changing Colors

Edit the color scheme in `tailwind.config.js`:

```js
colors: {
  primary: {
    // Your custom colors
  },
}
```

## License

© 2024 Abdurabu Saleh Abdurabu Ali. All rights reserved.

## Contact

- Email: abdurabu@example.com
- Location: Saudi Arabia

---

Built with ❤️ by Abdurabu Saleh
