-- Additive module configuration schema. Existing content, users, pages and historical versions are retained.
-- Generated against the pre-upgrade Arve database; only public schema, additive statements.

DO $$ BEGIN CREATE TYPE public."enum_system_module_configurations_editorial_status" AS ENUM ('draft', 'clarify', 'review', 'checked'); EXCEPTION WHEN duplicate_object THEN NULL; END $$;
DO $$ BEGIN CREATE TYPE public."enum_system_module_configurations_status" AS ENUM ('draft', 'published'); EXCEPTION WHEN duplicate_object THEN NULL; END $$;
DO $$ BEGIN CREATE TYPE public."enum__system_module_configurations_v_version_editorial_status" AS ENUM ('draft', 'clarify', 'review', 'checked'); EXCEPTION WHEN duplicate_object THEN NULL; END $$;
DO $$ BEGIN CREATE TYPE public."enum__system_module_configurations_v_version_status" AS ENUM ('draft', 'published'); EXCEPTION WHEN duplicate_object THEN NULL; END $$;

DO $$ BEGIN ALTER TYPE public."enum_publication_events_document_type" ADD VALUE IF NOT EXISTS 'system-module-configurations'; EXCEPTION WHEN duplicate_object THEN NULL; END $$;

CREATE TABLE IF NOT EXISTS public."system_module_configurations" (
  "id" serial NOT NULL,
  "publication_content_hash" character varying,
  "publication_reviewed_hash" character varying,
  "publication_reviewed_by" character varying,
  "publication_reviewed_at" timestamp(3) with time zone,
  "publication_published_by" character varying,
  "publication_published_at" timestamp(3) with time zone,
  "design_system_id" integer,
  "editorial_status" public.enum_system_module_configurations_editorial_status DEFAULT 'draft'::public.enum_system_module_configurations_editorial_status,
  "editorial_note" character varying,
  "updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  "created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  "_status" public.enum_system_module_configurations_status DEFAULT 'draft'::public.enum_system_module_configurations_status,
  CONSTRAINT "system_module_configurations_pkey" PRIMARY KEY ("id")
);

CREATE TABLE IF NOT EXISTS public."system_module_configurations_modules" (
  "_order" integer NOT NULL,
  "_parent_id" integer NOT NULL,
  "id" character varying NOT NULL,
  "module_id" character varying,
  "module_version" character varying,
  "module_api_version" numeric,
  "enabled" boolean DEFAULT false,
  CONSTRAINT "system_module_configurations_modules_pkey" PRIMARY KEY ("id")
);

CREATE TABLE IF NOT EXISTS public."_system_module_configurations_v" (
  "id" serial NOT NULL,
  "parent_id" integer,
  "version_publication_content_hash" character varying,
  "version_publication_reviewed_hash" character varying,
  "version_publication_reviewed_by" character varying,
  "version_publication_reviewed_at" timestamp(3) with time zone,
  "version_publication_published_by" character varying,
  "version_publication_published_at" timestamp(3) with time zone,
  "version_design_system_id" integer,
  "version_editorial_status" public.enum__system_module_configurations_v_version_editorial_status DEFAULT 'draft'::public.enum__system_module_configurations_v_version_editorial_status,
  "version_editorial_note" character varying,
  "version_updated_at" timestamp(3) with time zone,
  "version_created_at" timestamp(3) with time zone,
  "version__status" public.enum__system_module_configurations_v_version_status DEFAULT 'draft'::public.enum__system_module_configurations_v_version_status,
  "created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  "updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  "latest" boolean,
  CONSTRAINT "_system_module_configurations_v_pkey" PRIMARY KEY ("id")
);

CREATE TABLE IF NOT EXISTS public."_system_module_configurations_v_version_modules" (
  "_order" integer NOT NULL,
  "_parent_id" integer NOT NULL,
  "id" serial NOT NULL,
  "module_id" character varying,
  "module_version" character varying,
  "module_api_version" numeric,
  "enabled" boolean DEFAULT false,
  "_uuid" character varying,
  CONSTRAINT "_system_module_configurations_v_version_modules_pkey" PRIMARY KEY ("id")
);

ALTER TABLE public."payload_locked_documents_rels" ADD COLUMN IF NOT EXISTS "system_module_configurations_id" integer;

DO $$ BEGIN ALTER TABLE public."_system_module_configurations_v" ADD CONSTRAINT "_system_module_configurations_v_parent_id_system_module_configu" FOREIGN KEY ("parent_id") REFERENCES public."system_module_configurations"("id") ON DELETE SET NULL; EXCEPTION WHEN duplicate_object THEN NULL; END $$;
DO $$ BEGIN ALTER TABLE public."_system_module_configurations_v" ADD CONSTRAINT "_system_module_configurations_v_version_design_system_id_design" FOREIGN KEY ("version_design_system_id") REFERENCES public."design_systems"("id") ON DELETE SET NULL; EXCEPTION WHEN duplicate_object THEN NULL; END $$;
DO $$ BEGIN ALTER TABLE public."_system_module_configurations_v_version_modules" ADD CONSTRAINT "_system_module_configurations_v_version_modules_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES public."_system_module_configurations_v"("id") ON DELETE CASCADE; EXCEPTION WHEN duplicate_object THEN NULL; END $$;
DO $$ BEGIN ALTER TABLE public."payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_system_module_configuration_fk" FOREIGN KEY ("system_module_configurations_id") REFERENCES public."system_module_configurations"("id") ON DELETE CASCADE; EXCEPTION WHEN duplicate_object THEN NULL; END $$;
DO $$ BEGIN ALTER TABLE public."system_module_configurations" ADD CONSTRAINT "system_module_configurations_design_system_id_design_systems_id" FOREIGN KEY ("design_system_id") REFERENCES public."design_systems"("id") ON DELETE SET NULL; EXCEPTION WHEN duplicate_object THEN NULL; END $$;
DO $$ BEGIN ALTER TABLE public."system_module_configurations_modules" ADD CONSTRAINT "system_module_configurations_modules_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES public."system_module_configurations"("id") ON DELETE CASCADE; EXCEPTION WHEN duplicate_object THEN NULL; END $$;

CREATE INDEX IF NOT EXISTS "_system_module_configurations_v_created_at_idx" ON public."_system_module_configurations_v" USING btree ("created_at");
CREATE INDEX IF NOT EXISTS "_system_module_configurations_v_latest_idx" ON public."_system_module_configurations_v" USING btree ("latest");
CREATE INDEX IF NOT EXISTS "_system_module_configurations_v_parent_idx" ON public."_system_module_configurations_v" USING btree ("parent_id");
CREATE INDEX IF NOT EXISTS "_system_module_configurations_v_updated_at_idx" ON public."_system_module_configurations_v" USING btree ("updated_at");
CREATE INDEX IF NOT EXISTS "_system_module_configurations_v_version_modules_order_idx" ON public."_system_module_configurations_v_version_modules" USING btree ("_order");
CREATE INDEX IF NOT EXISTS "_system_module_configurations_v_version_modules_parent_id_idx" ON public."_system_module_configurations_v_version_modules" USING btree ("_parent_id");
CREATE INDEX IF NOT EXISTS "_system_module_configurations_v_version_version__status_idx" ON public."_system_module_configurations_v" USING btree ("version__status");
CREATE INDEX IF NOT EXISTS "_system_module_configurations_v_version_version_created__idx" ON public."_system_module_configurations_v" USING btree ("version_created_at");
CREATE INDEX IF NOT EXISTS "_system_module_configurations_v_version_version_design_s_idx" ON public."_system_module_configurations_v" USING btree ("version_design_system_id");
CREATE INDEX IF NOT EXISTS "_system_module_configurations_v_version_version_updated__idx" ON public."_system_module_configurations_v" USING btree ("version_updated_at");
CREATE INDEX IF NOT EXISTS "payload_locked_documents_rels_system_module_configuratio_idx" ON public."payload_locked_documents_rels" USING btree ("system_module_configurations_id");
CREATE INDEX IF NOT EXISTS "system_module_configurations__status_idx" ON public."system_module_configurations" USING btree ("_status");
CREATE INDEX IF NOT EXISTS "system_module_configurations_created_at_idx" ON public."system_module_configurations" USING btree ("created_at");
CREATE UNIQUE INDEX IF NOT EXISTS "system_module_configurations_design_system_idx" ON public."system_module_configurations" USING btree ("design_system_id");
CREATE INDEX IF NOT EXISTS "system_module_configurations_modules_order_idx" ON public."system_module_configurations_modules" USING btree ("_order");
CREATE INDEX IF NOT EXISTS "system_module_configurations_modules_parent_id_idx" ON public."system_module_configurations_modules" USING btree ("_parent_id");
CREATE INDEX IF NOT EXISTS "system_module_configurations_updated_at_idx" ON public."system_module_configurations" USING btree ("updated_at");
