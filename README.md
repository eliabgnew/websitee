# Creed Automations - Vercel Deployment Ready

This project is now configured for seamless deployment to Vercel with automatic builds from GitHub.

## Quick Deploy to Vercel

### Option 1: One-Click Deploy
[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2Feliabgnew%2Feliabgnew)

### Option 2: Manual Setup
1. **Connect GitHub Repository**
   - Go to [vercel.com](https://vercel.com)
   - Sign in with GitHub
   - Click "New Project"
   - Import this repository

2. **Configure Project Settings**
   ```
   Framework Preset: Vite
   Build Command: npm run build
   Output Directory: dist
   Install Command: npm install
   ```

3. **Deploy**
   - Click "Deploy"
   - Wait for build to complete (2-3 minutes)

## Custom Domain Setup

1. **Add Domain in Vercel**
   - Go to Project Settings → Domains
   - Click "Add Domain"
   - Enter your custom domain (e.g., `creedautomations.com`)

2. **Configure DNS Records**
   Add these records at your domain registrar:
   ```
   Type: CNAME
   Name: www
   Value: cname.vercel-dns.com

   Type: A
   Name: @
   Value: 76.76.19.61
   ```

3. **SSL Certificate**
   - Vercel automatically provides free SSL
   - Your site will be available at both `https://yourdomain.com` and `https://www.yourdomain.com`

## Local Development

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## Project Structure

```
├── src/
│   ├── components/     # React components
│   ├── pages/         # Page components
│   ├── hooks/         # Custom hooks
│   ├── lib/           # Utilities
│   └── services/      # API services
├── public/            # Static assets
├── dist/             # Build output (generated)
└── vercel.json       # Vercel configuration
```

## Features

- ✅ Responsive design with Tailwind CSS
- ✅ Smooth scrolling navigation
- ✅ AI Task Agent with workflow generation
- ✅ Template gallery with "show more" functionality
- ✅ Clickable logo navigation
- ✅ Optimized for Vercel deployment

## Technology Stack

- **Frontend**: React 18 + TypeScript
- **Styling**: Tailwind CSS
- **Build Tool**: Vite
- **Deployment**: Vercel
- **Domain**: Custom domain support

---

**Built with ❤️ by MiniMax Agent**