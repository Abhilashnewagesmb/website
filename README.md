# Nexvora - AI-Powered IT Solutions Website

A stunning, modern Next.js website for Nexvora, showcasing cutting-edge technology implementation, consulting, and AI-related services.

## Features

- **Modern Design**: Futuristic UI with electric purple, neon cyan, and deep black theme
- **Fully Responsive**: Optimized for desktop, tablet, and mobile devices
- **Performance Optimized**: Built with Next.js 15 and Tailwind CSS with production optimizations
- **Interactive Components**: Smooth animations and transitions
- **Image Optimization**: Next.js Image optimization with WebP/AVIF support
- **SEO Ready**: Proper meta tags and semantic HTML
- **Production Ready**: Optimized build with no source maps in production

## Project Structure

```
src/
├── app/
│   ├── layout.tsx        # Root layout component
│   ├── page.tsx          # Home page
│   └── globals.css       # Global styles
├── components/
│   ├── Hero.tsx          # Hero section
│   ├── Portfolio.tsx      # Portfolio/Projects section
│   ├── Services.tsx      # Services section
│   ├── About.tsx         # About section
│   ├── Contact.tsx       # Contact section
│   ├── Navbar.tsx        # Navigation bar
│   └── Footer.tsx        # Footer section
public/
└── images/              # SVG images for portfolio
```

## Quick Start

### Development
```bash
npm install
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) to view it in the browser.

### Production Build
```bash
npm run build
npm run start
```

## Deployment

### Deploy to Vercel (Recommended)
1. Push your code to GitHub
2. Go to [Vercel](https://vercel.com)
3. Import your repository
4. Click Deploy

### Deploy to Other Platforms
The project is ready to deploy to any platform that supports Node.js:
- **Netlify**: `npm run build && npm start`
- **AWS/Heroku**: Follow platform-specific Next.js deployment guides
- **Self-hosted**: Use `npm run build` and `npm run start`

## Environment Variables

Create a `.env.local` file in the root directory:
```
NEXT_PUBLIC_SITE_URL=https://your-domain.com
NODE_ENV=production
```

## Performance Optimizations

- ✅ Next.js static generation (SSG) for faster load times
- ✅ Image optimization with WebP/AVIF formats
- ✅ Tailwind CSS purging for minimal bundle size
- ✅ Production source maps disabled for smaller bundle
- ✅ Automatic compression enabled

## Color Theme

- **Primary**: Electric Purple (#a855f7)
- **Accent**: Neon Cyan (#00f5ff)  
- **Dark Background**: Deep Black (#050812)
- **Secondary**: Dark Navy (#0a0e27)
- **Neon Green**: Accent color (#39ff14)

## Technologies Used

- **Next.js 15** - React framework for production
- **TypeScript** - Type-safe JavaScript
- **Tailwind CSS** - Utility-first CSS framework
- **PostCSS** - CSS processing
- **React** - UI library

## License

MIT
├── components/
│   ├── Navbar.tsx        # Navigation bar
│   ├── Hero.tsx          # Hero section
│   ├── Services.tsx      # Services showcase
│   ├── About.tsx         # About section
│   ├── Portfolio.tsx     # Portfolio section
│   ├── Contact.tsx       # Contact form section
│   └── Footer.tsx        # Footer component
```

## Sections

### 1. Navigation Bar
- Fixed navbar with logo and menu links
- Responsive mobile menu
- Call-to-action button

### 2. Hero Section
- Eye-catching headline with gradient text
- Animated background elements
- Company statistics
- Multiple call-to-action buttons

### 3. Services
- 6 key service categories:
  - AI & Machine Learning
  - Cloud Solutions
  - Cybersecurity
  - Custom Development
  - Data Analytics
  - IT Consulting

### 4. About Section
- Company overview
- Key highlights
- Visual elements with animations

### 5. Portfolio
- 6 showcase projects
- Project categories and descriptions
- Technology tags for each project

### 6. Contact Section
- Contact information
- Contact form
- Social media links

### 7. Footer
- Links to various sections
- Company information
- Legal links

## Getting Started

### Prerequisites

- Node.js 18+ and npm

### Installation

1. Install dependencies:
```bash
npm install
```

2. Run the development server:
```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser

### Build for Production

```bash
npm run build
npm start
```

## Technologies Used

- **Framework**: Next.js 15
- **Styling**: Tailwind CSS
- **Language**: TypeScript
- **Font**: Inter (Google Fonts)

## Customization

### Colors
Edit the color scheme in [tailwind.config.ts](tailwind.config.ts):
```typescript
colors: {
  primary: "#0066ff",
  secondary: "#1a1a2e",
  accent: "#00d4ff",
  dark: "#0f0f1e",
}
```

### Content
Update company information and services in individual component files:
- Hero content in [src/components/Hero.tsx](src/components/Hero.tsx)
- Services in [src/components/Services.tsx](src/components/Services.tsx)
- Portfolio projects in [src/components/Portfolio.tsx](src/components/Portfolio.tsx)

### Contact Information
Update contact details in [src/components/Contact.tsx](src/components/Contact.tsx)

## Performance

- Optimized images and lazy loading
- CSS-in-JS minification
- Code splitting
- Static site generation where possible

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

© 2026 Nexvora. All rights reserved.

## Contact

- Email: contact@nexvora.in
- Website: https://nexvora.in
