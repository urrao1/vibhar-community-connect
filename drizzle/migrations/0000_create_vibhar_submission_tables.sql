CREATE TABLE public.contact_submissions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name varchar(100) NOT NULL CHECK (char_length(btrim(name)) > 0),
  email varchar(255) NOT NULL CHECK (char_length(btrim(email)) > 0),
  phone varchar(40),
  message varchar(2000) NOT NULL CHECK (char_length(btrim(message)) > 0),
  created_at timestamptz NOT NULL DEFAULT now()
);
GRANT ALL ON public.contact_submissions TO service_role;
ALTER TABLE public.contact_submissions ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Server handlers manage contact submissions" ON public.contact_submissions FOR ALL TO service_role USING (true) WITH CHECK (true);

CREATE TABLE public.membership_applications (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  full_name varchar(100) NOT NULL CHECK (char_length(btrim(full_name)) > 0),
  email varchar(255) NOT NULL CHECK (char_length(btrim(email)) > 0),
  phone varchar(40),
  neighborhood varchar(120),
  interests text[] NOT NULL CHECK (cardinality(interests) > 0),
  note varchar(1000),
  created_at timestamptz NOT NULL DEFAULT now()
);
GRANT ALL ON public.membership_applications TO service_role;
ALTER TABLE public.membership_applications ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Server handlers manage membership applications" ON public.membership_applications FOR ALL TO service_role USING (true) WITH CHECK (true);

CREATE TABLE public.community_enrollments (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  community_name varchar(120) NOT NULL CHECK (char_length(btrim(community_name)) > 0),
  contact_name varchar(100) NOT NULL CHECK (char_length(btrim(contact_name)) > 0),
  email varchar(255) NOT NULL CHECK (char_length(btrim(email)) > 0),
  phone varchar(40),
  area varchar(120) NOT NULL CHECK (char_length(btrim(area)) > 0),
  estimated_people integer CHECK (estimated_people IS NULL OR estimated_people > 0),
  needs varchar(2000) NOT NULL CHECK (char_length(btrim(needs)) > 0),
  created_at timestamptz NOT NULL DEFAULT now()
);
GRANT ALL ON public.community_enrollments TO service_role;
ALTER TABLE public.community_enrollments ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Server handlers manage community enrollments" ON public.community_enrollments FOR ALL TO service_role USING (true) WITH CHECK (true);