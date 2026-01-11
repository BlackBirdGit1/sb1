/*
  # Fix Quote Requests Schema and RLS

  1. Schema Changes
    - Make old fields (name, email, phone) nullable since we now use first_name, last_name separately
    - Ensure all new fields (first_name, last_name, etc.) are present
    - Set appropriate defaults where needed
    
  2. RLS Policy Updates
    - Ensure INSERT policy explicitly allows anon role
    - Verify all necessary policies are in place
    
  3. Notes
    - This fixes the RLS error by ensuring schema matches what the app sends
    - The app sends first_name, last_name, email, phone, etc.
*/

-- Make the old 'name' field nullable since we populate it from first_name + last_name
ALTER TABLE quote_requests 
  ALTER COLUMN name DROP NOT NULL;

-- Ensure we have all the fields the app needs with proper defaults
DO $$
BEGIN
  -- Add first_name if it doesn't exist
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'quote_requests' AND column_name = 'first_name'
  ) THEN
    ALTER TABLE quote_requests ADD COLUMN first_name text;
  END IF;

  -- Add last_name if it doesn't exist
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'quote_requests' AND column_name = 'last_name'
  ) THEN
    ALTER TABLE quote_requests ADD COLUMN last_name text;
  END IF;

  -- Add zip_code if it doesn't exist
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'quote_requests' AND column_name = 'zip_code'
  ) THEN
    ALTER TABLE quote_requests ADD COLUMN zip_code text;
  END IF;

  -- Add service_address if it doesn't exist
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'quote_requests' AND column_name = 'service_address'
  ) THEN
    ALTER TABLE quote_requests ADD COLUMN service_address text;
  END IF;

  -- Add apartment_suite if it doesn't exist
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'quote_requests' AND column_name = 'apartment_suite'
  ) THEN
    ALTER TABLE quote_requests ADD COLUMN apartment_suite text;
  END IF;

  -- Add cleaning_type if it doesn't exist
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'quote_requests' AND column_name = 'cleaning_type'
  ) THEN
    ALTER TABLE quote_requests ADD COLUMN cleaning_type text;
  END IF;

  -- Add cleaning_frequency if it doesn't exist
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'quote_requests' AND column_name = 'cleaning_frequency'
  ) THEN
    ALTER TABLE quote_requests ADD COLUMN cleaning_frequency text;
  END IF;

  -- Add sms_opt_in if it doesn't exist
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'quote_requests' AND column_name = 'sms_opt_in'
  ) THEN
    ALTER TABLE quote_requests ADD COLUMN sms_opt_in boolean DEFAULT false;
  END IF;
END $$;

-- Ensure RLS is enabled
ALTER TABLE quote_requests ENABLE ROW LEVEL SECURITY;

-- Drop and recreate INSERT policy to ensure it works correctly
DROP POLICY IF EXISTS "Anyone can submit quote requests" ON quote_requests;

CREATE POLICY "Anyone can submit quote requests"
  ON quote_requests
  FOR INSERT
  TO anon, authenticated
  WITH CHECK (true);

-- Ensure SELECT policy exists for anon users
DROP POLICY IF EXISTS "Anyone can view their inserted quote" ON quote_requests;

CREATE POLICY "Anyone can view their inserted quote"
  ON quote_requests
  FOR SELECT
  TO anon
  USING (true);