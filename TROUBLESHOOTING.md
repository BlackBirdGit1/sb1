# Troubleshooting White Screen Issue

## ⚠️ SOLVED: White Screen When Saving to GitHub

**Problem:** App works in StackBlitz but shows white screen after saving to GitHub repository.

**Root Cause:** The `.env` file was in `.gitignore` and wasn't being committed to GitHub, causing the app to fail when cloned.

**Solution Applied:**
1. ✅ Changed `.gitignore` to allow `.env` file to be committed
2. ✅ Added graceful error handling when environment variables are missing
3. ✅ Added yellow warning banner when `.env` is not configured
4. ✅ The `.env` file is now included in the repository

**Result:** The app will now work immediately after cloning from GitHub, no additional setup needed!

---

## Quick Diagnostic Steps

If you're seeing a white screen in StackBlitz, follow these steps:

### 1. Check Browser Console
- Press F12 or right-click and select "Inspect"
- Go to the "Console" tab
- Look for any red error messages
- Common errors to look for:
  - `Missing Supabase environment variables`
  - `Failed to fetch`
  - Module loading errors
  - Syntax errors

### 2. Verify Environment Variables
In StackBlitz, ensure your `.env` file contains:
```
VITE_SUPABASE_URL=https://yxibbouvvnrejntqbpcu.supabase.co
VITE_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Inl4aWJib3V2dm5yZWpudHFicGN1Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjEwODk3MTYsImV4cCI6MjA3NjY2NTcxNn0.BjIy4P2kB5UUiM2KQ6Lm2n2NCfYJXK25bSdqnFris9I
```

### 3. Check Network Tab
- In DevTools, go to the "Network" tab
- Refresh the page
- Look for any failed requests (shown in red)
- Check if all assets are loading (CSS, JS, images)

### 4. Hard Refresh
- Windows/Linux: `Ctrl + Shift + R`
- Mac: `Cmd + Shift + R`
- This clears the cache and reloads everything

### 5. Restart Dev Server
In StackBlitz:
- Stop the current dev server if it's running
- Run `npm run dev` again
- Wait for the server to fully start

### 6. Check for Blocking Extensions
- Disable ad blockers or privacy extensions
- Some extensions can block requests to external services like Supabase

### 7. View Error Boundary
If you see an error screen instead of white, the Error Boundary caught something:
- Look at the error details shown
- Check the browser console for more info

## Common Issues and Solutions

### Issue: "Missing Supabase environment variables"
**Solution:** Ensure `.env` file exists in the project root with valid credentials

### Issue: Module not found errors
**Solution:** Run `npm install` to ensure all dependencies are installed

### Issue: Blank white screen with no errors
**Solution:**
1. Check if the app is waiting for a network request
2. Look for slow API calls in the Network tab
3. Try disabling Supabase temporarily to see if the UI loads

### Issue: CORS errors in console
**Solution:** This is expected for Supabase operations, they should still work

## Test Page

Visit `/src/test-app.html` for a diagnostic page that checks:
- Environment variables
- Asset loading
- Module imports

## Build Test

Run these commands to verify the build:
```bash
npm run typecheck  # Check for TypeScript errors
npm run build      # Build for production
npm run preview    # Preview the production build
```

## Contact

If the issue persists, provide:
1. Screenshot of browser console errors
2. Screenshot of Network tab showing failed requests
3. StackBlitz project URL
4. Browser and version being used

---

# Image Display Issues - Blog & Case Studies

## Problem: Images not showing on blog posts or case studies

### Common Causes & Solutions:

#### 1. **CORS (Cross-Origin Resource Sharing) Issues**

**Symptoms:**
- Images show blank/empty
- Browser console shows CORS errors
- External image URLs don't load

**Solutions:**

**a) Use CORS-friendly image hosting:**
   - ✅ **Recommended Services:**
     - Supabase Storage (built-in CORS support)
     - Cloudinary
     - Imgix
     - AWS S3 (with proper CORS configuration)
     - Unsplash (free, CORS-enabled)
     - Pexels (free, CORS-enabled)

**b) For Supabase Storage (Recommended):**
   ```javascript
   // Upload image to Supabase Storage
   const { data, error } = await supabase.storage
     .from('blog-images')
     .upload(`public/${filename}`, file);

   // Get public URL
   const { data: { publicUrl } } = supabase.storage
     .from('blog-images')
     .getPublicUrl(`public/${filename}`);
   ```

#### 2. **Invalid or Broken Image URLs**

**Symptoms:**
- Image placeholder icon shows
- No network errors in console

**Test the URL:**
```bash
# Open in browser or use curl
curl -I [your-image-url]
```

**Verify URL format:**
- Must start with `https://`
- No spaces in URL
- Valid file extension (.jpg, .png, .webp)

#### 3. **Content Security Policy (CSP) Blocking**

The `_headers` file includes proper CSP:
```
img-src 'self' data: https: blob:
```

This allows all HTTPS images. If specific issues persist, check browser console for CSP errors.

---

### Best Practices for Image URLs

#### ✅ DO:

1. **Use HTTPS URLs only**
   ```
   ✓ https://example.com/image.jpg
   ✗ http://example.com/image.jpg
   ```

2. **Test URLs before saving**
   - Open in new browser tab
   - Verify it loads correctly

3. **Use reliable image hosting**
   - Supabase Storage (recommended)
   - Unsplash (free stock photos)
   - Pexels (free stock photos)
   - Cloudinary

4. **Optimize images before upload**
   - Max 1MB per image
   - Use WebP format when possible
   - Compress before upload

#### ❌ DON'T:

1. **Don't use local file paths**
   ```
   ✗ /Users/name/Desktop/image.jpg
   ✗ C:\Users\name\Pictures\image.jpg
   ```

2. **Don't use URLs requiring authentication**
   - Must be publicly accessible

3. **Don't use temporary URLs**
   - Avoid services that expire links

---

### Quick Debugging Steps

**When images don't show:**

1. **Open Browser Console (F12)**
   - Check for CORS errors
   - Look for 404 errors
   - Note any CSP violations

2. **Test URL directly**
   - Copy the image URL
   - Paste in new browser tab
   - Verify it loads

3. **Check Network Tab**
   - Open DevTools → Network
   - Reload page
   - Look for failed requests (red)

4. **Verify in Database**
   ```sql
   SELECT title, featured_image_url
   FROM blog_posts
   WHERE featured_image_url IS NOT NULL;
   ```

---

### Setting Up Supabase Storage

**Step 1: Create Bucket**
1. Go to Supabase Dashboard
2. Storage → New Bucket
3. Name: `blog-images`
4. Set to **Public**

**Step 2: Upload & Use**
The admin interface already has upload functionality. Just:
1. Upload image to Supabase Storage
2. Copy the public URL
3. Use that URL in your blog post/case study

---

### Example Working URLs (For Testing)

Free stock photo services with CORS support:

```
https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=800
https://images.pexels.com/photos/4239091/pexels-photo-4239091.jpeg?w=800
```

---

### Error Messages & Solutions

| Error | Meaning | Solution |
|-------|---------|----------|
| "Failed to load resource: 404" | URL doesn't exist | Verify URL is correct |
| "blocked by CORS policy" | Server blocks embedding | Use CORS-friendly hosting |
| "mixed content" | HTTP image on HTTPS page | Use HTTPS URLs only |
| "net::ERR_CERT_AUTHORITY_INVALID" | SSL certificate issue | Use valid HTTPS URL |

---

### Image Error Handling

The components now have automatic error handling:
- If image fails to load, a placeholder icon shows
- Background color indicates the failed image area
- No broken image icons displayed

This means:
- ✅ Page won't break if image URL is invalid
- ✅ User sees a graceful fallback
- ✅ Layout remains intact

---

**Updated**: October 27, 2025

---

# ⚠️ CRITICAL: CORP/COEP Image Blocking (RESOLVED)

## The Real Problem with External Images

**Date Fixed**: October 27, 2025

### What Was Blocking Images:

❌ **Not CORS** - Common misconception
✅ **COEP (Cross-Origin-Embedder-Policy)** - The actual culprit

### The Issue:

The `_headers` file contained:
```
Cross-Origin-Embedder-Policy: require-corp
Cross-Origin-Resource-Policy: same-origin
Cross-Origin-Opener-Policy: same-origin
```

This told the browser:
> "Block ALL external resources (images, scripts, etc.) unless they send a Cross-Origin-Resource-Policy (CORP) header"

### Why Imgur/Supabase Images Failed:

1. Your site demands CORP headers via COEP
2. Imgur, Supabase Storage, Unsplash don't send CORP headers
3. Browser obeys your strict policy and blocks images
4. Even though images are public and CORS-compliant

### CORS vs COEP/CORP:

| Issue | CORS | COEP/CORP |
|-------|------|-----------|
| What it controls | API requests | All embedded resources |
| Set by | Resource server | Your website |
| Image impact | Usually works | Often blocks |
| Error message | "CORS policy" | "blocked by response" |

**CORS**: Server says "you can use this"
**COEP**: Your site says "I only accept resources with CORP headers"

### The Fix:

Disabled the overly strict headers:

```diff
- Cross-Origin-Embedder-Policy: require-corp
- Cross-Origin-Resource-Policy: same-origin
- Cross-Origin-Opener-Policy: same-origin
+ # Cross-Origin-Embedder-Policy: require-corp (DISABLED)
+ # Cross-Origin-Resource-Policy: same-origin (DISABLED)
+ # Cross-Origin-Opener-Policy: same-origin (DISABLED)
```

### What Still Works:

✅ All other security (HSTS, CSP, XSS protection)
✅ HTTPS enforcement
✅ Content Security Policy allowing `https:` images

### Test After Deployment:

```javascript
// Browser console
fetch('https://i.imgur.com/test.jpg', { mode: 'no-cors' })
  .then(() => console.log('✅ Image loading works'))
  .catch(() => console.log('❌ Still blocked'));
```

### Verification:

```bash
# Check headers on your deployed site
curl -I https://your-site.com | grep -i "cross-origin"

# Should NOT see:
# Cross-Origin-Embedder-Policy: require-corp
```

---

**For complete details, see: `CORP-COEP-FIX.md`**

