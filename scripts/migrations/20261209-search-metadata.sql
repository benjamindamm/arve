-- Editorial discovery metadata on pages (additive).
ALTER TABLE public.pages ADD COLUMN IF NOT EXISTS search_metadata jsonb;
ALTER TABLE public._pages_v ADD COLUMN IF NOT EXISTS version_search_metadata jsonb;
