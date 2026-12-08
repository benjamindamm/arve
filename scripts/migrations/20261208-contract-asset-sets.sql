-- Additive database-backed contract asset sets for component pages.
-- Files and page pins are new tables/columns; existing pages, contracts and approvals stay unchanged.
DO $$ BEGIN
  CREATE TYPE public."enum_contract_asset_sets_status" AS ENUM ('complete', 'draft', 'unstructured');
EXCEPTION WHEN duplicate_object THEN NULL;
END $$;

CREATE TABLE IF NOT EXISTS public."contract_asset_sets" (
  "id" serial NOT NULL,
  "page_id" integer,
  "component" character varying NOT NULL,
  "label" character varying,
  "revision" character varying NOT NULL,
  "files" jsonb NOT NULL,
  "sources" jsonb,
  "status" public."enum_contract_asset_sets_status" DEFAULT 'unstructured' NOT NULL,
  "file_count" numeric NOT NULL,
  "total_bytes" numeric NOT NULL,
  "note" character varying,
  "based_on_id" integer,
  "uploaded_by_id" integer,
  "updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  "created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  CONSTRAINT "contract_asset_sets_pkey" PRIMARY KEY ("id")
);

ALTER TABLE public."pages" ADD COLUMN IF NOT EXISTS "contract_assets_id" integer;
ALTER TABLE public."_pages_v" ADD COLUMN IF NOT EXISTS "version_contract_assets_id" integer;
ALTER TABLE public."payload_locked_documents_rels" ADD COLUMN IF NOT EXISTS "contract_asset_sets_id" integer;

DO $$ BEGIN ALTER TABLE public."contract_asset_sets" ADD CONSTRAINT "contract_asset_sets_page_id_pages_id_fk" FOREIGN KEY ("page_id") REFERENCES public."pages"("id") ON DELETE SET NULL; EXCEPTION WHEN duplicate_object THEN NULL; END $$;
DO $$ BEGIN ALTER TABLE public."contract_asset_sets" ADD CONSTRAINT "contract_asset_sets_based_on_id_contract_asset_sets_id_fk" FOREIGN KEY ("based_on_id") REFERENCES public."contract_asset_sets"("id") ON DELETE SET NULL; EXCEPTION WHEN duplicate_object THEN NULL; END $$;
DO $$ BEGIN ALTER TABLE public."contract_asset_sets" ADD CONSTRAINT "contract_asset_sets_uploaded_by_id_users_id_fk" FOREIGN KEY ("uploaded_by_id") REFERENCES public."users"("id") ON DELETE SET NULL; EXCEPTION WHEN duplicate_object THEN NULL; END $$;
DO $$ BEGIN ALTER TABLE public."pages" ADD CONSTRAINT "pages_contract_assets_id_contract_asset_sets_id_fk" FOREIGN KEY ("contract_assets_id") REFERENCES public."contract_asset_sets"("id") ON DELETE SET NULL; EXCEPTION WHEN duplicate_object THEN NULL; END $$;
DO $$ BEGIN ALTER TABLE public."_pages_v" ADD CONSTRAINT "_pages_v_version_contract_assets_id_contract_asset_sets_id_fk" FOREIGN KEY ("version_contract_assets_id") REFERENCES public."contract_asset_sets"("id") ON DELETE SET NULL; EXCEPTION WHEN duplicate_object THEN NULL; END $$;
DO $$ BEGIN ALTER TABLE public."payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_contract_asset_sets_fk" FOREIGN KEY ("contract_asset_sets_id") REFERENCES public."contract_asset_sets"("id") ON DELETE CASCADE; EXCEPTION WHEN duplicate_object THEN NULL; END $$;

CREATE UNIQUE INDEX IF NOT EXISTS "page_revision_idx" ON public."contract_asset_sets" USING btree ("page_id", "revision");
CREATE INDEX IF NOT EXISTS "contract_asset_sets_page_idx" ON public."contract_asset_sets" USING btree ("page_id");
CREATE INDEX IF NOT EXISTS "contract_asset_sets_component_idx" ON public."contract_asset_sets" USING btree ("component");
CREATE INDEX IF NOT EXISTS "contract_asset_sets_revision_idx" ON public."contract_asset_sets" USING btree ("revision");
CREATE INDEX IF NOT EXISTS "contract_asset_sets_based_on_idx" ON public."contract_asset_sets" USING btree ("based_on_id");
CREATE INDEX IF NOT EXISTS "contract_asset_sets_uploaded_by_idx" ON public."contract_asset_sets" USING btree ("uploaded_by_id");
CREATE INDEX IF NOT EXISTS "contract_asset_sets_updated_at_idx" ON public."contract_asset_sets" USING btree ("updated_at");
CREATE INDEX IF NOT EXISTS "contract_asset_sets_created_at_idx" ON public."contract_asset_sets" USING btree ("created_at");
CREATE INDEX IF NOT EXISTS "pages_contract_assets_idx" ON public."pages" USING btree ("contract_assets_id");
CREATE INDEX IF NOT EXISTS "_pages_v_version_version_contract_assets_idx" ON public."_pages_v" USING btree ("version_contract_assets_id");
CREATE INDEX IF NOT EXISTS "payload_locked_documents_rels_contract_asset_sets_id_idx" ON public."payload_locked_documents_rels" USING btree ("contract_asset_sets_id");
