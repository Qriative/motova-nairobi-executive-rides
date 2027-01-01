CREATE TABLE public.contact_submissions (
  id uuid PRIMARY KEY,
  created_at timestamptz NOT NULL DEFAULT now(),
  full_name varchar(120) NOT NULL,
  email varchar(255) NOT NULL,
  service varchar(120) NOT NULL,
  message text NOT NULL
);
GRANT INSERT ON public.contact_submissions TO service_role;
ALTER TABLE public.contact_submissions ENABLE ROW LEVEL SECURITY;