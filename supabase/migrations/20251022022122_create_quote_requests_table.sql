/*
  # Create Quote Requests Table

  1. New Tables
    - `quote_requests`
      - `id` (uuid, primary key) - Unique identifier for each quote request
      - `name` (text) - Customer's full name
      - `email` (text) - Customer's email address
      - `phone` (text) - Customer's phone number
      - `message` (text, nullable) - Additional details about cleaning needs
      - `created_at` (timestamptz) - Timestamp of when the request was submitted
      - `status` (text) - Status of the quote (pending, contacted, quoted, completed)
      
  2. Security
    - Enable RLS on `quote_requests` table
    - Add policy for public users to insert their own quote requests
    - Add policy for authenticated users to view all quote requests (for admin access)

  3. Notes
    - The table stores all customer quote requests from the landing page
    - Public users can only insert data (submit quotes)
    - Only authenticated admin users can view the data
*/

-- Create quote_requests table
CREATE TABLE IF NOT EXISTS quote_requests (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  email text NOT NULL,
  phone text NOT NULL,
  message text DEFAULT '',
  status text DEFAULT 'pending',
  created_at timestamptz DEFAULT now()
);

-- Enable Row Level Security
ALTER TABLE quote_requests ENABLE ROW LEVEL SECURITY;

-- Policy: Allow anyone to insert quote requests (public form submissions)
CREATE POLICY "Anyone can submit quote requests"
  ON quote_requests
  FOR INSERT
  TO anon
  WITH CHECK (true);

-- Policy: Only authenticated users can view quote requests (admin access)
CREATE POLICY "Authenticated users can view all quote requests"
  ON quote_requests
  FOR SELECT
  TO authenticated
  USING (true);

-- Policy: Authenticated users can update quote status
CREATE POLICY "Authenticated users can update quote requests"
  ON quote_requests
  FOR UPDATE
  TO authenticated
  USING (true)
  WITH CHECK (true);

-- Create index on created_at for efficient sorting
CREATE INDEX IF NOT EXISTS quote_requests_created_at_idx ON quote_requests(created_at DESC);

-- Create index on status for filtering
CREATE INDEX IF NOT EXISTS quote_requests_status_idx ON quote_requests(status);
