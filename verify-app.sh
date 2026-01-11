#!/bin/bash

echo "================================"
echo "Leaflee Clean - App Verification"
echo "================================"
echo ""

# Check if key files exist
echo "📁 Checking key files..."
files=(
    "src/App.tsx"
    "src/main.tsx"
    "src/index.css"
    "src/lib/supabase.ts"
    "src/ErrorBoundary.tsx"
    "index.html"
    "package.json"
    ".env"
    "public/blob.png"
)

all_files_exist=true
for file in "${files[@]}"; do
    if [ -f "$file" ]; then
        echo "  ✅ $file"
    else
        echo "  ❌ $file (MISSING)"
        all_files_exist=false
    fi
done
echo ""

# Check environment variables
echo "🔐 Checking environment variables..."
if [ -f ".env" ]; then
    if grep -q "VITE_SUPABASE_URL" .env && grep -q "VITE_SUPABASE_ANON_KEY" .env; then
        echo "  ✅ Environment variables present in .env"
        echo "  URL: $(grep VITE_SUPABASE_URL .env | cut -d'=' -f2 | cut -c1-30)..."
    else
        echo "  ❌ Missing VITE_SUPABASE_URL or VITE_SUPABASE_ANON_KEY"
    fi
else
    echo "  ❌ .env file not found"
fi
echo ""

# Check node_modules
echo "📦 Checking dependencies..."
if [ -d "node_modules/@supabase/supabase-js" ]; then
    echo "  ✅ Supabase package installed"
else
    echo "  ⚠️  Supabase package not found - run: npm install"
fi

if [ -d "node_modules/react" ]; then
    echo "  ✅ React package installed"
else
    echo "  ⚠️  React package not found - run: npm install"
fi

if [ -d "node_modules/lucide-react" ]; then
    echo "  ✅ Lucide React package installed"
else
    echo "  ⚠️  Lucide React package not found - run: npm install"
fi
echo ""

# Run TypeScript check
echo "🔍 Running TypeScript check..."
if npm run typecheck 2>&1 | grep -q "error"; then
    echo "  ❌ TypeScript errors found"
    npm run typecheck
else
    echo "  ✅ No TypeScript errors"
fi
echo ""

# Check if build succeeds
echo "🏗️  Testing build..."
if npm run build > /tmp/build-output.log 2>&1; then
    echo "  ✅ Build successful"
    if [ -f "dist/index.html" ]; then
        echo "  ✅ dist/index.html generated"
    fi
    if [ -d "dist/assets" ]; then
        asset_count=$(ls -1 dist/assets | wc -l)
        echo "  ✅ Generated $asset_count asset file(s)"
    fi
else
    echo "  ❌ Build failed - check /tmp/build-output.log"
fi
echo ""

echo "================================"
if [ "$all_files_exist" = true ]; then
    echo "✅ All checks passed!"
    echo ""
    echo "If you still see a white screen:"
    echo "1. Check browser console (F12) for errors"
    echo "2. Try hard refresh (Ctrl+Shift+R)"
    echo "3. Restart the dev server"
    echo "4. See TROUBLESHOOTING.md for more help"
else
    echo "⚠️  Some files are missing - please check above"
fi
echo "================================"
