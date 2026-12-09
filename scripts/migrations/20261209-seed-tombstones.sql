-- Tombstones for deliberately deleted reference systems; prevents the seed from recreating them.
-- Additive only: no design system, page or membership is changed.

CREATE TABLE IF NOT EXISTS public.seed_tombstones (
  id serial PRIMARY KEY,
  system_slug character varying NOT NULL,
  system_name character varying,
  deleted_at timestamp with time zone NOT NULL,
  deleted_by character varying,
  counts jsonb,
  updated_at timestamp with time zone NOT NULL DEFAULT now(),
  created_at timestamp with time zone NOT NULL DEFAULT now()
);

CREATE UNIQUE INDEX IF NOT EXISTS seed_tombstones_system_slug_idx ON public.seed_tombstones (system_slug);
CREATE INDEX IF NOT EXISTS seed_tombstones_updated_at_idx ON public.seed_tombstones (updated_at);
CREATE INDEX IF NOT EXISTS seed_tombstones_created_at_idx ON public.seed_tombstones (created_at);

ALTER TABLE public.payload_locked_documents_rels ADD COLUMN IF NOT EXISTS seed_tombstones_id integer;

DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM pg_constraint c JOIN pg_namespace n ON n.oid = c.connamespace
    WHERE n.nspname = 'public' AND c.conname = 'payload_locked_documents_rels_seed_tombstones_fk'
  ) THEN
    ALTER TABLE public.payload_locked_documents_rels
      ADD CONSTRAINT payload_locked_documents_rels_seed_tombstones_fk
      FOREIGN KEY (seed_tombstones_id) REFERENCES public.seed_tombstones(id) ON DELETE CASCADE;
  END IF;
END $$;

CREATE INDEX IF NOT EXISTS payload_locked_documents_rels_seed_tombstones_id_idx ON public.payload_locked_documents_rels (seed_tombstones_id);
