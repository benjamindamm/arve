-- Additive portable block identity. Existing block content stays unchanged; ids are backfilled once.
-- Built-in row ids stay untouched and are not part of the editorial content hash.

ALTER TABLE public."pages_blocks_color_palette" ADD COLUMN IF NOT EXISTS "block_id" character varying;
ALTER TABLE public."pages_blocks_contrast_comparison" ADD COLUMN IF NOT EXISTS "block_id" character varying;
ALTER TABLE public."pages_blocks_component_specimen" ADD COLUMN IF NOT EXISTS "block_id" character varying;
ALTER TABLE public."pages_blocks_component_study" ADD COLUMN IF NOT EXISTS "block_id" character varying;
ALTER TABLE public."pages_blocks_guideline" ADD COLUMN IF NOT EXISTS "block_id" character varying;
ALTER TABLE public."pages_blocks_layout_specimen" ADD COLUMN IF NOT EXISTS "block_id" character varying;
ALTER TABLE public."pages_blocks_message_comparison" ADD COLUMN IF NOT EXISTS "block_id" character varying;
ALTER TABLE public."pages_blocks_spacing_example" ADD COLUMN IF NOT EXISTS "block_id" character varying;
ALTER TABLE public."pages_blocks_spacing_scale" ADD COLUMN IF NOT EXISTS "block_id" character varying;
ALTER TABLE public."pages_blocks_study" ADD COLUMN IF NOT EXISTS "block_id" character varying;
ALTER TABLE public."pages_blocks_text" ADD COLUMN IF NOT EXISTS "block_id" character varying;
ALTER TABLE public."pages_blocks_typography_specimen" ADD COLUMN IF NOT EXISTS "block_id" character varying;
ALTER TABLE public."pages_blocks_workflow_study" ADD COLUMN IF NOT EXISTS "block_id" character varying;

ALTER TABLE public."_pages_v_blocks_color_palette" ADD COLUMN IF NOT EXISTS "block_id" character varying;
ALTER TABLE public."_pages_v_blocks_contrast_comparison" ADD COLUMN IF NOT EXISTS "block_id" character varying;
ALTER TABLE public."_pages_v_blocks_component_specimen" ADD COLUMN IF NOT EXISTS "block_id" character varying;
ALTER TABLE public."_pages_v_blocks_component_study" ADD COLUMN IF NOT EXISTS "block_id" character varying;
ALTER TABLE public."_pages_v_blocks_guideline" ADD COLUMN IF NOT EXISTS "block_id" character varying;
ALTER TABLE public."_pages_v_blocks_layout_specimen" ADD COLUMN IF NOT EXISTS "block_id" character varying;
ALTER TABLE public."_pages_v_blocks_message_comparison" ADD COLUMN IF NOT EXISTS "block_id" character varying;
ALTER TABLE public."_pages_v_blocks_spacing_example" ADD COLUMN IF NOT EXISTS "block_id" character varying;
ALTER TABLE public."_pages_v_blocks_spacing_scale" ADD COLUMN IF NOT EXISTS "block_id" character varying;
ALTER TABLE public."_pages_v_blocks_study" ADD COLUMN IF NOT EXISTS "block_id" character varying;
ALTER TABLE public."_pages_v_blocks_text" ADD COLUMN IF NOT EXISTS "block_id" character varying;
ALTER TABLE public."_pages_v_blocks_typography_specimen" ADD COLUMN IF NOT EXISTS "block_id" character varying;
ALTER TABLE public."_pages_v_blocks_workflow_study" ADD COLUMN IF NOT EXISTS "block_id" character varying;

UPDATE public."pages_blocks_color_palette" SET "block_id" = gen_random_uuid()::text WHERE "block_id" IS NULL;
UPDATE public."pages_blocks_contrast_comparison" SET "block_id" = gen_random_uuid()::text WHERE "block_id" IS NULL;
UPDATE public."pages_blocks_component_specimen" SET "block_id" = gen_random_uuid()::text WHERE "block_id" IS NULL;
UPDATE public."pages_blocks_component_study" SET "block_id" = gen_random_uuid()::text WHERE "block_id" IS NULL;
UPDATE public."pages_blocks_guideline" SET "block_id" = gen_random_uuid()::text WHERE "block_id" IS NULL;
UPDATE public."pages_blocks_layout_specimen" SET "block_id" = gen_random_uuid()::text WHERE "block_id" IS NULL;
UPDATE public."pages_blocks_message_comparison" SET "block_id" = gen_random_uuid()::text WHERE "block_id" IS NULL;
UPDATE public."pages_blocks_spacing_example" SET "block_id" = gen_random_uuid()::text WHERE "block_id" IS NULL;
UPDATE public."pages_blocks_spacing_scale" SET "block_id" = gen_random_uuid()::text WHERE "block_id" IS NULL;
UPDATE public."pages_blocks_study" SET "block_id" = gen_random_uuid()::text WHERE "block_id" IS NULL;
UPDATE public."pages_blocks_text" SET "block_id" = gen_random_uuid()::text WHERE "block_id" IS NULL;
UPDATE public."pages_blocks_typography_specimen" SET "block_id" = gen_random_uuid()::text WHERE "block_id" IS NULL;
UPDATE public."pages_blocks_workflow_study" SET "block_id" = gen_random_uuid()::text WHERE "block_id" IS NULL;

UPDATE public."_pages_v_blocks_color_palette" SET "block_id" = gen_random_uuid()::text WHERE "block_id" IS NULL;
UPDATE public."_pages_v_blocks_contrast_comparison" SET "block_id" = gen_random_uuid()::text WHERE "block_id" IS NULL;
UPDATE public."_pages_v_blocks_component_specimen" SET "block_id" = gen_random_uuid()::text WHERE "block_id" IS NULL;
UPDATE public."_pages_v_blocks_component_study" SET "block_id" = gen_random_uuid()::text WHERE "block_id" IS NULL;
UPDATE public."_pages_v_blocks_guideline" SET "block_id" = gen_random_uuid()::text WHERE "block_id" IS NULL;
UPDATE public."_pages_v_blocks_layout_specimen" SET "block_id" = gen_random_uuid()::text WHERE "block_id" IS NULL;
UPDATE public."_pages_v_blocks_message_comparison" SET "block_id" = gen_random_uuid()::text WHERE "block_id" IS NULL;
UPDATE public."_pages_v_blocks_spacing_example" SET "block_id" = gen_random_uuid()::text WHERE "block_id" IS NULL;
UPDATE public."_pages_v_blocks_spacing_scale" SET "block_id" = gen_random_uuid()::text WHERE "block_id" IS NULL;
UPDATE public."_pages_v_blocks_study" SET "block_id" = gen_random_uuid()::text WHERE "block_id" IS NULL;
UPDATE public."_pages_v_blocks_text" SET "block_id" = gen_random_uuid()::text WHERE "block_id" IS NULL;
UPDATE public."_pages_v_blocks_typography_specimen" SET "block_id" = gen_random_uuid()::text WHERE "block_id" IS NULL;
UPDATE public."_pages_v_blocks_workflow_study" SET "block_id" = gen_random_uuid()::text WHERE "block_id" IS NULL;
