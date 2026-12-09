-- Payload array rows use string ids. The initial table was created with serial.
ALTER TABLE public.authoring_skills_files ALTER COLUMN "id" DROP DEFAULT;
ALTER TABLE public.authoring_skills_files ALTER COLUMN "id" TYPE character varying USING "id"::character varying;
DROP SEQUENCE IF EXISTS public.authoring_skills_files_id_seq;
