-- Additive upgrade. Legacy accounts and historical approvals remain unclassified.
ALTER TABLE public.users ADD COLUMN IF NOT EXISTS account_kind varchar;
ALTER TABLE public.users_memberships ADD COLUMN IF NOT EXISTS assignment varchar;
ALTER TABLE public.design_systems ADD COLUMN IF NOT EXISTS four_eyes boolean;
ALTER TABLE public.publication_events ADD COLUMN IF NOT EXISTS proof jsonb;
ALTER TABLE public.pages ADD COLUMN IF NOT EXISTS editorial_assignee numeric;
ALTER TABLE public._pages_v ADD COLUMN IF NOT EXISTS version_editorial_assignee numeric;
DO $evidence$
DECLARE t text;
BEGIN
  FOREACH t IN ARRAY ARRAY['pages','implementations','system_module_configurations'] LOOP
    EXECUTE format('ALTER TABLE public.%I ADD COLUMN IF NOT EXISTS publication_proof jsonb, ADD COLUMN IF NOT EXISTS publication_author_i_d numeric',t);
    EXECUTE format('ALTER TABLE public.%I ADD COLUMN IF NOT EXISTS version_publication_proof jsonb, ADD COLUMN IF NOT EXISTS version_publication_author_i_d numeric','_'||t||'_v');
  END LOOP;
END $evidence$;
CREATE TABLE IF NOT EXISTS public.review_messages (
  id serial PRIMARY KEY,
  page_id integer NOT NULL REFERENCES public.pages(id) ON DELETE SET NULL,
  actor_i_d numeric, system_i_d numeric, version_i_d numeric, assignee numeric,
  thread numeric, revision varchar NOT NULL, kind varchar NOT NULL, message varchar NOT NULL,
  created_at timestamptz(3) NOT NULL DEFAULT now(), updated_at timestamptz(3) NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS review_messages_page_idx ON public.review_messages(page_id);
CREATE INDEX IF NOT EXISTS review_messages_updated_at_idx ON public.review_messages(updated_at);
CREATE INDEX IF NOT EXISTS review_messages_created_at_idx ON public.review_messages(created_at);
