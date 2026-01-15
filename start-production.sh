#!/bin/bash

# Nexvora Production Start Script

echo "🚀 Building Nexvora for production..."
npm run build

if [ $? -eq 0 ]; then
  echo "✅ Build successful!"
  echo "🌍 Starting production server..."
  npm run start
else
  echo "❌ Build failed. Please fix errors and try again."
  exit 1
fi
