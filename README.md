# Madhan B — Engineering Portfolio

A modern, single-page portfolio website for an Electrical & Electronics Engineer, featuring an interactive circuit-themed UI with blue-violet gradient design.

## Features

- ✨ **Full-page splash screen** with animated loader (0-100%)
- 🎯 **Sticky navigation** with smooth anchor scrolling
- 🔌 **Interactive circuit About section** with clickable nodes
- 📱 **Responsive design** (mobile ↔ desktop)
- 🎨 **Modern blue-violet gradient** palette with cyan accents
- ⚡ **Rich micro-animations** and transitions
- 📧 **Contact form** with client-side validation
- 🚀 **Performance optimized** for Lighthouse score > 80
- ♿ **Accessible** with ARIA labels and keyboard navigation
- 🔍 **SEO-friendly** with meta tags and OpenGraph
- 📦 **PWA-ready** with manifest.json

## Tech Stack

- **React 18** - UI framework
- **Vite** - Build tool
- **Tailwind CSS** - Styling
- **Lucide React** - Icons
- **Vanilla JavaScript** - No heavy dependencies

## Getting Started

### Prerequisites

- Node.js 16+ and npm/yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd madan-portfolio
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:5173`

### Build for Production

```bash
npm run build
```

The production build will be in the `dist` directory.

### Preview Production Build

```bash
npm run preview
```

## Deployment

### Vercel

1. Push your code to GitHub
2. Import the project in Vercel
3. Vercel will automatically detect Vite and configure the build

### Netlify

1. Push your code to GitHub
2. In Netlify, create a new site from Git
3. Build command: `npm run build`
4. Publish directory: `dist`

### GitHub Pages

1. Install `gh-pages`: `npm install --save-dev gh-pages`
2. Add to `package.json`:
```json
"scripts": {
  "predeploy": "npm run build",
  "deploy": "gh-pages -d dist"
}
```
3. Run: `npm run deploy`

## Project Structure

```
madan-portfolio/
├── public/
│   ├── manifest.json
│   └── favicon.svg
├── src/
│   ├── components/
│   │   ├── About.jsx
│   │   ├── Contact.jsx
│   │   ├── GoUpButton.jsx
│   │   ├── Hero.jsx
│   │   ├── Navigation.jsx
│   │   ├── Projects.jsx
│   │   ├── Skills.jsx
│   │   └── SplashScreen.jsx
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── index.html
├── package.json
├── tailwind.config.js
├── vite.config.js
└── README.md
```

## Customization

### Colors

Edit `tailwind.config.js` to customize the color palette:

```js
colors: {
  primary: {
    start: '#5B4FFF',
    end: '#8A6CFF',
  },
  accent: '#00E5FF',
  dark: '#0F1026',
}
```

### Content

Update the content in each component:
- **Hero**: `src/components/Hero.jsx`
- **About**: `src/components/About.jsx`
- **Projects**: `src/components/Projects.jsx`
- **Skills**: `src/components/Skills.jsx`
- **Contact**: `src/components/Contact.jsx`

## Performance Optimization

- ✅ Code splitting with React lazy loading
- ✅ Image optimization (use WebP format)
- ✅ CSS minification
- ✅ Tree shaking for unused code
- ✅ Lazy loading for images
- ✅ Optimized bundle size

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

This project is open source and available under the MIT License.

## Contact

**Madhan B**
- Email: madhan231003@gmail.com
- Phone: +91 9025996705
- LinkedIn: [linkedin.com/in/madhan23](https://www.linkedin.com/in/madhan23)
- Location: Bangalore, Karnataka, India

