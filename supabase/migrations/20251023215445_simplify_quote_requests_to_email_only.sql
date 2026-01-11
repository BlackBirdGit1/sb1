/*
  # Simplify quote_requests table to only capture email

  1. Changes
    - Drop all unnecessary columns from quote_requests table
    - Keep only: id, email, created_at
    - Maintain existing RLS policies
    
  2. Security
    - No changes to RLS policies (they remain the same)
*/

-- Drop all columns except id, email, and created_at
ALTER TABLE quote_requests DROP COLUMN IF EXISTS name;
ALTER TABLE quote_requests DROP COLUMN IF EXISTS phone;
ALTER TABLE quote_requests DROP COLUMN IF EXISTS message;
ALTER TABLE quote_requests DROP COLUMN IF EXISTS status;
ALTER TABLE quote_requests DROP COLUMN IF EXISTS first_name;
ALTER TABLE quote_requests DROP COLUMN IF EXISTS last_name;
ALTER TABLE quote_requests DROP COLUMN IF EXISTS zip_code;
ALTER TABLE quote_requests DROP COLUMN IF EXISTS service_address;
ALTER TABLE quote_requests DROP COLUMN IF EXISTS apartment_suite;
ALTER TABLE quote_requests DROP COLUMN IF EXISTS cleaning_type;
ALTER TABLE quote_requests DROP COLUMN IF EXISTS cleaning_frequency;
ALTER TABLE quote_requests DROP COLUMN IF EXISTS sms_opt_in;
