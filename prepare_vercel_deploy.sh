#!/bin/bash

# Creed Automations - Vercel Ready Package
# This script prepares the project files for GitHub upload

echo "🚀 Preparing Creed Automations for Vercel deployment..."

# Navigate to project directory
cd /workspace/creed-automations-enhanced

# Create a clean copy for deployment
echo "📦 Creating clean project directory..."
mkdir -p /tmp/creed-automations-vercel-ready

# Copy essential files (excluding node_modules, dist, and other unnecessary files)
echo "📁 Copying project files..."
cp -r src/ /tmp/creed-automations-vercel-ready/
cp -r public/ /tmp/creed-automations-vercel-ready/
cp package.json /tmp/creed-automations-vercel-ready/
cp package-lock.json /tmp/creed-automations-vercel-ready/ 2>/dev/null || true
cp pnpm-lock.yaml /tmp/creed-automations-vercel-ready/ 2>/dev/null || true
cp vite.config.ts /tmp/creed-automations-vercel-ready/
cp tsconfig.json /tmp/creed-automations-vercel-ready/
cp tsconfig.app.json /tmp/creed-automations-vercel-ready/
cp tsconfig.node.json /tmp/creed-automations-vercel-ready/
cp tailwind.config.js /tmp/creed-automations-vercel-ready/
cp postcss.config.js /tmp/creed-automations-vercel-ready/
cp components.json /tmp/creed-automations-vercel-ready/
cp eslint.config.js /tmp/creed-automations-vercel-ready/
cp index.html /tmp/creed-automations-vercel-ready/
cp .gitignore /tmp/creed-automations-vercel-ready/
cp vercel.json /tmp/creed-automations-vercel-ready/
cp README.md /tmp/creed-automations-vercel-ready/

# Copy documentation files (optional)
echo "📄 Copying documentation..."
cp *.md /tmp/creed-automations-vercel-ready/ 2>/dev/null || true

echo "✅ Project files prepared in: /tmp/creed-automations-vercel-ready"
echo ""
echo "📋 Files ready for GitHub upload:"
ls -la /tmp/creed-automations-vercel-ready/
echo ""
echo "🔧 To upload to GitHub:"
echo "1. Download all files from /tmp/creed-automations-vercel-ready/"
echo "2. Upload to your GitHub repository (replace the zip file)"
echo "3. Deploy to Vercel using the README instructions"
echo ""
echo "🎯 Vercel settings to use:"
echo "   Framework: Vite"
echo "   Build Command: npm run build"
echo "   Output Directory: dist"
echo "   Install Command: npm install"