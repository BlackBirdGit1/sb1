/*
  # Add full_name column to quote_requests

  1. Changes
    - Add full_name column to quote_requests table
    
  2. Security
    - No changes to RLS policies
*/

-- Add full_name column
DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'quote_requests' AND column_name = 'full_name'
  ) THEN
    ALTER TABLE quote_requests ADD COLUMN full_name text NOT NULL DEFAULT '';
  END IF;
END $$;
