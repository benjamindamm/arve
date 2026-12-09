-- Additive draft/publish state and content revision for authoring skills.
ALTER TABLE public.authoring_skills ADD COLUMN IF NOT EXISTS "status" character varying DEFAULT 'draft';
ALTER TABLE public.authoring_skills ADD COLUMN IF NOT EXISTS "revision" character varying;
UPDATE public.authoring_skills SET "status" = 'published' WHERE "status" IS NULL;
CREATE INDEX IF NOT EXISTS authoring_skills_status_idx ON public.authoring_skills ("status");
