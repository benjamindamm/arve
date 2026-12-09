-- Additive hierarchy and authoring-skill fields. Existing pages stay unchanged; defaults are applied by the application.

ALTER TABLE public.pages ADD COLUMN IF NOT EXISTS "structure_role" character varying;
ALTER TABLE public.pages ADD COLUMN IF NOT EXISTS "chapter_role" character varying;
ALTER TABLE public.pages ADD COLUMN IF NOT EXISTS "path_mode" character varying;
ALTER TABLE public.pages ADD COLUMN IF NOT EXISTS "authoring_skill_mode" character varying;
ALTER TABLE public.pages ADD COLUMN IF NOT EXISTS "authoring_skill" character varying;

ALTER TABLE public._pages_v ADD COLUMN IF NOT EXISTS "version_structure_role" character varying;
ALTER TABLE public._pages_v ADD COLUMN IF NOT EXISTS "version_chapter_role" character varying;
ALTER TABLE public._pages_v ADD COLUMN IF NOT EXISTS "version_path_mode" character varying;
ALTER TABLE public._pages_v ADD COLUMN IF NOT EXISTS "version_authoring_skill_mode" character varying;
ALTER TABLE public._pages_v ADD COLUMN IF NOT EXISTS "version_authoring_skill" character varying;
