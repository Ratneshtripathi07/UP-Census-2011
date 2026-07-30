#!/bin/bash
# Setup script for UP Census 2011 Website
# Run this from the project root: bash setup.sh

echo "🏗️  Setting up UP Census 2011 Website..."

# 1. Copy PDFs to public directory
echo "📄 Copying PDF files..."
cp "city dchb pdfs/bahraich_dchb.pdf" "public/pdfs/" 2>/dev/null && echo "  ✅ bahraich_dchb.pdf copied"
cp "city dchb pdfs/shravasti_dchb.pdf" "public/pdfs/" 2>/dev/null && echo "  ✅ shravasti_dchb.pdf copied"

# 2. Install dependencies
echo "📦 Installing dependencies..."
npm install

# 3. Done
echo ""
echo "✅ Setup complete!"
echo ""
echo "Run the dev server with:"
echo "  npm run dev"
echo ""
echo "Then open http://localhost:3000"
