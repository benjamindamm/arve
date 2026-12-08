-- Additive URL-embed allowlist and content block. Existing pages, contracts and approvals stay unchanged.
CREATE TABLE IF NOT EXISTS public."extension_origins" (
  "id" serial NOT NULL,
  "origin" character varying NOT NULL,
  "label" character varying,
  "enabled" boolean DEFAULT true,
  "note" character varying,
  "updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  "created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  CONSTRAINT "extension_origins_pkey" PRIMARY KEY ("id")
);

CREATE TABLE IF NOT EXISTS public."pages_blocks_external_embed" (
  "_order" integer NOT NULL,
  "_parent_id" integer NOT NULL,
  "_path" text NOT NULL,
  "id" character varying NOT NULL,
  "url" character varying,
  "title" character varying,
  "height" numeric DEFAULT 480,
  "component" character varying,
  "alternative_title" character varying,
  "alternative_text" character varying,
  "block_id" character varying,
  "block_name" character varying,
  CONSTRAINT "pages_blocks_external_embed_pkey" PRIMARY KEY ("id")
);

CREATE TABLE IF NOT EXISTS public."_pages_v_blocks_external_embed" (
  "_order" integer NOT NULL,
  "_parent_id" integer NOT NULL,
  "_path" text NOT NULL,
  "id" serial NOT NULL,
  "url" character varying,
  "title" character varying,
  "height" numeric DEFAULT 480,
  "component" character varying,
  "alternative_title" character varying,
  "alternative_text" character varying,
  "block_id" character varying,
  "_uuid" character varying,
  "block_name" character varying,
  CONSTRAINT "_pages_v_blocks_external_embed_pkey" PRIMARY KEY ("id")
);

ALTER TABLE public."payload_locked_documents_rels" ADD COLUMN IF NOT EXISTS "extension_origins_id" integer;

DO $$ BEGIN ALTER TABLE public."pages_blocks_external_embed" ADD CONSTRAINT "pages_blocks_external_embed_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES public."pages"("id") ON DELETE CASCADE; EXCEPTION WHEN duplicate_object THEN NULL; END $$;
DO $$ BEGIN ALTER TABLE public."_pages_v_blocks_external_embed" ADD CONSTRAINT "_pages_v_blocks_external_embed_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES public."_pages_v"("id") ON DELETE CASCADE; EXCEPTION WHEN duplicate_object THEN NULL; END $$;
DO $$ BEGIN ALTER TABLE public."payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_extension_origins_fk" FOREIGN KEY ("extension_origins_id") REFERENCES public."extension_origins"("id") ON DELETE CASCADE; EXCEPTION WHEN duplicate_object THEN NULL; END $$;

CREATE UNIQUE INDEX IF NOT EXISTS "extension_origins_origin_idx" ON public."extension_origins" USING btree ("origin");
CREATE INDEX IF NOT EXISTS "extension_origins_updated_at_idx" ON public."extension_origins" USING btree ("updated_at");
CREATE INDEX IF NOT EXISTS "extension_origins_created_at_idx" ON public."extension_origins" USING btree ("created_at");
CREATE INDEX IF NOT EXISTS "pages_blocks_external_embed_order_idx" ON public."pages_blocks_external_embed" USING btree ("_order");
CREATE INDEX IF NOT EXISTS "pages_blocks_external_embed_parent_id_idx" ON public."pages_blocks_external_embed" USING btree ("_parent_id");
CREATE INDEX IF NOT EXISTS "pages_blocks_external_embed_path_idx" ON public."pages_blocks_external_embed" USING btree ("_path");
CREATE INDEX IF NOT EXISTS "_pages_v_blocks_external_embed_order_idx" ON public."_pages_v_blocks_external_embed" USING btree ("_order");
CREATE INDEX IF NOT EXISTS "_pages_v_blocks_external_embed_parent_id_idx" ON public."_pages_v_blocks_external_embed" USING btree ("_parent_id");
CREATE INDEX IF NOT EXISTS "_pages_v_blocks_external_embed_path_idx" ON public."_pages_v_blocks_external_embed" USING btree ("_path");
CREATE INDEX IF NOT EXISTS "payload_locked_documents_rels_extension_origins_id_idx" ON public."payload_locked_documents_rels" USING btree ("extension_origins_id");
