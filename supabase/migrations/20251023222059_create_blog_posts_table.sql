/*
  # Create Blog Posts Table

  1. New Tables
    - `blog_posts`
      - `id` (uuid, primary key) - Unique identifier for each blog post
      - `title` (text, required) - The blog post title
      - `slug` (text, unique, required) - URL-friendly version of the title
      - `content` (text, required) - The main blog post content (supports markdown/HTML)
      - `excerpt` (text) - Short preview text for post listings
      - `featured_image_url` (text) - URL to the featured image
      - `author` (text, default 'Leaflee Clean Team') - Author name
      - `category` (text) - Post category (e.g., 'Cleaning Tips', 'Company News')
      - `tags` (text array) - Array of tags for filtering
      - `status` (text, default 'draft') - Post status: draft, published, scheduled
      - `published_at` (timestamptz) - When the post was/will be published
      - `created_at` (timestamptz, default now()) - When the post was created
      - `updated_at` (timestamptz, default now()) - When the post was last updated
      - `meta_description` (text) - SEO meta description
      - `view_count` (integer, default 0) - Number of times the post has been viewed

  2. Security
    - Enable RLS on `blog_posts` table
    - Add policy for public read access to published posts
    - Add policy for authenticated users to manage all posts (for CMS)

  3. Indexes
    - Index on slug for fast lookups
    - Index on status and published_at for filtering published posts
    - Index on category for category filtering

  4. Notes
    - Posts can be saved as drafts and scheduled for future publication
    - Public users can only view published posts where published_at <= now()
    - Authenticated users (owners) can manage all posts through the CMS
*/

CREATE TABLE IF NOT EXISTS blog_posts (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  slug text UNIQUE NOT NULL,
  content text NOT NULL,
  excerpt text,
  featured_image_url text,
  author text DEFAULT 'Leaflee Clean Team',
  category text,
  tags text[] DEFAULT '{}',
  status text DEFAULT 'draft' CHECK (status IN ('draft', 'published', 'scheduled')),
  published_at timestamptz,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now(),
  meta_description text,
  view_count integer DEFAULT 0
);

ALTER TABLE blog_posts ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view published blog posts"
  ON blog_posts
  FOR SELECT
  TO anon, authenticated
  USING (status = 'published' AND published_at <= now());

CREATE POLICY "Authenticated users can view all blog posts"
  ON blog_posts
  FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Authenticated users can insert blog posts"
  ON blog_posts
  FOR INSERT
  TO authenticated
  WITH CHECK (true);

CREATE POLICY "Authenticated users can update blog posts"
  ON blog_posts
  FOR UPDATE
  TO authenticated
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Authenticated users can delete blog posts"
  ON blog_posts
  FOR DELETE
  TO authenticated
  USING (true);

CREATE INDEX IF NOT EXISTS idx_blog_posts_slug ON blog_posts(slug);
CREATE INDEX IF NOT EXISTS idx_blog_posts_status_published ON blog_posts(status, published_at);
CREATE INDEX IF NOT EXISTS idx_blog_posts_category ON blog_posts(category);

CREATE OR REPLACE FUNCTION update_blog_posts_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER update_blog_posts_updated_at_trigger
  BEFORE UPDATE ON blog_posts
  FOR EACH ROW
  EXECUTE FUNCTION update_blog_posts_updated_at();