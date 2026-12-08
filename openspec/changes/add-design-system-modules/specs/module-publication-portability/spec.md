## ADDED Requirements

### Requirement: Shared published projection
Portal, search, live MCP, static MCP and exports SHALL derive module state, revision, package bindings and semantic block data from a shared published model. Published configuration or binding changes SHALL change the system snapshot identity while page content hashes remain unchanged. Draft-only data MUST NOT leak into public projections.

#### Scenario: Configuration published
- **WHEN** a module configuration is newly published without editing page prose
- **THEN** the published snapshot identity changes and portal and MCP agree on the new module state

#### Scenario: Targeted read
- **WHEN** a plugin is disabled only for system A
- **THEN** global MCP tools remain available and targeted reads distinguish A from system B

### Requirement: Progressive semantic access
MCP SHALL expose concise discovery results and bounded detailed reads with provenance, exact versions and availability state. It MUST NOT execute example JavaScript or infer runtime support from text alternatives. General skill readability and system-specific recommendations SHALL remain distinct.

#### Scenario: Agent reads example
- **WHEN** an agent requests an example description
- **THEN** it receives semantic data and references rather than needing to scrape an iframe

#### Scenario: Limited discovery
- **WHEN** a search matches many examples
- **THEN** the agent receives a bounded result with a supported path to fetch further detail

### Requirement: Versioned portable import
A new v2 system export format SHALL carry module configuration, profile/package bindings and semantic alternatives, while the importer SHALL retain v1 support. Complete validation MUST precede writes. The format MUST NOT contain secrets, accounts or fabricated approvals.

#### Scenario: Old export
- **WHEN** a valid existing v1 export is imported
- **THEN** legacy content is accepted with documented compatibility behavior

#### Scenario: Invalid v2 export
- **WHEN** the input contains incompatible props or invalid bindings
- **THEN** validation reports errors before any system or page is written

#### Scenario: Missing native schema
- **WHEN** an import references a native block unsupported by the installed schema
- **THEN** the operation stops before writes or retains the original in an explicit non-active quarantine artifact, never silently drops it or reports a complete active import

### Requirement: Static parity and dependency inventory
Static publication SHALL retain self-contained semantic content and the same published configuration as live reads. External asset requirements SHALL be inventoried separately. Missing external packages MUST preserve non-executing bindings and alternatives; metadata export alone MUST NOT claim offline executable completeness.

#### Scenario: Static-only deployment
- **WHEN** the CMS is stopped after publication and an agent uses the separate MCP package against the static URL
- **THEN** the agent can retrieve the same pinned published semantics without calling the live CMS

#### Scenario: External package absent
- **WHEN** the target deployment lacks a referenced external package
- **THEN** the binding and alternative remain readable with an unavailable state and no remote code execution

### Requirement: Preserve existing publication history
Migration SHALL preserve existing page IDs, URLs, block data, contract references and recorded approvals. New configuration approval SHALL be recorded separately and MUST NOT rewrite old page approval evidence.

#### Scenario: Existing approved page
- **WHEN** module support is migrated around an approved page
- **THEN** its content and historical approval record remain unchanged
