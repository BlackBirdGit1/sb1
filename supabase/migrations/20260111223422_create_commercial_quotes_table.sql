/*
  # Create commercial_quotes table

  1. New Tables
    - `commercial_quotes`
      - `id` (uuid, primary key) - Unique identifier for each commercial quote request
      - `name` (text) - Name of the person requesting the quote
      - `complex_name` (text) - Name of the apartment complex
      - `monthly_turnovers` (integer) - Estimated number of monthly turnovers
      - `phone` (text) - Phone number for contact
      - `created_at` (timestamp) - When the quote was requested
      
  2. Security
    - Enable Row Level Security (RLS) on `commercial_quotes` table
    - Add policy for anonymous users to insert commercial quote requests
    - Add policy for authenticated users to view all commercial quotes
*/

-- Create commercial_quotes table
CREATE TABLE IF NOT EXISTS commercial_quotes (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL DEFAULT '',
  complex_name text NOT NULL DEFAULT '',
  monthly_turnovers integer NOT NULL DEFAULT 0,
  phone text NOT NULL DEFAULT '',
  created_at timestamptz DEFAULT now()
);

-- Enable Row Level Security
ALTER TABLE commercial_quotes ENABLE ROW LEVEL SECURITY;

-- Allow anonymous users to insert commercial quote requests
CREATE POLICY "Anyone can submit commercial quotes"
  ON commercial_quotes
  FOR INSERT
  TO anon
  WITH CHECK (true);

-- Allow authenticated users to view all commercial quotes
CREATE POLICY "Authenticated users can view commercial quotes"
  ON commercial_quotes
  FOR SELECT
  TO authenticated
  USING (true);
