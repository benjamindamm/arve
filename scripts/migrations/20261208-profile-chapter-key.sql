-- Additive structure-profile chapter mapping on pages. Existing content and approvals stay unchanged.
ALTER TABLE public."pages" ADD COLUMN IF NOT EXISTS "profile_chapter_key" character varying;
ALTER TABLE public."_pages_v" ADD COLUMN IF NOT EXISTS "version_profile_chapter_key" character varying;
