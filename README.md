# Leaflee Clean - Landing Page

A modern, responsive landing page for Leaflee Clean with quote request form and Supabase backend.

## Features

- Beautiful, responsive design
- Quote request form with validation
- Supabase database integration
- Error boundary for graceful error handling
- Environment variable detection with helpful warnings

## Setup Instructions

### 1. Environment Variables

This project requires a `.env` file in the root directory with your Supabase credentials:

```env
VITE_SUPABASE_URL=https://yxibbouvvnrejntqbpcu.supabase.co
VITE_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Inl4aWJib3V2dm5yZWpudHFicGN1Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjEwODk3MTYsImV4cCI6MjA3NjY2NTcxNn0.BjIy4P2kB5UUiM2KQ6Lm2n2NCfYJXK25bSdqnFris9I
```

**IMPORTANT:** The `.env` file is now tracked in Git so it will be included when you save to GitHub. This allows the app to work immediately after cloning.

### 2. Installation

```bash
npm install
```

### 3. Development

```bash
npm run dev
```

The app will be available at `http://localhost:5173`

### 4. Build

```bash
npm run build
```

### 5. Preview Production Build

```bash
npm run preview
```

## Deploying to GitHub

When you save this project to a GitHub repository from StackBlitz:

1. The `.env` file **will be included** in the repository
2. Clone the repository and it will work immediately
3. No additional configuration needed

## Troubleshooting

### White Screen Issue

If you see a white screen:

1. **Check browser console** (F12) for errors
2. **Verify .env file exists** in the project root
3. **Hard refresh** the page (Ctrl+Shift+R or Cmd+Shift+R)
4. **Check for warning banner** at the top of the page
5. See `TROUBLESHOOTING.md` for detailed debugging steps

### Missing Environment Variables

If you see a yellow warning banner at the top:
- The `.env` file is missing or incomplete
- Check the browser console for details
- Form submissions will not work without valid Supabase credentials

### Running the Verification Script

```bash
chmod +x verify-app.sh
./verify-app.sh
```

This will check:
- All required files are present
- Environment variables are configured
- Dependencies are installed
- TypeScript compiles without errors
- Build completes successfully

## Project Structure

```
├── src/
│   ├── App.tsx                 # Main application component
│   ├── ErrorBoundary.tsx       # Error handling wrapper
│   ├── main.tsx               # Application entry point
│   ├── index.css              # Global styles
│   └── lib/
│       └── supabase.ts        # Supabase client and API functions
├── public/
│   └── blob.png               # Logo image
├── supabase/
│   └── migrations/            # Database migration files
├── .env                       # Environment variables (included in Git)
├── package.json               # Dependencies and scripts
└── vite.config.ts            # Vite configuration
```

## Database Schema

The app uses a Supabase database with the following table:

### `quote_requests` table
- `id` - UUID primary key
- `first_name` - Text
- `last_name` - Text
- `email` - Text
- `phone` - Text
- `zip_code` - Text
- `service_address` - Text
- `apartment_suite` - Text (optional)
- `cleaning_type` - Text (residential/commercial)
- `cleaning_frequency` - Text (recurring/one-time)
- `sms_opt_in` - Boolean
- `message` - Text (optional)
- `status` - Text (default: pending)
- `created_at` - Timestamp

## Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint
- `npm run typecheck` - Check TypeScript types

## Technologies Used

- **React 18** - UI framework
- **TypeScript** - Type safety
- **Vite** - Build tool and dev server
- **Tailwind CSS** - Styling
- **Supabase** - Backend and database
- **Lucide React** - Icons

## Support

For issues or questions:
1. Check `TROUBLESHOOTING.md`
2. Run `./verify-app.sh` to diagnose issues
3. Check browser console for error messages
4. View `AUDIT-SUMMARY.md` for technical details

## License

Private project for Leaflee Clean
