## ADDED Requirements

### Requirement: Published system configuration
Each system SHALL have independently versioned draft and published module configurations. Public reads MUST resolve published configuration only. Administrators control installed availability and trusted origins; authorized system publishers control configuration publication within that availability. Withdrawing a published configuration SHALL be rejected; the last published selection remains effective until a new publication replaces it.

#### Scenario: Unpublished activation
- **WHEN** a publisher enables a plugin in a configuration draft
- **THEN** public portal and MCP retain the previous published selection

#### Scenario: System isolation
- **WHEN** a publisher changes configuration for system A
- **THEN** system B retains its own configuration and behavior

#### Scenario: Unauthorized write
- **WHEN** an author attempts to publish module configuration through an API
- **THEN** the server rejects it independently of admin field visibility

#### Scenario: Targeted creation
- **WHEN** a user with publisher rights for system B attempts to create a configuration for system A
- **THEN** the server checks the target system named in the data and rejects the creation

#### Scenario: Unavailable binding does not block draft edits
- **WHEN** a configuration draft contains an unchanged binding whose package is missing in the deployment
- **THEN** unrelated configuration edits remain savable and the binding stays unavailable until deliberately removed or replaced

#### Scenario: Configuration withdrawal rejected
- **WHEN** a publisher attempts to unpublish a system's configuration
- **THEN** the operation is rejected and the last published selection remains effective until a new publication replaces it

### Requirement: Disable without content loss
Deactivation SHALL prevent new uses and active integration execution while preserving stored blocks, semantic content, versions and bindings. Existing published content SHALL remain readable through a non-executing alternative. For content stored before alternatives were required, the deactivation presentation SHALL derive from existing stored fields. Page withdrawal SHALL be a separate explicit publication action.

#### Scenario: Disable used plugin
- **WHEN** a publisher disables a plugin used by published pages
- **THEN** the pages remain reachable with preserved semantic content and disabled-state alternatives, without running interactive plugin examples

#### Scenario: Legacy content without maintained alternative
- **WHEN** a published block stored before alternatives were required is affected by deactivation
- **THEN** its dormant presentation derives from its existing stored fields without requiring new authored content

#### Scenario: Reactivation
- **WHEN** a compatible disabled plugin is re-enabled
- **THEN** its stored content becomes usable without recreating blocks or changing page URLs

### Requirement: Server-enforced editing rules
All supported write APIs including trusted local calls without a user MUST reject new or modified plugin data when the system does not enable the plugin. They SHALL permit unrelated edits that preserve existing inactive blocks and explicit removal of such blocks. Migration bypasses MUST be explicit, named and reserved for reviewed import scripts.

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
Resolution SHALL distinguish enabled, disabled, unavailable and operationally blocked contributions. Existing and newly created systems without a published configuration SHALL preserve legacy behavior until their first published selection; a pending draft record MUST NOT change public behavior. Migration SHALL NOT invent approvals or overwrite published content.

#### Scenario: Missing configuration
- **WHEN** an existing system is opened before configuration migration
- **THEN** its existing capabilities and publications behave as before

#### Scenario: New system without configuration
- **WHEN** a system is created after the module system ships and no configuration has been published
- **THEN** it behaves like a legacy system with all native modules available as before

#### Scenario: Arve upgrade with compatible module API
- **WHEN** a routine standard upgrade replaces native plugin versions while the installed plugins still declare the module API version recorded in published bindings
- **THEN** the published configurations keep the modules enabled without republishing

#### Scenario: Native module API incompatible
- **WHEN** an upgrade leaves a published native binding with an installed plugin declaring a different module API version
- **THEN** the binding resolves to unavailable with readable alternatives and explicit reactivation after review

#### Scenario: Unavailable package binding
- **WHEN** a published configuration binds an external package that is missing or incompatible in the deployment
- **THEN** resolution reports that binding as unavailable rather than deliberately disabled, and stored alternatives remain readable

#### Scenario: Origin revoked
- **WHEN** an administrator blocks an external origin
- **THEN** live portal and MCP stop external execution immediately with a readable blocked-state alternative while content and approvals remain stored, and static publications follow on their next export

#### Scenario: Origin block lifted
- **WHEN** an administrator removes an origin block for a still-registered package origin
- **THEN** external execution resumes without changing stored bindings or approvals

#### Scenario: Configuration deletion rejected
- **WHEN** any user attempts to delete a system's configuration record through a write API
- **THEN** the deletion is rejected and the published selection stays intact, because returning to legacy behavior is a separate migration step
