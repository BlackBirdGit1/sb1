/*
  # Create Case Studies Table

  1. New Tables
    - `case_studies`
      - `id` (uuid, primary key) - Unique identifier for each case study
      - `title` (text) - Title/name of the project
      - `description` (text) - Brief description of the work done
      - `before_image_url` (text) - URL to the before photo
      - `after_image_url` (text) - URL to the after photo
      - `service_type` (text) - Type of cleaning service (Standard, Deep, Move-Out, Custom)
      - `location` (text, optional) - General location (e.g., "Kitchen", "Bathroom", "Living Room")
      - `published` (boolean) - Whether the case study is visible to public
      - `display_order` (integer) - Order in which to display case studies
      - `created_at` (timestamptz) - When the case study was created
      - `updated_at` (timestamptz) - When the case study was last updated

  2. Security
    - Enable RLS on `case_studies` table
    - Add policy for public to view published case studies
    - Add policy for authenticated users to manage all case studies
*/

CREATE TABLE IF NOT EXISTS case_studies (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  description text NOT NULL,
  before_image_url text NOT NULL,
  after_image_url text NOT NULL,
  service_type text NOT NULL,
  location text,
  published boolean DEFAULT false,
  display_order integer DEFAULT 0,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE case_studies ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Public can view published case studies"
  ON case_studies
  FOR SELECT
  TO anon, authenticated
  USING (published = true);

CREATE POLICY "Authenticated users can view all case studies"
  ON case_studies
  FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Authenticated users can insert case studies"
  ON case_studies
  FOR INSERT
  TO authenticated
  WITH CHECK (true);

CREATE POLICY "Authenticated users can update case studies"
  ON case_studies
  FOR UPDATE
  TO authenticated
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Authenticated users can delete case studies"
  ON case_studies
  FOR DELETE
  TO authenticated
  USING (true);

CREATE OR REPLACE FUNCTION update_case_study_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER update_case_studies_updated_at
  BEFORE UPDATE ON case_studies
  FOR EACH ROW
  EXECUTE FUNCTION update_case_study_updated_at();