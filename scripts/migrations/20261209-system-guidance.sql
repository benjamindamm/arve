-- Global Arve guidance references on a design system. Additive only.

ALTER TABLE public.design_systems ADD COLUMN IF NOT EXISTS "guidance" jsonb;
