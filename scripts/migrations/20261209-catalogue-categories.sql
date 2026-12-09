-- Data-driven component catalogue: categories and per-page catalogue metadata. Additive only.

CREATE TABLE IF NOT EXISTS public.catalogue_categories (
  id serial PRIMARY KEY,
  key character varying NOT NULL,
  title character varying NOT NULL,
  hint character varying,
  "order" integer NOT NULL DEFAULT 0,
  updated_at timestamp with time zone NOT NULL DEFAULT now(),
  created_at timestamp with time zone NOT NULL DEFAULT now()
);
CREATE UNIQUE INDEX IF NOT EXISTS catalogue_categories_key_idx ON public.catalogue_categories (key);
CREATE INDEX IF NOT EXISTS catalogue_categories_updated_at_idx ON public.catalogue_categories (updated_at);
CREATE INDEX IF NOT EXISTS catalogue_categories_created_at_idx ON public.catalogue_categories (created_at);

ALTER TABLE public.pages ADD COLUMN IF NOT EXISTS "catalogue_category_id" integer;
ALTER TABLE public.pages ADD COLUMN IF NOT EXISTS "catalogue_description" character varying;
ALTER TABLE public.pages ADD COLUMN IF NOT EXISTS "catalogue_keywords" character varying;
ALTER TABLE public.pages ADD COLUMN IF NOT EXISTS "catalogue_shape" character varying;
ALTER TABLE public._pages_v ADD COLUMN IF NOT EXISTS "version_catalogue_category_id" integer;
ALTER TABLE public._pages_v ADD COLUMN IF NOT EXISTS "version_catalogue_description" character varying;
ALTER TABLE public._pages_v ADD COLUMN IF NOT EXISTS "version_catalogue_keywords" character varying;
ALTER TABLE public._pages_v ADD COLUMN IF NOT EXISTS "version_catalogue_shape" character varying;

ALTER TABLE public.payload_locked_documents_rels ADD COLUMN IF NOT EXISTS catalogue_categories_id integer;
DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM pg_constraint c JOIN pg_namespace n ON n.oid = c.connamespace
    WHERE n.nspname = 'public' AND c.conname = 'payload_locked_documents_rels_catalogue_categories_fk'
  ) THEN
    ALTER TABLE public.payload_locked_documents_rels
      ADD CONSTRAINT payload_locked_documents_rels_catalogue_categories_fk
      FOREIGN KEY (catalogue_categories_id) REFERENCES public.catalogue_categories(id) ON DELETE CASCADE;
  END IF;
END $$;
CREATE INDEX IF NOT EXISTS payload_locked_documents_rels_catalogue_categories_id_idx ON public.payload_locked_documents_rels (catalogue_categories_id);

DO $$
BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conname = 'pages_catalogue_category_id_catalogue_categories_id_fk') THEN
    ALTER TABLE public.pages ADD CONSTRAINT pages_catalogue_category_id_catalogue_categories_id_fk FOREIGN KEY (catalogue_category_id) REFERENCES public.catalogue_categories(id) ON DELETE SET NULL;
  END IF;
  IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conname = '_pages_v_version_catalogue_category_id_catalogue_categories_id_fk') THEN
    ALTER TABLE public._pages_v ADD CONSTRAINT _pages_v_version_catalogue_category_id_catalogue_categories_id_fk FOREIGN KEY (version_catalogue_category_id) REFERENCES public.catalogue_categories(id) ON DELETE SET NULL;
  END IF;
END $$;
CREATE INDEX IF NOT EXISTS pages_catalogue_category_idx ON public.pages (catalogue_category_id);
CREATE INDEX IF NOT EXISTS _pages_v_version_catalogue_category_idx ON public._pages_v (version_catalogue_category_id);
