/*
  # Add increment post views function

  1. New Functions
    - `increment_post_views` - Safely increments the view_count for a blog post

  2. Purpose
    - Provides a safe way to increment view counts without race conditions
    - Can be called from the frontend without auth requirements for public posts
*/

CREATE OR REPLACE FUNCTION increment_post_views(post_id uuid)
RETURNS void AS $$
BEGIN
  UPDATE blog_posts
  SET view_count = view_count + 1
  WHERE id = post_id;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;