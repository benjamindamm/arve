## ADDED Requirements

### Requirement: Unified plugin registration
Arve SHALL register native modules as build-time Payload/Arve plugins through one descriptor registry. A plugin MAY contribute multiple content blocks or an integration without a block. Chapters and page types SHALL remain independent of plugin registration.

#### Scenario: Plugin contributes two blocks
- **WHEN** the color plugin is registered
- **THEN** its palette and contrast blocks use the same plugin identity across schema, admin, renderer and semantic projection

#### Scenario: Integration without a block
- **WHEN** UI Contracts is registered
- **THEN** its connector contributions are accepted without creating a mandatory page block

### Requirement: Stable identities and compatibility
The registry MUST validate unique stable plugin IDs, existing block slugs, exact implementation versions, module API compatibility and dependency graphs. Native server code SHALL be compiled into the image, never loaded from CMS data or external manifests.

#### Scenario: Duplicate registration
- **WHEN** two plugins claim the same block slug
- **THEN** validation fails with both owners identified before serving the configuration

#### Scenario: Incompatible dependency
- **WHEN** a selected plugin requires an unavailable or incompatible dependency
- **THEN** activation is rejected with a dependency report and no implicit installation or activation

#### Scenario: Unsupported module API version
- **WHEN** a native plugin declares a module API version the build does not support
- **THEN** registration validation fails before serving the configuration instead of partially registering its contributions

### Requirement: Complete contributions and safe fallback
Every newly publishable visual block SHALL provide semantic data or a stored accessible alternative. Unknown block types MUST produce an explicit safe fallback rather than use another block renderer. Installed schemas SHALL remain registered independently of per-system activation.

#### Scenario: Unknown renderer
- **WHEN** stored content has no compatible renderer
- **THEN** the reader receives an explicit unavailable representation and preserved alternative without executing unknown code

#### Scenario: Inactive schema
- **WHEN** a plugin is disabled for every system
- **THEN** stored historical content using those blocks remains readable and their versions restorable without schema loss

#### Scenario: Legacy demo resolves through the catalog
- **WHEN** a stored page references a demo key from the reference system
- **THEN** the adapter resolves it through the registered example catalog and the published snapshot carries its label, framework and availability state

### Requirement: Core and optional extensions
Pages, hierarchy, text, sources, roles, publication, versioning, export and reading MCP SHALL remain core capabilities. UI Contracts MUST be optional and SHALL NOT require matching component names or a local checkout of its source repository.

#### Scenario: No contracts
- **WHEN** a system has no contract library or bindings
- **THEN** authors can publish ordinary documentation and readers can retrieve it through portal and MCP
