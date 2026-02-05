# OpenClaw AI Agent Setup Portfolio

Professional portfolio website for OpenClaw AI agent setup, deployment, and customization services.

## Features

- Service showcase for AI agent installation and configuration
- **Interactive global deployment map** (custom Canvas-based visualization)
- Tiered pricing structure (Quick Start, Professional, Enterprise)
- Qualification section to filter ideal clients
- Contact integration with Gmail compose links
- Responsive design with modern animations
- **Fully optimized for free hosting** on Vercel and Netlify

## Tech Stack

- React 19
- TypeScript
- React Router v7
- CSS Modules
- Lucide React Icons
- Custom Canvas API for visualizations

## Getting Started

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run start
```

## Deployment to Free Hosting

### ✅ Vercel Deployment (Recommended)

1. Push your code to GitHub
2. Go to [vercel.com](https://vercel.com) and sign in
3. Click "New Project"
4. Import your GitHub repository
5. Vercel will auto-detect React Router and configure correctly
6. Click "Deploy"

**Build Settings** (auto-configured):
- Framework Preset: `React Router`
- Build Command: `npm run build`
- Output Directory: `build/client`
- Install Command: `npm install`

### ✅ Netlify Deployment

1. Push your code to GitHub
2. Go to [netlify.com](https://netlify.com) and sign in
3. Click "Add new site" → "Import an existing project"
4. Connect to GitHub and select your repository
5. Configure build settings:
   - Build command: `npm run build`
   - Publish directory: `build/client`
6. Click "Deploy site"

**Important for Netlify**: Add a `netlify.toml` file to the root:

```toml
[build]
  command = "npm run build"
  publish = "build/client"

[[redirects]]
  from = "/*"
  to = "/index.html"
  status = 200
```

### Why Both Are Free & Production-Ready

Both Vercel and Netlify offer:
- ✅ Free SSL certificates
- ✅ Automatic deployments on git push
- ✅ Global CDN distribution
- ✅ No server costs (static hosting)
- ✅ Custom domains support
- ✅ Built-in analytics (Vercel Pro, Netlify free tier)

**No backend required** — This site is 100% client-side rendered and perfect for static hosting.

## Services Offered

### Quick Start ($99)
- Basic OpenClaw installation
- Environment setup & dependencies
- Single agent configuration
- Basic troubleshooting session
- Setup documentation

### Professional ($249)
- Everything in Quick Start
- Multi-agent configuration
- VPS deployment & optimization
- Custom workflow automation
- Tool integration (APIs, databases)
- Performance tuning & monitoring setup
- 2 weeks post-deployment support

### Enterprise (Starting from $599)
- Everything in Professional
- Scalable multi-agent architecture
- Advanced security & compliance setup
- Team training & knowledge transfer
- Custom feature development
- Priority support & maintenance
- Ongoing optimization & updates

## Global Deployment Regions

VPS deployment available in 10+ regions:
- **Americas**: US East (Virginia), US West (Oregon), Canada (Montreal), São Paulo
- **Europe**: Ireland, Frankfurt
- **Asia Pacific**: Singapore, Tokyo, Sydney
- **Middle East**: Bahrain

## Contact

- Primary: gauravforbuissness@gmail.com
- Alternate: mavrick7193@gmail.com

## Project Structure

```
app/
├── components/         # React components
│   ├── ui/            # Reusable UI components
│   └── deployment-globe.tsx  # Custom globe visualization
├── routes/            # Page routes
├── styles/            # Global styles and tokens
└── hooks/             # Custom React hooks
```

## Customization

- **Theme colors**: Edit `app/styles/theme.css`
- **Services/Pricing**: Modify `app/routes/home.tsx`
- **Contact emails**: Update email addresses in `home.tsx`
- **Deployment locations**: Edit `DEPLOYMENT_LOCATIONS` in `deployment-globe.tsx`
