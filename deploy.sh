#!/bin/bash

# Nexvora - Deploy to Production Script

echo "🚀 Nexvora - Production Deployment"
echo "=================================="
echo ""

# Step 1: Build
echo "📦 Building for production..."
npm run build

if [ $? -ne 0 ]; then
  echo "❌ Build failed. Please fix errors and try again."
  exit 1
fi

echo "✅ Build successful!"
echo ""

# Step 2: Git Commit
echo "📝 Committing to Git..."
git add .
git commit -m "Production release: Multi-page site with vibrant design, chat widget, and all pages ready for live deployment"

if [ $? -ne 0 ]; then
  echo "⚠️  Git commit failed. Please commit manually."
fi

echo ""
echo "✅ Ready for deployment!"
echo ""
echo "Choose your deployment method:"
echo "1️⃣  Vercel: https://vercel.com (Recommended - 1-click deploy from GitHub)"
echo "2️⃣  Netlify: https://netlify.com"
echo "3️⃣  Self-hosted: npm run start"
echo ""
echo "For Vercel:"
echo "  git push"
echo ""
echo "For Netlify:"
echo "  netlify deploy --prod --dir=.next"
echo ""
echo "🎉 Your website is ready to go live!"
