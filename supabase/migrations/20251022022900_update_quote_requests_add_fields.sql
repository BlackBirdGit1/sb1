/*
  # Update Quote Requests Table with Additional Fields

  1. Changes
    - Add `first_name` and `last_name` columns (split from name)
    - Add `zip_code` column for location
    - Add `service_address` column for cleaning location
    - Add `apartment_suite` column (optional)
    - Add `cleaning_type` column (residential/commercial)
    - Add `cleaning_frequency` column (recurring/one-time)
    - Add `sms_opt_in` boolean for text message consent
    - Keep existing fields for backward compatibility

  2. Notes
    - All new fields have sensible defaults
    - Existing `name` field kept for backward compatibility
    - More detailed information helps provide accurate quotes
*/

-- Add new columns to quote_requests table
DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'quote_requests' AND column_name = 'first_name'
  ) THEN
    ALTER TABLE quote_requests ADD COLUMN first_name text DEFAULT '';
  END IF;

  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'quote_requests' AND column_name = 'last_name'
  ) THEN
    ALTER TABLE quote_requests ADD COLUMN last_name text DEFAULT '';
  END IF;

  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'quote_requests' AND column_name = 'zip_code'
  ) THEN
    ALTER TABLE quote_requests ADD COLUMN zip_code text DEFAULT '';
  END IF;

  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'quote_requests' AND column_name = 'service_address'
  ) THEN
    ALTER TABLE quote_requests ADD COLUMN service_address text DEFAULT '';
  END IF;

  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'quote_requests' AND column_name = 'apartment_suite'
  ) THEN
    ALTER TABLE quote_requests ADD COLUMN apartment_suite text DEFAULT '';
  END IF;

  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'quote_requests' AND column_name = 'cleaning_type'
  ) THEN
    ALTER TABLE quote_requests ADD COLUMN cleaning_type text DEFAULT 'residential';
  END IF;

  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'quote_requests' AND column_name = 'cleaning_frequency'
  ) THEN
    ALTER TABLE quote_requests ADD COLUMN cleaning_frequency text DEFAULT 'recurring';
  END IF;

  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'quote_requests' AND column_name = 'sms_opt_in'
  ) THEN
    ALTER TABLE quote_requests ADD COLUMN sms_opt_in boolean DEFAULT false;
  END IF;
END $$;
