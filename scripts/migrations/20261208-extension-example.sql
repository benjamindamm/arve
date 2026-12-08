-- Additive generic external-example block tables. URLs stay in registered manifests; only binding IDs and props are stored.
CREATE TABLE IF NOT EXISTS public."pages_blocks_extension_example" (
  "_order" integer NOT NULL,
  "_parent_id" integer NOT NULL,
  "_path" text NOT NULL,
  "id" character varying NOT NULL,
  "package_id" character varying,
  "package_version" character varying,
  "entry_id" character varying,
  "props_schema_version" numeric,
  "props" jsonb,
  "component" character varying,
  "alternative_title" character varying,
  "alternative_text" character varying,
  "block_id" character varying,
  "block_name" character varying,
  CONSTRAINT "pages_blocks_extension_example_pkey" PRIMARY KEY ("id")
);

CREATE TABLE IF NOT EXISTS public."_pages_v_blocks_extension_example" (
  "_order" integer NOT NULL,
  "_parent_id" integer NOT NULL,
  "_path" text NOT NULL,
  "id" serial NOT NULL,
  "package_id" character varying,
  "package_version" character varying,
  "entry_id" character varying,
  "props_schema_version" numeric,
  "props" jsonb,
  "component" character varying,
  "alternative_title" character varying,
  "alternative_text" character varying,
  "block_id" character varying,
  "_uuid" character varying,
  "block_name" character varying,
  CONSTRAINT "_pages_v_blocks_extension_example_pkey" PRIMARY KEY ("id")
);

ALTER TABLE public."_pages_v_blocks_extension_example" ADD COLUMN IF NOT EXISTS "block_name" character varying;

DO $$ BEGIN ALTER TABLE public."pages_blocks_extension_example" ADD CONSTRAINT "pages_blocks_extension_example_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES public."pages"("id") ON DELETE CASCADE; EXCEPTION WHEN duplicate_object THEN NULL; END $$;
DO $$ BEGIN ALTER TABLE public."_pages_v_blocks_extension_example" ADD CONSTRAINT "_pages_v_blocks_extension_example_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES public."_pages_v"("id") ON DELETE CASCADE; EXCEPTION WHEN duplicate_object THEN NULL; END $$;

CREATE INDEX IF NOT EXISTS "pages_blocks_extension_example_order_idx" ON public."pages_blocks_extension_example" USING btree ("_order");
CREATE INDEX IF NOT EXISTS "pages_blocks_extension_example_parent_id_idx" ON public."pages_blocks_extension_example" USING btree ("_parent_id");
CREATE INDEX IF NOT EXISTS "pages_blocks_extension_example_path_idx" ON public."pages_blocks_extension_example" USING btree ("_path");
CREATE INDEX IF NOT EXISTS "_pages_v_blocks_extension_example_order_idx" ON public."_pages_v_blocks_extension_example" USING btree ("_order");
CREATE INDEX IF NOT EXISTS "_pages_v_blocks_extension_example_parent_id_idx" ON public."_pages_v_blocks_extension_example" USING btree ("_parent_id");
CREATE INDEX IF NOT EXISTS "_pages_v_blocks_extension_example_path_idx" ON public."_pages_v_blocks_extension_example" USING btree ("_path");
