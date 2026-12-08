## ADDED Requirements

### Requirement: System-scoped published discovery metadata
Search aliases, task labels and related-source bindings SHALL be structured published content scoped to their design system. Generic search code MUST NOT assign reference-specific relationships based solely on matching slugs or pattern short IDs.

#### Scenario: Same short ID
- **WHEN** two systems contain a pattern named UX-021 with different meanings
- **THEN** each receives only its own published aliases and related sources

#### Scenario: Draft synonym
- **WHEN** an author adds an alias to a draft
- **THEN** public search and MCP retain the previous published index

### Requirement: Source meaning and stable relationships
A discovery relationship SHALL identify its exact source and scope without creating a new normative rule or changing approval. References MUST use stable scoped identities and SHALL NOT silently retarget after a source disappears.

#### Scenario: Example linked to rule
- **WHEN** a local example links to a general rule
- **THEN** search distinguishes their scopes and does not promote the example to a general rule

#### Scenario: Target removed
- **WHEN** a referenced section is no longer published
- **THEN** the public result omits the unavailable recommendation and the editor receives a broken-reference indication

### Requirement: Projection parity and compatibility
Live search, static search and MCP SHALL derive the same bounded discovery metadata from the published model. Migration SHALL preserve existing approved source text and offer legacy relationships for deliberate review.

#### Scenario: Static read
- **WHEN** an agent searches a static publication with the CMS unavailable
- **THEN** its source bindings and scope match the same published live snapshot
