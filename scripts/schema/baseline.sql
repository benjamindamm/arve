-- Arve baseline schema. Generated from the Payload configuration; see scripts/schema/README.md.
-- Applied once on an empty database before the reference seed. Never applied to existing data.

SET statement_timeout = 0;
SET lock_timeout = 0;
SET idle_in_transaction_session_timeout = 0;
SET client_encoding = 'UTF8';
SET standard_conforming_strings = on;
SET search_path = public;
SET check_function_bodies = false;
SET xmloption = content;
SET client_min_messages = warning;
SET row_security = off;

--
-- Name: enum__implementations_v_version_contexts; Type: TYPE; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE TYPE public.enum__implementations_v_version_contexts AS ENUM (
    'desktop',
    'mobile'
);


--
-- Name: enum__implementations_v_version_editorial_status; Type: TYPE; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE TYPE public.enum__implementations_v_version_editorial_status AS ENUM (
    'draft',
    'clarify',
    'review',
    'checked'
);


--
-- Name: enum__implementations_v_version_platform; Type: TYPE; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE TYPE public.enum__implementations_v_version_platform AS ENUM (
    'web',
    'ios',
    'android'
);


--
-- Name: enum__implementations_v_version_release_status; Type: TYPE; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE TYPE public.enum__implementations_v_version_release_status AS ENUM (
    'draft',
    'preview',
    'stable',
    'deprecated'
);


--
-- Name: enum__implementations_v_version_status; Type: TYPE; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE TYPE public.enum__implementations_v_version_status AS ENUM (
    'draft',
    'published'
);


--
-- Name: enum__pages_v_blocks_component_specimen_axis; Type: TYPE; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE TYPE public.enum__pages_v_blocks_component_specimen_axis AS ENUM (
    'variants',
    'states'
);


--
-- Name: enum__pages_v_blocks_component_specimen_kind; Type: TYPE; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE TYPE public.enum__pages_v_blocks_component_specimen_kind AS ENUM (
    'input',
    'textarea',
    'button',
    'checkbox'
);


--
-- Name: enum__pages_v_blocks_component_specimen_samples_state; Type: TYPE; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE TYPE public.enum__pages_v_blocks_component_specimen_samples_state AS ENUM (
    'rest',
    'hover',
    'focus',
    'invalid',
    'invalid-focus',
    'readonly',
    'disabled'
);


--
-- Name: enum__pages_v_blocks_component_study_kind; Type: TYPE; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE TYPE public.enum__pages_v_blocks_component_study_kind AS ENUM (
    'selection',
    'button',
    'input',
    'checkbox',
    'switch'
);


--
-- Name: enum__pages_v_blocks_contrast_comparison_pairs_preview; Type: TYPE; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE TYPE public.enum__pages_v_blocks_contrast_comparison_pairs_preview AS ENUM (
    'text',
    'action',
    'boundary',
    'focus'
);


--
-- Name: enum__pages_v_blocks_guideline_recommendation; Type: TYPE; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE TYPE public.enum__pages_v_blocks_guideline_recommendation AS ENUM (
    'do',
    'dont'
);


--
-- Name: enum__pages_v_blocks_layout_specimen_arrangement; Type: TYPE; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE TYPE public.enum__pages_v_blocks_layout_specimen_arrangement AS ENUM (
    'main-sidebar',
    'grid',
    'single',
    'sections'
);


--
-- Name: enum__pages_v_blocks_layout_specimen_regions_role; Type: TYPE; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE TYPE public.enum__pages_v_blocks_layout_specimen_regions_role AS ENUM (
    'header',
    'navigation',
    'main',
    'aside',
    'card',
    'section',
    'footer'
);


--
-- Name: enum__pages_v_blocks_presentation_card_preview; Type: TYPE; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE TYPE public.enum__pages_v_blocks_presentation_card_preview AS ENUM (
    'palette',
    'typography',
    'spacing',
    'shape',
    'icons',
    'motion',
    'interaction',
    'layout',
    'themes'
);


--
-- Name: enum__pages_v_blocks_study_kind; Type: TYPE; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE TYPE public.enum__pages_v_blocks_study_kind AS ENUM (
    'overview',
    'colors',
    'themes',
    'typography',
    'spacing',
    'shape',
    'icons',
    'motion'
);


--
-- Name: enum__pages_v_blocks_typography_specimen_mode; Type: TYPE; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE TYPE public.enum__pages_v_blocks_typography_specimen_mode AS ENUM (
    'comparison',
    'composition'
);


--
-- Name: enum__pages_v_blocks_workflow_study_steps_tone; Type: TYPE; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE TYPE public.enum__pages_v_blocks_workflow_study_steps_tone AS ENUM (
    'normal',
    'attention',
    'success'
);


--
-- Name: enum__pages_v_version_demo_key; Type: TYPE; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE TYPE public.enum__pages_v_version_demo_key AS ENUM (
    'spartan-button',
    'spartan-input',
    'spartan-checkbox',
    'spartan-switch'
);


--
-- Name: enum__pages_v_version_demo_variant; Type: TYPE; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE TYPE public.enum__pages_v_version_demo_variant AS ENUM (
    'default',
    'outline'
);


--
-- Name: enum__pages_v_version_editorial_status; Type: TYPE; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE TYPE public.enum__pages_v_version_editorial_status AS ENUM (
    'draft',
    'clarify',
    'review',
    'checked'
);


--
-- Name: enum__pages_v_version_external_links_type; Type: TYPE; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE TYPE public.enum__pages_v_version_external_links_type AS ENUM (
    'figma',
    'storybook',
    'repository',
    'documentation',
    'other'
);


--
-- Name: enum__pages_v_version_page_type; Type: TYPE; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE TYPE public.enum__pages_v_version_page_type AS ENUM (
    'overview',
    'foundation',
    'layout',
    'pattern',
    'component',
    'guide'
);


--
-- Name: enum__pages_v_version_status; Type: TYPE; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE TYPE public.enum__pages_v_version_status AS ENUM (
    'draft',
    'published'
);


--
-- Name: enum__system_module_configurations_v_version_editorial_status; Type: TYPE; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE TYPE public.enum__system_module_configurations_v_version_editorial_status AS ENUM (
    'draft',
    'clarify',
    'review',
    'checked'
);


--
-- Name: enum__system_module_configurations_v_version_status; Type: TYPE; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE TYPE public.enum__system_module_configurations_v_version_status AS ENUM (
    'draft',
    'published'
);


--
-- Name: enum_contract_asset_sets_status; Type: TYPE; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE TYPE public.enum_contract_asset_sets_status AS ENUM (
    'complete',
    'draft',
    'unstructured'
);


--
-- Name: enum_design_systems_theme; Type: TYPE; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE TYPE public.enum_design_systems_theme AS ENUM (
    'neutral',
    'blue'
);


--
-- Name: enum_implementations_contexts; Type: TYPE; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE TYPE public.enum_implementations_contexts AS ENUM (
    'desktop',
    'mobile'
);


--
-- Name: enum_implementations_editorial_status; Type: TYPE; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE TYPE public.enum_implementations_editorial_status AS ENUM (
    'draft',
    'clarify',
    'review',
    'checked'
);


--
-- Name: enum_implementations_platform; Type: TYPE; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE TYPE public.enum_implementations_platform AS ENUM (
    'web',
    'ios',
    'android'
);


--
-- Name: enum_implementations_release_status; Type: TYPE; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE TYPE public.enum_implementations_release_status AS ENUM (
    'draft',
    'preview',
    'stable',
    'deprecated'
);


--
-- Name: enum_implementations_status; Type: TYPE; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE TYPE public.enum_implementations_status AS ENUM (
    'draft',
    'published'
);


--
-- Name: enum_pages_blocks_component_specimen_axis; Type: TYPE; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE TYPE public.enum_pages_blocks_component_specimen_axis AS ENUM (
    'variants',
    'states'
);


--
-- Name: enum_pages_blocks_component_specimen_kind; Type: TYPE; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE TYPE public.enum_pages_blocks_component_specimen_kind AS ENUM (
    'input',
    'textarea',
    'button',
    'checkbox'
);


--
-- Name: enum_pages_blocks_component_specimen_samples_state; Type: TYPE; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE TYPE public.enum_pages_blocks_component_specimen_samples_state AS ENUM (
    'rest',
    'hover',
    'focus',
    'invalid',
    'invalid-focus',
    'readonly',
    'disabled'
);


--
-- Name: enum_pages_blocks_component_study_kind; Type: TYPE; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE TYPE public.enum_pages_blocks_component_study_kind AS ENUM (
    'selection',
    'button',
    'input',
    'checkbox',
    'switch'
);


--
-- Name: enum_pages_blocks_contrast_comparison_pairs_preview; Type: TYPE; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE TYPE public.enum_pages_blocks_contrast_comparison_pairs_preview AS ENUM (
    'text',
    'action',
    'boundary',
    'focus'
);


--
-- Name: enum_pages_blocks_guideline_recommendation; Type: TYPE; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE TYPE public.enum_pages_blocks_guideline_recommendation AS ENUM (
    'do',
    'dont'
);


--
-- Name: enum_pages_blocks_layout_specimen_arrangement; Type: TYPE; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE TYPE public.enum_pages_blocks_layout_specimen_arrangement AS ENUM (
    'main-sidebar',
    'grid',
    'single',
    'sections'
);


--
-- Name: enum_pages_blocks_layout_specimen_regions_role; Type: TYPE; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE TYPE public.enum_pages_blocks_layout_specimen_regions_role AS ENUM (
    'header',
    'navigation',
    'main',
    'aside',
    'card',
    'section',
    'footer'
);


--
-- Name: enum_pages_blocks_presentation_card_preview; Type: TYPE; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE TYPE public.enum_pages_blocks_presentation_card_preview AS ENUM (
    'palette',
    'typography',
    'spacing',
    'shape',
    'icons',
    'motion',
    'interaction',
    'layout',
    'themes'
);


--
-- Name: enum_pages_blocks_study_kind; Type: TYPE; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE TYPE public.enum_pages_blocks_study_kind AS ENUM (
    'overview',
    'colors',
    'themes',
    'typography',
    'spacing',
    'shape',
    'icons',
    'motion'
);


--
-- Name: enum_pages_blocks_typography_specimen_mode; Type: TYPE; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE TYPE public.enum_pages_blocks_typography_specimen_mode AS ENUM (
    'comparison',
    'composition'
);


--
-- Name: enum_pages_blocks_workflow_study_steps_tone; Type: TYPE; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE TYPE public.enum_pages_blocks_workflow_study_steps_tone AS ENUM (
    'normal',
    'attention',
    'success'
);


--
-- Name: enum_pages_demo_key; Type: TYPE; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE TYPE public.enum_pages_demo_key AS ENUM (
    'spartan-button',
    'spartan-input',
    'spartan-checkbox',
    'spartan-switch'
);


--
-- Name: enum_pages_demo_variant; Type: TYPE; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE TYPE public.enum_pages_demo_variant AS ENUM (
    'default',
    'outline'
);


--
-- Name: enum_pages_editorial_status; Type: TYPE; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE TYPE public.enum_pages_editorial_status AS ENUM (
    'draft',
    'clarify',
    'review',
    'checked'
);


--
-- Name: enum_pages_external_links_type; Type: TYPE; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE TYPE public.enum_pages_external_links_type AS ENUM (
    'figma',
    'storybook',
    'repository',
    'documentation',
    'other'
);


--
-- Name: enum_pages_page_type; Type: TYPE; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE TYPE public.enum_pages_page_type AS ENUM (
    'overview',
    'foundation',
    'layout',
    'pattern',
    'component',
    'guide'
);


--
-- Name: enum_pages_status; Type: TYPE; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE TYPE public.enum_pages_status AS ENUM (
    'draft',
    'published'
);


--
-- Name: enum_publication_events_action; Type: TYPE; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE TYPE public.enum_publication_events_action AS ENUM (
    'created',
    'edited',
    'review_requested',
    'approved',
    'published',
    'unpublished',
    'restored'
);


--
-- Name: enum_publication_events_document_type; Type: TYPE; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE TYPE public.enum_publication_events_document_type AS ENUM (
    'pages',
    'implementations',
    'system-module-configurations'
);


--
-- Name: enum_system_module_configurations_editorial_status; Type: TYPE; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE TYPE public.enum_system_module_configurations_editorial_status AS ENUM (
    'draft',
    'clarify',
    'review',
    'checked'
);


--
-- Name: enum_system_module_configurations_status; Type: TYPE; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE TYPE public.enum_system_module_configurations_status AS ENUM (
    'draft',
    'published'
);


--
-- Name: enum_users_memberships_role; Type: TYPE; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE TYPE public.enum_users_memberships_role AS ENUM (
    'reader',
    'author',
    'publisher'
);


SET default_tablespace = '';

SET default_table_access_method = heap;

--
-- Name: _implementations_v; Type: TABLE; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE TABLE public._implementations_v (
    id integer NOT NULL,
    parent_id integer,
    version_publication_content_hash character varying,
    version_publication_reviewed_hash character varying,
    version_publication_reviewed_by character varying,
    version_publication_reviewed_at timestamp(3) with time zone,
    version_publication_published_by character varying,
    version_publication_published_at timestamp(3) with time zone,
    version_editorial_status public.enum__implementations_v_version_editorial_status DEFAULT 'draft'::public.enum__implementations_v_version_editorial_status,
    version_name character varying,
    version_component_page_id integer,
    version_platform public.enum__implementations_v_version_platform,
    version_release_status public.enum__implementations_v_version_release_status DEFAULT 'draft'::public.enum__implementations_v_version_release_status,
    version_package_name character varying,
    version_package_version character varying,
    version_owner character varying,
    version_contract_library character varying,
    version_contract_component character varying,
    version_contract_revision character varying,
    version_verification_scope character varying,
    version_verification_evidence character varying,
    version_updated_at timestamp(3) with time zone,
    version_created_at timestamp(3) with time zone,
    version__status public.enum__implementations_v_version_status DEFAULT 'draft'::public.enum__implementations_v_version_status,
    created_at timestamp(3) with time zone DEFAULT now() NOT NULL,
    updated_at timestamp(3) with time zone DEFAULT now() NOT NULL,
    latest boolean
);


--
-- Name: _implementations_v_id_seq; Type: SEQUENCE; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE SEQUENCE public._implementations_v_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


--
-- Name: _implementations_v_id_seq; Type: SEQUENCE OWNED BY; Schema: handbook_bootstrap_repro_2; Owner: -
--

ALTER SEQUENCE public._implementations_v_id_seq OWNED BY public._implementations_v.id;


--
-- Name: _implementations_v_version_contexts; Type: TABLE; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE TABLE public._implementations_v_version_contexts (
    "order" integer NOT NULL,
    parent_id integer NOT NULL,
    value public.enum__implementations_v_version_contexts,
    id integer NOT NULL
);


--
-- Name: _implementations_v_version_contexts_id_seq; Type: SEQUENCE; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE SEQUENCE public._implementations_v_version_contexts_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


--
-- Name: _implementations_v_version_contexts_id_seq; Type: SEQUENCE OWNED BY; Schema: handbook_bootstrap_repro_2; Owner: -
--

ALTER SEQUENCE public._implementations_v_version_contexts_id_seq OWNED BY public._implementations_v_version_contexts.id;


--
-- Name: _pages_v; Type: TABLE; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE TABLE public._pages_v (
    id integer NOT NULL,
    parent_id integer,
    version_title character varying,
    version_summary character varying,
    version_home_template_eyebrow character varying,
    version_home_template_heading character varying,
    version_home_template_intro character varying,
    version_home_template_start_title character varying,
    version_home_template_reference_title character varying,
    version_home_template_page_title character varying,
    version_home_template_page_description character varying,
    version_home_template_page_primary_id integer,
    version_home_template_page_secondary_id integer,
    version_home_template_flow_title character varying,
    version_home_template_flow_description character varying,
    version_home_template_flow_primary_id integer,
    version_home_template_flow_secondary_id integer,
    version_home_template_components_title character varying,
    version_home_template_components_description character varying,
    version_home_template_components_primary_id integer,
    version_home_template_foundations_primary_id integer,
    version_home_template_foundations_secondary_id integer,
    version_home_template_collaboration_primary_id integer,
    version_home_template_collaboration_secondary_id integer,
    version_home_template_example_title character varying,
    version_home_template_example_description character varying,
    version_home_template_example_primary_id integer,
    version_template_foundation_purpose character varying,
    version_template_foundation_roles character varying,
    version_template_foundation_source character varying,
    version_template_foundation_accessibility character varying,
    version_template_layout_purpose character varying,
    version_template_layout_regions character varying,
    version_template_layout_grid character varying,
    version_template_layout_responsive character varying,
    version_template_layout_accessibility character varying,
    version_template_pattern_task character varying,
    version_template_pattern_usage character varying,
    version_template_pattern_flow character varying,
    version_template_pattern_states character varying,
    version_template_pattern_accessibility character varying,
    version_template_component_usage character varying,
    version_template_component_anatomy character varying,
    version_template_component_states character varying,
    version_template_component_accessibility character varying,
    version_template_component_verification character varying,
    version_contract_library character varying,
    version_contract_component character varying,
    version_contract_revision character varying,
    version_contract_assets_id integer,
    version_demo_key public.enum__pages_v_version_demo_key,
    version_demo_label character varying,
    version_demo_variant public.enum__pages_v_version_demo_variant,
    version_component character varying,
    version_slug character varying,
    version_order numeric DEFAULT 0,
    version_design_system_id integer,
    version_parent_id integer,
    version_page_type public.enum__pages_v_version_page_type,
    version_editorial_status public.enum__pages_v_version_editorial_status DEFAULT 'draft'::public.enum__pages_v_version_editorial_status,
    version_editorial_note character varying,
    version_editorial_owner character varying,
    version_publication_content_hash character varying,
    version_publication_reviewed_hash character varying,
    version_publication_reviewed_by character varying,
    version_publication_reviewed_at timestamp(3) with time zone,
    version_publication_published_by character varying,
    version_publication_published_at timestamp(3) with time zone,
    version_system character varying,
    version_profile_chapter_key character varying,
    version_presentation_key character varying,
    version_presentation_version character varying,
    version_search_metadata jsonb,
    version_updated_at timestamp(3) with time zone,
    version_created_at timestamp(3) with time zone,
    version__status public.enum__pages_v_version_status DEFAULT 'draft'::public.enum__pages_v_version_status,
    created_at timestamp(3) with time zone DEFAULT now() NOT NULL,
    updated_at timestamp(3) with time zone DEFAULT now() NOT NULL,
    latest boolean
);


--
-- Name: _pages_v_blocks_color_palette; Type: TABLE; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE TABLE public._pages_v_blocks_color_palette (
    _order integer NOT NULL,
    _parent_id integer NOT NULL,
    _path text NOT NULL,
    id integer NOT NULL,
    title character varying,
    description character varying,
    source character varying,
    block_id character varying,
    _uuid character varying,
    block_name character varying
);


--
-- Name: _pages_v_blocks_color_palette_colors; Type: TABLE; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE TABLE public._pages_v_blocks_color_palette_colors (
    _order integer NOT NULL,
    _parent_id integer NOT NULL,
    id integer NOT NULL,
    name character varying,
    value character varying,
    token character varying,
    usage character varying,
    _uuid character varying
);


--
-- Name: _pages_v_blocks_color_palette_colors_id_seq; Type: SEQUENCE; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE SEQUENCE public._pages_v_blocks_color_palette_colors_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


--
-- Name: _pages_v_blocks_color_palette_colors_id_seq; Type: SEQUENCE OWNED BY; Schema: handbook_bootstrap_repro_2; Owner: -
--

ALTER SEQUENCE public._pages_v_blocks_color_palette_colors_id_seq OWNED BY public._pages_v_blocks_color_palette_colors.id;


--
-- Name: _pages_v_blocks_color_palette_id_seq; Type: SEQUENCE; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE SEQUENCE public._pages_v_blocks_color_palette_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


--
-- Name: _pages_v_blocks_color_palette_id_seq; Type: SEQUENCE OWNED BY; Schema: handbook_bootstrap_repro_2; Owner: -
--

ALTER SEQUENCE public._pages_v_blocks_color_palette_id_seq OWNED BY public._pages_v_blocks_color_palette.id;


--
-- Name: _pages_v_blocks_component_specimen; Type: TABLE; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE TABLE public._pages_v_blocks_component_specimen (
    _order integer NOT NULL,
    _parent_id integer NOT NULL,
    _path text NOT NULL,
    id integer NOT NULL,
    title character varying,
    description character varying,
    kind public.enum__pages_v_blocks_component_specimen_kind,
    axis public.enum__pages_v_blocks_component_specimen_axis,
    recipe_min_height_rem numeric,
    recipe_padding_x_rem numeric,
    recipe_padding_y_rem numeric,
    recipe_radius_rem numeric,
    recipe_font_size_rem numeric,
    recipe_max_width_rem numeric,
    recipe_ring_width_px numeric,
    recipe_ring_offset_px numeric,
    recipe_background character varying,
    recipe_foreground character varying,
    recipe_border character varying,
    recipe_focus character varying,
    recipe_error character varying,
    recipe_hover_border character varying,
    source character varying,
    block_id character varying,
    _uuid character varying,
    block_name character varying
);


--
-- Name: _pages_v_blocks_component_specimen_id_seq; Type: SEQUENCE; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE SEQUENCE public._pages_v_blocks_component_specimen_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


--
-- Name: _pages_v_blocks_component_specimen_id_seq; Type: SEQUENCE OWNED BY; Schema: handbook_bootstrap_repro_2; Owner: -
--

ALTER SEQUENCE public._pages_v_blocks_component_specimen_id_seq OWNED BY public._pages_v_blocks_component_specimen.id;


--
-- Name: _pages_v_blocks_component_specimen_samples; Type: TABLE; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE TABLE public._pages_v_blocks_component_specimen_samples (
    _order integer NOT NULL,
    _parent_id integer NOT NULL,
    id integer NOT NULL,
    title character varying,
    variant character varying,
    label character varying,
    state public.enum__pages_v_blocks_component_specimen_samples_state,
    value character varying,
    help character varying,
    error character varying,
    reason character varying,
    checked boolean,
    min_height_rem numeric,
    padding_x_rem numeric,
    radius_rem numeric,
    background character varying,
    foreground character varying,
    border character varying,
    _uuid character varying
);


--
-- Name: _pages_v_blocks_component_specimen_samples_id_seq; Type: SEQUENCE; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE SEQUENCE public._pages_v_blocks_component_specimen_samples_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


--
-- Name: _pages_v_blocks_component_specimen_samples_id_seq; Type: SEQUENCE OWNED BY; Schema: handbook_bootstrap_repro_2; Owner: -
--

ALTER SEQUENCE public._pages_v_blocks_component_specimen_samples_id_seq OWNED BY public._pages_v_blocks_component_specimen_samples.id;


--
-- Name: _pages_v_blocks_component_study; Type: TABLE; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE TABLE public._pages_v_blocks_component_study (
    _order integer NOT NULL,
    _parent_id integer NOT NULL,
    _path text NOT NULL,
    id integer NOT NULL,
    kind public.enum__pages_v_blocks_component_study_kind,
    title character varying,
    explanation character varying,
    source character varying,
    revision character varying,
    block_id character varying,
    _uuid character varying,
    block_name character varying
);


--
-- Name: _pages_v_blocks_component_study_id_seq; Type: SEQUENCE; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE SEQUENCE public._pages_v_blocks_component_study_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


--
-- Name: _pages_v_blocks_component_study_id_seq; Type: SEQUENCE OWNED BY; Schema: handbook_bootstrap_repro_2; Owner: -
--

ALTER SEQUENCE public._pages_v_blocks_component_study_id_seq OWNED BY public._pages_v_blocks_component_study.id;


--
-- Name: _pages_v_blocks_contrast_comparison; Type: TABLE; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE TABLE public._pages_v_blocks_contrast_comparison (
    _order integer NOT NULL,
    _parent_id integer NOT NULL,
    _path text NOT NULL,
    id integer NOT NULL,
    title character varying,
    description character varying,
    initially_visible numeric DEFAULT 4,
    source character varying,
    block_id character varying,
    _uuid character varying,
    block_name character varying
);


--
-- Name: _pages_v_blocks_contrast_comparison_id_seq; Type: SEQUENCE; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE SEQUENCE public._pages_v_blocks_contrast_comparison_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


--
-- Name: _pages_v_blocks_contrast_comparison_id_seq; Type: SEQUENCE OWNED BY; Schema: handbook_bootstrap_repro_2; Owner: -
--

ALTER SEQUENCE public._pages_v_blocks_contrast_comparison_id_seq OWNED BY public._pages_v_blocks_contrast_comparison.id;


--
-- Name: _pages_v_blocks_contrast_comparison_pairs; Type: TABLE; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE TABLE public._pages_v_blocks_contrast_comparison_pairs (
    _order integer NOT NULL,
    _parent_id integer NOT NULL,
    id integer NOT NULL,
    label character varying,
    preview public.enum__pages_v_blocks_contrast_comparison_pairs_preview DEFAULT 'text'::public.enum__pages_v_blocks_contrast_comparison_pairs_preview,
    foreground_name character varying,
    foreground character varying,
    background_name character varying,
    background character varying,
    sample character varying,
    target numeric,
    context character varying,
    _uuid character varying
);


--
-- Name: _pages_v_blocks_contrast_comparison_pairs_id_seq; Type: SEQUENCE; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE SEQUENCE public._pages_v_blocks_contrast_comparison_pairs_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


--
-- Name: _pages_v_blocks_contrast_comparison_pairs_id_seq; Type: SEQUENCE OWNED BY; Schema: handbook_bootstrap_repro_2; Owner: -
--

ALTER SEQUENCE public._pages_v_blocks_contrast_comparison_pairs_id_seq OWNED BY public._pages_v_blocks_contrast_comparison_pairs.id;


--
-- Name: _pages_v_blocks_extension_example; Type: TABLE; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE TABLE public._pages_v_blocks_extension_example (
    _order integer NOT NULL,
    _parent_id integer NOT NULL,
    _path text NOT NULL,
    id integer NOT NULL,
    package_id character varying,
    package_version character varying,
    entry_id character varying,
    props_schema_version numeric,
    props jsonb,
    component character varying,
    alternative_title character varying,
    alternative_text character varying,
    block_id character varying,
    _uuid character varying,
    block_name character varying
);


--
-- Name: _pages_v_blocks_extension_example_id_seq; Type: SEQUENCE; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE SEQUENCE public._pages_v_blocks_extension_example_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


--
-- Name: _pages_v_blocks_extension_example_id_seq; Type: SEQUENCE OWNED BY; Schema: handbook_bootstrap_repro_2; Owner: -
--

ALTER SEQUENCE public._pages_v_blocks_extension_example_id_seq OWNED BY public._pages_v_blocks_extension_example.id;


--
-- Name: _pages_v_blocks_external_embed; Type: TABLE; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE TABLE public._pages_v_blocks_external_embed (
    _order integer NOT NULL,
    _parent_id integer NOT NULL,
    _path text NOT NULL,
    id integer NOT NULL,
    url character varying,
    title character varying,
    height numeric DEFAULT 480,
    component character varying,
    alternative_title character varying,
    alternative_text character varying,
    block_id character varying,
    _uuid character varying,
    block_name character varying
);


--
-- Name: _pages_v_blocks_external_embed_id_seq; Type: SEQUENCE; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE SEQUENCE public._pages_v_blocks_external_embed_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


--
-- Name: _pages_v_blocks_external_embed_id_seq; Type: SEQUENCE OWNED BY; Schema: handbook_bootstrap_repro_2; Owner: -
--

ALTER SEQUENCE public._pages_v_blocks_external_embed_id_seq OWNED BY public._pages_v_blocks_external_embed.id;


--
-- Name: _pages_v_blocks_guideline; Type: TABLE; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE TABLE public._pages_v_blocks_guideline (
    _order integer NOT NULL,
    _parent_id integer NOT NULL,
    _path text NOT NULL,
    id integer NOT NULL,
    recommendation public.enum__pages_v_blocks_guideline_recommendation,
    image_id integer,
    explanation character varying,
    block_id character varying,
    _uuid character varying,
    block_name character varying
);


--
-- Name: _pages_v_blocks_guideline_id_seq; Type: SEQUENCE; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE SEQUENCE public._pages_v_blocks_guideline_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


--
-- Name: _pages_v_blocks_guideline_id_seq; Type: SEQUENCE OWNED BY; Schema: handbook_bootstrap_repro_2; Owner: -
--

ALTER SEQUENCE public._pages_v_blocks_guideline_id_seq OWNED BY public._pages_v_blocks_guideline.id;


--
-- Name: _pages_v_blocks_layout_specimen; Type: TABLE; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE TABLE public._pages_v_blocks_layout_specimen (
    _order integer NOT NULL,
    _parent_id integer NOT NULL,
    _path text NOT NULL,
    id integer NOT NULL,
    title character varying,
    description character varying,
    arrangement public.enum__pages_v_blocks_layout_specimen_arrangement,
    container_max_rem numeric,
    gap_rem numeric,
    show_narrow boolean DEFAULT true,
    breakpoint_rem numeric,
    narrow_gap_rem numeric,
    main_min_rem numeric,
    sidebar_rem numeric,
    single_max_rem numeric,
    columns numeric,
    narrow_columns numeric,
    behavior character varying,
    source character varying,
    block_id character varying,
    _uuid character varying,
    block_name character varying
);


--
-- Name: _pages_v_blocks_layout_specimen_id_seq; Type: SEQUENCE; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE SEQUENCE public._pages_v_blocks_layout_specimen_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


--
-- Name: _pages_v_blocks_layout_specimen_id_seq; Type: SEQUENCE OWNED BY; Schema: handbook_bootstrap_repro_2; Owner: -
--

ALTER SEQUENCE public._pages_v_blocks_layout_specimen_id_seq OWNED BY public._pages_v_blocks_layout_specimen.id;


--
-- Name: _pages_v_blocks_layout_specimen_regions; Type: TABLE; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE TABLE public._pages_v_blocks_layout_specimen_regions (
    _order integer NOT NULL,
    _parent_id integer NOT NULL,
    id integer NOT NULL,
    role public.enum__pages_v_blocks_layout_specimen_regions_role,
    label character varying,
    content character varying,
    action_label character varying,
    _uuid character varying
);


--
-- Name: _pages_v_blocks_layout_specimen_regions_id_seq; Type: SEQUENCE; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE SEQUENCE public._pages_v_blocks_layout_specimen_regions_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


--
-- Name: _pages_v_blocks_layout_specimen_regions_id_seq; Type: SEQUENCE OWNED BY; Schema: handbook_bootstrap_repro_2; Owner: -
--

ALTER SEQUENCE public._pages_v_blocks_layout_specimen_regions_id_seq OWNED BY public._pages_v_blocks_layout_specimen_regions.id;


--
-- Name: _pages_v_blocks_message_comparison; Type: TABLE; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE TABLE public._pages_v_blocks_message_comparison (
    _order integer NOT NULL,
    _parent_id integer NOT NULL,
    _path text NOT NULL,
    id integer NOT NULL,
    title character varying,
    block_id character varying,
    _uuid character varying,
    block_name character varying
);


--
-- Name: _pages_v_blocks_message_comparison_id_seq; Type: SEQUENCE; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE SEQUENCE public._pages_v_blocks_message_comparison_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


--
-- Name: _pages_v_blocks_message_comparison_id_seq; Type: SEQUENCE OWNED BY; Schema: handbook_bootstrap_repro_2; Owner: -
--

ALTER SEQUENCE public._pages_v_blocks_message_comparison_id_seq OWNED BY public._pages_v_blocks_message_comparison.id;


--
-- Name: _pages_v_blocks_message_comparison_items; Type: TABLE; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE TABLE public._pages_v_blocks_message_comparison_items (
    _order integer NOT NULL,
    _parent_id integer NOT NULL,
    id integer NOT NULL,
    context character varying,
    before character varying,
    after character varying,
    reason character varying,
    _uuid character varying
);


--
-- Name: _pages_v_blocks_message_comparison_items_id_seq; Type: SEQUENCE; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE SEQUENCE public._pages_v_blocks_message_comparison_items_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


--
-- Name: _pages_v_blocks_message_comparison_items_id_seq; Type: SEQUENCE OWNED BY; Schema: handbook_bootstrap_repro_2; Owner: -
--

ALTER SEQUENCE public._pages_v_blocks_message_comparison_items_id_seq OWNED BY public._pages_v_blocks_message_comparison_items.id;


--
-- Name: _pages_v_blocks_presentation_card; Type: TABLE; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE TABLE public._pages_v_blocks_presentation_card (
    _order integer NOT NULL,
    _parent_id integer NOT NULL,
    _path text NOT NULL,
    id integer NOT NULL,
    title character varying,
    summary character varying,
    preview public.enum__pages_v_blocks_presentation_card_preview DEFAULT 'palette'::public.enum__pages_v_blocks_presentation_card_preview,
    page_slug character varying,
    block_id character varying,
    _uuid character varying,
    block_name character varying
);


--
-- Name: _pages_v_blocks_presentation_card_id_seq; Type: SEQUENCE; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE SEQUENCE public._pages_v_blocks_presentation_card_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


--
-- Name: _pages_v_blocks_presentation_card_id_seq; Type: SEQUENCE OWNED BY; Schema: handbook_bootstrap_repro_2; Owner: -
--

ALTER SEQUENCE public._pages_v_blocks_presentation_card_id_seq OWNED BY public._pages_v_blocks_presentation_card.id;


--
-- Name: _pages_v_blocks_spacing_example; Type: TABLE; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE TABLE public._pages_v_blocks_spacing_example (
    _order integer NOT NULL,
    _parent_id integer NOT NULL,
    _path text NOT NULL,
    id integer NOT NULL,
    title character varying,
    description character varying,
    padding_rem numeric,
    label_gap_rem numeric,
    help_gap_rem numeric,
    group_gap_rem numeric,
    outer_gap_rem numeric,
    source character varying,
    block_id character varying,
    _uuid character varying,
    block_name character varying
);


--
-- Name: _pages_v_blocks_spacing_example_groups; Type: TABLE; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE TABLE public._pages_v_blocks_spacing_example_groups (
    _order integer NOT NULL,
    _parent_id integer NOT NULL,
    id integer NOT NULL,
    label character varying,
    value character varying,
    help character varying,
    _uuid character varying
);


--
-- Name: _pages_v_blocks_spacing_example_groups_id_seq; Type: SEQUENCE; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE SEQUENCE public._pages_v_blocks_spacing_example_groups_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


--
-- Name: _pages_v_blocks_spacing_example_groups_id_seq; Type: SEQUENCE OWNED BY; Schema: handbook_bootstrap_repro_2; Owner: -
--

ALTER SEQUENCE public._pages_v_blocks_spacing_example_groups_id_seq OWNED BY public._pages_v_blocks_spacing_example_groups.id;


--
-- Name: _pages_v_blocks_spacing_example_id_seq; Type: SEQUENCE; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE SEQUENCE public._pages_v_blocks_spacing_example_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


--
-- Name: _pages_v_blocks_spacing_example_id_seq; Type: SEQUENCE OWNED BY; Schema: handbook_bootstrap_repro_2; Owner: -
--

ALTER SEQUENCE public._pages_v_blocks_spacing_example_id_seq OWNED BY public._pages_v_blocks_spacing_example.id;


--
-- Name: _pages_v_blocks_spacing_scale; Type: TABLE; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE TABLE public._pages_v_blocks_spacing_scale (
    _order integer NOT NULL,
    _parent_id integer NOT NULL,
    _path text NOT NULL,
    id integer NOT NULL,
    title character varying,
    description character varying,
    source character varying,
    block_id character varying,
    _uuid character varying,
    block_name character varying
);


--
-- Name: _pages_v_blocks_spacing_scale_id_seq; Type: SEQUENCE; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE SEQUENCE public._pages_v_blocks_spacing_scale_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


--
-- Name: _pages_v_blocks_spacing_scale_id_seq; Type: SEQUENCE OWNED BY; Schema: handbook_bootstrap_repro_2; Owner: -
--

ALTER SEQUENCE public._pages_v_blocks_spacing_scale_id_seq OWNED BY public._pages_v_blocks_spacing_scale.id;


--
-- Name: _pages_v_blocks_spacing_scale_steps; Type: TABLE; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE TABLE public._pages_v_blocks_spacing_scale_steps (
    _order integer NOT NULL,
    _parent_id integer NOT NULL,
    id integer NOT NULL,
    name character varying,
    value_rem numeric,
    token character varying,
    usage character varying,
    _uuid character varying
);


--
-- Name: _pages_v_blocks_spacing_scale_steps_id_seq; Type: SEQUENCE; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE SEQUENCE public._pages_v_blocks_spacing_scale_steps_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


--
-- Name: _pages_v_blocks_spacing_scale_steps_id_seq; Type: SEQUENCE OWNED BY; Schema: handbook_bootstrap_repro_2; Owner: -
--

ALTER SEQUENCE public._pages_v_blocks_spacing_scale_steps_id_seq OWNED BY public._pages_v_blocks_spacing_scale_steps.id;


--
-- Name: _pages_v_blocks_study; Type: TABLE; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE TABLE public._pages_v_blocks_study (
    _order integer NOT NULL,
    _parent_id integer NOT NULL,
    _path text NOT NULL,
    id integer NOT NULL,
    kind public.enum__pages_v_blocks_study_kind,
    title character varying,
    explanation character varying,
    source character varying,
    revision character varying,
    block_id character varying,
    _uuid character varying,
    block_name character varying
);


--
-- Name: _pages_v_blocks_study_id_seq; Type: SEQUENCE; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE SEQUENCE public._pages_v_blocks_study_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


--
-- Name: _pages_v_blocks_study_id_seq; Type: SEQUENCE OWNED BY; Schema: handbook_bootstrap_repro_2; Owner: -
--

ALTER SEQUENCE public._pages_v_blocks_study_id_seq OWNED BY public._pages_v_blocks_study.id;


--
-- Name: _pages_v_blocks_text; Type: TABLE; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE TABLE public._pages_v_blocks_text (
    _order integer NOT NULL,
    _parent_id integer NOT NULL,
    _path text NOT NULL,
    id integer NOT NULL,
    body jsonb,
    block_id character varying,
    _uuid character varying,
    block_name character varying
);


--
-- Name: _pages_v_blocks_text_id_seq; Type: SEQUENCE; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE SEQUENCE public._pages_v_blocks_text_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


--
-- Name: _pages_v_blocks_text_id_seq; Type: SEQUENCE OWNED BY; Schema: handbook_bootstrap_repro_2; Owner: -
--

ALTER SEQUENCE public._pages_v_blocks_text_id_seq OWNED BY public._pages_v_blocks_text.id;


--
-- Name: _pages_v_blocks_typography_specimen; Type: TABLE; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE TABLE public._pages_v_blocks_typography_specimen (
    _order integer NOT NULL,
    _parent_id integer NOT NULL,
    _path text NOT NULL,
    id integer NOT NULL,
    title character varying,
    description character varying,
    font_family character varying,
    mode public.enum__pages_v_blocks_typography_specimen_mode DEFAULT 'comparison'::public.enum__pages_v_blocks_typography_specimen_mode,
    gap_rem numeric DEFAULT 1,
    source character varying,
    block_id character varying,
    _uuid character varying,
    block_name character varying
);


--
-- Name: _pages_v_blocks_typography_specimen_id_seq; Type: SEQUENCE; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE SEQUENCE public._pages_v_blocks_typography_specimen_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


--
-- Name: _pages_v_blocks_typography_specimen_id_seq; Type: SEQUENCE OWNED BY; Schema: handbook_bootstrap_repro_2; Owner: -
--

ALTER SEQUENCE public._pages_v_blocks_typography_specimen_id_seq OWNED BY public._pages_v_blocks_typography_specimen.id;


--
-- Name: _pages_v_blocks_typography_specimen_samples; Type: TABLE; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE TABLE public._pages_v_blocks_typography_specimen_samples (
    _order integer NOT NULL,
    _parent_id integer NOT NULL,
    id integer NOT NULL,
    role character varying,
    sample character varying,
    size_rem numeric,
    line_height numeric,
    weight numeric,
    letter_spacing_em numeric,
    italic boolean DEFAULT false,
    max_width_ch numeric,
    usage character varying,
    _uuid character varying
);


--
-- Name: _pages_v_blocks_typography_specimen_samples_id_seq; Type: SEQUENCE; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE SEQUENCE public._pages_v_blocks_typography_specimen_samples_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


--
-- Name: _pages_v_blocks_typography_specimen_samples_id_seq; Type: SEQUENCE OWNED BY; Schema: handbook_bootstrap_repro_2; Owner: -
--

ALTER SEQUENCE public._pages_v_blocks_typography_specimen_samples_id_seq OWNED BY public._pages_v_blocks_typography_specimen_samples.id;


--
-- Name: _pages_v_blocks_workflow_study; Type: TABLE; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE TABLE public._pages_v_blocks_workflow_study (
    _order integer NOT NULL,
    _parent_id integer NOT NULL,
    _path text NOT NULL,
    id integer NOT NULL,
    title character varying,
    summary character varying,
    caption character varying,
    source character varying,
    block_id character varying,
    _uuid character varying,
    block_name character varying
);


--
-- Name: _pages_v_blocks_workflow_study_id_seq; Type: SEQUENCE; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE SEQUENCE public._pages_v_blocks_workflow_study_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


--
-- Name: _pages_v_blocks_workflow_study_id_seq; Type: SEQUENCE OWNED BY; Schema: handbook_bootstrap_repro_2; Owner: -
--

ALTER SEQUENCE public._pages_v_blocks_workflow_study_id_seq OWNED BY public._pages_v_blocks_workflow_study.id;


--
-- Name: _pages_v_blocks_workflow_study_steps; Type: TABLE; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE TABLE public._pages_v_blocks_workflow_study_steps (
    _order integer NOT NULL,
    _parent_id integer NOT NULL,
    id integer NOT NULL,
    key character varying,
    title character varying,
    description character varying,
    next character varying,
    tone public.enum__pages_v_blocks_workflow_study_steps_tone DEFAULT 'normal'::public.enum__pages_v_blocks_workflow_study_steps_tone,
    _uuid character varying
);


--
-- Name: _pages_v_blocks_workflow_study_steps_id_seq; Type: SEQUENCE; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE SEQUENCE public._pages_v_blocks_workflow_study_steps_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


--
-- Name: _pages_v_blocks_workflow_study_steps_id_seq; Type: SEQUENCE OWNED BY; Schema: handbook_bootstrap_repro_2; Owner: -
--

ALTER SEQUENCE public._pages_v_blocks_workflow_study_steps_id_seq OWNED BY public._pages_v_blocks_workflow_study_steps.id;


--
-- Name: _pages_v_id_seq; Type: SEQUENCE; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE SEQUENCE public._pages_v_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


--
-- Name: _pages_v_id_seq; Type: SEQUENCE OWNED BY; Schema: handbook_bootstrap_repro_2; Owner: -
--

ALTER SEQUENCE public._pages_v_id_seq OWNED BY public._pages_v.id;


--
-- Name: _pages_v_version_external_links; Type: TABLE; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE TABLE public._pages_v_version_external_links (
    _order integer NOT NULL,
    _parent_id integer NOT NULL,
    id integer NOT NULL,
    type public.enum__pages_v_version_external_links_type DEFAULT 'other'::public.enum__pages_v_version_external_links_type,
    label character varying,
    url character varying,
    _uuid character varying
);


--
-- Name: _pages_v_version_external_links_id_seq; Type: SEQUENCE; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE SEQUENCE public._pages_v_version_external_links_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


--
-- Name: _pages_v_version_external_links_id_seq; Type: SEQUENCE OWNED BY; Schema: handbook_bootstrap_repro_2; Owner: -
--

ALTER SEQUENCE public._pages_v_version_external_links_id_seq OWNED BY public._pages_v_version_external_links.id;


--
-- Name: _system_module_configurations_v; Type: TABLE; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE TABLE public._system_module_configurations_v (
    id integer NOT NULL,
    parent_id integer,
    version_publication_content_hash character varying,
    version_publication_reviewed_hash character varying,
    version_publication_reviewed_by character varying,
    version_publication_reviewed_at timestamp(3) with time zone,
    version_publication_published_by character varying,
    version_publication_published_at timestamp(3) with time zone,
    version_design_system_id integer,
    version_editorial_status public.enum__system_module_configurations_v_version_editorial_status DEFAULT 'draft'::public.enum__system_module_configurations_v_version_editorial_status,
    version_editorial_note character varying,
    version_updated_at timestamp(3) with time zone,
    version_created_at timestamp(3) with time zone,
    version__status public.enum__system_module_configurations_v_version_status DEFAULT 'draft'::public.enum__system_module_configurations_v_version_status,
    created_at timestamp(3) with time zone DEFAULT now() NOT NULL,
    updated_at timestamp(3) with time zone DEFAULT now() NOT NULL,
    latest boolean
);


--
-- Name: _system_module_configurations_v_id_seq; Type: SEQUENCE; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE SEQUENCE public._system_module_configurations_v_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


--
-- Name: _system_module_configurations_v_id_seq; Type: SEQUENCE OWNED BY; Schema: handbook_bootstrap_repro_2; Owner: -
--

ALTER SEQUENCE public._system_module_configurations_v_id_seq OWNED BY public._system_module_configurations_v.id;


--
-- Name: _system_module_configurations_v_version_modules; Type: TABLE; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE TABLE public._system_module_configurations_v_version_modules (
    _order integer NOT NULL,
    _parent_id integer NOT NULL,
    id integer NOT NULL,
    module_id character varying,
    module_version character varying,
    module_api_version numeric,
    enabled boolean DEFAULT false,
    _uuid character varying
);


--
-- Name: _system_module_configurations_v_version_modules_id_seq; Type: SEQUENCE; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE SEQUENCE public._system_module_configurations_v_version_modules_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


--
-- Name: _system_module_configurations_v_version_modules_id_seq; Type: SEQUENCE OWNED BY; Schema: handbook_bootstrap_repro_2; Owner: -
--

ALTER SEQUENCE public._system_module_configurations_v_version_modules_id_seq OWNED BY public._system_module_configurations_v_version_modules.id;


--
-- Name: contract_asset_sets; Type: TABLE; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE TABLE public.contract_asset_sets (
    id integer NOT NULL,
    page_id integer,
    component character varying NOT NULL,
    label character varying,
    revision character varying NOT NULL,
    files jsonb NOT NULL,
    sources jsonb,
    status public.enum_contract_asset_sets_status DEFAULT 'unstructured'::public.enum_contract_asset_sets_status NOT NULL,
    file_count numeric NOT NULL,
    total_bytes numeric NOT NULL,
    note character varying,
    based_on_id integer,
    uploaded_by_id integer,
    updated_at timestamp(3) with time zone DEFAULT now() NOT NULL,
    created_at timestamp(3) with time zone DEFAULT now() NOT NULL
);


--
-- Name: contract_asset_sets_id_seq; Type: SEQUENCE; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE SEQUENCE public.contract_asset_sets_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


--
-- Name: contract_asset_sets_id_seq; Type: SEQUENCE OWNED BY; Schema: handbook_bootstrap_repro_2; Owner: -
--

ALTER SEQUENCE public.contract_asset_sets_id_seq OWNED BY public.contract_asset_sets.id;


--
-- Name: contract_bindings; Type: TABLE; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE TABLE public.contract_bindings (
    id integer NOT NULL,
    design_system_id integer NOT NULL,
    library character varying NOT NULL,
    default_revision character varying NOT NULL,
    updated_at timestamp(3) with time zone DEFAULT now() NOT NULL,
    created_at timestamp(3) with time zone DEFAULT now() NOT NULL
);


--
-- Name: contract_bindings_id_seq; Type: SEQUENCE; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE SEQUENCE public.contract_bindings_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


--
-- Name: contract_bindings_id_seq; Type: SEQUENCE OWNED BY; Schema: handbook_bootstrap_repro_2; Owner: -
--

ALTER SEQUENCE public.contract_bindings_id_seq OWNED BY public.contract_bindings.id;


--
-- Name: design_systems; Type: TABLE; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE TABLE public.design_systems (
    id integer NOT NULL,
    name character varying NOT NULL,
    slug character varying NOT NULL,
    description character varying,
    component_release_version character varying,
    theme public.enum_design_systems_theme DEFAULT 'neutral'::public.enum_design_systems_theme,
    home_id integer,
    updated_at timestamp(3) with time zone DEFAULT now() NOT NULL,
    created_at timestamp(3) with time zone DEFAULT now() NOT NULL
);


--
-- Name: design_systems_component_release_libraries; Type: TABLE; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE TABLE public.design_systems_component_release_libraries (
    _order integer NOT NULL,
    _parent_id integer NOT NULL,
    id character varying NOT NULL,
    library character varying NOT NULL,
    platform character varying,
    version character varying NOT NULL
);


--
-- Name: design_systems_id_seq; Type: SEQUENCE; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE SEQUENCE public.design_systems_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


--
-- Name: design_systems_id_seq; Type: SEQUENCE OWNED BY; Schema: handbook_bootstrap_repro_2; Owner: -
--

ALTER SEQUENCE public.design_systems_id_seq OWNED BY public.design_systems.id;


--
-- Name: extension_origin_blocks; Type: TABLE; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE TABLE public.extension_origin_blocks (
    id integer NOT NULL,
    origin character varying NOT NULL,
    reason character varying NOT NULL,
    blocked_by character varying,
    blocked_at timestamp(3) with time zone,
    updated_at timestamp(3) with time zone DEFAULT now() NOT NULL,
    created_at timestamp(3) with time zone DEFAULT now() NOT NULL
);


--
-- Name: extension_origin_blocks_id_seq; Type: SEQUENCE; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE SEQUENCE public.extension_origin_blocks_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


--
-- Name: extension_origin_blocks_id_seq; Type: SEQUENCE OWNED BY; Schema: handbook_bootstrap_repro_2; Owner: -
--

ALTER SEQUENCE public.extension_origin_blocks_id_seq OWNED BY public.extension_origin_blocks.id;


--
-- Name: extension_origins; Type: TABLE; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE TABLE public.extension_origins (
    id integer NOT NULL,
    origin character varying NOT NULL,
    label character varying,
    enabled boolean DEFAULT true,
    note character varying,
    updated_at timestamp(3) with time zone DEFAULT now() NOT NULL,
    created_at timestamp(3) with time zone DEFAULT now() NOT NULL
);


--
-- Name: extension_origins_id_seq; Type: SEQUENCE; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE SEQUENCE public.extension_origins_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


--
-- Name: extension_origins_id_seq; Type: SEQUENCE OWNED BY; Schema: handbook_bootstrap_repro_2; Owner: -
--

ALTER SEQUENCE public.extension_origins_id_seq OWNED BY public.extension_origins.id;


--
-- Name: implementations; Type: TABLE; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE TABLE public.implementations (
    id integer NOT NULL,
    publication_content_hash character varying,
    publication_reviewed_hash character varying,
    publication_reviewed_by character varying,
    publication_reviewed_at timestamp(3) with time zone,
    publication_published_by character varying,
    publication_published_at timestamp(3) with time zone,
    editorial_status public.enum_implementations_editorial_status DEFAULT 'draft'::public.enum_implementations_editorial_status,
    name character varying,
    component_page_id integer,
    platform public.enum_implementations_platform,
    release_status public.enum_implementations_release_status DEFAULT 'draft'::public.enum_implementations_release_status,
    package_name character varying,
    package_version character varying,
    owner character varying,
    contract_library character varying,
    contract_component character varying,
    contract_revision character varying,
    verification_scope character varying,
    verification_evidence character varying,
    updated_at timestamp(3) with time zone DEFAULT now() NOT NULL,
    created_at timestamp(3) with time zone DEFAULT now() NOT NULL,
    _status public.enum_implementations_status DEFAULT 'draft'::public.enum_implementations_status
);


--
-- Name: implementations_contexts; Type: TABLE; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE TABLE public.implementations_contexts (
    "order" integer NOT NULL,
    parent_id integer NOT NULL,
    value public.enum_implementations_contexts,
    id integer NOT NULL
);


--
-- Name: implementations_contexts_id_seq; Type: SEQUENCE; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE SEQUENCE public.implementations_contexts_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


--
-- Name: implementations_contexts_id_seq; Type: SEQUENCE OWNED BY; Schema: handbook_bootstrap_repro_2; Owner: -
--

ALTER SEQUENCE public.implementations_contexts_id_seq OWNED BY public.implementations_contexts.id;


--
-- Name: implementations_id_seq; Type: SEQUENCE; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE SEQUENCE public.implementations_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


--
-- Name: implementations_id_seq; Type: SEQUENCE OWNED BY; Schema: handbook_bootstrap_repro_2; Owner: -
--

ALTER SEQUENCE public.implementations_id_seq OWNED BY public.implementations.id;


--
-- Name: media; Type: TABLE; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE TABLE public.media (
    id integer NOT NULL,
    design_system_id integer,
    alt character varying NOT NULL,
    updated_at timestamp(3) with time zone DEFAULT now() NOT NULL,
    created_at timestamp(3) with time zone DEFAULT now() NOT NULL,
    url character varying,
    thumbnail_u_r_l character varying,
    filename character varying,
    mime_type character varying,
    filesize numeric,
    width numeric,
    height numeric,
    focal_x numeric,
    focal_y numeric
);


--
-- Name: media_id_seq; Type: SEQUENCE; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE SEQUENCE public.media_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


--
-- Name: media_id_seq; Type: SEQUENCE OWNED BY; Schema: handbook_bootstrap_repro_2; Owner: -
--

ALTER SEQUENCE public.media_id_seq OWNED BY public.media.id;


--
-- Name: pages; Type: TABLE; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE TABLE public.pages (
    id integer NOT NULL,
    title character varying,
    summary character varying,
    home_template_eyebrow character varying,
    home_template_heading character varying,
    home_template_intro character varying,
    home_template_start_title character varying,
    home_template_reference_title character varying,
    home_template_page_title character varying,
    home_template_page_description character varying,
    home_template_page_primary_id integer,
    home_template_page_secondary_id integer,
    home_template_flow_title character varying,
    home_template_flow_description character varying,
    home_template_flow_primary_id integer,
    home_template_flow_secondary_id integer,
    home_template_components_title character varying,
    home_template_components_description character varying,
    home_template_components_primary_id integer,
    home_template_foundations_primary_id integer,
    home_template_foundations_secondary_id integer,
    home_template_collaboration_primary_id integer,
    home_template_collaboration_secondary_id integer,
    home_template_example_title character varying,
    home_template_example_description character varying,
    home_template_example_primary_id integer,
    template_foundation_purpose character varying,
    template_foundation_roles character varying,
    template_foundation_source character varying,
    template_foundation_accessibility character varying,
    template_layout_purpose character varying,
    template_layout_regions character varying,
    template_layout_grid character varying,
    template_layout_responsive character varying,
    template_layout_accessibility character varying,
    template_pattern_task character varying,
    template_pattern_usage character varying,
    template_pattern_flow character varying,
    template_pattern_states character varying,
    template_pattern_accessibility character varying,
    template_component_usage character varying,
    template_component_anatomy character varying,
    template_component_states character varying,
    template_component_accessibility character varying,
    template_component_verification character varying,
    contract_library character varying,
    contract_component character varying,
    contract_revision character varying,
    contract_assets_id integer,
    demo_key public.enum_pages_demo_key,
    demo_label character varying,
    demo_variant public.enum_pages_demo_variant,
    component character varying,
    slug character varying,
    "order" numeric DEFAULT 0,
    design_system_id integer,
    parent_id integer,
    page_type public.enum_pages_page_type,
    editorial_status public.enum_pages_editorial_status DEFAULT 'draft'::public.enum_pages_editorial_status,
    editorial_note character varying,
    editorial_owner character varying,
    publication_content_hash character varying,
    publication_reviewed_hash character varying,
    publication_reviewed_by character varying,
    publication_reviewed_at timestamp(3) with time zone,
    publication_published_by character varying,
    publication_published_at timestamp(3) with time zone,
    system character varying,
    profile_chapter_key character varying,
    presentation_key character varying,
    presentation_version character varying,
    search_metadata jsonb,
    updated_at timestamp(3) with time zone DEFAULT now() NOT NULL,
    created_at timestamp(3) with time zone DEFAULT now() NOT NULL,
    _status public.enum_pages_status DEFAULT 'draft'::public.enum_pages_status
);


--
-- Name: pages_blocks_color_palette; Type: TABLE; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE TABLE public.pages_blocks_color_palette (
    _order integer NOT NULL,
    _parent_id integer NOT NULL,
    _path text NOT NULL,
    id character varying NOT NULL,
    title character varying,
    description character varying,
    source character varying,
    block_id character varying,
    block_name character varying
);


--
-- Name: pages_blocks_color_palette_colors; Type: TABLE; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE TABLE public.pages_blocks_color_palette_colors (
    _order integer NOT NULL,
    _parent_id character varying NOT NULL,
    id character varying NOT NULL,
    name character varying,
    value character varying,
    token character varying,
    usage character varying
);


--
-- Name: pages_blocks_component_specimen; Type: TABLE; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE TABLE public.pages_blocks_component_specimen (
    _order integer NOT NULL,
    _parent_id integer NOT NULL,
    _path text NOT NULL,
    id character varying NOT NULL,
    title character varying,
    description character varying,
    kind public.enum_pages_blocks_component_specimen_kind,
    axis public.enum_pages_blocks_component_specimen_axis,
    recipe_min_height_rem numeric,
    recipe_padding_x_rem numeric,
    recipe_padding_y_rem numeric,
    recipe_radius_rem numeric,
    recipe_font_size_rem numeric,
    recipe_max_width_rem numeric,
    recipe_ring_width_px numeric,
    recipe_ring_offset_px numeric,
    recipe_background character varying,
    recipe_foreground character varying,
    recipe_border character varying,
    recipe_focus character varying,
    recipe_error character varying,
    recipe_hover_border character varying,
    source character varying,
    block_id character varying,
    block_name character varying
);


--
-- Name: pages_blocks_component_specimen_samples; Type: TABLE; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE TABLE public.pages_blocks_component_specimen_samples (
    _order integer NOT NULL,
    _parent_id character varying NOT NULL,
    id character varying NOT NULL,
    title character varying,
    variant character varying,
    label character varying,
    state public.enum_pages_blocks_component_specimen_samples_state,
    value character varying,
    help character varying,
    error character varying,
    reason character varying,
    checked boolean,
    min_height_rem numeric,
    padding_x_rem numeric,
    radius_rem numeric,
    background character varying,
    foreground character varying,
    border character varying
);


--
-- Name: pages_blocks_component_study; Type: TABLE; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE TABLE public.pages_blocks_component_study (
    _order integer NOT NULL,
    _parent_id integer NOT NULL,
    _path text NOT NULL,
    id character varying NOT NULL,
    kind public.enum_pages_blocks_component_study_kind,
    title character varying,
    explanation character varying,
    source character varying,
    revision character varying,
    block_id character varying,
    block_name character varying
);


--
-- Name: pages_blocks_contrast_comparison; Type: TABLE; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE TABLE public.pages_blocks_contrast_comparison (
    _order integer NOT NULL,
    _parent_id integer NOT NULL,
    _path text NOT NULL,
    id character varying NOT NULL,
    title character varying,
    description character varying,
    initially_visible numeric DEFAULT 4,
    source character varying,
    block_id character varying,
    block_name character varying
);


--
-- Name: pages_blocks_contrast_comparison_pairs; Type: TABLE; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE TABLE public.pages_blocks_contrast_comparison_pairs (
    _order integer NOT NULL,
    _parent_id character varying NOT NULL,
    id character varying NOT NULL,
    label character varying,
    preview public.enum_pages_blocks_contrast_comparison_pairs_preview DEFAULT 'text'::public.enum_pages_blocks_contrast_comparison_pairs_preview,
    foreground_name character varying,
    foreground character varying,
    background_name character varying,
    background character varying,
    sample character varying,
    target numeric,
    context character varying
);


--
-- Name: pages_blocks_extension_example; Type: TABLE; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE TABLE public.pages_blocks_extension_example (
    _order integer NOT NULL,
    _parent_id integer NOT NULL,
    _path text NOT NULL,
    id character varying NOT NULL,
    package_id character varying,
    package_version character varying,
    entry_id character varying,
    props_schema_version numeric,
    props jsonb,
    component character varying,
    alternative_title character varying,
    alternative_text character varying,
    block_id character varying,
    block_name character varying
);


--
-- Name: pages_blocks_external_embed; Type: TABLE; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE TABLE public.pages_blocks_external_embed (
    _order integer NOT NULL,
    _parent_id integer NOT NULL,
    _path text NOT NULL,
    id character varying NOT NULL,
    url character varying,
    title character varying,
    height numeric DEFAULT 480,
    component character varying,
    alternative_title character varying,
    alternative_text character varying,
    block_id character varying,
    block_name character varying
);


--
-- Name: pages_blocks_guideline; Type: TABLE; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE TABLE public.pages_blocks_guideline (
    _order integer NOT NULL,
    _parent_id integer NOT NULL,
    _path text NOT NULL,
    id character varying NOT NULL,
    recommendation public.enum_pages_blocks_guideline_recommendation,
    image_id integer,
    explanation character varying,
    block_id character varying,
    block_name character varying
);


--
-- Name: pages_blocks_layout_specimen; Type: TABLE; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE TABLE public.pages_blocks_layout_specimen (
    _order integer NOT NULL,
    _parent_id integer NOT NULL,
    _path text NOT NULL,
    id character varying NOT NULL,
    title character varying,
    description character varying,
    arrangement public.enum_pages_blocks_layout_specimen_arrangement,
    container_max_rem numeric,
    gap_rem numeric,
    show_narrow boolean DEFAULT true,
    breakpoint_rem numeric,
    narrow_gap_rem numeric,
    main_min_rem numeric,
    sidebar_rem numeric,
    single_max_rem numeric,
    columns numeric,
    narrow_columns numeric,
    behavior character varying,
    source character varying,
    block_id character varying,
    block_name character varying
);


--
-- Name: pages_blocks_layout_specimen_regions; Type: TABLE; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE TABLE public.pages_blocks_layout_specimen_regions (
    _order integer NOT NULL,
    _parent_id character varying NOT NULL,
    id character varying NOT NULL,
    role public.enum_pages_blocks_layout_specimen_regions_role,
    label character varying,
    content character varying,
    action_label character varying
);


--
-- Name: pages_blocks_message_comparison; Type: TABLE; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE TABLE public.pages_blocks_message_comparison (
    _order integer NOT NULL,
    _parent_id integer NOT NULL,
    _path text NOT NULL,
    id character varying NOT NULL,
    title character varying,
    block_id character varying,
    block_name character varying
);


--
-- Name: pages_blocks_message_comparison_items; Type: TABLE; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE TABLE public.pages_blocks_message_comparison_items (
    _order integer NOT NULL,
    _parent_id character varying NOT NULL,
    id character varying NOT NULL,
    context character varying,
    before character varying,
    after character varying,
    reason character varying
);


--
-- Name: pages_blocks_presentation_card; Type: TABLE; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE TABLE public.pages_blocks_presentation_card (
    _order integer NOT NULL,
    _parent_id integer NOT NULL,
    _path text NOT NULL,
    id character varying NOT NULL,
    title character varying,
    summary character varying,
    preview public.enum_pages_blocks_presentation_card_preview DEFAULT 'palette'::public.enum_pages_blocks_presentation_card_preview,
    page_slug character varying,
    block_id character varying,
    block_name character varying
);


--
-- Name: pages_blocks_spacing_example; Type: TABLE; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE TABLE public.pages_blocks_spacing_example (
    _order integer NOT NULL,
    _parent_id integer NOT NULL,
    _path text NOT NULL,
    id character varying NOT NULL,
    title character varying,
    description character varying,
    padding_rem numeric,
    label_gap_rem numeric,
    help_gap_rem numeric,
    group_gap_rem numeric,
    outer_gap_rem numeric,
    source character varying,
    block_id character varying,
    block_name character varying
);


--
-- Name: pages_blocks_spacing_example_groups; Type: TABLE; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE TABLE public.pages_blocks_spacing_example_groups (
    _order integer NOT NULL,
    _parent_id character varying NOT NULL,
    id character varying NOT NULL,
    label character varying,
    value character varying,
    help character varying
);


--
-- Name: pages_blocks_spacing_scale; Type: TABLE; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE TABLE public.pages_blocks_spacing_scale (
    _order integer NOT NULL,
    _parent_id integer NOT NULL,
    _path text NOT NULL,
    id character varying NOT NULL,
    title character varying,
    description character varying,
    source character varying,
    block_id character varying,
    block_name character varying
);


--
-- Name: pages_blocks_spacing_scale_steps; Type: TABLE; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE TABLE public.pages_blocks_spacing_scale_steps (
    _order integer NOT NULL,
    _parent_id character varying NOT NULL,
    id character varying NOT NULL,
    name character varying,
    value_rem numeric,
    token character varying,
    usage character varying
);


--
-- Name: pages_blocks_study; Type: TABLE; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE TABLE public.pages_blocks_study (
    _order integer NOT NULL,
    _parent_id integer NOT NULL,
    _path text NOT NULL,
    id character varying NOT NULL,
    kind public.enum_pages_blocks_study_kind,
    title character varying,
    explanation character varying,
    source character varying,
    revision character varying,
    block_id character varying,
    block_name character varying
);


--
-- Name: pages_blocks_text; Type: TABLE; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE TABLE public.pages_blocks_text (
    _order integer NOT NULL,
    _parent_id integer NOT NULL,
    _path text NOT NULL,
    id character varying NOT NULL,
    body jsonb,
    block_id character varying,
    block_name character varying
);


--
-- Name: pages_blocks_typography_specimen; Type: TABLE; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE TABLE public.pages_blocks_typography_specimen (
    _order integer NOT NULL,
    _parent_id integer NOT NULL,
    _path text NOT NULL,
    id character varying NOT NULL,
    title character varying,
    description character varying,
    font_family character varying,
    mode public.enum_pages_blocks_typography_specimen_mode DEFAULT 'comparison'::public.enum_pages_blocks_typography_specimen_mode,
    gap_rem numeric DEFAULT 1,
    source character varying,
    block_id character varying,
    block_name character varying
);


--
-- Name: pages_blocks_typography_specimen_samples; Type: TABLE; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE TABLE public.pages_blocks_typography_specimen_samples (
    _order integer NOT NULL,
    _parent_id character varying NOT NULL,
    id character varying NOT NULL,
    role character varying,
    sample character varying,
    size_rem numeric,
    line_height numeric,
    weight numeric,
    letter_spacing_em numeric,
    italic boolean DEFAULT false,
    max_width_ch numeric,
    usage character varying
);


--
-- Name: pages_blocks_workflow_study; Type: TABLE; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE TABLE public.pages_blocks_workflow_study (
    _order integer NOT NULL,
    _parent_id integer NOT NULL,
    _path text NOT NULL,
    id character varying NOT NULL,
    title character varying,
    summary character varying,
    caption character varying,
    source character varying,
    block_id character varying,
    block_name character varying
);


--
-- Name: pages_blocks_workflow_study_steps; Type: TABLE; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE TABLE public.pages_blocks_workflow_study_steps (
    _order integer NOT NULL,
    _parent_id character varying NOT NULL,
    id character varying NOT NULL,
    key character varying,
    title character varying,
    description character varying,
    next character varying,
    tone public.enum_pages_blocks_workflow_study_steps_tone DEFAULT 'normal'::public.enum_pages_blocks_workflow_study_steps_tone
);


--
-- Name: pages_external_links; Type: TABLE; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE TABLE public.pages_external_links (
    _order integer NOT NULL,
    _parent_id integer NOT NULL,
    id character varying NOT NULL,
    type public.enum_pages_external_links_type DEFAULT 'other'::public.enum_pages_external_links_type,
    label character varying,
    url character varying
);


--
-- Name: pages_id_seq; Type: SEQUENCE; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE SEQUENCE public.pages_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


--
-- Name: pages_id_seq; Type: SEQUENCE OWNED BY; Schema: handbook_bootstrap_repro_2; Owner: -
--

ALTER SEQUENCE public.pages_id_seq OWNED BY public.pages.id;


--
-- Name: payload_kv; Type: TABLE; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE TABLE public.payload_kv (
    id integer NOT NULL,
    key character varying NOT NULL,
    data jsonb NOT NULL
);


--
-- Name: payload_kv_id_seq; Type: SEQUENCE; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE SEQUENCE public.payload_kv_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


--
-- Name: payload_kv_id_seq; Type: SEQUENCE OWNED BY; Schema: handbook_bootstrap_repro_2; Owner: -
--

ALTER SEQUENCE public.payload_kv_id_seq OWNED BY public.payload_kv.id;


--
-- Name: payload_locked_documents; Type: TABLE; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE TABLE public.payload_locked_documents (
    id integer NOT NULL,
    global_slug character varying,
    updated_at timestamp(3) with time zone DEFAULT now() NOT NULL,
    created_at timestamp(3) with time zone DEFAULT now() NOT NULL
);


--
-- Name: payload_locked_documents_id_seq; Type: SEQUENCE; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE SEQUENCE public.payload_locked_documents_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


--
-- Name: payload_locked_documents_id_seq; Type: SEQUENCE OWNED BY; Schema: handbook_bootstrap_repro_2; Owner: -
--

ALTER SEQUENCE public.payload_locked_documents_id_seq OWNED BY public.payload_locked_documents.id;


--
-- Name: payload_locked_documents_rels; Type: TABLE; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE TABLE public.payload_locked_documents_rels (
    id integer NOT NULL,
    "order" integer,
    parent_id integer NOT NULL,
    path character varying NOT NULL,
    users_id integer,
    publication_events_id integer,
    design_systems_id integer,
    system_module_configurations_id integer,
    extension_origin_blocks_id integer,
    extension_origins_id integer,
    pages_id integer,
    implementations_id integer,
    media_id integer,
    contract_bindings_id integer,
    contract_asset_sets_id integer
);


--
-- Name: payload_locked_documents_rels_id_seq; Type: SEQUENCE; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE SEQUENCE public.payload_locked_documents_rels_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


--
-- Name: payload_locked_documents_rels_id_seq; Type: SEQUENCE OWNED BY; Schema: handbook_bootstrap_repro_2; Owner: -
--

ALTER SEQUENCE public.payload_locked_documents_rels_id_seq OWNED BY public.payload_locked_documents_rels.id;


--
-- Name: payload_migrations; Type: TABLE; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE TABLE public.payload_migrations (
    id integer NOT NULL,
    name character varying,
    batch numeric,
    updated_at timestamp(3) with time zone DEFAULT now() NOT NULL,
    created_at timestamp(3) with time zone DEFAULT now() NOT NULL
);


--
-- Name: payload_migrations_id_seq; Type: SEQUENCE; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE SEQUENCE public.payload_migrations_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


--
-- Name: payload_migrations_id_seq; Type: SEQUENCE OWNED BY; Schema: handbook_bootstrap_repro_2; Owner: -
--

ALTER SEQUENCE public.payload_migrations_id_seq OWNED BY public.payload_migrations.id;


--
-- Name: payload_preferences; Type: TABLE; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE TABLE public.payload_preferences (
    id integer NOT NULL,
    key character varying,
    value jsonb,
    updated_at timestamp(3) with time zone DEFAULT now() NOT NULL,
    created_at timestamp(3) with time zone DEFAULT now() NOT NULL
);


--
-- Name: payload_preferences_id_seq; Type: SEQUENCE; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE SEQUENCE public.payload_preferences_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


--
-- Name: payload_preferences_id_seq; Type: SEQUENCE OWNED BY; Schema: handbook_bootstrap_repro_2; Owner: -
--

ALTER SEQUENCE public.payload_preferences_id_seq OWNED BY public.payload_preferences.id;


--
-- Name: payload_preferences_rels; Type: TABLE; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE TABLE public.payload_preferences_rels (
    id integer NOT NULL,
    "order" integer,
    parent_id integer NOT NULL,
    path character varying NOT NULL,
    users_id integer
);


--
-- Name: payload_preferences_rels_id_seq; Type: SEQUENCE; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE SEQUENCE public.payload_preferences_rels_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


--
-- Name: payload_preferences_rels_id_seq; Type: SEQUENCE OWNED BY; Schema: handbook_bootstrap_repro_2; Owner: -
--

ALTER SEQUENCE public.payload_preferences_rels_id_seq OWNED BY public.payload_preferences_rels.id;


--
-- Name: publication_events; Type: TABLE; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE TABLE public.publication_events (
    id integer NOT NULL,
    design_system_id integer NOT NULL,
    document_type public.enum_publication_events_document_type NOT NULL,
    document_i_d numeric NOT NULL,
    document_title character varying NOT NULL,
    version_i_d numeric,
    content_hash character varying NOT NULL,
    action public.enum_publication_events_action NOT NULL,
    actor_i_d numeric,
    actor character varying NOT NULL,
    updated_at timestamp(3) with time zone DEFAULT now() NOT NULL,
    created_at timestamp(3) with time zone DEFAULT now() NOT NULL
);


--
-- Name: publication_events_id_seq; Type: SEQUENCE; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE SEQUENCE public.publication_events_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


--
-- Name: publication_events_id_seq; Type: SEQUENCE OWNED BY; Schema: handbook_bootstrap_repro_2; Owner: -
--

ALTER SEQUENCE public.publication_events_id_seq OWNED BY public.publication_events.id;


--
-- Name: system_module_configurations; Type: TABLE; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE TABLE public.system_module_configurations (
    id integer NOT NULL,
    publication_content_hash character varying,
    publication_reviewed_hash character varying,
    publication_reviewed_by character varying,
    publication_reviewed_at timestamp(3) with time zone,
    publication_published_by character varying,
    publication_published_at timestamp(3) with time zone,
    design_system_id integer,
    editorial_status public.enum_system_module_configurations_editorial_status DEFAULT 'draft'::public.enum_system_module_configurations_editorial_status,
    editorial_note character varying,
    updated_at timestamp(3) with time zone DEFAULT now() NOT NULL,
    created_at timestamp(3) with time zone DEFAULT now() NOT NULL,
    _status public.enum_system_module_configurations_status DEFAULT 'draft'::public.enum_system_module_configurations_status
);


--
-- Name: system_module_configurations_id_seq; Type: SEQUENCE; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE SEQUENCE public.system_module_configurations_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


--
-- Name: system_module_configurations_id_seq; Type: SEQUENCE OWNED BY; Schema: handbook_bootstrap_repro_2; Owner: -
--

ALTER SEQUENCE public.system_module_configurations_id_seq OWNED BY public.system_module_configurations.id;


--
-- Name: system_module_configurations_modules; Type: TABLE; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE TABLE public.system_module_configurations_modules (
    _order integer NOT NULL,
    _parent_id integer NOT NULL,
    id character varying NOT NULL,
    module_id character varying,
    module_version character varying,
    module_api_version numeric,
    enabled boolean DEFAULT false
);


--
-- Name: users; Type: TABLE; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE TABLE public.users (
    id integer NOT NULL,
    is_administrator boolean DEFAULT false,
    updated_at timestamp(3) with time zone DEFAULT now() NOT NULL,
    created_at timestamp(3) with time zone DEFAULT now() NOT NULL,
    enable_a_p_i_key boolean,
    api_key character varying,
    api_key_index character varying,
    email character varying NOT NULL,
    reset_password_token character varying,
    reset_password_expiration timestamp(3) with time zone,
    salt character varying,
    hash character varying,
    reset_password_requested_at timestamp(3) with time zone,
    login_attempts numeric DEFAULT 0,
    lock_until timestamp(3) with time zone
);


--
-- Name: users_id_seq; Type: SEQUENCE; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE SEQUENCE public.users_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


--
-- Name: users_id_seq; Type: SEQUENCE OWNED BY; Schema: handbook_bootstrap_repro_2; Owner: -
--

ALTER SEQUENCE public.users_id_seq OWNED BY public.users.id;


--
-- Name: users_memberships; Type: TABLE; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE TABLE public.users_memberships (
    _order integer NOT NULL,
    _parent_id integer NOT NULL,
    id character varying NOT NULL,
    design_system_id integer NOT NULL,
    role public.enum_users_memberships_role DEFAULT 'reader'::public.enum_users_memberships_role NOT NULL
);


--
-- Name: users_sessions; Type: TABLE; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE TABLE public.users_sessions (
    _order integer NOT NULL,
    _parent_id integer NOT NULL,
    id character varying NOT NULL,
    created_at timestamp(3) with time zone,
    expires_at timestamp(3) with time zone NOT NULL
);


--
-- Name: _implementations_v id; Type: DEFAULT; Schema: handbook_bootstrap_repro_2; Owner: -
--

ALTER TABLE ONLY public._implementations_v ALTER COLUMN id SET DEFAULT nextval('public._implementations_v_id_seq'::regclass);


--
-- Name: _implementations_v_version_contexts id; Type: DEFAULT; Schema: handbook_bootstrap_repro_2; Owner: -
--

ALTER TABLE ONLY public._implementations_v_version_contexts ALTER COLUMN id SET DEFAULT nextval('public._implementations_v_version_contexts_id_seq'::regclass);


--
-- Name: _pages_v id; Type: DEFAULT; Schema: handbook_bootstrap_repro_2; Owner: -
--

ALTER TABLE ONLY public._pages_v ALTER COLUMN id SET DEFAULT nextval('public._pages_v_id_seq'::regclass);


--
-- Name: _pages_v_blocks_color_palette id; Type: DEFAULT; Schema: handbook_bootstrap_repro_2; Owner: -
--

ALTER TABLE ONLY public._pages_v_blocks_color_palette ALTER COLUMN id SET DEFAULT nextval('public._pages_v_blocks_color_palette_id_seq'::regclass);


--
-- Name: _pages_v_blocks_color_palette_colors id; Type: DEFAULT; Schema: handbook_bootstrap_repro_2; Owner: -
--

ALTER TABLE ONLY public._pages_v_blocks_color_palette_colors ALTER COLUMN id SET DEFAULT nextval('public._pages_v_blocks_color_palette_colors_id_seq'::regclass);


--
-- Name: _pages_v_blocks_component_specimen id; Type: DEFAULT; Schema: handbook_bootstrap_repro_2; Owner: -
--

ALTER TABLE ONLY public._pages_v_blocks_component_specimen ALTER COLUMN id SET DEFAULT nextval('public._pages_v_blocks_component_specimen_id_seq'::regclass);


--
-- Name: _pages_v_blocks_component_specimen_samples id; Type: DEFAULT; Schema: handbook_bootstrap_repro_2; Owner: -
--

ALTER TABLE ONLY public._pages_v_blocks_component_specimen_samples ALTER COLUMN id SET DEFAULT nextval('public._pages_v_blocks_component_specimen_samples_id_seq'::regclass);


--
-- Name: _pages_v_blocks_component_study id; Type: DEFAULT; Schema: handbook_bootstrap_repro_2; Owner: -
--

ALTER TABLE ONLY public._pages_v_blocks_component_study ALTER COLUMN id SET DEFAULT nextval('public._pages_v_blocks_component_study_id_seq'::regclass);


--
-- Name: _pages_v_blocks_contrast_comparison id; Type: DEFAULT; Schema: handbook_bootstrap_repro_2; Owner: -
--

ALTER TABLE ONLY public._pages_v_blocks_contrast_comparison ALTER COLUMN id SET DEFAULT nextval('public._pages_v_blocks_contrast_comparison_id_seq'::regclass);


--
-- Name: _pages_v_blocks_contrast_comparison_pairs id; Type: DEFAULT; Schema: handbook_bootstrap_repro_2; Owner: -
--

ALTER TABLE ONLY public._pages_v_blocks_contrast_comparison_pairs ALTER COLUMN id SET DEFAULT nextval('public._pages_v_blocks_contrast_comparison_pairs_id_seq'::regclass);


--
-- Name: _pages_v_blocks_extension_example id; Type: DEFAULT; Schema: handbook_bootstrap_repro_2; Owner: -
--

ALTER TABLE ONLY public._pages_v_blocks_extension_example ALTER COLUMN id SET DEFAULT nextval('public._pages_v_blocks_extension_example_id_seq'::regclass);


--
-- Name: _pages_v_blocks_external_embed id; Type: DEFAULT; Schema: handbook_bootstrap_repro_2; Owner: -
--

ALTER TABLE ONLY public._pages_v_blocks_external_embed ALTER COLUMN id SET DEFAULT nextval('public._pages_v_blocks_external_embed_id_seq'::regclass);


--
-- Name: _pages_v_blocks_guideline id; Type: DEFAULT; Schema: handbook_bootstrap_repro_2; Owner: -
--

ALTER TABLE ONLY public._pages_v_blocks_guideline ALTER COLUMN id SET DEFAULT nextval('public._pages_v_blocks_guideline_id_seq'::regclass);


--
-- Name: _pages_v_blocks_layout_specimen id; Type: DEFAULT; Schema: handbook_bootstrap_repro_2; Owner: -
--

ALTER TABLE ONLY public._pages_v_blocks_layout_specimen ALTER COLUMN id SET DEFAULT nextval('public._pages_v_blocks_layout_specimen_id_seq'::regclass);


--
-- Name: _pages_v_blocks_layout_specimen_regions id; Type: DEFAULT; Schema: handbook_bootstrap_repro_2; Owner: -
--

ALTER TABLE ONLY public._pages_v_blocks_layout_specimen_regions ALTER COLUMN id SET DEFAULT nextval('public._pages_v_blocks_layout_specimen_regions_id_seq'::regclass);


--
-- Name: _pages_v_blocks_message_comparison id; Type: DEFAULT; Schema: handbook_bootstrap_repro_2; Owner: -
--

ALTER TABLE ONLY public._pages_v_blocks_message_comparison ALTER COLUMN id SET DEFAULT nextval('public._pages_v_blocks_message_comparison_id_seq'::regclass);


--
-- Name: _pages_v_blocks_message_comparison_items id; Type: DEFAULT; Schema: handbook_bootstrap_repro_2; Owner: -
--

ALTER TABLE ONLY public._pages_v_blocks_message_comparison_items ALTER COLUMN id SET DEFAULT nextval('public._pages_v_blocks_message_comparison_items_id_seq'::regclass);


--
-- Name: _pages_v_blocks_presentation_card id; Type: DEFAULT; Schema: handbook_bootstrap_repro_2; Owner: -
--

ALTER TABLE ONLY public._pages_v_blocks_presentation_card ALTER COLUMN id SET DEFAULT nextval('public._pages_v_blocks_presentation_card_id_seq'::regclass);


--
-- Name: _pages_v_blocks_spacing_example id; Type: DEFAULT; Schema: handbook_bootstrap_repro_2; Owner: -
--

ALTER TABLE ONLY public._pages_v_blocks_spacing_example ALTER COLUMN id SET DEFAULT nextval('public._pages_v_blocks_spacing_example_id_seq'::regclass);


--
-- Name: _pages_v_blocks_spacing_example_groups id; Type: DEFAULT; Schema: handbook_bootstrap_repro_2; Owner: -
--

ALTER TABLE ONLY public._pages_v_blocks_spacing_example_groups ALTER COLUMN id SET DEFAULT nextval('public._pages_v_blocks_spacing_example_groups_id_seq'::regclass);


--
-- Name: _pages_v_blocks_spacing_scale id; Type: DEFAULT; Schema: handbook_bootstrap_repro_2; Owner: -
--

ALTER TABLE ONLY public._pages_v_blocks_spacing_scale ALTER COLUMN id SET DEFAULT nextval('public._pages_v_blocks_spacing_scale_id_seq'::regclass);


--
-- Name: _pages_v_blocks_spacing_scale_steps id; Type: DEFAULT; Schema: handbook_bootstrap_repro_2; Owner: -
--

ALTER TABLE ONLY public._pages_v_blocks_spacing_scale_steps ALTER COLUMN id SET DEFAULT nextval('public._pages_v_blocks_spacing_scale_steps_id_seq'::regclass);


--
-- Name: _pages_v_blocks_study id; Type: DEFAULT; Schema: handbook_bootstrap_repro_2; Owner: -
--

ALTER TABLE ONLY public._pages_v_blocks_study ALTER COLUMN id SET DEFAULT nextval('public._pages_v_blocks_study_id_seq'::regclass);


--
-- Name: _pages_v_blocks_text id; Type: DEFAULT; Schema: handbook_bootstrap_repro_2; Owner: -
--

ALTER TABLE ONLY public._pages_v_blocks_text ALTER COLUMN id SET DEFAULT nextval('public._pages_v_blocks_text_id_seq'::regclass);


--
-- Name: _pages_v_blocks_typography_specimen id; Type: DEFAULT; Schema: handbook_bootstrap_repro_2; Owner: -
--

ALTER TABLE ONLY public._pages_v_blocks_typography_specimen ALTER COLUMN id SET DEFAULT nextval('public._pages_v_blocks_typography_specimen_id_seq'::regclass);


--
-- Name: _pages_v_blocks_typography_specimen_samples id; Type: DEFAULT; Schema: handbook_bootstrap_repro_2; Owner: -
--

ALTER TABLE ONLY public._pages_v_blocks_typography_specimen_samples ALTER COLUMN id SET DEFAULT nextval('public._pages_v_blocks_typography_specimen_samples_id_seq'::regclass);


--
-- Name: _pages_v_blocks_workflow_study id; Type: DEFAULT; Schema: handbook_bootstrap_repro_2; Owner: -
--

ALTER TABLE ONLY public._pages_v_blocks_workflow_study ALTER COLUMN id SET DEFAULT nextval('public._pages_v_blocks_workflow_study_id_seq'::regclass);


--
-- Name: _pages_v_blocks_workflow_study_steps id; Type: DEFAULT; Schema: handbook_bootstrap_repro_2; Owner: -
--

ALTER TABLE ONLY public._pages_v_blocks_workflow_study_steps ALTER COLUMN id SET DEFAULT nextval('public._pages_v_blocks_workflow_study_steps_id_seq'::regclass);


--
-- Name: _pages_v_version_external_links id; Type: DEFAULT; Schema: handbook_bootstrap_repro_2; Owner: -
--

ALTER TABLE ONLY public._pages_v_version_external_links ALTER COLUMN id SET DEFAULT nextval('public._pages_v_version_external_links_id_seq'::regclass);


--
-- Name: _system_module_configurations_v id; Type: DEFAULT; Schema: handbook_bootstrap_repro_2; Owner: -
--

ALTER TABLE ONLY public._system_module_configurations_v ALTER COLUMN id SET DEFAULT nextval('public._system_module_configurations_v_id_seq'::regclass);


--
-- Name: _system_module_configurations_v_version_modules id; Type: DEFAULT; Schema: handbook_bootstrap_repro_2; Owner: -
--

ALTER TABLE ONLY public._system_module_configurations_v_version_modules ALTER COLUMN id SET DEFAULT nextval('public._system_module_configurations_v_version_modules_id_seq'::regclass);


--
-- Name: contract_asset_sets id; Type: DEFAULT; Schema: handbook_bootstrap_repro_2; Owner: -
--

ALTER TABLE ONLY public.contract_asset_sets ALTER COLUMN id SET DEFAULT nextval('public.contract_asset_sets_id_seq'::regclass);


--
-- Name: contract_bindings id; Type: DEFAULT; Schema: handbook_bootstrap_repro_2; Owner: -
--

ALTER TABLE ONLY public.contract_bindings ALTER COLUMN id SET DEFAULT nextval('public.contract_bindings_id_seq'::regclass);


--
-- Name: design_systems id; Type: DEFAULT; Schema: handbook_bootstrap_repro_2; Owner: -
--

ALTER TABLE ONLY public.design_systems ALTER COLUMN id SET DEFAULT nextval('public.design_systems_id_seq'::regclass);


--
-- Name: extension_origin_blocks id; Type: DEFAULT; Schema: handbook_bootstrap_repro_2; Owner: -
--

ALTER TABLE ONLY public.extension_origin_blocks ALTER COLUMN id SET DEFAULT nextval('public.extension_origin_blocks_id_seq'::regclass);


--
-- Name: extension_origins id; Type: DEFAULT; Schema: handbook_bootstrap_repro_2; Owner: -
--

ALTER TABLE ONLY public.extension_origins ALTER COLUMN id SET DEFAULT nextval('public.extension_origins_id_seq'::regclass);


--
-- Name: implementations id; Type: DEFAULT; Schema: handbook_bootstrap_repro_2; Owner: -
--

ALTER TABLE ONLY public.implementations ALTER COLUMN id SET DEFAULT nextval('public.implementations_id_seq'::regclass);


--
-- Name: implementations_contexts id; Type: DEFAULT; Schema: handbook_bootstrap_repro_2; Owner: -
--

ALTER TABLE ONLY public.implementations_contexts ALTER COLUMN id SET DEFAULT nextval('public.implementations_contexts_id_seq'::regclass);


--
-- Name: media id; Type: DEFAULT; Schema: handbook_bootstrap_repro_2; Owner: -
--

ALTER TABLE ONLY public.media ALTER COLUMN id SET DEFAULT nextval('public.media_id_seq'::regclass);


--
-- Name: pages id; Type: DEFAULT; Schema: handbook_bootstrap_repro_2; Owner: -
--

ALTER TABLE ONLY public.pages ALTER COLUMN id SET DEFAULT nextval('public.pages_id_seq'::regclass);


--
-- Name: payload_kv id; Type: DEFAULT; Schema: handbook_bootstrap_repro_2; Owner: -
--

ALTER TABLE ONLY public.payload_kv ALTER COLUMN id SET DEFAULT nextval('public.payload_kv_id_seq'::regclass);


--
-- Name: payload_locked_documents id; Type: DEFAULT; Schema: handbook_bootstrap_repro_2; Owner: -
--

ALTER TABLE ONLY public.payload_locked_documents ALTER COLUMN id SET DEFAULT nextval('public.payload_locked_documents_id_seq'::regclass);


--
-- Name: payload_locked_documents_rels id; Type: DEFAULT; Schema: handbook_bootstrap_repro_2; Owner: -
--

ALTER TABLE ONLY public.payload_locked_documents_rels ALTER COLUMN id SET DEFAULT nextval('public.payload_locked_documents_rels_id_seq'::regclass);


--
-- Name: payload_migrations id; Type: DEFAULT; Schema: handbook_bootstrap_repro_2; Owner: -
--

ALTER TABLE ONLY public.payload_migrations ALTER COLUMN id SET DEFAULT nextval('public.payload_migrations_id_seq'::regclass);


--
-- Name: payload_preferences id; Type: DEFAULT; Schema: handbook_bootstrap_repro_2; Owner: -
--

ALTER TABLE ONLY public.payload_preferences ALTER COLUMN id SET DEFAULT nextval('public.payload_preferences_id_seq'::regclass);


--
-- Name: payload_preferences_rels id; Type: DEFAULT; Schema: handbook_bootstrap_repro_2; Owner: -
--

ALTER TABLE ONLY public.payload_preferences_rels ALTER COLUMN id SET DEFAULT nextval('public.payload_preferences_rels_id_seq'::regclass);


--
-- Name: publication_events id; Type: DEFAULT; Schema: handbook_bootstrap_repro_2; Owner: -
--

ALTER TABLE ONLY public.publication_events ALTER COLUMN id SET DEFAULT nextval('public.publication_events_id_seq'::regclass);


--
-- Name: system_module_configurations id; Type: DEFAULT; Schema: handbook_bootstrap_repro_2; Owner: -
--

ALTER TABLE ONLY public.system_module_configurations ALTER COLUMN id SET DEFAULT nextval('public.system_module_configurations_id_seq'::regclass);


--
-- Name: users id; Type: DEFAULT; Schema: handbook_bootstrap_repro_2; Owner: -
--

ALTER TABLE ONLY public.users ALTER COLUMN id SET DEFAULT nextval('public.users_id_seq'::regclass);


--
-- Name: _implementations_v _implementations_v_pkey; Type: CONSTRAINT; Schema: handbook_bootstrap_repro_2; Owner: -
--

ALTER TABLE ONLY public._implementations_v
    ADD CONSTRAINT _implementations_v_pkey PRIMARY KEY (id);


--
-- Name: _implementations_v_version_contexts _implementations_v_version_contexts_pkey; Type: CONSTRAINT; Schema: handbook_bootstrap_repro_2; Owner: -
--

ALTER TABLE ONLY public._implementations_v_version_contexts
    ADD CONSTRAINT _implementations_v_version_contexts_pkey PRIMARY KEY (id);


--
-- Name: _pages_v_blocks_color_palette_colors _pages_v_blocks_color_palette_colors_pkey; Type: CONSTRAINT; Schema: handbook_bootstrap_repro_2; Owner: -
--

ALTER TABLE ONLY public._pages_v_blocks_color_palette_colors
    ADD CONSTRAINT _pages_v_blocks_color_palette_colors_pkey PRIMARY KEY (id);


--
-- Name: _pages_v_blocks_color_palette _pages_v_blocks_color_palette_pkey; Type: CONSTRAINT; Schema: handbook_bootstrap_repro_2; Owner: -
--

ALTER TABLE ONLY public._pages_v_blocks_color_palette
    ADD CONSTRAINT _pages_v_blocks_color_palette_pkey PRIMARY KEY (id);


--
-- Name: _pages_v_blocks_component_specimen _pages_v_blocks_component_specimen_pkey; Type: CONSTRAINT; Schema: handbook_bootstrap_repro_2; Owner: -
--

ALTER TABLE ONLY public._pages_v_blocks_component_specimen
    ADD CONSTRAINT _pages_v_blocks_component_specimen_pkey PRIMARY KEY (id);


--
-- Name: _pages_v_blocks_component_specimen_samples _pages_v_blocks_component_specimen_samples_pkey; Type: CONSTRAINT; Schema: handbook_bootstrap_repro_2; Owner: -
--

ALTER TABLE ONLY public._pages_v_blocks_component_specimen_samples
    ADD CONSTRAINT _pages_v_blocks_component_specimen_samples_pkey PRIMARY KEY (id);


--
-- Name: _pages_v_blocks_component_study _pages_v_blocks_component_study_pkey; Type: CONSTRAINT; Schema: handbook_bootstrap_repro_2; Owner: -
--

ALTER TABLE ONLY public._pages_v_blocks_component_study
    ADD CONSTRAINT _pages_v_blocks_component_study_pkey PRIMARY KEY (id);


--
-- Name: _pages_v_blocks_contrast_comparison_pairs _pages_v_blocks_contrast_comparison_pairs_pkey; Type: CONSTRAINT; Schema: handbook_bootstrap_repro_2; Owner: -
--

ALTER TABLE ONLY public._pages_v_blocks_contrast_comparison_pairs
    ADD CONSTRAINT _pages_v_blocks_contrast_comparison_pairs_pkey PRIMARY KEY (id);


--
-- Name: _pages_v_blocks_contrast_comparison _pages_v_blocks_contrast_comparison_pkey; Type: CONSTRAINT; Schema: handbook_bootstrap_repro_2; Owner: -
--

ALTER TABLE ONLY public._pages_v_blocks_contrast_comparison
    ADD CONSTRAINT _pages_v_blocks_contrast_comparison_pkey PRIMARY KEY (id);


--
-- Name: _pages_v_blocks_extension_example _pages_v_blocks_extension_example_pkey; Type: CONSTRAINT; Schema: handbook_bootstrap_repro_2; Owner: -
--

ALTER TABLE ONLY public._pages_v_blocks_extension_example
    ADD CONSTRAINT _pages_v_blocks_extension_example_pkey PRIMARY KEY (id);


--
-- Name: _pages_v_blocks_external_embed _pages_v_blocks_external_embed_pkey; Type: CONSTRAINT; Schema: handbook_bootstrap_repro_2; Owner: -
--

ALTER TABLE ONLY public._pages_v_blocks_external_embed
    ADD CONSTRAINT _pages_v_blocks_external_embed_pkey PRIMARY KEY (id);


--
-- Name: _pages_v_blocks_guideline _pages_v_blocks_guideline_pkey; Type: CONSTRAINT; Schema: handbook_bootstrap_repro_2; Owner: -
--

ALTER TABLE ONLY public._pages_v_blocks_guideline
    ADD CONSTRAINT _pages_v_blocks_guideline_pkey PRIMARY KEY (id);


--
-- Name: _pages_v_blocks_layout_specimen _pages_v_blocks_layout_specimen_pkey; Type: CONSTRAINT; Schema: handbook_bootstrap_repro_2; Owner: -
--

ALTER TABLE ONLY public._pages_v_blocks_layout_specimen
    ADD CONSTRAINT _pages_v_blocks_layout_specimen_pkey PRIMARY KEY (id);


--
-- Name: _pages_v_blocks_layout_specimen_regions _pages_v_blocks_layout_specimen_regions_pkey; Type: CONSTRAINT; Schema: handbook_bootstrap_repro_2; Owner: -
--

ALTER TABLE ONLY public._pages_v_blocks_layout_specimen_regions
    ADD CONSTRAINT _pages_v_blocks_layout_specimen_regions_pkey PRIMARY KEY (id);


--
-- Name: _pages_v_blocks_message_comparison_items _pages_v_blocks_message_comparison_items_pkey; Type: CONSTRAINT; Schema: handbook_bootstrap_repro_2; Owner: -
--

ALTER TABLE ONLY public._pages_v_blocks_message_comparison_items
    ADD CONSTRAINT _pages_v_blocks_message_comparison_items_pkey PRIMARY KEY (id);


--
-- Name: _pages_v_blocks_message_comparison _pages_v_blocks_message_comparison_pkey; Type: CONSTRAINT; Schema: handbook_bootstrap_repro_2; Owner: -
--

ALTER TABLE ONLY public._pages_v_blocks_message_comparison
    ADD CONSTRAINT _pages_v_blocks_message_comparison_pkey PRIMARY KEY (id);


--
-- Name: _pages_v_blocks_presentation_card _pages_v_blocks_presentation_card_pkey; Type: CONSTRAINT; Schema: handbook_bootstrap_repro_2; Owner: -
--

ALTER TABLE ONLY public._pages_v_blocks_presentation_card
    ADD CONSTRAINT _pages_v_blocks_presentation_card_pkey PRIMARY KEY (id);


--
-- Name: _pages_v_blocks_spacing_example_groups _pages_v_blocks_spacing_example_groups_pkey; Type: CONSTRAINT; Schema: handbook_bootstrap_repro_2; Owner: -
--

ALTER TABLE ONLY public._pages_v_blocks_spacing_example_groups
    ADD CONSTRAINT _pages_v_blocks_spacing_example_groups_pkey PRIMARY KEY (id);


--
-- Name: _pages_v_blocks_spacing_example _pages_v_blocks_spacing_example_pkey; Type: CONSTRAINT; Schema: handbook_bootstrap_repro_2; Owner: -
--

ALTER TABLE ONLY public._pages_v_blocks_spacing_example
    ADD CONSTRAINT _pages_v_blocks_spacing_example_pkey PRIMARY KEY (id);


--
-- Name: _pages_v_blocks_spacing_scale _pages_v_blocks_spacing_scale_pkey; Type: CONSTRAINT; Schema: handbook_bootstrap_repro_2; Owner: -
--

ALTER TABLE ONLY public._pages_v_blocks_spacing_scale
    ADD CONSTRAINT _pages_v_blocks_spacing_scale_pkey PRIMARY KEY (id);


--
-- Name: _pages_v_blocks_spacing_scale_steps _pages_v_blocks_spacing_scale_steps_pkey; Type: CONSTRAINT; Schema: handbook_bootstrap_repro_2; Owner: -
--

ALTER TABLE ONLY public._pages_v_blocks_spacing_scale_steps
    ADD CONSTRAINT _pages_v_blocks_spacing_scale_steps_pkey PRIMARY KEY (id);


--
-- Name: _pages_v_blocks_study _pages_v_blocks_study_pkey; Type: CONSTRAINT; Schema: handbook_bootstrap_repro_2; Owner: -
--

ALTER TABLE ONLY public._pages_v_blocks_study
    ADD CONSTRAINT _pages_v_blocks_study_pkey PRIMARY KEY (id);


--
-- Name: _pages_v_blocks_text _pages_v_blocks_text_pkey; Type: CONSTRAINT; Schema: handbook_bootstrap_repro_2; Owner: -
--

ALTER TABLE ONLY public._pages_v_blocks_text
    ADD CONSTRAINT _pages_v_blocks_text_pkey PRIMARY KEY (id);


--
-- Name: _pages_v_blocks_typography_specimen _pages_v_blocks_typography_specimen_pkey; Type: CONSTRAINT; Schema: handbook_bootstrap_repro_2; Owner: -
--

ALTER TABLE ONLY public._pages_v_blocks_typography_specimen
    ADD CONSTRAINT _pages_v_blocks_typography_specimen_pkey PRIMARY KEY (id);


--
-- Name: _pages_v_blocks_typography_specimen_samples _pages_v_blocks_typography_specimen_samples_pkey; Type: CONSTRAINT; Schema: handbook_bootstrap_repro_2; Owner: -
--

ALTER TABLE ONLY public._pages_v_blocks_typography_specimen_samples
    ADD CONSTRAINT _pages_v_blocks_typography_specimen_samples_pkey PRIMARY KEY (id);


--
-- Name: _pages_v_blocks_workflow_study _pages_v_blocks_workflow_study_pkey; Type: CONSTRAINT; Schema: handbook_bootstrap_repro_2; Owner: -
--

ALTER TABLE ONLY public._pages_v_blocks_workflow_study
    ADD CONSTRAINT _pages_v_blocks_workflow_study_pkey PRIMARY KEY (id);


--
-- Name: _pages_v_blocks_workflow_study_steps _pages_v_blocks_workflow_study_steps_pkey; Type: CONSTRAINT; Schema: handbook_bootstrap_repro_2; Owner: -
--

ALTER TABLE ONLY public._pages_v_blocks_workflow_study_steps
    ADD CONSTRAINT _pages_v_blocks_workflow_study_steps_pkey PRIMARY KEY (id);


--
-- Name: _pages_v _pages_v_pkey; Type: CONSTRAINT; Schema: handbook_bootstrap_repro_2; Owner: -
--

ALTER TABLE ONLY public._pages_v
    ADD CONSTRAINT _pages_v_pkey PRIMARY KEY (id);


--
-- Name: _pages_v_version_external_links _pages_v_version_external_links_pkey; Type: CONSTRAINT; Schema: handbook_bootstrap_repro_2; Owner: -
--

ALTER TABLE ONLY public._pages_v_version_external_links
    ADD CONSTRAINT _pages_v_version_external_links_pkey PRIMARY KEY (id);


--
-- Name: _system_module_configurations_v _system_module_configurations_v_pkey; Type: CONSTRAINT; Schema: handbook_bootstrap_repro_2; Owner: -
--

ALTER TABLE ONLY public._system_module_configurations_v
    ADD CONSTRAINT _system_module_configurations_v_pkey PRIMARY KEY (id);


--
-- Name: _system_module_configurations_v_version_modules _system_module_configurations_v_version_modules_pkey; Type: CONSTRAINT; Schema: handbook_bootstrap_repro_2; Owner: -
--

ALTER TABLE ONLY public._system_module_configurations_v_version_modules
    ADD CONSTRAINT _system_module_configurations_v_version_modules_pkey PRIMARY KEY (id);


--
-- Name: contract_asset_sets contract_asset_sets_pkey; Type: CONSTRAINT; Schema: handbook_bootstrap_repro_2; Owner: -
--

ALTER TABLE ONLY public.contract_asset_sets
    ADD CONSTRAINT contract_asset_sets_pkey PRIMARY KEY (id);


--
-- Name: contract_bindings contract_bindings_pkey; Type: CONSTRAINT; Schema: handbook_bootstrap_repro_2; Owner: -
--

ALTER TABLE ONLY public.contract_bindings
    ADD CONSTRAINT contract_bindings_pkey PRIMARY KEY (id);


--
-- Name: design_systems_component_release_libraries design_systems_component_release_libraries_pkey; Type: CONSTRAINT; Schema: handbook_bootstrap_repro_2; Owner: -
--

ALTER TABLE ONLY public.design_systems_component_release_libraries
    ADD CONSTRAINT design_systems_component_release_libraries_pkey PRIMARY KEY (id);


--
-- Name: design_systems design_systems_pkey; Type: CONSTRAINT; Schema: handbook_bootstrap_repro_2; Owner: -
--

ALTER TABLE ONLY public.design_systems
    ADD CONSTRAINT design_systems_pkey PRIMARY KEY (id);


--
-- Name: extension_origin_blocks extension_origin_blocks_pkey; Type: CONSTRAINT; Schema: handbook_bootstrap_repro_2; Owner: -
--

ALTER TABLE ONLY public.extension_origin_blocks
    ADD CONSTRAINT extension_origin_blocks_pkey PRIMARY KEY (id);


--
-- Name: extension_origins extension_origins_pkey; Type: CONSTRAINT; Schema: handbook_bootstrap_repro_2; Owner: -
--

ALTER TABLE ONLY public.extension_origins
    ADD CONSTRAINT extension_origins_pkey PRIMARY KEY (id);


--
-- Name: implementations_contexts implementations_contexts_pkey; Type: CONSTRAINT; Schema: handbook_bootstrap_repro_2; Owner: -
--

ALTER TABLE ONLY public.implementations_contexts
    ADD CONSTRAINT implementations_contexts_pkey PRIMARY KEY (id);


--
-- Name: implementations implementations_pkey; Type: CONSTRAINT; Schema: handbook_bootstrap_repro_2; Owner: -
--

ALTER TABLE ONLY public.implementations
    ADD CONSTRAINT implementations_pkey PRIMARY KEY (id);


--
-- Name: media media_pkey; Type: CONSTRAINT; Schema: handbook_bootstrap_repro_2; Owner: -
--

ALTER TABLE ONLY public.media
    ADD CONSTRAINT media_pkey PRIMARY KEY (id);


--
-- Name: pages_blocks_color_palette_colors pages_blocks_color_palette_colors_pkey; Type: CONSTRAINT; Schema: handbook_bootstrap_repro_2; Owner: -
--

ALTER TABLE ONLY public.pages_blocks_color_palette_colors
    ADD CONSTRAINT pages_blocks_color_palette_colors_pkey PRIMARY KEY (id);


--
-- Name: pages_blocks_color_palette pages_blocks_color_palette_pkey; Type: CONSTRAINT; Schema: handbook_bootstrap_repro_2; Owner: -
--

ALTER TABLE ONLY public.pages_blocks_color_palette
    ADD CONSTRAINT pages_blocks_color_palette_pkey PRIMARY KEY (id);


--
-- Name: pages_blocks_component_specimen pages_blocks_component_specimen_pkey; Type: CONSTRAINT; Schema: handbook_bootstrap_repro_2; Owner: -
--

ALTER TABLE ONLY public.pages_blocks_component_specimen
    ADD CONSTRAINT pages_blocks_component_specimen_pkey PRIMARY KEY (id);


--
-- Name: pages_blocks_component_specimen_samples pages_blocks_component_specimen_samples_pkey; Type: CONSTRAINT; Schema: handbook_bootstrap_repro_2; Owner: -
--

ALTER TABLE ONLY public.pages_blocks_component_specimen_samples
    ADD CONSTRAINT pages_blocks_component_specimen_samples_pkey PRIMARY KEY (id);


--
-- Name: pages_blocks_component_study pages_blocks_component_study_pkey; Type: CONSTRAINT; Schema: handbook_bootstrap_repro_2; Owner: -
--

ALTER TABLE ONLY public.pages_blocks_component_study
    ADD CONSTRAINT pages_blocks_component_study_pkey PRIMARY KEY (id);


--
-- Name: pages_blocks_contrast_comparison_pairs pages_blocks_contrast_comparison_pairs_pkey; Type: CONSTRAINT; Schema: handbook_bootstrap_repro_2; Owner: -
--

ALTER TABLE ONLY public.pages_blocks_contrast_comparison_pairs
    ADD CONSTRAINT pages_blocks_contrast_comparison_pairs_pkey PRIMARY KEY (id);


--
-- Name: pages_blocks_contrast_comparison pages_blocks_contrast_comparison_pkey; Type: CONSTRAINT; Schema: handbook_bootstrap_repro_2; Owner: -
--

ALTER TABLE ONLY public.pages_blocks_contrast_comparison
    ADD CONSTRAINT pages_blocks_contrast_comparison_pkey PRIMARY KEY (id);


--
-- Name: pages_blocks_extension_example pages_blocks_extension_example_pkey; Type: CONSTRAINT; Schema: handbook_bootstrap_repro_2; Owner: -
--

ALTER TABLE ONLY public.pages_blocks_extension_example
    ADD CONSTRAINT pages_blocks_extension_example_pkey PRIMARY KEY (id);


--
-- Name: pages_blocks_external_embed pages_blocks_external_embed_pkey; Type: CONSTRAINT; Schema: handbook_bootstrap_repro_2; Owner: -
--

ALTER TABLE ONLY public.pages_blocks_external_embed
    ADD CONSTRAINT pages_blocks_external_embed_pkey PRIMARY KEY (id);


--
-- Name: pages_blocks_guideline pages_blocks_guideline_pkey; Type: CONSTRAINT; Schema: handbook_bootstrap_repro_2; Owner: -
--

ALTER TABLE ONLY public.pages_blocks_guideline
    ADD CONSTRAINT pages_blocks_guideline_pkey PRIMARY KEY (id);


--
-- Name: pages_blocks_layout_specimen pages_blocks_layout_specimen_pkey; Type: CONSTRAINT; Schema: handbook_bootstrap_repro_2; Owner: -
--

ALTER TABLE ONLY public.pages_blocks_layout_specimen
    ADD CONSTRAINT pages_blocks_layout_specimen_pkey PRIMARY KEY (id);


--
-- Name: pages_blocks_layout_specimen_regions pages_blocks_layout_specimen_regions_pkey; Type: CONSTRAINT; Schema: handbook_bootstrap_repro_2; Owner: -
--

ALTER TABLE ONLY public.pages_blocks_layout_specimen_regions
    ADD CONSTRAINT pages_blocks_layout_specimen_regions_pkey PRIMARY KEY (id);


--
-- Name: pages_blocks_message_comparison_items pages_blocks_message_comparison_items_pkey; Type: CONSTRAINT; Schema: handbook_bootstrap_repro_2; Owner: -
--

ALTER TABLE ONLY public.pages_blocks_message_comparison_items
    ADD CONSTRAINT pages_blocks_message_comparison_items_pkey PRIMARY KEY (id);


--
-- Name: pages_blocks_message_comparison pages_blocks_message_comparison_pkey; Type: CONSTRAINT; Schema: handbook_bootstrap_repro_2; Owner: -
--

ALTER TABLE ONLY public.pages_blocks_message_comparison
    ADD CONSTRAINT pages_blocks_message_comparison_pkey PRIMARY KEY (id);


--
-- Name: pages_blocks_presentation_card pages_blocks_presentation_card_pkey; Type: CONSTRAINT; Schema: handbook_bootstrap_repro_2; Owner: -
--

ALTER TABLE ONLY public.pages_blocks_presentation_card
    ADD CONSTRAINT pages_blocks_presentation_card_pkey PRIMARY KEY (id);


--
-- Name: pages_blocks_spacing_example_groups pages_blocks_spacing_example_groups_pkey; Type: CONSTRAINT; Schema: handbook_bootstrap_repro_2; Owner: -
--

ALTER TABLE ONLY public.pages_blocks_spacing_example_groups
    ADD CONSTRAINT pages_blocks_spacing_example_groups_pkey PRIMARY KEY (id);


--
-- Name: pages_blocks_spacing_example pages_blocks_spacing_example_pkey; Type: CONSTRAINT; Schema: handbook_bootstrap_repro_2; Owner: -
--

ALTER TABLE ONLY public.pages_blocks_spacing_example
    ADD CONSTRAINT pages_blocks_spacing_example_pkey PRIMARY KEY (id);


--
-- Name: pages_blocks_spacing_scale pages_blocks_spacing_scale_pkey; Type: CONSTRAINT; Schema: handbook_bootstrap_repro_2; Owner: -
--

ALTER TABLE ONLY public.pages_blocks_spacing_scale
    ADD CONSTRAINT pages_blocks_spacing_scale_pkey PRIMARY KEY (id);


--
-- Name: pages_blocks_spacing_scale_steps pages_blocks_spacing_scale_steps_pkey; Type: CONSTRAINT; Schema: handbook_bootstrap_repro_2; Owner: -
--

ALTER TABLE ONLY public.pages_blocks_spacing_scale_steps
    ADD CONSTRAINT pages_blocks_spacing_scale_steps_pkey PRIMARY KEY (id);


--
-- Name: pages_blocks_study pages_blocks_study_pkey; Type: CONSTRAINT; Schema: handbook_bootstrap_repro_2; Owner: -
--

ALTER TABLE ONLY public.pages_blocks_study
    ADD CONSTRAINT pages_blocks_study_pkey PRIMARY KEY (id);


--
-- Name: pages_blocks_text pages_blocks_text_pkey; Type: CONSTRAINT; Schema: handbook_bootstrap_repro_2; Owner: -
--

ALTER TABLE ONLY public.pages_blocks_text
    ADD CONSTRAINT pages_blocks_text_pkey PRIMARY KEY (id);


--
-- Name: pages_blocks_typography_specimen pages_blocks_typography_specimen_pkey; Type: CONSTRAINT; Schema: handbook_bootstrap_repro_2; Owner: -
--

ALTER TABLE ONLY public.pages_blocks_typography_specimen
    ADD CONSTRAINT pages_blocks_typography_specimen_pkey PRIMARY KEY (id);


--
-- Name: pages_blocks_typography_specimen_samples pages_blocks_typography_specimen_samples_pkey; Type: CONSTRAINT; Schema: handbook_bootstrap_repro_2; Owner: -
--

ALTER TABLE ONLY public.pages_blocks_typography_specimen_samples
    ADD CONSTRAINT pages_blocks_typography_specimen_samples_pkey PRIMARY KEY (id);


--
-- Name: pages_blocks_workflow_study pages_blocks_workflow_study_pkey; Type: CONSTRAINT; Schema: handbook_bootstrap_repro_2; Owner: -
--

ALTER TABLE ONLY public.pages_blocks_workflow_study
    ADD CONSTRAINT pages_blocks_workflow_study_pkey PRIMARY KEY (id);


--
-- Name: pages_blocks_workflow_study_steps pages_blocks_workflow_study_steps_pkey; Type: CONSTRAINT; Schema: handbook_bootstrap_repro_2; Owner: -
--

ALTER TABLE ONLY public.pages_blocks_workflow_study_steps
    ADD CONSTRAINT pages_blocks_workflow_study_steps_pkey PRIMARY KEY (id);


--
-- Name: pages_external_links pages_external_links_pkey; Type: CONSTRAINT; Schema: handbook_bootstrap_repro_2; Owner: -
--

ALTER TABLE ONLY public.pages_external_links
    ADD CONSTRAINT pages_external_links_pkey PRIMARY KEY (id);


--
-- Name: pages pages_pkey; Type: CONSTRAINT; Schema: handbook_bootstrap_repro_2; Owner: -
--

ALTER TABLE ONLY public.pages
    ADD CONSTRAINT pages_pkey PRIMARY KEY (id);


--
-- Name: payload_kv payload_kv_pkey; Type: CONSTRAINT; Schema: handbook_bootstrap_repro_2; Owner: -
--

ALTER TABLE ONLY public.payload_kv
    ADD CONSTRAINT payload_kv_pkey PRIMARY KEY (id);


--
-- Name: payload_locked_documents payload_locked_documents_pkey; Type: CONSTRAINT; Schema: handbook_bootstrap_repro_2; Owner: -
--

ALTER TABLE ONLY public.payload_locked_documents
    ADD CONSTRAINT payload_locked_documents_pkey PRIMARY KEY (id);


--
-- Name: payload_locked_documents_rels payload_locked_documents_rels_pkey; Type: CONSTRAINT; Schema: handbook_bootstrap_repro_2; Owner: -
--

ALTER TABLE ONLY public.payload_locked_documents_rels
    ADD CONSTRAINT payload_locked_documents_rels_pkey PRIMARY KEY (id);


--
-- Name: payload_migrations payload_migrations_pkey; Type: CONSTRAINT; Schema: handbook_bootstrap_repro_2; Owner: -
--

ALTER TABLE ONLY public.payload_migrations
    ADD CONSTRAINT payload_migrations_pkey PRIMARY KEY (id);


--
-- Name: payload_preferences payload_preferences_pkey; Type: CONSTRAINT; Schema: handbook_bootstrap_repro_2; Owner: -
--

ALTER TABLE ONLY public.payload_preferences
    ADD CONSTRAINT payload_preferences_pkey PRIMARY KEY (id);


--
-- Name: payload_preferences_rels payload_preferences_rels_pkey; Type: CONSTRAINT; Schema: handbook_bootstrap_repro_2; Owner: -
--

ALTER TABLE ONLY public.payload_preferences_rels
    ADD CONSTRAINT payload_preferences_rels_pkey PRIMARY KEY (id);


--
-- Name: publication_events publication_events_pkey; Type: CONSTRAINT; Schema: handbook_bootstrap_repro_2; Owner: -
--

ALTER TABLE ONLY public.publication_events
    ADD CONSTRAINT publication_events_pkey PRIMARY KEY (id);


--
-- Name: system_module_configurations_modules system_module_configurations_modules_pkey; Type: CONSTRAINT; Schema: handbook_bootstrap_repro_2; Owner: -
--

ALTER TABLE ONLY public.system_module_configurations_modules
    ADD CONSTRAINT system_module_configurations_modules_pkey PRIMARY KEY (id);


--
-- Name: system_module_configurations system_module_configurations_pkey; Type: CONSTRAINT; Schema: handbook_bootstrap_repro_2; Owner: -
--

ALTER TABLE ONLY public.system_module_configurations
    ADD CONSTRAINT system_module_configurations_pkey PRIMARY KEY (id);


--
-- Name: users_memberships users_memberships_pkey; Type: CONSTRAINT; Schema: handbook_bootstrap_repro_2; Owner: -
--

ALTER TABLE ONLY public.users_memberships
    ADD CONSTRAINT users_memberships_pkey PRIMARY KEY (id);


--
-- Name: users users_pkey; Type: CONSTRAINT; Schema: handbook_bootstrap_repro_2; Owner: -
--

ALTER TABLE ONLY public.users
    ADD CONSTRAINT users_pkey PRIMARY KEY (id);


--
-- Name: users_sessions users_sessions_pkey; Type: CONSTRAINT; Schema: handbook_bootstrap_repro_2; Owner: -
--

ALTER TABLE ONLY public.users_sessions
    ADD CONSTRAINT users_sessions_pkey PRIMARY KEY (id);


--
-- Name: _implementations_v_created_at_idx; Type: INDEX; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE INDEX _implementations_v_created_at_idx ON public._implementations_v USING btree (created_at);


--
-- Name: _implementations_v_latest_idx; Type: INDEX; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE INDEX _implementations_v_latest_idx ON public._implementations_v USING btree (latest);


--
-- Name: _implementations_v_parent_idx; Type: INDEX; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE INDEX _implementations_v_parent_idx ON public._implementations_v USING btree (parent_id);


--
-- Name: _implementations_v_updated_at_idx; Type: INDEX; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE INDEX _implementations_v_updated_at_idx ON public._implementations_v USING btree (updated_at);


--
-- Name: _implementations_v_version_contexts_order_idx; Type: INDEX; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE INDEX _implementations_v_version_contexts_order_idx ON public._implementations_v_version_contexts USING btree ("order");


--
-- Name: _implementations_v_version_contexts_parent_idx; Type: INDEX; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE INDEX _implementations_v_version_contexts_parent_idx ON public._implementations_v_version_contexts USING btree (parent_id);


--
-- Name: _implementations_v_version_version__status_idx; Type: INDEX; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE INDEX _implementations_v_version_version__status_idx ON public._implementations_v USING btree (version__status);


--
-- Name: _implementations_v_version_version_component_page_idx; Type: INDEX; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE INDEX _implementations_v_version_version_component_page_idx ON public._implementations_v USING btree (version_component_page_id);


--
-- Name: _implementations_v_version_version_created_at_idx; Type: INDEX; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE INDEX _implementations_v_version_version_created_at_idx ON public._implementations_v USING btree (version_created_at);


--
-- Name: _implementations_v_version_version_updated_at_idx; Type: INDEX; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE INDEX _implementations_v_version_version_updated_at_idx ON public._implementations_v USING btree (version_updated_at);


--
-- Name: _pages_v_blocks_color_palette_colors_order_idx; Type: INDEX; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE INDEX _pages_v_blocks_color_palette_colors_order_idx ON public._pages_v_blocks_color_palette_colors USING btree (_order);


--
-- Name: _pages_v_blocks_color_palette_colors_parent_id_idx; Type: INDEX; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE INDEX _pages_v_blocks_color_palette_colors_parent_id_idx ON public._pages_v_blocks_color_palette_colors USING btree (_parent_id);


--
-- Name: _pages_v_blocks_color_palette_order_idx; Type: INDEX; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE INDEX _pages_v_blocks_color_palette_order_idx ON public._pages_v_blocks_color_palette USING btree (_order);


--
-- Name: _pages_v_blocks_color_palette_parent_id_idx; Type: INDEX; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE INDEX _pages_v_blocks_color_palette_parent_id_idx ON public._pages_v_blocks_color_palette USING btree (_parent_id);


--
-- Name: _pages_v_blocks_color_palette_path_idx; Type: INDEX; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE INDEX _pages_v_blocks_color_palette_path_idx ON public._pages_v_blocks_color_palette USING btree (_path);


--
-- Name: _pages_v_blocks_component_specimen_order_idx; Type: INDEX; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE INDEX _pages_v_blocks_component_specimen_order_idx ON public._pages_v_blocks_component_specimen USING btree (_order);


--
-- Name: _pages_v_blocks_component_specimen_parent_id_idx; Type: INDEX; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE INDEX _pages_v_blocks_component_specimen_parent_id_idx ON public._pages_v_blocks_component_specimen USING btree (_parent_id);


--
-- Name: _pages_v_blocks_component_specimen_path_idx; Type: INDEX; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE INDEX _pages_v_blocks_component_specimen_path_idx ON public._pages_v_blocks_component_specimen USING btree (_path);


--
-- Name: _pages_v_blocks_component_specimen_samples_order_idx; Type: INDEX; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE INDEX _pages_v_blocks_component_specimen_samples_order_idx ON public._pages_v_blocks_component_specimen_samples USING btree (_order);


--
-- Name: _pages_v_blocks_component_specimen_samples_parent_id_idx; Type: INDEX; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE INDEX _pages_v_blocks_component_specimen_samples_parent_id_idx ON public._pages_v_blocks_component_specimen_samples USING btree (_parent_id);


--
-- Name: _pages_v_blocks_component_study_order_idx; Type: INDEX; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE INDEX _pages_v_blocks_component_study_order_idx ON public._pages_v_blocks_component_study USING btree (_order);


--
-- Name: _pages_v_blocks_component_study_parent_id_idx; Type: INDEX; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE INDEX _pages_v_blocks_component_study_parent_id_idx ON public._pages_v_blocks_component_study USING btree (_parent_id);


--
-- Name: _pages_v_blocks_component_study_path_idx; Type: INDEX; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE INDEX _pages_v_blocks_component_study_path_idx ON public._pages_v_blocks_component_study USING btree (_path);


--
-- Name: _pages_v_blocks_contrast_comparison_order_idx; Type: INDEX; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE INDEX _pages_v_blocks_contrast_comparison_order_idx ON public._pages_v_blocks_contrast_comparison USING btree (_order);


--
-- Name: _pages_v_blocks_contrast_comparison_pairs_order_idx; Type: INDEX; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE INDEX _pages_v_blocks_contrast_comparison_pairs_order_idx ON public._pages_v_blocks_contrast_comparison_pairs USING btree (_order);


--
-- Name: _pages_v_blocks_contrast_comparison_pairs_parent_id_idx; Type: INDEX; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE INDEX _pages_v_blocks_contrast_comparison_pairs_parent_id_idx ON public._pages_v_blocks_contrast_comparison_pairs USING btree (_parent_id);


--
-- Name: _pages_v_blocks_contrast_comparison_parent_id_idx; Type: INDEX; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE INDEX _pages_v_blocks_contrast_comparison_parent_id_idx ON public._pages_v_blocks_contrast_comparison USING btree (_parent_id);


--
-- Name: _pages_v_blocks_contrast_comparison_path_idx; Type: INDEX; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE INDEX _pages_v_blocks_contrast_comparison_path_idx ON public._pages_v_blocks_contrast_comparison USING btree (_path);


--
-- Name: _pages_v_blocks_extension_example_order_idx; Type: INDEX; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE INDEX _pages_v_blocks_extension_example_order_idx ON public._pages_v_blocks_extension_example USING btree (_order);


--
-- Name: _pages_v_blocks_extension_example_parent_id_idx; Type: INDEX; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE INDEX _pages_v_blocks_extension_example_parent_id_idx ON public._pages_v_blocks_extension_example USING btree (_parent_id);


--
-- Name: _pages_v_blocks_extension_example_path_idx; Type: INDEX; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE INDEX _pages_v_blocks_extension_example_path_idx ON public._pages_v_blocks_extension_example USING btree (_path);


--
-- Name: _pages_v_blocks_external_embed_order_idx; Type: INDEX; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE INDEX _pages_v_blocks_external_embed_order_idx ON public._pages_v_blocks_external_embed USING btree (_order);


--
-- Name: _pages_v_blocks_external_embed_parent_id_idx; Type: INDEX; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE INDEX _pages_v_blocks_external_embed_parent_id_idx ON public._pages_v_blocks_external_embed USING btree (_parent_id);


--
-- Name: _pages_v_blocks_external_embed_path_idx; Type: INDEX; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE INDEX _pages_v_blocks_external_embed_path_idx ON public._pages_v_blocks_external_embed USING btree (_path);


--
-- Name: _pages_v_blocks_guideline_image_idx; Type: INDEX; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE INDEX _pages_v_blocks_guideline_image_idx ON public._pages_v_blocks_guideline USING btree (image_id);


--
-- Name: _pages_v_blocks_guideline_order_idx; Type: INDEX; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE INDEX _pages_v_blocks_guideline_order_idx ON public._pages_v_blocks_guideline USING btree (_order);


--
-- Name: _pages_v_blocks_guideline_parent_id_idx; Type: INDEX; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE INDEX _pages_v_blocks_guideline_parent_id_idx ON public._pages_v_blocks_guideline USING btree (_parent_id);


--
-- Name: _pages_v_blocks_guideline_path_idx; Type: INDEX; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE INDEX _pages_v_blocks_guideline_path_idx ON public._pages_v_blocks_guideline USING btree (_path);


--
-- Name: _pages_v_blocks_layout_specimen_order_idx; Type: INDEX; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE INDEX _pages_v_blocks_layout_specimen_order_idx ON public._pages_v_blocks_layout_specimen USING btree (_order);


--
-- Name: _pages_v_blocks_layout_specimen_parent_id_idx; Type: INDEX; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE INDEX _pages_v_blocks_layout_specimen_parent_id_idx ON public._pages_v_blocks_layout_specimen USING btree (_parent_id);


--
-- Name: _pages_v_blocks_layout_specimen_path_idx; Type: INDEX; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE INDEX _pages_v_blocks_layout_specimen_path_idx ON public._pages_v_blocks_layout_specimen USING btree (_path);


--
-- Name: _pages_v_blocks_layout_specimen_regions_order_idx; Type: INDEX; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE INDEX _pages_v_blocks_layout_specimen_regions_order_idx ON public._pages_v_blocks_layout_specimen_regions USING btree (_order);


--
-- Name: _pages_v_blocks_layout_specimen_regions_parent_id_idx; Type: INDEX; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE INDEX _pages_v_blocks_layout_specimen_regions_parent_id_idx ON public._pages_v_blocks_layout_specimen_regions USING btree (_parent_id);


--
-- Name: _pages_v_blocks_message_comparison_items_order_idx; Type: INDEX; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE INDEX _pages_v_blocks_message_comparison_items_order_idx ON public._pages_v_blocks_message_comparison_items USING btree (_order);


--
-- Name: _pages_v_blocks_message_comparison_items_parent_id_idx; Type: INDEX; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE INDEX _pages_v_blocks_message_comparison_items_parent_id_idx ON public._pages_v_blocks_message_comparison_items USING btree (_parent_id);


--
-- Name: _pages_v_blocks_message_comparison_order_idx; Type: INDEX; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE INDEX _pages_v_blocks_message_comparison_order_idx ON public._pages_v_blocks_message_comparison USING btree (_order);


--
-- Name: _pages_v_blocks_message_comparison_parent_id_idx; Type: INDEX; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE INDEX _pages_v_blocks_message_comparison_parent_id_idx ON public._pages_v_blocks_message_comparison USING btree (_parent_id);


--
-- Name: _pages_v_blocks_message_comparison_path_idx; Type: INDEX; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE INDEX _pages_v_blocks_message_comparison_path_idx ON public._pages_v_blocks_message_comparison USING btree (_path);


--
-- Name: _pages_v_blocks_presentation_card_order_idx; Type: INDEX; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE INDEX _pages_v_blocks_presentation_card_order_idx ON public._pages_v_blocks_presentation_card USING btree (_order);


--
-- Name: _pages_v_blocks_presentation_card_parent_id_idx; Type: INDEX; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE INDEX _pages_v_blocks_presentation_card_parent_id_idx ON public._pages_v_blocks_presentation_card USING btree (_parent_id);


--
-- Name: _pages_v_blocks_presentation_card_path_idx; Type: INDEX; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE INDEX _pages_v_blocks_presentation_card_path_idx ON public._pages_v_blocks_presentation_card USING btree (_path);


--
-- Name: _pages_v_blocks_spacing_example_groups_order_idx; Type: INDEX; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE INDEX _pages_v_blocks_spacing_example_groups_order_idx ON public._pages_v_blocks_spacing_example_groups USING btree (_order);


--
-- Name: _pages_v_blocks_spacing_example_groups_parent_id_idx; Type: INDEX; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE INDEX _pages_v_blocks_spacing_example_groups_parent_id_idx ON public._pages_v_blocks_spacing_example_groups USING btree (_parent_id);


--
-- Name: _pages_v_blocks_spacing_example_order_idx; Type: INDEX; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE INDEX _pages_v_blocks_spacing_example_order_idx ON public._pages_v_blocks_spacing_example USING btree (_order);


--
-- Name: _pages_v_blocks_spacing_example_parent_id_idx; Type: INDEX; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE INDEX _pages_v_blocks_spacing_example_parent_id_idx ON public._pages_v_blocks_spacing_example USING btree (_parent_id);


--
-- Name: _pages_v_blocks_spacing_example_path_idx; Type: INDEX; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE INDEX _pages_v_blocks_spacing_example_path_idx ON public._pages_v_blocks_spacing_example USING btree (_path);


--
-- Name: _pages_v_blocks_spacing_scale_order_idx; Type: INDEX; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE INDEX _pages_v_blocks_spacing_scale_order_idx ON public._pages_v_blocks_spacing_scale USING btree (_order);


--
-- Name: _pages_v_blocks_spacing_scale_parent_id_idx; Type: INDEX; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE INDEX _pages_v_blocks_spacing_scale_parent_id_idx ON public._pages_v_blocks_spacing_scale USING btree (_parent_id);


--
-- Name: _pages_v_blocks_spacing_scale_path_idx; Type: INDEX; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE INDEX _pages_v_blocks_spacing_scale_path_idx ON public._pages_v_blocks_spacing_scale USING btree (_path);


--
-- Name: _pages_v_blocks_spacing_scale_steps_order_idx; Type: INDEX; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE INDEX _pages_v_blocks_spacing_scale_steps_order_idx ON public._pages_v_blocks_spacing_scale_steps USING btree (_order);


--
-- Name: _pages_v_blocks_spacing_scale_steps_parent_id_idx; Type: INDEX; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE INDEX _pages_v_blocks_spacing_scale_steps_parent_id_idx ON public._pages_v_blocks_spacing_scale_steps USING btree (_parent_id);


--
-- Name: _pages_v_blocks_study_order_idx; Type: INDEX; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE INDEX _pages_v_blocks_study_order_idx ON public._pages_v_blocks_study USING btree (_order);


--
-- Name: _pages_v_blocks_study_parent_id_idx; Type: INDEX; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE INDEX _pages_v_blocks_study_parent_id_idx ON public._pages_v_blocks_study USING btree (_parent_id);


--
-- Name: _pages_v_blocks_study_path_idx; Type: INDEX; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE INDEX _pages_v_blocks_study_path_idx ON public._pages_v_blocks_study USING btree (_path);


--
-- Name: _pages_v_blocks_text_order_idx; Type: INDEX; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE INDEX _pages_v_blocks_text_order_idx ON public._pages_v_blocks_text USING btree (_order);


--
-- Name: _pages_v_blocks_text_parent_id_idx; Type: INDEX; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE INDEX _pages_v_blocks_text_parent_id_idx ON public._pages_v_blocks_text USING btree (_parent_id);


--
-- Name: _pages_v_blocks_text_path_idx; Type: INDEX; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE INDEX _pages_v_blocks_text_path_idx ON public._pages_v_blocks_text USING btree (_path);


--
-- Name: _pages_v_blocks_typography_specimen_order_idx; Type: INDEX; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE INDEX _pages_v_blocks_typography_specimen_order_idx ON public._pages_v_blocks_typography_specimen USING btree (_order);


--
-- Name: _pages_v_blocks_typography_specimen_parent_id_idx; Type: INDEX; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE INDEX _pages_v_blocks_typography_specimen_parent_id_idx ON public._pages_v_blocks_typography_specimen USING btree (_parent_id);


--
-- Name: _pages_v_blocks_typography_specimen_path_idx; Type: INDEX; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE INDEX _pages_v_blocks_typography_specimen_path_idx ON public._pages_v_blocks_typography_specimen USING btree (_path);


--
-- Name: _pages_v_blocks_typography_specimen_samples_order_idx; Type: INDEX; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE INDEX _pages_v_blocks_typography_specimen_samples_order_idx ON public._pages_v_blocks_typography_specimen_samples USING btree (_order);


--
-- Name: _pages_v_blocks_typography_specimen_samples_parent_id_idx; Type: INDEX; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE INDEX _pages_v_blocks_typography_specimen_samples_parent_id_idx ON public._pages_v_blocks_typography_specimen_samples USING btree (_parent_id);


--
-- Name: _pages_v_blocks_workflow_study_order_idx; Type: INDEX; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE INDEX _pages_v_blocks_workflow_study_order_idx ON public._pages_v_blocks_workflow_study USING btree (_order);


--
-- Name: _pages_v_blocks_workflow_study_parent_id_idx; Type: INDEX; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE INDEX _pages_v_blocks_workflow_study_parent_id_idx ON public._pages_v_blocks_workflow_study USING btree (_parent_id);


--
-- Name: _pages_v_blocks_workflow_study_path_idx; Type: INDEX; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE INDEX _pages_v_blocks_workflow_study_path_idx ON public._pages_v_blocks_workflow_study USING btree (_path);


--
-- Name: _pages_v_blocks_workflow_study_steps_order_idx; Type: INDEX; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE INDEX _pages_v_blocks_workflow_study_steps_order_idx ON public._pages_v_blocks_workflow_study_steps USING btree (_order);


--
-- Name: _pages_v_blocks_workflow_study_steps_parent_id_idx; Type: INDEX; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE INDEX _pages_v_blocks_workflow_study_steps_parent_id_idx ON public._pages_v_blocks_workflow_study_steps USING btree (_parent_id);


--
-- Name: _pages_v_created_at_idx; Type: INDEX; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE INDEX _pages_v_created_at_idx ON public._pages_v USING btree (created_at);


--
-- Name: _pages_v_latest_idx; Type: INDEX; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE INDEX _pages_v_latest_idx ON public._pages_v USING btree (latest);


--
-- Name: _pages_v_parent_idx; Type: INDEX; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE INDEX _pages_v_parent_idx ON public._pages_v USING btree (parent_id);


--
-- Name: _pages_v_updated_at_idx; Type: INDEX; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE INDEX _pages_v_updated_at_idx ON public._pages_v USING btree (updated_at);


--
-- Name: _pages_v_version_external_links_order_idx; Type: INDEX; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE INDEX _pages_v_version_external_links_order_idx ON public._pages_v_version_external_links USING btree (_order);


--
-- Name: _pages_v_version_external_links_parent_id_idx; Type: INDEX; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE INDEX _pages_v_version_external_links_parent_id_idx ON public._pages_v_version_external_links USING btree (_parent_id);


--
-- Name: _pages_v_version_home_template_collaboration_version_h_1_idx; Type: INDEX; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE INDEX _pages_v_version_home_template_collaboration_version_h_1_idx ON public._pages_v USING btree (version_home_template_collaboration_secondary_id);


--
-- Name: _pages_v_version_home_template_collaboration_version_hom_idx; Type: INDEX; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE INDEX _pages_v_version_home_template_collaboration_version_hom_idx ON public._pages_v USING btree (version_home_template_collaboration_primary_id);


--
-- Name: _pages_v_version_home_template_components_version_home_t_idx; Type: INDEX; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE INDEX _pages_v_version_home_template_components_version_home_t_idx ON public._pages_v USING btree (version_home_template_components_primary_id);


--
-- Name: _pages_v_version_home_template_example_version_home_temp_idx; Type: INDEX; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE INDEX _pages_v_version_home_template_example_version_home_temp_idx ON public._pages_v USING btree (version_home_template_example_primary_id);


--
-- Name: _pages_v_version_home_template_flow_version_home_templ_1_idx; Type: INDEX; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE INDEX _pages_v_version_home_template_flow_version_home_templ_1_idx ON public._pages_v USING btree (version_home_template_flow_secondary_id);


--
-- Name: _pages_v_version_home_template_flow_version_home_templat_idx; Type: INDEX; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE INDEX _pages_v_version_home_template_flow_version_home_templat_idx ON public._pages_v USING btree (version_home_template_flow_primary_id);


--
-- Name: _pages_v_version_home_template_foundations_version_hom_1_idx; Type: INDEX; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE INDEX _pages_v_version_home_template_foundations_version_hom_1_idx ON public._pages_v USING btree (version_home_template_foundations_secondary_id);


--
-- Name: _pages_v_version_home_template_foundations_version_home__idx; Type: INDEX; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE INDEX _pages_v_version_home_template_foundations_version_home__idx ON public._pages_v USING btree (version_home_template_foundations_primary_id);


--
-- Name: _pages_v_version_home_template_page_version_home_templ_1_idx; Type: INDEX; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE INDEX _pages_v_version_home_template_page_version_home_templ_1_idx ON public._pages_v USING btree (version_home_template_page_secondary_id);


--
-- Name: _pages_v_version_home_template_page_version_home_templat_idx; Type: INDEX; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE INDEX _pages_v_version_home_template_page_version_home_templat_idx ON public._pages_v USING btree (version_home_template_page_primary_id);


--
-- Name: _pages_v_version_version__status_idx; Type: INDEX; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE INDEX _pages_v_version_version__status_idx ON public._pages_v USING btree (version__status);


--
-- Name: _pages_v_version_version_contract_assets_idx; Type: INDEX; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE INDEX _pages_v_version_version_contract_assets_idx ON public._pages_v USING btree (version_contract_assets_id);


--
-- Name: _pages_v_version_version_created_at_idx; Type: INDEX; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE INDEX _pages_v_version_version_created_at_idx ON public._pages_v USING btree (version_created_at);


--
-- Name: _pages_v_version_version_design_system_idx; Type: INDEX; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE INDEX _pages_v_version_version_design_system_idx ON public._pages_v USING btree (version_design_system_id);


--
-- Name: _pages_v_version_version_parent_idx; Type: INDEX; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE INDEX _pages_v_version_version_parent_idx ON public._pages_v USING btree (version_parent_id);


--
-- Name: _pages_v_version_version_slug_idx; Type: INDEX; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE INDEX _pages_v_version_version_slug_idx ON public._pages_v USING btree (version_slug);


--
-- Name: _pages_v_version_version_system_idx; Type: INDEX; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE INDEX _pages_v_version_version_system_idx ON public._pages_v USING btree (version_system);


--
-- Name: _pages_v_version_version_updated_at_idx; Type: INDEX; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE INDEX _pages_v_version_version_updated_at_idx ON public._pages_v USING btree (version_updated_at);


--
-- Name: _system_module_configurations_v_created_at_idx; Type: INDEX; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE INDEX _system_module_configurations_v_created_at_idx ON public._system_module_configurations_v USING btree (created_at);


--
-- Name: _system_module_configurations_v_latest_idx; Type: INDEX; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE INDEX _system_module_configurations_v_latest_idx ON public._system_module_configurations_v USING btree (latest);


--
-- Name: _system_module_configurations_v_parent_idx; Type: INDEX; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE INDEX _system_module_configurations_v_parent_idx ON public._system_module_configurations_v USING btree (parent_id);


--
-- Name: _system_module_configurations_v_updated_at_idx; Type: INDEX; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE INDEX _system_module_configurations_v_updated_at_idx ON public._system_module_configurations_v USING btree (updated_at);


--
-- Name: _system_module_configurations_v_version_modules_order_idx; Type: INDEX; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE INDEX _system_module_configurations_v_version_modules_order_idx ON public._system_module_configurations_v_version_modules USING btree (_order);


--
-- Name: _system_module_configurations_v_version_modules_parent_id_idx; Type: INDEX; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE INDEX _system_module_configurations_v_version_modules_parent_id_idx ON public._system_module_configurations_v_version_modules USING btree (_parent_id);


--
-- Name: _system_module_configurations_v_version_version__status_idx; Type: INDEX; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE INDEX _system_module_configurations_v_version_version__status_idx ON public._system_module_configurations_v USING btree (version__status);


--
-- Name: _system_module_configurations_v_version_version_created__idx; Type: INDEX; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE INDEX _system_module_configurations_v_version_version_created__idx ON public._system_module_configurations_v USING btree (version_created_at);


--
-- Name: _system_module_configurations_v_version_version_design_s_idx; Type: INDEX; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE INDEX _system_module_configurations_v_version_version_design_s_idx ON public._system_module_configurations_v USING btree (version_design_system_id);


--
-- Name: _system_module_configurations_v_version_version_updated__idx; Type: INDEX; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE INDEX _system_module_configurations_v_version_version_updated__idx ON public._system_module_configurations_v USING btree (version_updated_at);


--
-- Name: contract_asset_sets_based_on_idx; Type: INDEX; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE INDEX contract_asset_sets_based_on_idx ON public.contract_asset_sets USING btree (based_on_id);


--
-- Name: contract_asset_sets_component_idx; Type: INDEX; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE INDEX contract_asset_sets_component_idx ON public.contract_asset_sets USING btree (component);


--
-- Name: contract_asset_sets_created_at_idx; Type: INDEX; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE INDEX contract_asset_sets_created_at_idx ON public.contract_asset_sets USING btree (created_at);


--
-- Name: contract_asset_sets_page_idx; Type: INDEX; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE INDEX contract_asset_sets_page_idx ON public.contract_asset_sets USING btree (page_id);


--
-- Name: contract_asset_sets_revision_idx; Type: INDEX; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE INDEX contract_asset_sets_revision_idx ON public.contract_asset_sets USING btree (revision);


--
-- Name: contract_asset_sets_updated_at_idx; Type: INDEX; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE INDEX contract_asset_sets_updated_at_idx ON public.contract_asset_sets USING btree (updated_at);


--
-- Name: contract_asset_sets_uploaded_by_idx; Type: INDEX; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE INDEX contract_asset_sets_uploaded_by_idx ON public.contract_asset_sets USING btree (uploaded_by_id);


--
-- Name: contract_bindings_created_at_idx; Type: INDEX; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE INDEX contract_bindings_created_at_idx ON public.contract_bindings USING btree (created_at);


--
-- Name: contract_bindings_design_system_idx; Type: INDEX; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE INDEX contract_bindings_design_system_idx ON public.contract_bindings USING btree (design_system_id);


--
-- Name: contract_bindings_updated_at_idx; Type: INDEX; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE INDEX contract_bindings_updated_at_idx ON public.contract_bindings USING btree (updated_at);


--
-- Name: designSystem_library_idx; Type: INDEX; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE UNIQUE INDEX "designSystem_library_idx" ON public.contract_bindings USING btree (design_system_id, library);


--
-- Name: design_systems_component_release_libraries_order_idx; Type: INDEX; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE INDEX design_systems_component_release_libraries_order_idx ON public.design_systems_component_release_libraries USING btree (_order);


--
-- Name: design_systems_component_release_libraries_parent_id_idx; Type: INDEX; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE INDEX design_systems_component_release_libraries_parent_id_idx ON public.design_systems_component_release_libraries USING btree (_parent_id);


--
-- Name: design_systems_created_at_idx; Type: INDEX; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE INDEX design_systems_created_at_idx ON public.design_systems USING btree (created_at);


--
-- Name: design_systems_home_idx; Type: INDEX; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE INDEX design_systems_home_idx ON public.design_systems USING btree (home_id);


--
-- Name: design_systems_slug_idx; Type: INDEX; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE UNIQUE INDEX design_systems_slug_idx ON public.design_systems USING btree (slug);


--
-- Name: design_systems_updated_at_idx; Type: INDEX; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE INDEX design_systems_updated_at_idx ON public.design_systems USING btree (updated_at);


--
-- Name: extension_origin_blocks_created_at_idx; Type: INDEX; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE INDEX extension_origin_blocks_created_at_idx ON public.extension_origin_blocks USING btree (created_at);


--
-- Name: extension_origin_blocks_origin_idx; Type: INDEX; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE UNIQUE INDEX extension_origin_blocks_origin_idx ON public.extension_origin_blocks USING btree (origin);


--
-- Name: extension_origin_blocks_updated_at_idx; Type: INDEX; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE INDEX extension_origin_blocks_updated_at_idx ON public.extension_origin_blocks USING btree (updated_at);


--
-- Name: extension_origins_created_at_idx; Type: INDEX; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE INDEX extension_origins_created_at_idx ON public.extension_origins USING btree (created_at);


--
-- Name: extension_origins_origin_idx; Type: INDEX; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE UNIQUE INDEX extension_origins_origin_idx ON public.extension_origins USING btree (origin);


--
-- Name: extension_origins_updated_at_idx; Type: INDEX; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE INDEX extension_origins_updated_at_idx ON public.extension_origins USING btree (updated_at);


--
-- Name: implementations__status_idx; Type: INDEX; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE INDEX implementations__status_idx ON public.implementations USING btree (_status);


--
-- Name: implementations_component_page_idx; Type: INDEX; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE INDEX implementations_component_page_idx ON public.implementations USING btree (component_page_id);


--
-- Name: implementations_contexts_order_idx; Type: INDEX; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE INDEX implementations_contexts_order_idx ON public.implementations_contexts USING btree ("order");


--
-- Name: implementations_contexts_parent_idx; Type: INDEX; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE INDEX implementations_contexts_parent_idx ON public.implementations_contexts USING btree (parent_id);


--
-- Name: implementations_created_at_idx; Type: INDEX; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE INDEX implementations_created_at_idx ON public.implementations USING btree (created_at);


--
-- Name: implementations_updated_at_idx; Type: INDEX; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE INDEX implementations_updated_at_idx ON public.implementations USING btree (updated_at);


--
-- Name: media_created_at_idx; Type: INDEX; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE INDEX media_created_at_idx ON public.media USING btree (created_at);


--
-- Name: media_design_system_idx; Type: INDEX; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE INDEX media_design_system_idx ON public.media USING btree (design_system_id);


--
-- Name: media_filename_idx; Type: INDEX; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE UNIQUE INDEX media_filename_idx ON public.media USING btree (filename);


--
-- Name: media_updated_at_idx; Type: INDEX; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE INDEX media_updated_at_idx ON public.media USING btree (updated_at);


--
-- Name: page_revision_idx; Type: INDEX; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE UNIQUE INDEX page_revision_idx ON public.contract_asset_sets USING btree (page_id, revision);


--
-- Name: pages__status_idx; Type: INDEX; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE INDEX pages__status_idx ON public.pages USING btree (_status);


--
-- Name: pages_blocks_color_palette_colors_order_idx; Type: INDEX; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE INDEX pages_blocks_color_palette_colors_order_idx ON public.pages_blocks_color_palette_colors USING btree (_order);


--
-- Name: pages_blocks_color_palette_colors_parent_id_idx; Type: INDEX; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE INDEX pages_blocks_color_palette_colors_parent_id_idx ON public.pages_blocks_color_palette_colors USING btree (_parent_id);


--
-- Name: pages_blocks_color_palette_order_idx; Type: INDEX; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE INDEX pages_blocks_color_palette_order_idx ON public.pages_blocks_color_palette USING btree (_order);


--
-- Name: pages_blocks_color_palette_parent_id_idx; Type: INDEX; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE INDEX pages_blocks_color_palette_parent_id_idx ON public.pages_blocks_color_palette USING btree (_parent_id);


--
-- Name: pages_blocks_color_palette_path_idx; Type: INDEX; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE INDEX pages_blocks_color_palette_path_idx ON public.pages_blocks_color_palette USING btree (_path);


--
-- Name: pages_blocks_component_specimen_order_idx; Type: INDEX; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE INDEX pages_blocks_component_specimen_order_idx ON public.pages_blocks_component_specimen USING btree (_order);


--
-- Name: pages_blocks_component_specimen_parent_id_idx; Type: INDEX; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE INDEX pages_blocks_component_specimen_parent_id_idx ON public.pages_blocks_component_specimen USING btree (_parent_id);


--
-- Name: pages_blocks_component_specimen_path_idx; Type: INDEX; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE INDEX pages_blocks_component_specimen_path_idx ON public.pages_blocks_component_specimen USING btree (_path);


--
-- Name: pages_blocks_component_specimen_samples_order_idx; Type: INDEX; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE INDEX pages_blocks_component_specimen_samples_order_idx ON public.pages_blocks_component_specimen_samples USING btree (_order);


--
-- Name: pages_blocks_component_specimen_samples_parent_id_idx; Type: INDEX; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE INDEX pages_blocks_component_specimen_samples_parent_id_idx ON public.pages_blocks_component_specimen_samples USING btree (_parent_id);


--
-- Name: pages_blocks_component_study_order_idx; Type: INDEX; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE INDEX pages_blocks_component_study_order_idx ON public.pages_blocks_component_study USING btree (_order);


--
-- Name: pages_blocks_component_study_parent_id_idx; Type: INDEX; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE INDEX pages_blocks_component_study_parent_id_idx ON public.pages_blocks_component_study USING btree (_parent_id);


--
-- Name: pages_blocks_component_study_path_idx; Type: INDEX; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE INDEX pages_blocks_component_study_path_idx ON public.pages_blocks_component_study USING btree (_path);


--
-- Name: pages_blocks_contrast_comparison_order_idx; Type: INDEX; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE INDEX pages_blocks_contrast_comparison_order_idx ON public.pages_blocks_contrast_comparison USING btree (_order);


--
-- Name: pages_blocks_contrast_comparison_pairs_order_idx; Type: INDEX; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE INDEX pages_blocks_contrast_comparison_pairs_order_idx ON public.pages_blocks_contrast_comparison_pairs USING btree (_order);


--
-- Name: pages_blocks_contrast_comparison_pairs_parent_id_idx; Type: INDEX; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE INDEX pages_blocks_contrast_comparison_pairs_parent_id_idx ON public.pages_blocks_contrast_comparison_pairs USING btree (_parent_id);


--
-- Name: pages_blocks_contrast_comparison_parent_id_idx; Type: INDEX; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE INDEX pages_blocks_contrast_comparison_parent_id_idx ON public.pages_blocks_contrast_comparison USING btree (_parent_id);


--
-- Name: pages_blocks_contrast_comparison_path_idx; Type: INDEX; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE INDEX pages_blocks_contrast_comparison_path_idx ON public.pages_blocks_contrast_comparison USING btree (_path);


--
-- Name: pages_blocks_extension_example_order_idx; Type: INDEX; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE INDEX pages_blocks_extension_example_order_idx ON public.pages_blocks_extension_example USING btree (_order);


--
-- Name: pages_blocks_extension_example_parent_id_idx; Type: INDEX; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE INDEX pages_blocks_extension_example_parent_id_idx ON public.pages_blocks_extension_example USING btree (_parent_id);


--
-- Name: pages_blocks_extension_example_path_idx; Type: INDEX; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE INDEX pages_blocks_extension_example_path_idx ON public.pages_blocks_extension_example USING btree (_path);


--
-- Name: pages_blocks_external_embed_order_idx; Type: INDEX; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE INDEX pages_blocks_external_embed_order_idx ON public.pages_blocks_external_embed USING btree (_order);


--
-- Name: pages_blocks_external_embed_parent_id_idx; Type: INDEX; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE INDEX pages_blocks_external_embed_parent_id_idx ON public.pages_blocks_external_embed USING btree (_parent_id);


--
-- Name: pages_blocks_external_embed_path_idx; Type: INDEX; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE INDEX pages_blocks_external_embed_path_idx ON public.pages_blocks_external_embed USING btree (_path);


--
-- Name: pages_blocks_guideline_image_idx; Type: INDEX; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE INDEX pages_blocks_guideline_image_idx ON public.pages_blocks_guideline USING btree (image_id);


--
-- Name: pages_blocks_guideline_order_idx; Type: INDEX; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE INDEX pages_blocks_guideline_order_idx ON public.pages_blocks_guideline USING btree (_order);


--
-- Name: pages_blocks_guideline_parent_id_idx; Type: INDEX; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE INDEX pages_blocks_guideline_parent_id_idx ON public.pages_blocks_guideline USING btree (_parent_id);


--
-- Name: pages_blocks_guideline_path_idx; Type: INDEX; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE INDEX pages_blocks_guideline_path_idx ON public.pages_blocks_guideline USING btree (_path);


--
-- Name: pages_blocks_layout_specimen_order_idx; Type: INDEX; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE INDEX pages_blocks_layout_specimen_order_idx ON public.pages_blocks_layout_specimen USING btree (_order);


--
-- Name: pages_blocks_layout_specimen_parent_id_idx; Type: INDEX; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE INDEX pages_blocks_layout_specimen_parent_id_idx ON public.pages_blocks_layout_specimen USING btree (_parent_id);


--
-- Name: pages_blocks_layout_specimen_path_idx; Type: INDEX; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE INDEX pages_blocks_layout_specimen_path_idx ON public.pages_blocks_layout_specimen USING btree (_path);


--
-- Name: pages_blocks_layout_specimen_regions_order_idx; Type: INDEX; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE INDEX pages_blocks_layout_specimen_regions_order_idx ON public.pages_blocks_layout_specimen_regions USING btree (_order);


--
-- Name: pages_blocks_layout_specimen_regions_parent_id_idx; Type: INDEX; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE INDEX pages_blocks_layout_specimen_regions_parent_id_idx ON public.pages_blocks_layout_specimen_regions USING btree (_parent_id);


--
-- Name: pages_blocks_message_comparison_items_order_idx; Type: INDEX; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE INDEX pages_blocks_message_comparison_items_order_idx ON public.pages_blocks_message_comparison_items USING btree (_order);


--
-- Name: pages_blocks_message_comparison_items_parent_id_idx; Type: INDEX; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE INDEX pages_blocks_message_comparison_items_parent_id_idx ON public.pages_blocks_message_comparison_items USING btree (_parent_id);


--
-- Name: pages_blocks_message_comparison_order_idx; Type: INDEX; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE INDEX pages_blocks_message_comparison_order_idx ON public.pages_blocks_message_comparison USING btree (_order);


--
-- Name: pages_blocks_message_comparison_parent_id_idx; Type: INDEX; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE INDEX pages_blocks_message_comparison_parent_id_idx ON public.pages_blocks_message_comparison USING btree (_parent_id);


--
-- Name: pages_blocks_message_comparison_path_idx; Type: INDEX; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE INDEX pages_blocks_message_comparison_path_idx ON public.pages_blocks_message_comparison USING btree (_path);


--
-- Name: pages_blocks_presentation_card_order_idx; Type: INDEX; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE INDEX pages_blocks_presentation_card_order_idx ON public.pages_blocks_presentation_card USING btree (_order);


--
-- Name: pages_blocks_presentation_card_parent_id_idx; Type: INDEX; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE INDEX pages_blocks_presentation_card_parent_id_idx ON public.pages_blocks_presentation_card USING btree (_parent_id);


--
-- Name: pages_blocks_presentation_card_path_idx; Type: INDEX; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE INDEX pages_blocks_presentation_card_path_idx ON public.pages_blocks_presentation_card USING btree (_path);


--
-- Name: pages_blocks_spacing_example_groups_order_idx; Type: INDEX; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE INDEX pages_blocks_spacing_example_groups_order_idx ON public.pages_blocks_spacing_example_groups USING btree (_order);


--
-- Name: pages_blocks_spacing_example_groups_parent_id_idx; Type: INDEX; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE INDEX pages_blocks_spacing_example_groups_parent_id_idx ON public.pages_blocks_spacing_example_groups USING btree (_parent_id);


--
-- Name: pages_blocks_spacing_example_order_idx; Type: INDEX; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE INDEX pages_blocks_spacing_example_order_idx ON public.pages_blocks_spacing_example USING btree (_order);


--
-- Name: pages_blocks_spacing_example_parent_id_idx; Type: INDEX; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE INDEX pages_blocks_spacing_example_parent_id_idx ON public.pages_blocks_spacing_example USING btree (_parent_id);


--
-- Name: pages_blocks_spacing_example_path_idx; Type: INDEX; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE INDEX pages_blocks_spacing_example_path_idx ON public.pages_blocks_spacing_example USING btree (_path);


--
-- Name: pages_blocks_spacing_scale_order_idx; Type: INDEX; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE INDEX pages_blocks_spacing_scale_order_idx ON public.pages_blocks_spacing_scale USING btree (_order);


--
-- Name: pages_blocks_spacing_scale_parent_id_idx; Type: INDEX; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE INDEX pages_blocks_spacing_scale_parent_id_idx ON public.pages_blocks_spacing_scale USING btree (_parent_id);


--
-- Name: pages_blocks_spacing_scale_path_idx; Type: INDEX; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE INDEX pages_blocks_spacing_scale_path_idx ON public.pages_blocks_spacing_scale USING btree (_path);


--
-- Name: pages_blocks_spacing_scale_steps_order_idx; Type: INDEX; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE INDEX pages_blocks_spacing_scale_steps_order_idx ON public.pages_blocks_spacing_scale_steps USING btree (_order);


--
-- Name: pages_blocks_spacing_scale_steps_parent_id_idx; Type: INDEX; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE INDEX pages_blocks_spacing_scale_steps_parent_id_idx ON public.pages_blocks_spacing_scale_steps USING btree (_parent_id);


--
-- Name: pages_blocks_study_order_idx; Type: INDEX; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE INDEX pages_blocks_study_order_idx ON public.pages_blocks_study USING btree (_order);


--
-- Name: pages_blocks_study_parent_id_idx; Type: INDEX; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE INDEX pages_blocks_study_parent_id_idx ON public.pages_blocks_study USING btree (_parent_id);


--
-- Name: pages_blocks_study_path_idx; Type: INDEX; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE INDEX pages_blocks_study_path_idx ON public.pages_blocks_study USING btree (_path);


--
-- Name: pages_blocks_text_order_idx; Type: INDEX; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE INDEX pages_blocks_text_order_idx ON public.pages_blocks_text USING btree (_order);


--
-- Name: pages_blocks_text_parent_id_idx; Type: INDEX; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE INDEX pages_blocks_text_parent_id_idx ON public.pages_blocks_text USING btree (_parent_id);


--
-- Name: pages_blocks_text_path_idx; Type: INDEX; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE INDEX pages_blocks_text_path_idx ON public.pages_blocks_text USING btree (_path);


--
-- Name: pages_blocks_typography_specimen_order_idx; Type: INDEX; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE INDEX pages_blocks_typography_specimen_order_idx ON public.pages_blocks_typography_specimen USING btree (_order);


--
-- Name: pages_blocks_typography_specimen_parent_id_idx; Type: INDEX; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE INDEX pages_blocks_typography_specimen_parent_id_idx ON public.pages_blocks_typography_specimen USING btree (_parent_id);


--
-- Name: pages_blocks_typography_specimen_path_idx; Type: INDEX; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE INDEX pages_blocks_typography_specimen_path_idx ON public.pages_blocks_typography_specimen USING btree (_path);


--
-- Name: pages_blocks_typography_specimen_samples_order_idx; Type: INDEX; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE INDEX pages_blocks_typography_specimen_samples_order_idx ON public.pages_blocks_typography_specimen_samples USING btree (_order);


--
-- Name: pages_blocks_typography_specimen_samples_parent_id_idx; Type: INDEX; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE INDEX pages_blocks_typography_specimen_samples_parent_id_idx ON public.pages_blocks_typography_specimen_samples USING btree (_parent_id);


--
-- Name: pages_blocks_workflow_study_order_idx; Type: INDEX; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE INDEX pages_blocks_workflow_study_order_idx ON public.pages_blocks_workflow_study USING btree (_order);


--
-- Name: pages_blocks_workflow_study_parent_id_idx; Type: INDEX; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE INDEX pages_blocks_workflow_study_parent_id_idx ON public.pages_blocks_workflow_study USING btree (_parent_id);


--
-- Name: pages_blocks_workflow_study_path_idx; Type: INDEX; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE INDEX pages_blocks_workflow_study_path_idx ON public.pages_blocks_workflow_study USING btree (_path);


--
-- Name: pages_blocks_workflow_study_steps_order_idx; Type: INDEX; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE INDEX pages_blocks_workflow_study_steps_order_idx ON public.pages_blocks_workflow_study_steps USING btree (_order);


--
-- Name: pages_blocks_workflow_study_steps_parent_id_idx; Type: INDEX; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE INDEX pages_blocks_workflow_study_steps_parent_id_idx ON public.pages_blocks_workflow_study_steps USING btree (_parent_id);


--
-- Name: pages_contract_assets_idx; Type: INDEX; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE INDEX pages_contract_assets_idx ON public.pages USING btree (contract_assets_id);


--
-- Name: pages_created_at_idx; Type: INDEX; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE INDEX pages_created_at_idx ON public.pages USING btree (created_at);


--
-- Name: pages_design_system_idx; Type: INDEX; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE INDEX pages_design_system_idx ON public.pages USING btree (design_system_id);


--
-- Name: pages_external_links_order_idx; Type: INDEX; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE INDEX pages_external_links_order_idx ON public.pages_external_links USING btree (_order);


--
-- Name: pages_external_links_parent_id_idx; Type: INDEX; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE INDEX pages_external_links_parent_id_idx ON public.pages_external_links USING btree (_parent_id);


--
-- Name: pages_home_template_collaboration_home_template_collab_1_idx; Type: INDEX; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE INDEX pages_home_template_collaboration_home_template_collab_1_idx ON public.pages USING btree (home_template_collaboration_secondary_id);


--
-- Name: pages_home_template_collaboration_home_template_collabor_idx; Type: INDEX; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE INDEX pages_home_template_collaboration_home_template_collabor_idx ON public.pages USING btree (home_template_collaboration_primary_id);


--
-- Name: pages_home_template_components_home_template_components__idx; Type: INDEX; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE INDEX pages_home_template_components_home_template_components__idx ON public.pages USING btree (home_template_components_primary_id);


--
-- Name: pages_home_template_example_home_template_example_primar_idx; Type: INDEX; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE INDEX pages_home_template_example_home_template_example_primar_idx ON public.pages USING btree (home_template_example_primary_id);


--
-- Name: pages_home_template_flow_home_template_flow_primary_idx; Type: INDEX; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE INDEX pages_home_template_flow_home_template_flow_primary_idx ON public.pages USING btree (home_template_flow_primary_id);


--
-- Name: pages_home_template_flow_home_template_flow_secondary_idx; Type: INDEX; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE INDEX pages_home_template_flow_home_template_flow_secondary_idx ON public.pages USING btree (home_template_flow_secondary_id);


--
-- Name: pages_home_template_foundations_home_template_foundati_1_idx; Type: INDEX; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE INDEX pages_home_template_foundations_home_template_foundati_1_idx ON public.pages USING btree (home_template_foundations_secondary_id);


--
-- Name: pages_home_template_foundations_home_template_foundation_idx; Type: INDEX; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE INDEX pages_home_template_foundations_home_template_foundation_idx ON public.pages USING btree (home_template_foundations_primary_id);


--
-- Name: pages_home_template_page_home_template_page_primary_idx; Type: INDEX; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE INDEX pages_home_template_page_home_template_page_primary_idx ON public.pages USING btree (home_template_page_primary_id);


--
-- Name: pages_home_template_page_home_template_page_secondary_idx; Type: INDEX; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE INDEX pages_home_template_page_home_template_page_secondary_idx ON public.pages USING btree (home_template_page_secondary_id);


--
-- Name: pages_parent_idx; Type: INDEX; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE INDEX pages_parent_idx ON public.pages USING btree (parent_id);


--
-- Name: pages_slug_idx; Type: INDEX; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE UNIQUE INDEX pages_slug_idx ON public.pages USING btree (slug);


--
-- Name: pages_system_idx; Type: INDEX; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE INDEX pages_system_idx ON public.pages USING btree (system);


--
-- Name: pages_updated_at_idx; Type: INDEX; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE INDEX pages_updated_at_idx ON public.pages USING btree (updated_at);


--
-- Name: payload_kv_key_idx; Type: INDEX; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE UNIQUE INDEX payload_kv_key_idx ON public.payload_kv USING btree (key);


--
-- Name: payload_locked_documents_created_at_idx; Type: INDEX; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE INDEX payload_locked_documents_created_at_idx ON public.payload_locked_documents USING btree (created_at);


--
-- Name: payload_locked_documents_global_slug_idx; Type: INDEX; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE INDEX payload_locked_documents_global_slug_idx ON public.payload_locked_documents USING btree (global_slug);


--
-- Name: payload_locked_documents_rels_contract_asset_sets_id_idx; Type: INDEX; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE INDEX payload_locked_documents_rels_contract_asset_sets_id_idx ON public.payload_locked_documents_rels USING btree (contract_asset_sets_id);


--
-- Name: payload_locked_documents_rels_contract_bindings_id_idx; Type: INDEX; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE INDEX payload_locked_documents_rels_contract_bindings_id_idx ON public.payload_locked_documents_rels USING btree (contract_bindings_id);


--
-- Name: payload_locked_documents_rels_design_systems_id_idx; Type: INDEX; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE INDEX payload_locked_documents_rels_design_systems_id_idx ON public.payload_locked_documents_rels USING btree (design_systems_id);


--
-- Name: payload_locked_documents_rels_extension_origin_blocks_id_idx; Type: INDEX; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE INDEX payload_locked_documents_rels_extension_origin_blocks_id_idx ON public.payload_locked_documents_rels USING btree (extension_origin_blocks_id);


--
-- Name: payload_locked_documents_rels_extension_origins_id_idx; Type: INDEX; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE INDEX payload_locked_documents_rels_extension_origins_id_idx ON public.payload_locked_documents_rels USING btree (extension_origins_id);


--
-- Name: payload_locked_documents_rels_implementations_id_idx; Type: INDEX; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE INDEX payload_locked_documents_rels_implementations_id_idx ON public.payload_locked_documents_rels USING btree (implementations_id);


--
-- Name: payload_locked_documents_rels_media_id_idx; Type: INDEX; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE INDEX payload_locked_documents_rels_media_id_idx ON public.payload_locked_documents_rels USING btree (media_id);


--
-- Name: payload_locked_documents_rels_order_idx; Type: INDEX; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE INDEX payload_locked_documents_rels_order_idx ON public.payload_locked_documents_rels USING btree ("order");


--
-- Name: payload_locked_documents_rels_pages_id_idx; Type: INDEX; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE INDEX payload_locked_documents_rels_pages_id_idx ON public.payload_locked_documents_rels USING btree (pages_id);


--
-- Name: payload_locked_documents_rels_parent_idx; Type: INDEX; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE INDEX payload_locked_documents_rels_parent_idx ON public.payload_locked_documents_rels USING btree (parent_id);


--
-- Name: payload_locked_documents_rels_path_idx; Type: INDEX; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE INDEX payload_locked_documents_rels_path_idx ON public.payload_locked_documents_rels USING btree (path);


--
-- Name: payload_locked_documents_rels_publication_events_id_idx; Type: INDEX; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE INDEX payload_locked_documents_rels_publication_events_id_idx ON public.payload_locked_documents_rels USING btree (publication_events_id);


--
-- Name: payload_locked_documents_rels_system_module_configuratio_idx; Type: INDEX; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE INDEX payload_locked_documents_rels_system_module_configuratio_idx ON public.payload_locked_documents_rels USING btree (system_module_configurations_id);


--
-- Name: payload_locked_documents_rels_users_id_idx; Type: INDEX; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE INDEX payload_locked_documents_rels_users_id_idx ON public.payload_locked_documents_rels USING btree (users_id);


--
-- Name: payload_locked_documents_updated_at_idx; Type: INDEX; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE INDEX payload_locked_documents_updated_at_idx ON public.payload_locked_documents USING btree (updated_at);


--
-- Name: payload_migrations_created_at_idx; Type: INDEX; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE INDEX payload_migrations_created_at_idx ON public.payload_migrations USING btree (created_at);


--
-- Name: payload_migrations_updated_at_idx; Type: INDEX; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE INDEX payload_migrations_updated_at_idx ON public.payload_migrations USING btree (updated_at);


--
-- Name: payload_preferences_created_at_idx; Type: INDEX; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE INDEX payload_preferences_created_at_idx ON public.payload_preferences USING btree (created_at);


--
-- Name: payload_preferences_key_idx; Type: INDEX; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE INDEX payload_preferences_key_idx ON public.payload_preferences USING btree (key);


--
-- Name: payload_preferences_rels_order_idx; Type: INDEX; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE INDEX payload_preferences_rels_order_idx ON public.payload_preferences_rels USING btree ("order");


--
-- Name: payload_preferences_rels_parent_idx; Type: INDEX; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE INDEX payload_preferences_rels_parent_idx ON public.payload_preferences_rels USING btree (parent_id);


--
-- Name: payload_preferences_rels_path_idx; Type: INDEX; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE INDEX payload_preferences_rels_path_idx ON public.payload_preferences_rels USING btree (path);


--
-- Name: payload_preferences_rels_users_id_idx; Type: INDEX; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE INDEX payload_preferences_rels_users_id_idx ON public.payload_preferences_rels USING btree (users_id);


--
-- Name: payload_preferences_updated_at_idx; Type: INDEX; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE INDEX payload_preferences_updated_at_idx ON public.payload_preferences USING btree (updated_at);


--
-- Name: publication_events_created_at_idx; Type: INDEX; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE INDEX publication_events_created_at_idx ON public.publication_events USING btree (created_at);


--
-- Name: publication_events_design_system_idx; Type: INDEX; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE INDEX publication_events_design_system_idx ON public.publication_events USING btree (design_system_id);


--
-- Name: publication_events_updated_at_idx; Type: INDEX; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE INDEX publication_events_updated_at_idx ON public.publication_events USING btree (updated_at);


--
-- Name: system_module_configurations__status_idx; Type: INDEX; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE INDEX system_module_configurations__status_idx ON public.system_module_configurations USING btree (_status);


--
-- Name: system_module_configurations_created_at_idx; Type: INDEX; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE INDEX system_module_configurations_created_at_idx ON public.system_module_configurations USING btree (created_at);


--
-- Name: system_module_configurations_design_system_idx; Type: INDEX; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE UNIQUE INDEX system_module_configurations_design_system_idx ON public.system_module_configurations USING btree (design_system_id);


--
-- Name: system_module_configurations_modules_order_idx; Type: INDEX; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE INDEX system_module_configurations_modules_order_idx ON public.system_module_configurations_modules USING btree (_order);


--
-- Name: system_module_configurations_modules_parent_id_idx; Type: INDEX; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE INDEX system_module_configurations_modules_parent_id_idx ON public.system_module_configurations_modules USING btree (_parent_id);


--
-- Name: system_module_configurations_updated_at_idx; Type: INDEX; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE INDEX system_module_configurations_updated_at_idx ON public.system_module_configurations USING btree (updated_at);


--
-- Name: users_created_at_idx; Type: INDEX; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE INDEX users_created_at_idx ON public.users USING btree (created_at);


--
-- Name: users_email_idx; Type: INDEX; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE UNIQUE INDEX users_email_idx ON public.users USING btree (email);


--
-- Name: users_memberships_design_system_idx; Type: INDEX; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE INDEX users_memberships_design_system_idx ON public.users_memberships USING btree (design_system_id);


--
-- Name: users_memberships_order_idx; Type: INDEX; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE INDEX users_memberships_order_idx ON public.users_memberships USING btree (_order);


--
-- Name: users_memberships_parent_id_idx; Type: INDEX; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE INDEX users_memberships_parent_id_idx ON public.users_memberships USING btree (_parent_id);


--
-- Name: users_sessions_order_idx; Type: INDEX; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE INDEX users_sessions_order_idx ON public.users_sessions USING btree (_order);


--
-- Name: users_sessions_parent_id_idx; Type: INDEX; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE INDEX users_sessions_parent_id_idx ON public.users_sessions USING btree (_parent_id);


--
-- Name: users_updated_at_idx; Type: INDEX; Schema: handbook_bootstrap_repro_2; Owner: -
--

CREATE INDEX users_updated_at_idx ON public.users USING btree (updated_at);


--
-- Name: _implementations_v _implementations_v_parent_id_implementations_id_fk; Type: FK CONSTRAINT; Schema: handbook_bootstrap_repro_2; Owner: -
--

ALTER TABLE ONLY public._implementations_v
    ADD CONSTRAINT _implementations_v_parent_id_implementations_id_fk FOREIGN KEY (parent_id) REFERENCES public.implementations(id) ON DELETE SET NULL;


--
-- Name: _implementations_v _implementations_v_version_component_page_id_pages_id_fk; Type: FK CONSTRAINT; Schema: handbook_bootstrap_repro_2; Owner: -
--

ALTER TABLE ONLY public._implementations_v
    ADD CONSTRAINT _implementations_v_version_component_page_id_pages_id_fk FOREIGN KEY (version_component_page_id) REFERENCES public.pages(id) ON DELETE SET NULL;


--
-- Name: _implementations_v_version_contexts _implementations_v_version_contexts_parent_fk; Type: FK CONSTRAINT; Schema: handbook_bootstrap_repro_2; Owner: -
--

ALTER TABLE ONLY public._implementations_v_version_contexts
    ADD CONSTRAINT _implementations_v_version_contexts_parent_fk FOREIGN KEY (parent_id) REFERENCES public._implementations_v(id) ON DELETE CASCADE;


--
-- Name: _pages_v_blocks_color_palette_colors _pages_v_blocks_color_palette_colors_parent_id_fk; Type: FK CONSTRAINT; Schema: handbook_bootstrap_repro_2; Owner: -
--

ALTER TABLE ONLY public._pages_v_blocks_color_palette_colors
    ADD CONSTRAINT _pages_v_blocks_color_palette_colors_parent_id_fk FOREIGN KEY (_parent_id) REFERENCES public._pages_v_blocks_color_palette(id) ON DELETE CASCADE;


--
-- Name: _pages_v_blocks_color_palette _pages_v_blocks_color_palette_parent_id_fk; Type: FK CONSTRAINT; Schema: handbook_bootstrap_repro_2; Owner: -
--

ALTER TABLE ONLY public._pages_v_blocks_color_palette
    ADD CONSTRAINT _pages_v_blocks_color_palette_parent_id_fk FOREIGN KEY (_parent_id) REFERENCES public._pages_v(id) ON DELETE CASCADE;


--
-- Name: _pages_v_blocks_component_specimen _pages_v_blocks_component_specimen_parent_id_fk; Type: FK CONSTRAINT; Schema: handbook_bootstrap_repro_2; Owner: -
--

ALTER TABLE ONLY public._pages_v_blocks_component_specimen
    ADD CONSTRAINT _pages_v_blocks_component_specimen_parent_id_fk FOREIGN KEY (_parent_id) REFERENCES public._pages_v(id) ON DELETE CASCADE;


--
-- Name: _pages_v_blocks_component_specimen_samples _pages_v_blocks_component_specimen_samples_parent_id_fk; Type: FK CONSTRAINT; Schema: handbook_bootstrap_repro_2; Owner: -
--

ALTER TABLE ONLY public._pages_v_blocks_component_specimen_samples
    ADD CONSTRAINT _pages_v_blocks_component_specimen_samples_parent_id_fk FOREIGN KEY (_parent_id) REFERENCES public._pages_v_blocks_component_specimen(id) ON DELETE CASCADE;


--
-- Name: _pages_v_blocks_component_study _pages_v_blocks_component_study_parent_id_fk; Type: FK CONSTRAINT; Schema: handbook_bootstrap_repro_2; Owner: -
--

ALTER TABLE ONLY public._pages_v_blocks_component_study
    ADD CONSTRAINT _pages_v_blocks_component_study_parent_id_fk FOREIGN KEY (_parent_id) REFERENCES public._pages_v(id) ON DELETE CASCADE;


--
-- Name: _pages_v_blocks_contrast_comparison_pairs _pages_v_blocks_contrast_comparison_pairs_parent_id_fk; Type: FK CONSTRAINT; Schema: handbook_bootstrap_repro_2; Owner: -
--

ALTER TABLE ONLY public._pages_v_blocks_contrast_comparison_pairs
    ADD CONSTRAINT _pages_v_blocks_contrast_comparison_pairs_parent_id_fk FOREIGN KEY (_parent_id) REFERENCES public._pages_v_blocks_contrast_comparison(id) ON DELETE CASCADE;


--
-- Name: _pages_v_blocks_contrast_comparison _pages_v_blocks_contrast_comparison_parent_id_fk; Type: FK CONSTRAINT; Schema: handbook_bootstrap_repro_2; Owner: -
--

ALTER TABLE ONLY public._pages_v_blocks_contrast_comparison
    ADD CONSTRAINT _pages_v_blocks_contrast_comparison_parent_id_fk FOREIGN KEY (_parent_id) REFERENCES public._pages_v(id) ON DELETE CASCADE;


--
-- Name: _pages_v_blocks_extension_example _pages_v_blocks_extension_example_parent_id_fk; Type: FK CONSTRAINT; Schema: handbook_bootstrap_repro_2; Owner: -
--

ALTER TABLE ONLY public._pages_v_blocks_extension_example
    ADD CONSTRAINT _pages_v_blocks_extension_example_parent_id_fk FOREIGN KEY (_parent_id) REFERENCES public._pages_v(id) ON DELETE CASCADE;


--
-- Name: _pages_v_blocks_external_embed _pages_v_blocks_external_embed_parent_id_fk; Type: FK CONSTRAINT; Schema: handbook_bootstrap_repro_2; Owner: -
--

ALTER TABLE ONLY public._pages_v_blocks_external_embed
    ADD CONSTRAINT _pages_v_blocks_external_embed_parent_id_fk FOREIGN KEY (_parent_id) REFERENCES public._pages_v(id) ON DELETE CASCADE;


--
-- Name: _pages_v_blocks_guideline _pages_v_blocks_guideline_image_id_media_id_fk; Type: FK CONSTRAINT; Schema: handbook_bootstrap_repro_2; Owner: -
--

ALTER TABLE ONLY public._pages_v_blocks_guideline
    ADD CONSTRAINT _pages_v_blocks_guideline_image_id_media_id_fk FOREIGN KEY (image_id) REFERENCES public.media(id) ON DELETE SET NULL;


--
-- Name: _pages_v_blocks_guideline _pages_v_blocks_guideline_parent_id_fk; Type: FK CONSTRAINT; Schema: handbook_bootstrap_repro_2; Owner: -
--

ALTER TABLE ONLY public._pages_v_blocks_guideline
    ADD CONSTRAINT _pages_v_blocks_guideline_parent_id_fk FOREIGN KEY (_parent_id) REFERENCES public._pages_v(id) ON DELETE CASCADE;


--
-- Name: _pages_v_blocks_layout_specimen _pages_v_blocks_layout_specimen_parent_id_fk; Type: FK CONSTRAINT; Schema: handbook_bootstrap_repro_2; Owner: -
--

ALTER TABLE ONLY public._pages_v_blocks_layout_specimen
    ADD CONSTRAINT _pages_v_blocks_layout_specimen_parent_id_fk FOREIGN KEY (_parent_id) REFERENCES public._pages_v(id) ON DELETE CASCADE;


--
-- Name: _pages_v_blocks_layout_specimen_regions _pages_v_blocks_layout_specimen_regions_parent_id_fk; Type: FK CONSTRAINT; Schema: handbook_bootstrap_repro_2; Owner: -
--

ALTER TABLE ONLY public._pages_v_blocks_layout_specimen_regions
    ADD CONSTRAINT _pages_v_blocks_layout_specimen_regions_parent_id_fk FOREIGN KEY (_parent_id) REFERENCES public._pages_v_blocks_layout_specimen(id) ON DELETE CASCADE;


--
-- Name: _pages_v_blocks_message_comparison_items _pages_v_blocks_message_comparison_items_parent_id_fk; Type: FK CONSTRAINT; Schema: handbook_bootstrap_repro_2; Owner: -
--

ALTER TABLE ONLY public._pages_v_blocks_message_comparison_items
    ADD CONSTRAINT _pages_v_blocks_message_comparison_items_parent_id_fk FOREIGN KEY (_parent_id) REFERENCES public._pages_v_blocks_message_comparison(id) ON DELETE CASCADE;


--
-- Name: _pages_v_blocks_message_comparison _pages_v_blocks_message_comparison_parent_id_fk; Type: FK CONSTRAINT; Schema: handbook_bootstrap_repro_2; Owner: -
--

ALTER TABLE ONLY public._pages_v_blocks_message_comparison
    ADD CONSTRAINT _pages_v_blocks_message_comparison_parent_id_fk FOREIGN KEY (_parent_id) REFERENCES public._pages_v(id) ON DELETE CASCADE;


--
-- Name: _pages_v_blocks_presentation_card _pages_v_blocks_presentation_card_parent_id_fk; Type: FK CONSTRAINT; Schema: handbook_bootstrap_repro_2; Owner: -
--

ALTER TABLE ONLY public._pages_v_blocks_presentation_card
    ADD CONSTRAINT _pages_v_blocks_presentation_card_parent_id_fk FOREIGN KEY (_parent_id) REFERENCES public._pages_v(id) ON DELETE CASCADE;


--
-- Name: _pages_v_blocks_spacing_example_groups _pages_v_blocks_spacing_example_groups_parent_id_fk; Type: FK CONSTRAINT; Schema: handbook_bootstrap_repro_2; Owner: -
--

ALTER TABLE ONLY public._pages_v_blocks_spacing_example_groups
    ADD CONSTRAINT _pages_v_blocks_spacing_example_groups_parent_id_fk FOREIGN KEY (_parent_id) REFERENCES public._pages_v_blocks_spacing_example(id) ON DELETE CASCADE;


--
-- Name: _pages_v_blocks_spacing_example _pages_v_blocks_spacing_example_parent_id_fk; Type: FK CONSTRAINT; Schema: handbook_bootstrap_repro_2; Owner: -
--

ALTER TABLE ONLY public._pages_v_blocks_spacing_example
    ADD CONSTRAINT _pages_v_blocks_spacing_example_parent_id_fk FOREIGN KEY (_parent_id) REFERENCES public._pages_v(id) ON DELETE CASCADE;


--
-- Name: _pages_v_blocks_spacing_scale _pages_v_blocks_spacing_scale_parent_id_fk; Type: FK CONSTRAINT; Schema: handbook_bootstrap_repro_2; Owner: -
--

ALTER TABLE ONLY public._pages_v_blocks_spacing_scale
    ADD CONSTRAINT _pages_v_blocks_spacing_scale_parent_id_fk FOREIGN KEY (_parent_id) REFERENCES public._pages_v(id) ON DELETE CASCADE;


--
-- Name: _pages_v_blocks_spacing_scale_steps _pages_v_blocks_spacing_scale_steps_parent_id_fk; Type: FK CONSTRAINT; Schema: handbook_bootstrap_repro_2; Owner: -
--

ALTER TABLE ONLY public._pages_v_blocks_spacing_scale_steps
    ADD CONSTRAINT _pages_v_blocks_spacing_scale_steps_parent_id_fk FOREIGN KEY (_parent_id) REFERENCES public._pages_v_blocks_spacing_scale(id) ON DELETE CASCADE;


--
-- Name: _pages_v_blocks_study _pages_v_blocks_study_parent_id_fk; Type: FK CONSTRAINT; Schema: handbook_bootstrap_repro_2; Owner: -
--

ALTER TABLE ONLY public._pages_v_blocks_study
    ADD CONSTRAINT _pages_v_blocks_study_parent_id_fk FOREIGN KEY (_parent_id) REFERENCES public._pages_v(id) ON DELETE CASCADE;


--
-- Name: _pages_v_blocks_text _pages_v_blocks_text_parent_id_fk; Type: FK CONSTRAINT; Schema: handbook_bootstrap_repro_2; Owner: -
--

ALTER TABLE ONLY public._pages_v_blocks_text
    ADD CONSTRAINT _pages_v_blocks_text_parent_id_fk FOREIGN KEY (_parent_id) REFERENCES public._pages_v(id) ON DELETE CASCADE;


--
-- Name: _pages_v_blocks_typography_specimen _pages_v_blocks_typography_specimen_parent_id_fk; Type: FK CONSTRAINT; Schema: handbook_bootstrap_repro_2; Owner: -
--

ALTER TABLE ONLY public._pages_v_blocks_typography_specimen
    ADD CONSTRAINT _pages_v_blocks_typography_specimen_parent_id_fk FOREIGN KEY (_parent_id) REFERENCES public._pages_v(id) ON DELETE CASCADE;


--
-- Name: _pages_v_blocks_typography_specimen_samples _pages_v_blocks_typography_specimen_samples_parent_id_fk; Type: FK CONSTRAINT; Schema: handbook_bootstrap_repro_2; Owner: -
--

ALTER TABLE ONLY public._pages_v_blocks_typography_specimen_samples
    ADD CONSTRAINT _pages_v_blocks_typography_specimen_samples_parent_id_fk FOREIGN KEY (_parent_id) REFERENCES public._pages_v_blocks_typography_specimen(id) ON DELETE CASCADE;


--
-- Name: _pages_v_blocks_workflow_study _pages_v_blocks_workflow_study_parent_id_fk; Type: FK CONSTRAINT; Schema: handbook_bootstrap_repro_2; Owner: -
--

ALTER TABLE ONLY public._pages_v_blocks_workflow_study
    ADD CONSTRAINT _pages_v_blocks_workflow_study_parent_id_fk FOREIGN KEY (_parent_id) REFERENCES public._pages_v(id) ON DELETE CASCADE;


--
-- Name: _pages_v_blocks_workflow_study_steps _pages_v_blocks_workflow_study_steps_parent_id_fk; Type: FK CONSTRAINT; Schema: handbook_bootstrap_repro_2; Owner: -
--

ALTER TABLE ONLY public._pages_v_blocks_workflow_study_steps
    ADD CONSTRAINT _pages_v_blocks_workflow_study_steps_parent_id_fk FOREIGN KEY (_parent_id) REFERENCES public._pages_v_blocks_workflow_study(id) ON DELETE CASCADE;


--
-- Name: _pages_v _pages_v_parent_id_pages_id_fk; Type: FK CONSTRAINT; Schema: handbook_bootstrap_repro_2; Owner: -
--

ALTER TABLE ONLY public._pages_v
    ADD CONSTRAINT _pages_v_parent_id_pages_id_fk FOREIGN KEY (parent_id) REFERENCES public.pages(id) ON DELETE SET NULL;


--
-- Name: _pages_v _pages_v_version_contract_assets_id_contract_asset_sets_id_fk; Type: FK CONSTRAINT; Schema: handbook_bootstrap_repro_2; Owner: -
--

ALTER TABLE ONLY public._pages_v
    ADD CONSTRAINT _pages_v_version_contract_assets_id_contract_asset_sets_id_fk FOREIGN KEY (version_contract_assets_id) REFERENCES public.contract_asset_sets(id) ON DELETE SET NULL;


--
-- Name: _pages_v _pages_v_version_design_system_id_design_systems_id_fk; Type: FK CONSTRAINT; Schema: handbook_bootstrap_repro_2; Owner: -
--

ALTER TABLE ONLY public._pages_v
    ADD CONSTRAINT _pages_v_version_design_system_id_design_systems_id_fk FOREIGN KEY (version_design_system_id) REFERENCES public.design_systems(id) ON DELETE SET NULL;


--
-- Name: _pages_v_version_external_links _pages_v_version_external_links_parent_id_fk; Type: FK CONSTRAINT; Schema: handbook_bootstrap_repro_2; Owner: -
--

ALTER TABLE ONLY public._pages_v_version_external_links
    ADD CONSTRAINT _pages_v_version_external_links_parent_id_fk FOREIGN KEY (_parent_id) REFERENCES public._pages_v(id) ON DELETE CASCADE;


--
-- Name: _pages_v _pages_v_version_home_template_collaboration_primary_id_pages_i; Type: FK CONSTRAINT; Schema: handbook_bootstrap_repro_2; Owner: -
--

ALTER TABLE ONLY public._pages_v
    ADD CONSTRAINT _pages_v_version_home_template_collaboration_primary_id_pages_i FOREIGN KEY (version_home_template_collaboration_primary_id) REFERENCES public.pages(id) ON DELETE SET NULL;


--
-- Name: _pages_v _pages_v_version_home_template_collaboration_secondary_id_pages; Type: FK CONSTRAINT; Schema: handbook_bootstrap_repro_2; Owner: -
--

ALTER TABLE ONLY public._pages_v
    ADD CONSTRAINT _pages_v_version_home_template_collaboration_secondary_id_pages FOREIGN KEY (version_home_template_collaboration_secondary_id) REFERENCES public.pages(id) ON DELETE SET NULL;


--
-- Name: _pages_v _pages_v_version_home_template_components_primary_id_pages_id_f; Type: FK CONSTRAINT; Schema: handbook_bootstrap_repro_2; Owner: -
--

ALTER TABLE ONLY public._pages_v
    ADD CONSTRAINT _pages_v_version_home_template_components_primary_id_pages_id_f FOREIGN KEY (version_home_template_components_primary_id) REFERENCES public.pages(id) ON DELETE SET NULL;


--
-- Name: _pages_v _pages_v_version_home_template_example_primary_id_pages_id_fk; Type: FK CONSTRAINT; Schema: handbook_bootstrap_repro_2; Owner: -
--

ALTER TABLE ONLY public._pages_v
    ADD CONSTRAINT _pages_v_version_home_template_example_primary_id_pages_id_fk FOREIGN KEY (version_home_template_example_primary_id) REFERENCES public.pages(id) ON DELETE SET NULL;


--
-- Name: _pages_v _pages_v_version_home_template_flow_primary_id_pages_id_fk; Type: FK CONSTRAINT; Schema: handbook_bootstrap_repro_2; Owner: -
--

ALTER TABLE ONLY public._pages_v
    ADD CONSTRAINT _pages_v_version_home_template_flow_primary_id_pages_id_fk FOREIGN KEY (version_home_template_flow_primary_id) REFERENCES public.pages(id) ON DELETE SET NULL;


--
-- Name: _pages_v _pages_v_version_home_template_flow_secondary_id_pages_id_fk; Type: FK CONSTRAINT; Schema: handbook_bootstrap_repro_2; Owner: -
--

ALTER TABLE ONLY public._pages_v
    ADD CONSTRAINT _pages_v_version_home_template_flow_secondary_id_pages_id_fk FOREIGN KEY (version_home_template_flow_secondary_id) REFERENCES public.pages(id) ON DELETE SET NULL;


--
-- Name: _pages_v _pages_v_version_home_template_foundations_primary_id_pages_id_; Type: FK CONSTRAINT; Schema: handbook_bootstrap_repro_2; Owner: -
--

ALTER TABLE ONLY public._pages_v
    ADD CONSTRAINT _pages_v_version_home_template_foundations_primary_id_pages_id_ FOREIGN KEY (version_home_template_foundations_primary_id) REFERENCES public.pages(id) ON DELETE SET NULL;


--
-- Name: _pages_v _pages_v_version_home_template_foundations_secondary_id_pages_i; Type: FK CONSTRAINT; Schema: handbook_bootstrap_repro_2; Owner: -
--

ALTER TABLE ONLY public._pages_v
    ADD CONSTRAINT _pages_v_version_home_template_foundations_secondary_id_pages_i FOREIGN KEY (version_home_template_foundations_secondary_id) REFERENCES public.pages(id) ON DELETE SET NULL;


--
-- Name: _pages_v _pages_v_version_home_template_page_primary_id_pages_id_fk; Type: FK CONSTRAINT; Schema: handbook_bootstrap_repro_2; Owner: -
--

ALTER TABLE ONLY public._pages_v
    ADD CONSTRAINT _pages_v_version_home_template_page_primary_id_pages_id_fk FOREIGN KEY (version_home_template_page_primary_id) REFERENCES public.pages(id) ON DELETE SET NULL;


--
-- Name: _pages_v _pages_v_version_home_template_page_secondary_id_pages_id_fk; Type: FK CONSTRAINT; Schema: handbook_bootstrap_repro_2; Owner: -
--

ALTER TABLE ONLY public._pages_v
    ADD CONSTRAINT _pages_v_version_home_template_page_secondary_id_pages_id_fk FOREIGN KEY (version_home_template_page_secondary_id) REFERENCES public.pages(id) ON DELETE SET NULL;


--
-- Name: _pages_v _pages_v_version_parent_id_pages_id_fk; Type: FK CONSTRAINT; Schema: handbook_bootstrap_repro_2; Owner: -
--

ALTER TABLE ONLY public._pages_v
    ADD CONSTRAINT _pages_v_version_parent_id_pages_id_fk FOREIGN KEY (version_parent_id) REFERENCES public.pages(id) ON DELETE SET NULL;


--
-- Name: _system_module_configurations_v _system_module_configurations_v_parent_id_system_module_configu; Type: FK CONSTRAINT; Schema: handbook_bootstrap_repro_2; Owner: -
--

ALTER TABLE ONLY public._system_module_configurations_v
    ADD CONSTRAINT _system_module_configurations_v_parent_id_system_module_configu FOREIGN KEY (parent_id) REFERENCES public.system_module_configurations(id) ON DELETE SET NULL;


--
-- Name: _system_module_configurations_v _system_module_configurations_v_version_design_system_id_design; Type: FK CONSTRAINT; Schema: handbook_bootstrap_repro_2; Owner: -
--

ALTER TABLE ONLY public._system_module_configurations_v
    ADD CONSTRAINT _system_module_configurations_v_version_design_system_id_design FOREIGN KEY (version_design_system_id) REFERENCES public.design_systems(id) ON DELETE SET NULL;


--
-- Name: _system_module_configurations_v_version_modules _system_module_configurations_v_version_modules_parent_id_fk; Type: FK CONSTRAINT; Schema: handbook_bootstrap_repro_2; Owner: -
--

ALTER TABLE ONLY public._system_module_configurations_v_version_modules
    ADD CONSTRAINT _system_module_configurations_v_version_modules_parent_id_fk FOREIGN KEY (_parent_id) REFERENCES public._system_module_configurations_v(id) ON DELETE CASCADE;


--
-- Name: contract_asset_sets contract_asset_sets_based_on_id_contract_asset_sets_id_fk; Type: FK CONSTRAINT; Schema: handbook_bootstrap_repro_2; Owner: -
--

ALTER TABLE ONLY public.contract_asset_sets
    ADD CONSTRAINT contract_asset_sets_based_on_id_contract_asset_sets_id_fk FOREIGN KEY (based_on_id) REFERENCES public.contract_asset_sets(id) ON DELETE SET NULL;


--
-- Name: contract_asset_sets contract_asset_sets_page_id_pages_id_fk; Type: FK CONSTRAINT; Schema: handbook_bootstrap_repro_2; Owner: -
--

ALTER TABLE ONLY public.contract_asset_sets
    ADD CONSTRAINT contract_asset_sets_page_id_pages_id_fk FOREIGN KEY (page_id) REFERENCES public.pages(id) ON DELETE SET NULL;


--
-- Name: contract_asset_sets contract_asset_sets_uploaded_by_id_users_id_fk; Type: FK CONSTRAINT; Schema: handbook_bootstrap_repro_2; Owner: -
--

ALTER TABLE ONLY public.contract_asset_sets
    ADD CONSTRAINT contract_asset_sets_uploaded_by_id_users_id_fk FOREIGN KEY (uploaded_by_id) REFERENCES public.users(id) ON DELETE SET NULL;


--
-- Name: contract_bindings contract_bindings_design_system_id_design_systems_id_fk; Type: FK CONSTRAINT; Schema: handbook_bootstrap_repro_2; Owner: -
--

ALTER TABLE ONLY public.contract_bindings
    ADD CONSTRAINT contract_bindings_design_system_id_design_systems_id_fk FOREIGN KEY (design_system_id) REFERENCES public.design_systems(id) ON DELETE SET NULL;


--
-- Name: design_systems_component_release_libraries design_systems_component_release_libraries_parent_id_fk; Type: FK CONSTRAINT; Schema: handbook_bootstrap_repro_2; Owner: -
--

ALTER TABLE ONLY public.design_systems_component_release_libraries
    ADD CONSTRAINT design_systems_component_release_libraries_parent_id_fk FOREIGN KEY (_parent_id) REFERENCES public.design_systems(id) ON DELETE CASCADE;


--
-- Name: design_systems design_systems_home_id_pages_id_fk; Type: FK CONSTRAINT; Schema: handbook_bootstrap_repro_2; Owner: -
--

ALTER TABLE ONLY public.design_systems
    ADD CONSTRAINT design_systems_home_id_pages_id_fk FOREIGN KEY (home_id) REFERENCES public.pages(id) ON DELETE SET NULL;


--
-- Name: implementations implementations_component_page_id_pages_id_fk; Type: FK CONSTRAINT; Schema: handbook_bootstrap_repro_2; Owner: -
--

ALTER TABLE ONLY public.implementations
    ADD CONSTRAINT implementations_component_page_id_pages_id_fk FOREIGN KEY (component_page_id) REFERENCES public.pages(id) ON DELETE SET NULL;


--
-- Name: implementations_contexts implementations_contexts_parent_fk; Type: FK CONSTRAINT; Schema: handbook_bootstrap_repro_2; Owner: -
--

ALTER TABLE ONLY public.implementations_contexts
    ADD CONSTRAINT implementations_contexts_parent_fk FOREIGN KEY (parent_id) REFERENCES public.implementations(id) ON DELETE CASCADE;


--
-- Name: media media_design_system_id_design_systems_id_fk; Type: FK CONSTRAINT; Schema: handbook_bootstrap_repro_2; Owner: -
--

ALTER TABLE ONLY public.media
    ADD CONSTRAINT media_design_system_id_design_systems_id_fk FOREIGN KEY (design_system_id) REFERENCES public.design_systems(id) ON DELETE SET NULL;


--
-- Name: pages_blocks_color_palette_colors pages_blocks_color_palette_colors_parent_id_fk; Type: FK CONSTRAINT; Schema: handbook_bootstrap_repro_2; Owner: -
--

ALTER TABLE ONLY public.pages_blocks_color_palette_colors
    ADD CONSTRAINT pages_blocks_color_palette_colors_parent_id_fk FOREIGN KEY (_parent_id) REFERENCES public.pages_blocks_color_palette(id) ON DELETE CASCADE;


--
-- Name: pages_blocks_color_palette pages_blocks_color_palette_parent_id_fk; Type: FK CONSTRAINT; Schema: handbook_bootstrap_repro_2; Owner: -
--

ALTER TABLE ONLY public.pages_blocks_color_palette
    ADD CONSTRAINT pages_blocks_color_palette_parent_id_fk FOREIGN KEY (_parent_id) REFERENCES public.pages(id) ON DELETE CASCADE;


--
-- Name: pages_blocks_component_specimen pages_blocks_component_specimen_parent_id_fk; Type: FK CONSTRAINT; Schema: handbook_bootstrap_repro_2; Owner: -
--

ALTER TABLE ONLY public.pages_blocks_component_specimen
    ADD CONSTRAINT pages_blocks_component_specimen_parent_id_fk FOREIGN KEY (_parent_id) REFERENCES public.pages(id) ON DELETE CASCADE;


--
-- Name: pages_blocks_component_specimen_samples pages_blocks_component_specimen_samples_parent_id_fk; Type: FK CONSTRAINT; Schema: handbook_bootstrap_repro_2; Owner: -
--

ALTER TABLE ONLY public.pages_blocks_component_specimen_samples
    ADD CONSTRAINT pages_blocks_component_specimen_samples_parent_id_fk FOREIGN KEY (_parent_id) REFERENCES public.pages_blocks_component_specimen(id) ON DELETE CASCADE;


--
-- Name: pages_blocks_component_study pages_blocks_component_study_parent_id_fk; Type: FK CONSTRAINT; Schema: handbook_bootstrap_repro_2; Owner: -
--

ALTER TABLE ONLY public.pages_blocks_component_study
    ADD CONSTRAINT pages_blocks_component_study_parent_id_fk FOREIGN KEY (_parent_id) REFERENCES public.pages(id) ON DELETE CASCADE;


--
-- Name: pages_blocks_contrast_comparison_pairs pages_blocks_contrast_comparison_pairs_parent_id_fk; Type: FK CONSTRAINT; Schema: handbook_bootstrap_repro_2; Owner: -
--

ALTER TABLE ONLY public.pages_blocks_contrast_comparison_pairs
    ADD CONSTRAINT pages_blocks_contrast_comparison_pairs_parent_id_fk FOREIGN KEY (_parent_id) REFERENCES public.pages_blocks_contrast_comparison(id) ON DELETE CASCADE;


--
-- Name: pages_blocks_contrast_comparison pages_blocks_contrast_comparison_parent_id_fk; Type: FK CONSTRAINT; Schema: handbook_bootstrap_repro_2; Owner: -
--

ALTER TABLE ONLY public.pages_blocks_contrast_comparison
    ADD CONSTRAINT pages_blocks_contrast_comparison_parent_id_fk FOREIGN KEY (_parent_id) REFERENCES public.pages(id) ON DELETE CASCADE;


--
-- Name: pages_blocks_extension_example pages_blocks_extension_example_parent_id_fk; Type: FK CONSTRAINT; Schema: handbook_bootstrap_repro_2; Owner: -
--

ALTER TABLE ONLY public.pages_blocks_extension_example
    ADD CONSTRAINT pages_blocks_extension_example_parent_id_fk FOREIGN KEY (_parent_id) REFERENCES public.pages(id) ON DELETE CASCADE;


--
-- Name: pages_blocks_external_embed pages_blocks_external_embed_parent_id_fk; Type: FK CONSTRAINT; Schema: handbook_bootstrap_repro_2; Owner: -
--

ALTER TABLE ONLY public.pages_blocks_external_embed
    ADD CONSTRAINT pages_blocks_external_embed_parent_id_fk FOREIGN KEY (_parent_id) REFERENCES public.pages(id) ON DELETE CASCADE;


--
-- Name: pages_blocks_guideline pages_blocks_guideline_image_id_media_id_fk; Type: FK CONSTRAINT; Schema: handbook_bootstrap_repro_2; Owner: -
--

ALTER TABLE ONLY public.pages_blocks_guideline
    ADD CONSTRAINT pages_blocks_guideline_image_id_media_id_fk FOREIGN KEY (image_id) REFERENCES public.media(id) ON DELETE SET NULL;


--
-- Name: pages_blocks_guideline pages_blocks_guideline_parent_id_fk; Type: FK CONSTRAINT; Schema: handbook_bootstrap_repro_2; Owner: -
--

ALTER TABLE ONLY public.pages_blocks_guideline
    ADD CONSTRAINT pages_blocks_guideline_parent_id_fk FOREIGN KEY (_parent_id) REFERENCES public.pages(id) ON DELETE CASCADE;


--
-- Name: pages_blocks_layout_specimen pages_blocks_layout_specimen_parent_id_fk; Type: FK CONSTRAINT; Schema: handbook_bootstrap_repro_2; Owner: -
--

ALTER TABLE ONLY public.pages_blocks_layout_specimen
    ADD CONSTRAINT pages_blocks_layout_specimen_parent_id_fk FOREIGN KEY (_parent_id) REFERENCES public.pages(id) ON DELETE CASCADE;


--
-- Name: pages_blocks_layout_specimen_regions pages_blocks_layout_specimen_regions_parent_id_fk; Type: FK CONSTRAINT; Schema: handbook_bootstrap_repro_2; Owner: -
--

ALTER TABLE ONLY public.pages_blocks_layout_specimen_regions
    ADD CONSTRAINT pages_blocks_layout_specimen_regions_parent_id_fk FOREIGN KEY (_parent_id) REFERENCES public.pages_blocks_layout_specimen(id) ON DELETE CASCADE;


--
-- Name: pages_blocks_message_comparison_items pages_blocks_message_comparison_items_parent_id_fk; Type: FK CONSTRAINT; Schema: handbook_bootstrap_repro_2; Owner: -
--

ALTER TABLE ONLY public.pages_blocks_message_comparison_items
    ADD CONSTRAINT pages_blocks_message_comparison_items_parent_id_fk FOREIGN KEY (_parent_id) REFERENCES public.pages_blocks_message_comparison(id) ON DELETE CASCADE;


--
-- Name: pages_blocks_message_comparison pages_blocks_message_comparison_parent_id_fk; Type: FK CONSTRAINT; Schema: handbook_bootstrap_repro_2; Owner: -
--

ALTER TABLE ONLY public.pages_blocks_message_comparison
    ADD CONSTRAINT pages_blocks_message_comparison_parent_id_fk FOREIGN KEY (_parent_id) REFERENCES public.pages(id) ON DELETE CASCADE;


--
-- Name: pages_blocks_presentation_card pages_blocks_presentation_card_parent_id_fk; Type: FK CONSTRAINT; Schema: handbook_bootstrap_repro_2; Owner: -
--

ALTER TABLE ONLY public.pages_blocks_presentation_card
    ADD CONSTRAINT pages_blocks_presentation_card_parent_id_fk FOREIGN KEY (_parent_id) REFERENCES public.pages(id) ON DELETE CASCADE;


--
-- Name: pages_blocks_spacing_example_groups pages_blocks_spacing_example_groups_parent_id_fk; Type: FK CONSTRAINT; Schema: handbook_bootstrap_repro_2; Owner: -
--

ALTER TABLE ONLY public.pages_blocks_spacing_example_groups
    ADD CONSTRAINT pages_blocks_spacing_example_groups_parent_id_fk FOREIGN KEY (_parent_id) REFERENCES public.pages_blocks_spacing_example(id) ON DELETE CASCADE;


--
-- Name: pages_blocks_spacing_example pages_blocks_spacing_example_parent_id_fk; Type: FK CONSTRAINT; Schema: handbook_bootstrap_repro_2; Owner: -
--

ALTER TABLE ONLY public.pages_blocks_spacing_example
    ADD CONSTRAINT pages_blocks_spacing_example_parent_id_fk FOREIGN KEY (_parent_id) REFERENCES public.pages(id) ON DELETE CASCADE;


--
-- Name: pages_blocks_spacing_scale pages_blocks_spacing_scale_parent_id_fk; Type: FK CONSTRAINT; Schema: handbook_bootstrap_repro_2; Owner: -
--

ALTER TABLE ONLY public.pages_blocks_spacing_scale
    ADD CONSTRAINT pages_blocks_spacing_scale_parent_id_fk FOREIGN KEY (_parent_id) REFERENCES public.pages(id) ON DELETE CASCADE;


--
-- Name: pages_blocks_spacing_scale_steps pages_blocks_spacing_scale_steps_parent_id_fk; Type: FK CONSTRAINT; Schema: handbook_bootstrap_repro_2; Owner: -
--

ALTER TABLE ONLY public.pages_blocks_spacing_scale_steps
    ADD CONSTRAINT pages_blocks_spacing_scale_steps_parent_id_fk FOREIGN KEY (_parent_id) REFERENCES public.pages_blocks_spacing_scale(id) ON DELETE CASCADE;


--
-- Name: pages_blocks_study pages_blocks_study_parent_id_fk; Type: FK CONSTRAINT; Schema: handbook_bootstrap_repro_2; Owner: -
--

ALTER TABLE ONLY public.pages_blocks_study
    ADD CONSTRAINT pages_blocks_study_parent_id_fk FOREIGN KEY (_parent_id) REFERENCES public.pages(id) ON DELETE CASCADE;


--
-- Name: pages_blocks_text pages_blocks_text_parent_id_fk; Type: FK CONSTRAINT; Schema: handbook_bootstrap_repro_2; Owner: -
--

ALTER TABLE ONLY public.pages_blocks_text
    ADD CONSTRAINT pages_blocks_text_parent_id_fk FOREIGN KEY (_parent_id) REFERENCES public.pages(id) ON DELETE CASCADE;


--
-- Name: pages_blocks_typography_specimen pages_blocks_typography_specimen_parent_id_fk; Type: FK CONSTRAINT; Schema: handbook_bootstrap_repro_2; Owner: -
--

ALTER TABLE ONLY public.pages_blocks_typography_specimen
    ADD CONSTRAINT pages_blocks_typography_specimen_parent_id_fk FOREIGN KEY (_parent_id) REFERENCES public.pages(id) ON DELETE CASCADE;


--
-- Name: pages_blocks_typography_specimen_samples pages_blocks_typography_specimen_samples_parent_id_fk; Type: FK CONSTRAINT; Schema: handbook_bootstrap_repro_2; Owner: -
--

ALTER TABLE ONLY public.pages_blocks_typography_specimen_samples
    ADD CONSTRAINT pages_blocks_typography_specimen_samples_parent_id_fk FOREIGN KEY (_parent_id) REFERENCES public.pages_blocks_typography_specimen(id) ON DELETE CASCADE;


--
-- Name: pages_blocks_workflow_study pages_blocks_workflow_study_parent_id_fk; Type: FK CONSTRAINT; Schema: handbook_bootstrap_repro_2; Owner: -
--

ALTER TABLE ONLY public.pages_blocks_workflow_study
    ADD CONSTRAINT pages_blocks_workflow_study_parent_id_fk FOREIGN KEY (_parent_id) REFERENCES public.pages(id) ON DELETE CASCADE;


--
-- Name: pages_blocks_workflow_study_steps pages_blocks_workflow_study_steps_parent_id_fk; Type: FK CONSTRAINT; Schema: handbook_bootstrap_repro_2; Owner: -
--

ALTER TABLE ONLY public.pages_blocks_workflow_study_steps
    ADD CONSTRAINT pages_blocks_workflow_study_steps_parent_id_fk FOREIGN KEY (_parent_id) REFERENCES public.pages_blocks_workflow_study(id) ON DELETE CASCADE;


--
-- Name: pages pages_contract_assets_id_contract_asset_sets_id_fk; Type: FK CONSTRAINT; Schema: handbook_bootstrap_repro_2; Owner: -
--

ALTER TABLE ONLY public.pages
    ADD CONSTRAINT pages_contract_assets_id_contract_asset_sets_id_fk FOREIGN KEY (contract_assets_id) REFERENCES public.contract_asset_sets(id) ON DELETE SET NULL;


--
-- Name: pages pages_design_system_id_design_systems_id_fk; Type: FK CONSTRAINT; Schema: handbook_bootstrap_repro_2; Owner: -
--

ALTER TABLE ONLY public.pages
    ADD CONSTRAINT pages_design_system_id_design_systems_id_fk FOREIGN KEY (design_system_id) REFERENCES public.design_systems(id) ON DELETE SET NULL;


--
-- Name: pages_external_links pages_external_links_parent_id_fk; Type: FK CONSTRAINT; Schema: handbook_bootstrap_repro_2; Owner: -
--

ALTER TABLE ONLY public.pages_external_links
    ADD CONSTRAINT pages_external_links_parent_id_fk FOREIGN KEY (_parent_id) REFERENCES public.pages(id) ON DELETE CASCADE;


--
-- Name: pages pages_home_template_collaboration_primary_id_pages_id_fk; Type: FK CONSTRAINT; Schema: handbook_bootstrap_repro_2; Owner: -
--

ALTER TABLE ONLY public.pages
    ADD CONSTRAINT pages_home_template_collaboration_primary_id_pages_id_fk FOREIGN KEY (home_template_collaboration_primary_id) REFERENCES public.pages(id) ON DELETE SET NULL;


--
-- Name: pages pages_home_template_collaboration_secondary_id_pages_id_fk; Type: FK CONSTRAINT; Schema: handbook_bootstrap_repro_2; Owner: -
--

ALTER TABLE ONLY public.pages
    ADD CONSTRAINT pages_home_template_collaboration_secondary_id_pages_id_fk FOREIGN KEY (home_template_collaboration_secondary_id) REFERENCES public.pages(id) ON DELETE SET NULL;


--
-- Name: pages pages_home_template_components_primary_id_pages_id_fk; Type: FK CONSTRAINT; Schema: handbook_bootstrap_repro_2; Owner: -
--

ALTER TABLE ONLY public.pages
    ADD CONSTRAINT pages_home_template_components_primary_id_pages_id_fk FOREIGN KEY (home_template_components_primary_id) REFERENCES public.pages(id) ON DELETE SET NULL;


--
-- Name: pages pages_home_template_example_primary_id_pages_id_fk; Type: FK CONSTRAINT; Schema: handbook_bootstrap_repro_2; Owner: -
--

ALTER TABLE ONLY public.pages
    ADD CONSTRAINT pages_home_template_example_primary_id_pages_id_fk FOREIGN KEY (home_template_example_primary_id) REFERENCES public.pages(id) ON DELETE SET NULL;


--
-- Name: pages pages_home_template_flow_primary_id_pages_id_fk; Type: FK CONSTRAINT; Schema: handbook_bootstrap_repro_2; Owner: -
--

ALTER TABLE ONLY public.pages
    ADD CONSTRAINT pages_home_template_flow_primary_id_pages_id_fk FOREIGN KEY (home_template_flow_primary_id) REFERENCES public.pages(id) ON DELETE SET NULL;


--
-- Name: pages pages_home_template_flow_secondary_id_pages_id_fk; Type: FK CONSTRAINT; Schema: handbook_bootstrap_repro_2; Owner: -
--

ALTER TABLE ONLY public.pages
    ADD CONSTRAINT pages_home_template_flow_secondary_id_pages_id_fk FOREIGN KEY (home_template_flow_secondary_id) REFERENCES public.pages(id) ON DELETE SET NULL;


--
-- Name: pages pages_home_template_foundations_primary_id_pages_id_fk; Type: FK CONSTRAINT; Schema: handbook_bootstrap_repro_2; Owner: -
--

ALTER TABLE ONLY public.pages
    ADD CONSTRAINT pages_home_template_foundations_primary_id_pages_id_fk FOREIGN KEY (home_template_foundations_primary_id) REFERENCES public.pages(id) ON DELETE SET NULL;


--
-- Name: pages pages_home_template_foundations_secondary_id_pages_id_fk; Type: FK CONSTRAINT; Schema: handbook_bootstrap_repro_2; Owner: -
--

ALTER TABLE ONLY public.pages
    ADD CONSTRAINT pages_home_template_foundations_secondary_id_pages_id_fk FOREIGN KEY (home_template_foundations_secondary_id) REFERENCES public.pages(id) ON DELETE SET NULL;


--
-- Name: pages pages_home_template_page_primary_id_pages_id_fk; Type: FK CONSTRAINT; Schema: handbook_bootstrap_repro_2; Owner: -
--

ALTER TABLE ONLY public.pages
    ADD CONSTRAINT pages_home_template_page_primary_id_pages_id_fk FOREIGN KEY (home_template_page_primary_id) REFERENCES public.pages(id) ON DELETE SET NULL;


--
-- Name: pages pages_home_template_page_secondary_id_pages_id_fk; Type: FK CONSTRAINT; Schema: handbook_bootstrap_repro_2; Owner: -
--

ALTER TABLE ONLY public.pages
    ADD CONSTRAINT pages_home_template_page_secondary_id_pages_id_fk FOREIGN KEY (home_template_page_secondary_id) REFERENCES public.pages(id) ON DELETE SET NULL;


--
-- Name: pages pages_parent_id_pages_id_fk; Type: FK CONSTRAINT; Schema: handbook_bootstrap_repro_2; Owner: -
--

ALTER TABLE ONLY public.pages
    ADD CONSTRAINT pages_parent_id_pages_id_fk FOREIGN KEY (parent_id) REFERENCES public.pages(id) ON DELETE SET NULL;


--
-- Name: payload_locked_documents_rels payload_locked_documents_rels_contract_asset_sets_fk; Type: FK CONSTRAINT; Schema: handbook_bootstrap_repro_2; Owner: -
--

ALTER TABLE ONLY public.payload_locked_documents_rels
    ADD CONSTRAINT payload_locked_documents_rels_contract_asset_sets_fk FOREIGN KEY (contract_asset_sets_id) REFERENCES public.contract_asset_sets(id) ON DELETE CASCADE;


--
-- Name: payload_locked_documents_rels payload_locked_documents_rels_contract_bindings_fk; Type: FK CONSTRAINT; Schema: handbook_bootstrap_repro_2; Owner: -
--

ALTER TABLE ONLY public.payload_locked_documents_rels
    ADD CONSTRAINT payload_locked_documents_rels_contract_bindings_fk FOREIGN KEY (contract_bindings_id) REFERENCES public.contract_bindings(id) ON DELETE CASCADE;


--
-- Name: payload_locked_documents_rels payload_locked_documents_rels_design_systems_fk; Type: FK CONSTRAINT; Schema: handbook_bootstrap_repro_2; Owner: -
--

ALTER TABLE ONLY public.payload_locked_documents_rels
    ADD CONSTRAINT payload_locked_documents_rels_design_systems_fk FOREIGN KEY (design_systems_id) REFERENCES public.design_systems(id) ON DELETE CASCADE;


--
-- Name: payload_locked_documents_rels payload_locked_documents_rels_extension_origin_blocks_fk; Type: FK CONSTRAINT; Schema: handbook_bootstrap_repro_2; Owner: -
--

ALTER TABLE ONLY public.payload_locked_documents_rels
    ADD CONSTRAINT payload_locked_documents_rels_extension_origin_blocks_fk FOREIGN KEY (extension_origin_blocks_id) REFERENCES public.extension_origin_blocks(id) ON DELETE CASCADE;


--
-- Name: payload_locked_documents_rels payload_locked_documents_rels_extension_origins_fk; Type: FK CONSTRAINT; Schema: handbook_bootstrap_repro_2; Owner: -
--

ALTER TABLE ONLY public.payload_locked_documents_rels
    ADD CONSTRAINT payload_locked_documents_rels_extension_origins_fk FOREIGN KEY (extension_origins_id) REFERENCES public.extension_origins(id) ON DELETE CASCADE;


--
-- Name: payload_locked_documents_rels payload_locked_documents_rels_implementations_fk; Type: FK CONSTRAINT; Schema: handbook_bootstrap_repro_2; Owner: -
--

ALTER TABLE ONLY public.payload_locked_documents_rels
    ADD CONSTRAINT payload_locked_documents_rels_implementations_fk FOREIGN KEY (implementations_id) REFERENCES public.implementations(id) ON DELETE CASCADE;


--
-- Name: payload_locked_documents_rels payload_locked_documents_rels_media_fk; Type: FK CONSTRAINT; Schema: handbook_bootstrap_repro_2; Owner: -
--

ALTER TABLE ONLY public.payload_locked_documents_rels
    ADD CONSTRAINT payload_locked_documents_rels_media_fk FOREIGN KEY (media_id) REFERENCES public.media(id) ON DELETE CASCADE;


--
-- Name: payload_locked_documents_rels payload_locked_documents_rels_pages_fk; Type: FK CONSTRAINT; Schema: handbook_bootstrap_repro_2; Owner: -
--

ALTER TABLE ONLY public.payload_locked_documents_rels
    ADD CONSTRAINT payload_locked_documents_rels_pages_fk FOREIGN KEY (pages_id) REFERENCES public.pages(id) ON DELETE CASCADE;


--
-- Name: payload_locked_documents_rels payload_locked_documents_rels_parent_fk; Type: FK CONSTRAINT; Schema: handbook_bootstrap_repro_2; Owner: -
--

ALTER TABLE ONLY public.payload_locked_documents_rels
    ADD CONSTRAINT payload_locked_documents_rels_parent_fk FOREIGN KEY (parent_id) REFERENCES public.payload_locked_documents(id) ON DELETE CASCADE;


--
-- Name: payload_locked_documents_rels payload_locked_documents_rels_publication_events_fk; Type: FK CONSTRAINT; Schema: handbook_bootstrap_repro_2; Owner: -
--

ALTER TABLE ONLY public.payload_locked_documents_rels
    ADD CONSTRAINT payload_locked_documents_rels_publication_events_fk FOREIGN KEY (publication_events_id) REFERENCES public.publication_events(id) ON DELETE CASCADE;


--
-- Name: payload_locked_documents_rels payload_locked_documents_rels_system_module_configuration_fk; Type: FK CONSTRAINT; Schema: handbook_bootstrap_repro_2; Owner: -
--

ALTER TABLE ONLY public.payload_locked_documents_rels
    ADD CONSTRAINT payload_locked_documents_rels_system_module_configuration_fk FOREIGN KEY (system_module_configurations_id) REFERENCES public.system_module_configurations(id) ON DELETE CASCADE;


--
-- Name: payload_locked_documents_rels payload_locked_documents_rels_users_fk; Type: FK CONSTRAINT; Schema: handbook_bootstrap_repro_2; Owner: -
--

ALTER TABLE ONLY public.payload_locked_documents_rels
    ADD CONSTRAINT payload_locked_documents_rels_users_fk FOREIGN KEY (users_id) REFERENCES public.users(id) ON DELETE CASCADE;


--
-- Name: payload_preferences_rels payload_preferences_rels_parent_fk; Type: FK CONSTRAINT; Schema: handbook_bootstrap_repro_2; Owner: -
--

ALTER TABLE ONLY public.payload_preferences_rels
    ADD CONSTRAINT payload_preferences_rels_parent_fk FOREIGN KEY (parent_id) REFERENCES public.payload_preferences(id) ON DELETE CASCADE;


--
-- Name: payload_preferences_rels payload_preferences_rels_users_fk; Type: FK CONSTRAINT; Schema: handbook_bootstrap_repro_2; Owner: -
--

ALTER TABLE ONLY public.payload_preferences_rels
    ADD CONSTRAINT payload_preferences_rels_users_fk FOREIGN KEY (users_id) REFERENCES public.users(id) ON DELETE CASCADE;


--
-- Name: publication_events publication_events_design_system_id_design_systems_id_fk; Type: FK CONSTRAINT; Schema: handbook_bootstrap_repro_2; Owner: -
--

ALTER TABLE ONLY public.publication_events
    ADD CONSTRAINT publication_events_design_system_id_design_systems_id_fk FOREIGN KEY (design_system_id) REFERENCES public.design_systems(id) ON DELETE SET NULL;


--
-- Name: system_module_configurations system_module_configurations_design_system_id_design_systems_id; Type: FK CONSTRAINT; Schema: handbook_bootstrap_repro_2; Owner: -
--

ALTER TABLE ONLY public.system_module_configurations
    ADD CONSTRAINT system_module_configurations_design_system_id_design_systems_id FOREIGN KEY (design_system_id) REFERENCES public.design_systems(id) ON DELETE SET NULL;


--
-- Name: system_module_configurations_modules system_module_configurations_modules_parent_id_fk; Type: FK CONSTRAINT; Schema: handbook_bootstrap_repro_2; Owner: -
--

ALTER TABLE ONLY public.system_module_configurations_modules
    ADD CONSTRAINT system_module_configurations_modules_parent_id_fk FOREIGN KEY (_parent_id) REFERENCES public.system_module_configurations(id) ON DELETE CASCADE;


--
-- Name: users_memberships users_memberships_design_system_id_design_systems_id_fk; Type: FK CONSTRAINT; Schema: handbook_bootstrap_repro_2; Owner: -
--

ALTER TABLE ONLY public.users_memberships
    ADD CONSTRAINT users_memberships_design_system_id_design_systems_id_fk FOREIGN KEY (design_system_id) REFERENCES public.design_systems(id) ON DELETE SET NULL;


--
-- Name: users_memberships users_memberships_parent_id_fk; Type: FK CONSTRAINT; Schema: handbook_bootstrap_repro_2; Owner: -
--

ALTER TABLE ONLY public.users_memberships
    ADD CONSTRAINT users_memberships_parent_id_fk FOREIGN KEY (_parent_id) REFERENCES public.users(id) ON DELETE CASCADE;


--
-- Name: users_sessions users_sessions_parent_id_fk; Type: FK CONSTRAINT; Schema: handbook_bootstrap_repro_2; Owner: -
--

ALTER TABLE ONLY public.users_sessions
    ADD CONSTRAINT users_sessions_parent_id_fk FOREIGN KEY (_parent_id) REFERENCES public.users(id) ON DELETE CASCADE;


--
-- PostgreSQL database dump complete
--

-- Seed tombstones (included from 20261209-seed-tombstones.sql).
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

-- Canonical page template fields (included from 20261209-canonical-template-fields.sql).
ALTER TABLE public.pages ADD COLUMN IF NOT EXISTS "template_overview_purpose" character varying;
ALTER TABLE public.pages ADD COLUMN IF NOT EXISTS "template_overview_start" character varying;
ALTER TABLE public.pages ADD COLUMN IF NOT EXISTS "template_overview_examples" character varying;
ALTER TABLE public.pages ADD COLUMN IF NOT EXISTS "template_overview_boundaries" character varying;
ALTER TABLE public.pages ADD COLUMN IF NOT EXISTS "template_overview_sources" character varying;
ALTER TABLE public.pages ADD COLUMN IF NOT EXISTS "template_overview_notes" character varying;

ALTER TABLE public.pages ADD COLUMN IF NOT EXISTS "template_foundation_notes" character varying;

ALTER TABLE public.pages ADD COLUMN IF NOT EXISTS "template_guide_task" character varying;
ALTER TABLE public.pages ADD COLUMN IF NOT EXISTS "template_guide_example" character varying;
ALTER TABLE public.pages ADD COLUMN IF NOT EXISTS "template_guide_rules" character varying;
ALTER TABLE public.pages ADD COLUMN IF NOT EXISTS "template_guide_states" character varying;
ALTER TABLE public.pages ADD COLUMN IF NOT EXISTS "template_guide_sources" character varying;
ALTER TABLE public.pages ADD COLUMN IF NOT EXISTS "template_guide_notes" character varying;

ALTER TABLE public.pages ADD COLUMN IF NOT EXISTS "template_layout_notes" character varying;
ALTER TABLE public.pages ADD COLUMN IF NOT EXISTS "template_pattern_notes" character varying;
ALTER TABLE public.pages ADD COLUMN IF NOT EXISTS "template_component_notes" character varying;

ALTER TABLE public._pages_v ADD COLUMN IF NOT EXISTS "version_template_overview_purpose" character varying;
ALTER TABLE public._pages_v ADD COLUMN IF NOT EXISTS "version_template_overview_start" character varying;
ALTER TABLE public._pages_v ADD COLUMN IF NOT EXISTS "version_template_overview_examples" character varying;
ALTER TABLE public._pages_v ADD COLUMN IF NOT EXISTS "version_template_overview_boundaries" character varying;
ALTER TABLE public._pages_v ADD COLUMN IF NOT EXISTS "version_template_overview_sources" character varying;
ALTER TABLE public._pages_v ADD COLUMN IF NOT EXISTS "version_template_overview_notes" character varying;

ALTER TABLE public._pages_v ADD COLUMN IF NOT EXISTS "version_template_foundation_notes" character varying;

ALTER TABLE public._pages_v ADD COLUMN IF NOT EXISTS "version_template_guide_task" character varying;
ALTER TABLE public._pages_v ADD COLUMN IF NOT EXISTS "version_template_guide_example" character varying;
ALTER TABLE public._pages_v ADD COLUMN IF NOT EXISTS "version_template_guide_rules" character varying;
ALTER TABLE public._pages_v ADD COLUMN IF NOT EXISTS "version_template_guide_states" character varying;
ALTER TABLE public._pages_v ADD COLUMN IF NOT EXISTS "version_template_guide_sources" character varying;
ALTER TABLE public._pages_v ADD COLUMN IF NOT EXISTS "version_template_guide_notes" character varying;

ALTER TABLE public._pages_v ADD COLUMN IF NOT EXISTS "version_template_layout_notes" character varying;
ALTER TABLE public._pages_v ADD COLUMN IF NOT EXISTS "version_template_pattern_notes" character varying;
ALTER TABLE public._pages_v ADD COLUMN IF NOT EXISTS "version_template_component_notes" character varying;

-- Page structure roles and authoring skill fields (included from 20261209-page-structure-roles.sql).
ALTER TABLE public.pages ADD COLUMN IF NOT EXISTS "structure_role" character varying;
ALTER TABLE public.pages ADD COLUMN IF NOT EXISTS "chapter_role" character varying;
ALTER TABLE public.pages ADD COLUMN IF NOT EXISTS "path_mode" character varying;
ALTER TABLE public.pages ADD COLUMN IF NOT EXISTS "authoring_skill_mode" character varying;
ALTER TABLE public.pages ADD COLUMN IF NOT EXISTS "authoring_skill" character varying;

ALTER TABLE public._pages_v ADD COLUMN IF NOT EXISTS "version_structure_role" character varying;
ALTER TABLE public._pages_v ADD COLUMN IF NOT EXISTS "version_chapter_role" character varying;
ALTER TABLE public._pages_v ADD COLUMN IF NOT EXISTS "version_path_mode" character varying;
ALTER TABLE public._pages_v ADD COLUMN IF NOT EXISTS "version_authoring_skill_mode" character varying;
ALTER TABLE public._pages_v ADD COLUMN IF NOT EXISTS "version_authoring_skill" character varying;

-- Canonical component sections and universal notes.
ALTER TABLE public.pages ADD COLUMN IF NOT EXISTS "template_overview_purpose" character varying;
ALTER TABLE public.pages ADD COLUMN IF NOT EXISTS "template_overview_start" character varying;
ALTER TABLE public.pages ADD COLUMN IF NOT EXISTS "template_overview_examples" character varying;
ALTER TABLE public.pages ADD COLUMN IF NOT EXISTS "template_overview_boundaries" character varying;
ALTER TABLE public.pages ADD COLUMN IF NOT EXISTS "template_overview_sources" character varying;
ALTER TABLE public.pages ADD COLUMN IF NOT EXISTS "template_overview_notes" character varying;

ALTER TABLE public.pages ADD COLUMN IF NOT EXISTS "template_foundation_notes" character varying;

ALTER TABLE public.pages ADD COLUMN IF NOT EXISTS "template_guide_task" character varying;
ALTER TABLE public.pages ADD COLUMN IF NOT EXISTS "template_guide_example" character varying;
ALTER TABLE public.pages ADD COLUMN IF NOT EXISTS "template_guide_rules" character varying;
ALTER TABLE public.pages ADD COLUMN IF NOT EXISTS "template_guide_states" character varying;
ALTER TABLE public.pages ADD COLUMN IF NOT EXISTS "template_guide_sources" character varying;
ALTER TABLE public.pages ADD COLUMN IF NOT EXISTS "template_guide_notes" character varying;

ALTER TABLE public.pages ADD COLUMN IF NOT EXISTS "template_layout_notes" character varying;
ALTER TABLE public.pages ADD COLUMN IF NOT EXISTS "template_pattern_notes" character varying;
ALTER TABLE public.pages ADD COLUMN IF NOT EXISTS "template_component_notes" character varying;

ALTER TABLE public._pages_v ADD COLUMN IF NOT EXISTS "version_template_overview_purpose" character varying;
ALTER TABLE public._pages_v ADD COLUMN IF NOT EXISTS "version_template_overview_start" character varying;
ALTER TABLE public._pages_v ADD COLUMN IF NOT EXISTS "version_template_overview_examples" character varying;
ALTER TABLE public._pages_v ADD COLUMN IF NOT EXISTS "version_template_overview_boundaries" character varying;
ALTER TABLE public._pages_v ADD COLUMN IF NOT EXISTS "version_template_overview_sources" character varying;
ALTER TABLE public._pages_v ADD COLUMN IF NOT EXISTS "version_template_overview_notes" character varying;

ALTER TABLE public._pages_v ADD COLUMN IF NOT EXISTS "version_template_foundation_notes" character varying;

ALTER TABLE public._pages_v ADD COLUMN IF NOT EXISTS "version_template_guide_task" character varying;
ALTER TABLE public._pages_v ADD COLUMN IF NOT EXISTS "version_template_guide_example" character varying;
ALTER TABLE public._pages_v ADD COLUMN IF NOT EXISTS "version_template_guide_rules" character varying;
ALTER TABLE public._pages_v ADD COLUMN IF NOT EXISTS "version_template_guide_states" character varying;
ALTER TABLE public._pages_v ADD COLUMN IF NOT EXISTS "version_template_guide_sources" character varying;
ALTER TABLE public._pages_v ADD COLUMN IF NOT EXISTS "version_template_guide_notes" character varying;

ALTER TABLE public._pages_v ADD COLUMN IF NOT EXISTS "version_template_layout_notes" character varying;
ALTER TABLE public._pages_v ADD COLUMN IF NOT EXISTS "version_template_pattern_notes" character varying;
ALTER TABLE public._pages_v ADD COLUMN IF NOT EXISTS "version_template_component_notes" character varying;
ALTER TABLE public.pages ADD COLUMN IF NOT EXISTS "template_component_example" character varying;
ALTER TABLE public.pages ADD COLUMN IF NOT EXISTS "template_component_variants" character varying;
ALTER TABLE public.pages ADD COLUMN IF NOT EXISTS "template_component_labels" character varying;
ALTER TABLE public.pages ADD COLUMN IF NOT EXISTS "template_component_keyboard" character varying;
ALTER TABLE public.pages ADD COLUMN IF NOT EXISTS "template_component_semantics" character varying;
ALTER TABLE public.pages ADD COLUMN IF NOT EXISTS "template_component_sources" character varying;
ALTER TABLE public.pages ADD COLUMN IF NOT EXISTS "template_notes" character varying;
ALTER TABLE public._pages_v ADD COLUMN IF NOT EXISTS "version_template_component_example" character varying;
ALTER TABLE public._pages_v ADD COLUMN IF NOT EXISTS "version_template_component_variants" character varying;
ALTER TABLE public._pages_v ADD COLUMN IF NOT EXISTS "version_template_component_labels" character varying;
ALTER TABLE public._pages_v ADD COLUMN IF NOT EXISTS "version_template_component_keyboard" character varying;
ALTER TABLE public._pages_v ADD COLUMN IF NOT EXISTS "version_template_component_semantics" character varying;
ALTER TABLE public._pages_v ADD COLUMN IF NOT EXISTS "version_template_component_sources" character varying;
ALTER TABLE public._pages_v ADD COLUMN IF NOT EXISTS "version_template_notes" character varying;

-- Data-driven component catalogue.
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

-- Global Arve guidance references.
ALTER TABLE public.design_systems ADD COLUMN IF NOT EXISTS "guidance" jsonb;

-- Database-backed authoring skills.
CREATE TABLE IF NOT EXISTS public.authoring_skills (
  id serial PRIMARY KEY,
  skill_id character varying NOT NULL,
  title character varying NOT NULL,
  description character varying,
  scope character varying NOT NULL DEFAULT 'global',
  design_system_id integer,
  base_skill_id character varying,
  updated_at timestamp with time zone NOT NULL DEFAULT now(),
  created_at timestamp with time zone NOT NULL DEFAULT now()
);
CREATE UNIQUE INDEX IF NOT EXISTS authoring_skills_skill_id_idx ON public.authoring_skills (skill_id);
CREATE INDEX IF NOT EXISTS authoring_skills_design_system_idx ON public.authoring_skills (design_system_id);
CREATE TABLE IF NOT EXISTS public.authoring_skills_files (
  id character varying PRIMARY KEY,
  _order integer NOT NULL,
  _parent_id integer NOT NULL REFERENCES public.authoring_skills(id) ON DELETE CASCADE,
  path character varying NOT NULL,
  content text NOT NULL,
  sha256 character varying NOT NULL
);
CREATE INDEX IF NOT EXISTS authoring_skills_files_parent_idx ON public.authoring_skills_files (_parent_id);
-- authoring skill file ids are string ids (Payload array rows)
ALTER TABLE public.payload_locked_documents_rels ADD COLUMN IF NOT EXISTS authoring_skills_id integer;
DO $$
BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conname = 'payload_locked_documents_rels_authoring_skills_fk') THEN
    ALTER TABLE public.payload_locked_documents_rels ADD CONSTRAINT payload_locked_documents_rels_authoring_skills_fk FOREIGN KEY (authoring_skills_id) REFERENCES public.authoring_skills(id) ON DELETE CASCADE;
  END IF;
END $$;
CREATE INDEX IF NOT EXISTS payload_locked_documents_rels_authoring_skills_id_idx ON public.payload_locked_documents_rels (authoring_skills_id);

-- section_key columns for canonical block binding
ALTER TABLE public."_pages_v_blocks_color_palette" ADD COLUMN IF NOT EXISTS "section_key" character varying;
ALTER TABLE public."_pages_v_blocks_component_specimen" ADD COLUMN IF NOT EXISTS "section_key" character varying;
ALTER TABLE public."_pages_v_blocks_component_study" ADD COLUMN IF NOT EXISTS "section_key" character varying;
ALTER TABLE public."_pages_v_blocks_contrast_comparison" ADD COLUMN IF NOT EXISTS "section_key" character varying;
ALTER TABLE public."_pages_v_blocks_extension_example" ADD COLUMN IF NOT EXISTS "section_key" character varying;
ALTER TABLE public."_pages_v_blocks_external_embed" ADD COLUMN IF NOT EXISTS "section_key" character varying;
ALTER TABLE public."_pages_v_blocks_guideline" ADD COLUMN IF NOT EXISTS "section_key" character varying;
ALTER TABLE public."_pages_v_blocks_layout_specimen" ADD COLUMN IF NOT EXISTS "section_key" character varying;
ALTER TABLE public."_pages_v_blocks_message_comparison" ADD COLUMN IF NOT EXISTS "section_key" character varying;
ALTER TABLE public."_pages_v_blocks_presentation_card" ADD COLUMN IF NOT EXISTS "section_key" character varying;
ALTER TABLE public."_pages_v_blocks_spacing_example" ADD COLUMN IF NOT EXISTS "section_key" character varying;
ALTER TABLE public."_pages_v_blocks_spacing_scale" ADD COLUMN IF NOT EXISTS "section_key" character varying;
ALTER TABLE public."_pages_v_blocks_study" ADD COLUMN IF NOT EXISTS "section_key" character varying;
ALTER TABLE public."_pages_v_blocks_text" ADD COLUMN IF NOT EXISTS "section_key" character varying;
ALTER TABLE public."_pages_v_blocks_typography_specimen" ADD COLUMN IF NOT EXISTS "section_key" character varying;
ALTER TABLE public."_pages_v_blocks_workflow_study" ADD COLUMN IF NOT EXISTS "section_key" character varying;
ALTER TABLE public."pages_blocks_color_palette" ADD COLUMN IF NOT EXISTS "section_key" character varying;
ALTER TABLE public."pages_blocks_component_specimen" ADD COLUMN IF NOT EXISTS "section_key" character varying;
ALTER TABLE public."pages_blocks_component_study" ADD COLUMN IF NOT EXISTS "section_key" character varying;
ALTER TABLE public."pages_blocks_contrast_comparison" ADD COLUMN IF NOT EXISTS "section_key" character varying;
ALTER TABLE public."pages_blocks_extension_example" ADD COLUMN IF NOT EXISTS "section_key" character varying;
ALTER TABLE public."pages_blocks_external_embed" ADD COLUMN IF NOT EXISTS "section_key" character varying;
ALTER TABLE public."pages_blocks_guideline" ADD COLUMN IF NOT EXISTS "section_key" character varying;
ALTER TABLE public."pages_blocks_layout_specimen" ADD COLUMN IF NOT EXISTS "section_key" character varying;
ALTER TABLE public."pages_blocks_message_comparison" ADD COLUMN IF NOT EXISTS "section_key" character varying;
ALTER TABLE public."pages_blocks_presentation_card" ADD COLUMN IF NOT EXISTS "section_key" character varying;
ALTER TABLE public."pages_blocks_spacing_example" ADD COLUMN IF NOT EXISTS "section_key" character varying;
ALTER TABLE public."pages_blocks_spacing_scale" ADD COLUMN IF NOT EXISTS "section_key" character varying;
ALTER TABLE public."pages_blocks_study" ADD COLUMN IF NOT EXISTS "section_key" character varying;
ALTER TABLE public."pages_blocks_text" ADD COLUMN IF NOT EXISTS "section_key" character varying;
ALTER TABLE public."pages_blocks_typography_specimen" ADD COLUMN IF NOT EXISTS "section_key" character varying;
ALTER TABLE public."pages_blocks_workflow_study" ADD COLUMN IF NOT EXISTS "section_key" character varying;

-- authoring skill status and revision
ALTER TABLE public.authoring_skills ADD COLUMN IF NOT EXISTS "status" character varying DEFAULT 'draft';
ALTER TABLE public.authoring_skills ADD COLUMN IF NOT EXISTS "revision" character varying;
UPDATE public.authoring_skills SET "status" = 'published' WHERE "status" IS NULL;
CREATE INDEX IF NOT EXISTS authoring_skills_status_idx ON public.authoring_skills ("status");
-- Additive ownership metadata. Existing file revisions and page approvals are unchanged.
ALTER TABLE public.contract_asset_sets ADD COLUMN IF NOT EXISTS design_system_id integer;
DO $$ BEGIN
  ALTER TABLE public.contract_asset_sets ADD CONSTRAINT contract_asset_sets_design_system_id_design_systems_id_fk
    FOREIGN KEY (design_system_id) REFERENCES public.design_systems(id) ON DELETE SET NULL;
EXCEPTION WHEN duplicate_object THEN NULL;
END $$;
CREATE INDEX IF NOT EXISTS contract_asset_sets_design_system_idx ON public.contract_asset_sets (design_system_id);
-- Only the original source is evidence. Orphaned sets remain unassigned for explicit review.
UPDATE public.contract_asset_sets AS assets
  SET design_system_id = pages.design_system_id
  FROM public.pages AS pages
  WHERE assets.design_system_id IS NULL AND assets.page_id = pages.id;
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
-- Additive upgrade. Legacy accounts and historical approvals remain unclassified.
ALTER TABLE public.users ADD COLUMN IF NOT EXISTS account_kind varchar;
ALTER TABLE public.users_memberships ADD COLUMN IF NOT EXISTS assignment varchar;
ALTER TABLE public.design_systems ADD COLUMN IF NOT EXISTS four_eyes boolean;
ALTER TABLE public.publication_events ADD COLUMN IF NOT EXISTS proof jsonb;
ALTER TABLE public.pages ADD COLUMN IF NOT EXISTS editorial_assignee numeric;
ALTER TABLE public._pages_v ADD COLUMN IF NOT EXISTS version_editorial_assignee numeric;
DO $evidence$
DECLARE t text;
BEGIN
  FOREACH t IN ARRAY ARRAY['pages','implementations','system_module_configurations'] LOOP
    EXECUTE format('ALTER TABLE public.%I ADD COLUMN IF NOT EXISTS publication_proof jsonb, ADD COLUMN IF NOT EXISTS publication_author_i_d numeric',t);
    EXECUTE format('ALTER TABLE public.%I ADD COLUMN IF NOT EXISTS version_publication_proof jsonb, ADD COLUMN IF NOT EXISTS version_publication_author_i_d numeric','_'||t||'_v');
  END LOOP;
END $evidence$;
CREATE TABLE IF NOT EXISTS public.review_messages (
  id serial PRIMARY KEY,
  page_id integer NOT NULL REFERENCES public.pages(id) ON DELETE SET NULL,
  actor_i_d numeric, system_i_d numeric, version_i_d numeric, assignee numeric,
  thread numeric, revision varchar NOT NULL, kind varchar NOT NULL, message varchar NOT NULL,
  created_at timestamptz(3) NOT NULL DEFAULT now(), updated_at timestamptz(3) NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS review_messages_page_idx ON public.review_messages(page_id);
CREATE INDEX IF NOT EXISTS review_messages_updated_at_idx ON public.review_messages(updated_at);
CREATE INDEX IF NOT EXISTS review_messages_created_at_idx ON public.review_messages(created_at);
