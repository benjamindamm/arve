-- Additive administrative origin block for external examples. Existing content and approvals stay unchanged.
CREATE TABLE IF NOT EXISTS public."extension_origin_blocks" (
  "id" serial NOT NULL,
  "origin" character varying NOT NULL,
  "reason" character varying NOT NULL,
  "blocked_by" character varying,
  "blocked_at" timestamp(3) with time zone,
  "updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  "created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  CONSTRAINT "extension_origin_blocks_pkey" PRIMARY KEY ("id")
);

ALTER TABLE public."payload_locked_documents_rels" ADD COLUMN IF NOT EXISTS "extension_origin_blocks_id" integer;

DO $$ BEGIN ALTER TABLE public."payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_extension_origin_blocks_fk" FOREIGN KEY ("extension_origin_blocks_id") REFERENCES public."extension_origin_blocks"("id") ON DELETE CASCADE; EXCEPTION WHEN duplicate_object THEN NULL; END $$;

CREATE UNIQUE INDEX IF NOT EXISTS "extension_origin_blocks_origin_idx" ON public."extension_origin_blocks" USING btree ("origin");
CREATE INDEX IF NOT EXISTS "extension_origin_blocks_created_at_idx" ON public."extension_origin_blocks" USING btree ("created_at");
CREATE INDEX IF NOT EXISTS "extension_origin_blocks_updated_at_idx" ON public."extension_origin_blocks" USING btree ("updated_at");
