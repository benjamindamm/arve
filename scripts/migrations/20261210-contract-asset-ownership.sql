-- Additive ownership metadata. Existing file revisions and page approvals are unchanged.
ALTER TABLE public.contract_asset_sets ADD COLUMN IF NOT EXISTS design_system_id integer;
DO $$ BEGIN
  ALTER TABLE public.contract_asset_sets ADD CONSTRAINT contract_asset_sets_design_system_id_design_systems_id_fk
    FOREIGN KEY (design_system_id) REFERENCES public.design_systems(id) ON DELETE SET NULL;
EXCEPTION WHEN duplicate_object THEN NULL;
END $$;
CREATE INDEX IF NOT EXISTS contract_asset_sets_design_system_idx ON public.contract_asset_sets (design_system_id);
-- Only the original source is evidence. Orphaned sets remain unassigned for explicit review.
UPDATE public.contract_asset_sets AS assets
  SET design_system_id = pages.design_system_id
  FROM public.pages AS pages
  WHERE assets.design_system_id IS NULL AND assets.page_id = pages.id;
