## ADDED Requirements

### Requirement: Published system configuration
Each system SHALL have independently versioned draft and published module configurations. Public reads MUST resolve published configuration only. Administrators control installed availability and trusted origins; authorized system publishers control configuration publication within that availability.

#### Scenario: Unpublished activation
- **WHEN** a publisher enables a plugin in a configuration draft
- **THEN** public portal and MCP retain the previous published selection

#### Scenario: System isolation
- **WHEN** a publisher changes configuration for system A
- **THEN** system B retains its own configuration and behavior

#### Scenario: Unauthorized write
- **WHEN** an author attempts to publish module configuration through an API
- **THEN** the server rejects it independently of admin field visibility

### Requirement: Disable without content loss
Deactivation SHALL prevent new uses and active integration execution while preserving stored blocks, semantic content, versions and bindings. Existing published content SHALL remain readable through a non-executing alternative. Page withdrawal SHALL be a separate explicit publication action.

#### Scenario: Disable used plugin
- **WHEN** a publisher disables a plugin used by published pages
- **THEN** the pages remain reachable with preserved semantic content and disabled-state alternatives, without running interactive plugin examples

#### Scenario: Reactivation
- **WHEN** a compatible disabled plugin is re-enabled
- **THEN** its stored content becomes usable without recreating blocks or changing page URLs

### Requirement: Server-enforced editing rules
All supported write APIs MUST reject new or modified plugin data when the system does not enable the plugin. They SHALL permit unrelated edits that preserve existing inactive blocks and explicit removal of such blocks. Migration bypasses MUST be explicit and narrowly scoped.

#### Scenario: Unrelated edit
- **WHEN** an author changes the title while preserving inactive blocks exactly
- **THEN** the ordinary save is allowed without dropping those blocks

#### Scenario: API bypass attempt
- **WHEN** a request inserts an inactive plugin block directly through REST, GraphQL or Local API
- **THEN** the server rejects the insertion under the same module policy

#### Scenario: Deliberate removal
- **WHEN** an authorized author explicitly removes an inactive block
- **THEN** normal page editing and publication rules apply without restoring or silently retaining the removed block

### Requirement: Availability and legacy behavior
Resolution SHALL distinguish enabled, disabled, unavailable and operationally blocked contributions. Existing systems without configuration SHALL preserve legacy behavior until explicit migration. Migration SHALL NOT invent approvals or overwrite published content.

#### Scenario: Missing configuration
- **WHEN** an existing system is opened before configuration migration
- **THEN** its existing capabilities and publications behave as before

#### Scenario: Origin revoked
- **WHEN** an administrator blocks an external origin
- **THEN** external execution stops immediately with a readable blocked-state alternative while content and approvals remain stored
