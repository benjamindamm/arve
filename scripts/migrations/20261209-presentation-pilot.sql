-- Presentation binding on pages and the presentationCard block (additive).
DO $$ BEGIN
  CREATE TYPE public.enum_pages_blocks_presentation_card_preview AS ENUM ('palette','typography','spacing','shape','icons','motion','interaction','layout','themes');
EXCEPTION WHEN duplicate_object THEN NULL; END $$;
DO $$ BEGIN
  CREATE TYPE public.enum__pages_v_blocks_presentation_card_preview AS ENUM ('palette','typography','spacing','shape','icons','motion','interaction','layout','themes');
EXCEPTION WHEN duplicate_object THEN NULL; END $$;

ALTER TABLE public.pages ADD COLUMN IF NOT EXISTS presentation_key varchar;
ALTER TABLE public.pages ADD COLUMN IF NOT EXISTS presentation_version varchar;
ALTER TABLE public.pages DROP COLUMN IF EXISTS presentation_id;
ALTER TABLE public._pages_v ADD COLUMN IF NOT EXISTS version_presentation_key varchar;
ALTER TABLE public._pages_v ADD COLUMN IF NOT EXISTS version_presentation_version varchar;
ALTER TABLE public._pages_v DROP COLUMN IF EXISTS version_presentation_id;
ALTER TABLE public._pages_v DROP COLUMN IF EXISTS presentation_id;
ALTER TABLE public._pages_v DROP COLUMN IF EXISTS presentation_version;

CREATE TABLE IF NOT EXISTS public.pages_blocks_presentation_card (
  _order integer NOT NULL,
  _parent_id integer NOT NULL,
  _path text NOT NULL,
  id varchar NOT NULL,
  title varchar,
  summary varchar,
  preview public.enum_pages_blocks_presentation_card_preview,
  page_slug varchar,
  block_name varchar,
  block_id varchar,
  CONSTRAINT pages_blocks_presentation_card_pkey PRIMARY KEY (id),
  CONSTRAINT pages_blocks_presentation_card_parent_id_fk FOREIGN KEY (_parent_id) REFERENCES public.pages(id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS public._pages_v_blocks_presentation_card (
  _order integer NOT NULL,
  _parent_id integer NOT NULL,
  _path text NOT NULL,
  id serial NOT NULL,
  title varchar,
  summary varchar,
  preview public.enum__pages_v_blocks_presentation_card_preview,
  page_slug varchar,
  _uuid varchar,
  block_name varchar,
  block_id varchar,
  CONSTRAINT _pages_v_blocks_presentation_card_pkey PRIMARY KEY (id),
  CONSTRAINT _pages_v_blocks_presentation_card_parent_id_fk FOREIGN KEY (_parent_id) REFERENCES public._pages_v(id) ON DELETE CASCADE
);

ALTER TABLE public.pages_blocks_presentation_card ADD COLUMN IF NOT EXISTS page_slug varchar;
ALTER TABLE public._pages_v_blocks_presentation_card ADD COLUMN IF NOT EXISTS page_slug varchar;
ALTER TABLE public.pages_blocks_presentation_card DROP COLUMN IF EXISTS page_id CASCADE;
ALTER TABLE public._pages_v_blocks_presentation_card DROP COLUMN IF EXISTS page_id CASCADE;

ALTER TYPE public.enum_pages_blocks_presentation_card_preview ADD VALUE IF NOT EXISTS 'themes';
ALTER TYPE public.enum__pages_v_blocks_presentation_card_preview ADD VALUE IF NOT EXISTS 'themes';
