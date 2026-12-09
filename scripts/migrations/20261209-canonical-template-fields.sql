-- Canonical page template fields: overview/guide plus general notes. Additive only.
-- Empty values are valid; no existing page content is changed.

ALTER TABLE public.pages ADD COLUMN IF NOT EXISTS "template_overview_purpose" character varying;
ALTER TABLE public.pages ADD COLUMN IF NOT EXISTS "template_overview_start" character varying;
ALTER TABLE public.pages ADD COLUMN IF NOT EXISTS "template_overview_examples" character varying;
ALTER TABLE public.pages ADD COLUMN IF NOT EXISTS "template_overview_boundaries" character varying;
ALTER TABLE public.pages ADD COLUMN IF NOT EXISTS "template_overview_sources" character varying;
ALTER TABLE public.pages ADD COLUMN IF NOT EXISTS "template_overview_notes" character varying;

ALTER TABLE public.pages ADD COLUMN IF NOT EXISTS "template_foundation_notes" character varying;

ALTER TABLE public.pages ADD COLUMN IF NOT EXISTS "template_guide_task" character varying;
ALTER TABLE public.pages ADD COLUMN IF NOT EXISTS "template_guide_example" character varying;
ALTER TABLE public.pages ADD COLUMN IF NOT EXISTS "template_guide_rules" character varying;
ALTER TABLE public.pages ADD COLUMN IF NOT EXISTS "template_guide_states" character varying;
ALTER TABLE public.pages ADD COLUMN IF NOT EXISTS "template_guide_sources" character varying;
ALTER TABLE public.pages ADD COLUMN IF NOT EXISTS "template_guide_notes" character varying;

ALTER TABLE public.pages ADD COLUMN IF NOT EXISTS "template_layout_notes" character varying;
ALTER TABLE public.pages ADD COLUMN IF NOT EXISTS "template_pattern_notes" character varying;
ALTER TABLE public.pages ADD COLUMN IF NOT EXISTS "template_component_notes" character varying;

ALTER TABLE public._pages_v ADD COLUMN IF NOT EXISTS "version_template_overview_purpose" character varying;
ALTER TABLE public._pages_v ADD COLUMN IF NOT EXISTS "version_template_overview_start" character varying;
ALTER TABLE public._pages_v ADD COLUMN IF NOT EXISTS "version_template_overview_examples" character varying;
ALTER TABLE public._pages_v ADD COLUMN IF NOT EXISTS "version_template_overview_boundaries" character varying;
ALTER TABLE public._pages_v ADD COLUMN IF NOT EXISTS "version_template_overview_sources" character varying;
ALTER TABLE public._pages_v ADD COLUMN IF NOT EXISTS "version_template_overview_notes" character varying;

ALTER TABLE public._pages_v ADD COLUMN IF NOT EXISTS "version_template_foundation_notes" character varying;

ALTER TABLE public._pages_v ADD COLUMN IF NOT EXISTS "version_template_guide_task" character varying;
ALTER TABLE public._pages_v ADD COLUMN IF NOT EXISTS "version_template_guide_example" character varying;
ALTER TABLE public._pages_v ADD COLUMN IF NOT EXISTS "version_template_guide_rules" character varying;
ALTER TABLE public._pages_v ADD COLUMN IF NOT EXISTS "version_template_guide_states" character varying;
ALTER TABLE public._pages_v ADD COLUMN IF NOT EXISTS "version_template_guide_sources" character varying;
ALTER TABLE public._pages_v ADD COLUMN IF NOT EXISTS "version_template_guide_notes" character varying;

ALTER TABLE public._pages_v ADD COLUMN IF NOT EXISTS "version_template_layout_notes" character varying;
ALTER TABLE public._pages_v ADD COLUMN IF NOT EXISTS "version_template_pattern_notes" character varying;
ALTER TABLE public._pages_v ADD COLUMN IF NOT EXISTS "version_template_component_notes" character varying;
ALTER TABLE public.pages ADD COLUMN IF NOT EXISTS "template_component_example" character varying;
ALTER TABLE public.pages ADD COLUMN IF NOT EXISTS "template_component_variants" character varying;
ALTER TABLE public.pages ADD COLUMN IF NOT EXISTS "template_component_labels" character varying;
ALTER TABLE public.pages ADD COLUMN IF NOT EXISTS "template_component_keyboard" character varying;
ALTER TABLE public.pages ADD COLUMN IF NOT EXISTS "template_component_semantics" character varying;
ALTER TABLE public.pages ADD COLUMN IF NOT EXISTS "template_component_sources" character varying;
ALTER TABLE public.pages ADD COLUMN IF NOT EXISTS "template_notes" character varying;
ALTER TABLE public._pages_v ADD COLUMN IF NOT EXISTS "version_template_component_example" character varying;
ALTER TABLE public._pages_v ADD COLUMN IF NOT EXISTS "version_template_component_variants" character varying;
ALTER TABLE public._pages_v ADD COLUMN IF NOT EXISTS "version_template_component_labels" character varying;
ALTER TABLE public._pages_v ADD COLUMN IF NOT EXISTS "version_template_component_keyboard" character varying;
ALTER TABLE public._pages_v ADD COLUMN IF NOT EXISTS "version_template_component_semantics" character varying;
ALTER TABLE public._pages_v ADD COLUMN IF NOT EXISTS "version_template_component_sources" character varying;
ALTER TABLE public._pages_v ADD COLUMN IF NOT EXISTS "version_template_notes" character varying;
