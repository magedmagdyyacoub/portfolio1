# Fullstack Developer Portfolio

A modern, responsive portfolio website built with React and TypeScript. This portfolio showcases your skills, projects, experience, and provides an easy way for potential clients or employers to get in touch.

## Features

- **Responsive Design**: Fully responsive layout that works on desktop, tablet, and mobile devices
- **Modern UI/UX**: Clean, professional design with smooth animations and transitions
- **Multiple Sections**: 
  - Hero section with call-to-action buttons
  - About section with statistics
  - Skills showcase with categorized tech stack
  - Work experience timeline
  - Featured projects portfolio with filtering
  - Contact form with validation
  - Social media links
- **TypeScript**: Full TypeScript support for type safety
- **Smooth Scrolling**: Smooth navigation between sections
- **Dark-to-Light Theme**: Modern gradient color scheme
- **Mobile-Optimized**: Mobile menu with hamburger navigation

## Tech Stack

- **Frontend**: React 18, TypeScript
- **Build Tool**: Vite
- **Styling**: CSS3 with CSS-in-JS
- **Responsive**: CSS Grid and Flexbox

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Start development server**
   ```bash
   npm run dev
   ```

   The application will open at `http://localhost:5173`

### Build for Production

```bash
npm run build
```

The build files will be generated in the `dist` folder.

### Preview Production Build

```bash
npm run preview
```

## Project Structure

```
src/
├── components/           # Reusable React components
│   ├── Header.tsx       # Navigation header
│   ├── Hero.tsx         # Hero section
│   ├── About.tsx        # About section
│   ├── Skills.tsx       # Skills section
│   ├── Experience.tsx   # Experience timeline
│   ├── Projects.tsx     # Projects portfolio
│   ├── Contact.tsx      # Contact form
│   ├── Footer.tsx       # Footer
│   └── *.css            # Component-specific styles
├── types/               # TypeScript type definitions
│   └── index.ts        # Custom types and interfaces
├── App.tsx             # Main App component
├── App.css             # App-level styles
├── index.css           # Global styles
└── main.tsx            # Application entry point
```

## Customization

### Update Personal Information

Edit the data in the component files to customize your portfolio:

- **Hero Section**: Update title, subtitle, and description in `Hero.tsx`
- **About Section**: Edit your bio in `About.tsx`
- **Skills**: Modify skill categories in `Skills.tsx`
- **Experience**: Update work history in `Experience.tsx`
- **Projects**: Add your projects in `Projects.tsx`
- **Contact**: Update contact information in `Contact.tsx`

### Color Scheme

The portfolio uses a purple gradient theme. To change colors, update the CSS variables in:
- `src/components/Header.css`
- `src/components/Hero.css`
- And other component CSS files

Default colors:
- Primary: `#667eea` (purple)
- Secondary: `#764ba2` (darker purple)
- Accent: `#ffd700` (gold)

### Resume Download

To enable resume download, replace the placeholder in `Hero.tsx` with your actual resume URL or implementation.

### Contact Form

The contact form in `Contact.tsx` currently logs submissions to the console. To integrate with a backend:

1. Create an API endpoint for form submissions
2. Update the `handleSubmit` function in `Contact.tsx`
3. Add form validation as needed

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Performance Optimization

- Vite provides fast build times and HMR
- CSS is scoped to components to avoid conflicts
- Smooth animations use CSS transforms for performance
- Images use appropriate formats and sizes

## Deployment

### Deploy to Vercel

1. Push your code to GitHub
2. Connect your repository to Vercel
3. Vercel will automatically build and deploy

### Deploy to Netlify

1. Push your code to GitHub
2. Connect your repository to Netlify
3. Set build command: `npm run build`
4. Set publish directory: `dist`

### Deploy to GitHub Pages

1. Update `vite.config.ts` with your repository name as the base
2. Run `npm run build`
3. Deploy the `dist` folder to GitHub Pages

## Tips for Success

1. **Add Real Project Images**: Replace placeholder images with actual project screenshots
2. **Write Compelling Descriptions**: Make your project descriptions stand out
3. **Keep Content Updated**: Regularly update your skills and projects
4. **Optimize Performance**: Compress images and use appropriate formats
5. **Test Responsiveness**: Check the portfolio on various devices
6. **Add Real Links**: Update GitHub, LinkedIn, and demo URLs

## License

This project is open source and available under the MIT License.

## Support

For questions or issues, please open an issue on GitHub.
import reactDom from 'eslint-plugin-react-dom'

export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...
      // Enable lint rules for React
      reactX.configs['recommended-typescript'],
      // Enable lint rules for React DOM
      reactDom.configs.recommended,
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```
