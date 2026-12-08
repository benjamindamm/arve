## ADDED Requirements

### Requirement: Pinned declarative skill packages
Arve SHALL support administratively registered public authoring-skill packages with stable namespaced identities, exact versions, explicit Markdown file inventories and hashes. Built-in skills SHALL remain available and package collisions MUST NOT silently overwrite them.

#### Scenario: Company questions
- **WHEN** a registered company package supplies its own color authoring questions
- **THEN** the catalog exposes its identity and origin separately from the built-in color skill

#### Scenario: Identity collision
- **WHEN** a package claims an existing identity without an explicit supported namespace
- **THEN** registration fails instead of replacing the existing skill

### Requirement: Safe bounded progressive reading
Skill reading MUST remain bounded, path-safe and explicit. Undeclared files, traversal and escaping symlinks SHALL be rejected. Markdown MUST NOT be executed or treated as authorization to perform actions.

#### Scenario: Escaping reference
- **WHEN** a declared reference resolves outside the package root
- **THEN** the reader rejects it without disclosing the outside file

#### Scenario: Discovery only
- **WHEN** an agent lists available skills
- **THEN** it receives compact metadata and explicit paths to read details rather than all skill files

### Requirement: Recommendation and portable parity
System recommendations SHALL resolve pinned skill references independently of global catalog readability. Static MCP exports SHALL contain the selected published skill bytes and provenance without needing live filesystem access.

#### Scenario: Static package read
- **WHEN** the source package directory is unavailable after static publication
- **THEN** the separate MCP package can still return the exported skill with its pinned origin and version
