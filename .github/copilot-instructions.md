# Fullstack Developer Portfolio - Project Instructions

This is a modern, responsive portfolio website built with React, TypeScript, and Vite.

## Project Overview

A professional portfolio website showcasing:
- Hero section with call-to-action
- About section with statistics
- Skills categorized by type
- Work experience timeline
- Featured projects portfolio with filtering
- Contact form
- Responsive design for all devices

## Key Features

- **Fully Responsive**: Mobile-first design with breakpoints for tablets and desktops
- **Modern UI/UX**: Smooth animations, gradient colors, and professional layout
- **TypeScript**: Full type safety throughout the application
- **Component-Based**: Modular, reusable React components
- **CSS Modules**: Component-scoped styling with CSS files
- **Fast Development**: Vite for instant HMR and fast builds

## Project Structure

- `src/components/` - All React components with individual CSS files
- `src/types/` - TypeScript type definitions
- `src/App.tsx` - Main application component
- `src/index.css` - Global styles

## Setup Instructions

1. **Install dependencies**: `npm install`
2. **Start dev server**: `npm run dev`
3. **Build for production**: `npm run build`

## Customization Guide

### Update Personal Information

1. **Hero Section** (`src/components/Hero.tsx`):
   - Update title, subtitle, and description
   - Replace resume download functionality with actual URL

2. **About Section** (`src/components/About.tsx`):
   - Edit biography text
   - Update statistics to match your experience

3. **Skills** (`src/components/Skills.tsx`):
   - Modify skill categories and technology stacks
   - Update the `skillsData` array

4. **Experience** (`src/components/Experience.tsx`):
   - Add/remove work experiences
   - Update company names, positions, and dates
   - Modify technology stacks

5. **Projects** (`src/components/Projects.tsx`):
   - Add your real projects to `projectsData`
   - Replace placeholder images with actual screenshots
   - Update demo and GitHub URLs
   - Set `featured` boolean for filtering

6. **Contact** (`src/components/Contact.tsx`):
   - Update contact information
   - Replace placeholder contact details
   - Integrate with backend for form submissions

### Styling

- Color Scheme: Purple gradient (#667eea → #764ba2)
- Each component has its own CSS file
- Global styles in `src/index.css`
- Responsive breakpoints: 768px for mobile/desktop

### Navigation

- Smooth scroll navigation in Header component
- Mobile hamburger menu with animation
- All sections have IDs for linking

## Development Tips

1. Component styling is scoped to avoid conflicts
2. Use `npm run build` to check for production errors
3. Test on mobile devices using browser DevTools
4. Replace placeholder images with real project screenshots
5. Update all URLs (GitHub, LinkedIn, demos)

## Deployment

Ready to deploy to Vercel, Netlify, or GitHub Pages. See README.md for deployment instructions.

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Performance

- Fast initial load with Vite
- Optimized CSS with scoped styles
- Smooth animations using CSS transforms
- Mobile-optimized images and assets

## Next Steps

1. Update personal information in all components
2. Add real project images and descriptions
3. Connect contact form to backend
4. Test responsiveness on mobile
5. Deploy to your preferred hosting platform
