CREATE TABLE IF NOT EXISTS public.authoring_skills (
  id serial PRIMARY KEY,
  skill_id character varying NOT NULL,
  title character varying NOT NULL,
  description character varying,
  scope character varying NOT NULL DEFAULT 'global',
  design_system_id integer,
  base_skill_id character varying,
  updated_at timestamp with time zone NOT NULL DEFAULT now(),
  created_at timestamp with time zone NOT NULL DEFAULT now()
);
CREATE UNIQUE INDEX IF NOT EXISTS authoring_skills_skill_id_idx ON public.authoring_skills (skill_id);
CREATE INDEX IF NOT EXISTS authoring_skills_design_system_idx ON public.authoring_skills (design_system_id);
CREATE TABLE IF NOT EXISTS public.authoring_skills_files (
  id serial PRIMARY KEY,
  _order integer NOT NULL,
  _parent_id integer NOT NULL REFERENCES public.authoring_skills(id) ON DELETE CASCADE,
  path character varying NOT NULL,
  content text NOT NULL,
  sha256 character varying NOT NULL
);
CREATE INDEX IF NOT EXISTS authoring_skills_files_parent_idx ON public.authoring_skills_files (_parent_id);
ALTER TABLE public.payload_locked_documents_rels ADD COLUMN IF NOT EXISTS authoring_skills_id integer;
DO $$
BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conname = 'payload_locked_documents_rels_authoring_skills_fk') THEN
    ALTER TABLE public.payload_locked_documents_rels ADD CONSTRAINT payload_locked_documents_rels_authoring_skills_fk FOREIGN KEY (authoring_skills_id) REFERENCES public.authoring_skills(id) ON DELETE CASCADE;
  END IF;
END $$;
CREATE INDEX IF NOT EXISTS payload_locked_documents_rels_authoring_skills_id_idx ON public.payload_locked_documents_rels (authoring_skills_id);
