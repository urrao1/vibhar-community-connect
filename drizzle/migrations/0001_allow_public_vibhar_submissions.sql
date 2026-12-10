GRANT INSERT ON public.contact_submissions, public.membership_applications, public.community_enrollments TO anon;

CREATE POLICY "Visitors may submit contact forms" ON public.contact_submissions FOR INSERT TO anon WITH CHECK (
  char_length(btrim(name)) BETWEEN 1 AND 100
  AND email ~* '^[^[:space:]@]+@[^[:space:]@]+\.[^[:space:]@]+$'
  AND (phone IS NULL OR char_length(phone) <= 40)
  AND char_length(btrim(message)) BETWEEN 1 AND 2000
);

CREATE POLICY "Visitors may apply for membership" ON public.membership_applications FOR INSERT TO anon WITH CHECK (
  char_length(btrim(full_name)) BETWEEN 1 AND 100
  AND email ~* '^[^[:space:]@]+@[^[:space:]@]+\.[^[:space:]@]+$'
  AND (phone IS NULL OR char_length(phone) <= 40)
  AND (neighborhood IS NULL OR char_length(neighborhood) <= 120)
  AND cardinality(interests) BETWEEN 1 AND 5
  AND interests <@ ARRAY['health', 'education', 'safety', 'creative-media', 'community-media']::text[]
  AND (note IS NULL OR char_length(note) <= 1000)
);

CREATE POLICY "Visitors may request community enrollment" ON public.community_enrollments FOR INSERT TO anon WITH CHECK (
  char_length(btrim(community_name)) BETWEEN 1 AND 120
  AND char_length(btrim(contact_name)) BETWEEN 1 AND 100
  AND email ~* '^[^[:space:]@]+@[^[:space:]@]+\.[^[:space:]@]+$'
  AND (phone IS NULL OR char_length(phone) <= 40)
  AND char_length(btrim(area)) BETWEEN 1 AND 120
  AND (estimated_people IS NULL OR estimated_people BETWEEN 1 AND 100000)
  AND char_length(btrim(needs)) BETWEEN 1 AND 2000
);