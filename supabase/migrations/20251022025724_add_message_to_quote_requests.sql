/*
  # Add Message Field to Quote Requests

  1. Changes
    - Add `message` column to `quote_requests` table for additional customer notes
    - Field is optional and can contain specific cleaning requests, pet information, frequency preferences, etc.

  2. Notes
    - Text field with no character limit for flexibility
    - Default empty string for consistency
*/

-- Add message column to quote_requests table
DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'quote_requests' AND column_name = 'message'
  ) THEN
    ALTER TABLE quote_requests ADD COLUMN message text DEFAULT '';
  END IF;
END $$;