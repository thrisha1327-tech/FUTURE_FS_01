# Personal Portfolio Website

A premium developer portfolio built with React, Vite, Tailwind CSS, and Framer Motion.

## Features

- Responsive sticky navigation with smooth scrolling
- Dark/light theme toggle with local storage persistence
- Animated hero section with typing effect
- About section with timeline layout
- Skills cards with animated progress bars
- Project showcase with filtering and hover effects
- Resume download and timeline overview
- Working contact form with EmailJS integration
- Scroll progress indicator and loading animation
- Glassmorphism UI, gradients, and responsive design

## Project Structure

- `src/components` — reusable page components
- `src/data` — project metadata and configuration
- `src/assets` — SVG illustrations and image assets
- `src/styles` — shared Tailwind and custom CSS
- `public` — static resume asset

## Setup

1. Install dependencies

```bash
npm install
```

2. Create a `.env` file based on `.env.example`

```bash
copy .env.example .env
```

3. Add your EmailJS credentials to `.env`
4. Start the development server

```bash
npm run dev
```

## EmailJS Configuration

Replace the placeholder values in `.env` with your own values from EmailJS.

- `VITE_EMAILJS_SERVICE_ID`
- `VITE_EMAILJS_TEMPLATE_ID`
- `VITE_EMAILJS_PUBLIC_KEY`

## Build & Preview

```bash
npm run build
npm run preview
```

## Deployment

### Vercel

1. Connect your GitHub repository to Vercel.
2. Set environment variables in Vercel matching `.env`.
3. Deploy the project.

### GitHub Pages

1. Build the site with `npm run build`.
2. Publish the `dist` folder using GitHub Pages or a static hosting action.

## Notes

- Replace the placeholder contact links with your real GitHub, LinkedIn, and email.
- Update the project cards and resume asset with your actual work and credentials.
