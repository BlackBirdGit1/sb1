# Netlify Deployment Guide

This guide explains how to deploy your Leaflee Clean application to Netlify with proper Supabase configuration.

## The Problem

When you deploy to Netlify, the `.env` file is **NOT** automatically included in the deployment. This causes the "Configuration Missing" error and prevents form submissions from working.

## The Solution

You need to configure environment variables in Netlify's dashboard.

## Step-by-Step Instructions

### 1. Deploy Your Site to Netlify

If you haven't already:
- Push your code to a GitHub repository
- Connect the repository to Netlify
- Netlify will automatically deploy your site

### 2. Configure Environment Variables in Netlify

After your site is deployed:

1. **Go to your Netlify dashboard** at https://app.netlify.com
2. **Select your site** (Leaflee Clean)
3. **Navigate to Site Configuration**:
   - Click on "Site configuration" in the left sidebar
   - Then click on "Environment variables"
4. **Add the following environment variables**:

   Click "Add a variable" and add each of these:

   **Variable 1:**
   - Key: `VITE_SUPABASE_URL`
   - Value: `https://stcwrgxjesmsutddrxvc.supabase.co`
   - Scopes: Select all (Production, Deploy Previews, Branch deploys)

   **Variable 2:**
   - Key: `VITE_SUPABASE_ANON_KEY`
   - Value: `eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InN0Y3dyZ3hqZXNtc3V0ZGRyeHZjIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjExNzA1MTAsImV4cCI6MjA3Njc0NjUxMH0.Nxy9QhJQ5xENuAFommU1zmF-SqsX4RHwRxAuLszanMI`
   - Scopes: Select all (Production, Deploy Previews, Branch deploys)

5. **Save the variables**

### 3. Redeploy Your Site

After adding the environment variables:

1. Go to **Deploys** in your Netlify dashboard
2. Click **"Trigger deploy"** → **"Clear cache and deploy site"**
3. Wait for the deployment to complete

### 4. Verify It Works

Once deployment is complete:

1. Visit your live site URL
2. The yellow "Configuration Missing" warning should be **gone**
3. Click "Get an Estimate" and fill out the form
4. Submit the form - it should now successfully save to your Supabase database!

## Important Notes

- **NEVER commit sensitive keys to Git** - The `.env` file is in `.gitignore` for security
- **Environment variables are only loaded during build time** - Any changes require a redeploy
- **The ANON key is safe to expose** - Supabase uses Row Level Security (RLS) to protect your data

## Troubleshooting

### Still seeing "Configuration Missing"?
- Make sure you **redeployed** after adding environment variables
- Check that variable names are **exactly**: `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY`
- Verify the values don't have extra spaces or quotes

### Form submissions not working?
- Check browser console for errors
- Verify your Supabase database is accessible
- Ensure RLS policies are properly configured (see TROUBLESHOOTING.md)

### Need to update credentials?
1. Update the environment variables in Netlify dashboard
2. Trigger a new deploy
3. The changes will take effect

## Alternative: Using netlify.toml

You can also configure build settings using a `netlify.toml` file, but environment variables should still be set in the Netlify dashboard for security.

## Security Best Practices

- The Supabase ANON key is designed to be public-facing
- Database security is enforced through Row Level Security (RLS) policies
- Never expose the Supabase SERVICE_ROLE key in your frontend code
- Keep your `.env` file in `.gitignore`
