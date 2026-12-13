-- Native Bewegungsproben. Nur neue Tabellen für Seiten und Versionen.
DO $motion$
DECLARE
  parent_name text;
  kind text;
  base text;
  samples text;
  versioned boolean;
  key_type text;
  version_uuid text;
  controls text := 'start_x numeric DEFAULT 0, start_y numeric DEFAULT 0, end_x numeric DEFAULT 1, end_y numeric DEFAULT 1';
  common_fields text;
  sample_fields text;
BEGIN
  FOREACH parent_name IN ARRAY ARRAY['pages', '_pages_v'] LOOP
    versioned := parent_name = '_pages_v';
    key_type := CASE WHEN versioned THEN 'serial' ELSE 'varchar' END;
    version_uuid := CASE WHEN versioned THEN ', _uuid varchar' ELSE '' END;
    FOREACH kind IN ARRAY ARRAY['roles','duration','curves'] LOOP
      base := parent_name || '_blocks_motion_' || kind;
      samples := base || '_samples';
      common_fields := CASE kind
        WHEN 'duration' THEN ', slow_factor numeric DEFAULT 4, ' || controls
        WHEN 'curves' THEN ', slow_factor numeric DEFAULT 4, duration numeric'
        ELSE '' END;
      sample_fields := CASE kind
        WHEN 'duration' THEN 'duration numeric'
        WHEN 'curves' THEN controls
        ELSE '"trigger" varchar, "before" varchar, "after" varchar, meaning varchar, reduced varchar' END;
      EXECUTE format('CREATE TABLE IF NOT EXISTS public.%I (
        _order integer NOT NULL, _parent_id integer NOT NULL REFERENCES public.%I(id) ON DELETE CASCADE,
        _path text NOT NULL, id %s PRIMARY KEY, revision varchar DEFAULT ''1.0.0'', title varchar,
        alternative_text varchar, block_id varchar, section_key varchar, block_name varchar %s %s)',
        base, parent_name, key_type, common_fields, version_uuid);
      EXECUTE format('CREATE TABLE IF NOT EXISTS public.%I (
        _order integer NOT NULL, _parent_id %s NOT NULL REFERENCES public.%I(id) ON DELETE CASCADE,
        id %s PRIMARY KEY, label varchar, %s %s)', samples,
        CASE WHEN versioned THEN 'integer' ELSE 'varchar' END, base, key_type, sample_fields, version_uuid);
      EXECUTE format('CREATE INDEX IF NOT EXISTS %I ON public.%I (_parent_id, _order)',base || '_parent_order_idx',base);
      EXECUTE format('CREATE INDEX IF NOT EXISTS %I ON public.%I (_parent_id, _order)',samples || '_parent_order_idx',samples);
    END LOOP;
  END LOOP;
END $motion$;
