/*
  # Fix RLS Policy for Anonymous Inserts

  1. Changes
    - Drop and recreate the INSERT policy to ensure anon role can insert
    - The policy should allow both anon and authenticated users to submit quotes
    
  2. Security
    - Public users (anon role) can insert quote requests
    - This is required for the public form to work correctly
*/

-- Drop existing insert policy if it exists
DROP POLICY IF EXISTS "Anyone can submit quote requests" ON quote_requests;

-- Recreate policy with proper permissions for anon role
CREATE POLICY "Anyone can submit quote requests"
  ON quote_requests
  FOR INSERT
  TO anon, authenticated
  WITH CHECK (true);