-- Native Abstandvergleiche. Additive Tabellen für Seiten und Versionen.
DO $spacing$
DECLARE
  parent_name text;
  kind text;
  base text;
  child text;
  versioned boolean;
  key_type text;
  version_uuid text;
  part text;
  fields text;
BEGIN
  FOREACH parent_name IN ARRAY ARRAY['pages', '_pages_v'] LOOP
    versioned := parent_name = '_pages_v';
    key_type := CASE WHEN versioned THEN 'serial' ELSE 'varchar' END;
    version_uuid := CASE WHEN versioned THEN ', _uuid varchar' ELSE '' END;
    FOREACH kind IN ARRAY ARRAY['relations','inset'] LOOP
      base := parent_name || '_blocks_spacing_' || kind;
      EXECUTE format('CREATE TABLE IF NOT EXISTS public.%I (
        _order integer NOT NULL, _parent_id integer NOT NULL REFERENCES public.%I(id) ON DELETE CASCADE,
        _path text NOT NULL, id %s PRIMARY KEY, revision varchar DEFAULT ''1.0.0'', title varchar,
        description varchar, reference_px numeric, block_id varchar, section_key varchar, block_name varchar %s %s)',
        base, parent_name, key_type, CASE WHEN kind='inset' THEN ', outer_rem numeric' ELSE '' END, version_uuid);
      EXECUTE format('CREATE INDEX IF NOT EXISTS %I ON public.%I (_parent_id, _order)',base || '_parent_order_idx',base);
      FOREACH part IN ARRAY ARRAY['items','modes'] LOOP
        child := base || '_' || part;
        fields := CASE WHEN part='items' THEN 'value varchar' ELSE 'padding_rem numeric' END;
        IF kind='relations' THEN
          fields := fields || CASE WHEN part='items' THEN ', topic varchar, help varchar, long_help varchar'
            ELSE ', related_rem numeric, item_rem numeric, topic_rem numeric' END;
        END IF;
        EXECUTE format('CREATE TABLE IF NOT EXISTS public.%I (
          _order integer NOT NULL, _parent_id %s NOT NULL REFERENCES public.%I(id) ON DELETE CASCADE,
          id %s PRIMARY KEY, label varchar, %s %s)', child,
          CASE WHEN versioned THEN 'integer' ELSE 'varchar' END, base, key_type, fields, version_uuid);
        EXECUTE format('CREATE INDEX IF NOT EXISTS %I ON public.%I (_parent_id, _order)',child || '_parent_order_idx',child);
      END LOOP;
    END LOOP;
  END LOOP;
END $spacing$;
