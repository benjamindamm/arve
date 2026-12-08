## ADDED Requirements

### Requirement: Declarative packages and generic content block
A native external-examples plugin SHALL provide a generic content block bound to package ID, exact package version, entry ID, props-schema version, validated props and stored semantic alternative. Package manifests SHALL be declarative; executable server contributions and runtime package installation MUST be rejected.

#### Scenario: Angular example
- **WHEN** a company supplies a compatible manifest and separately built Angular application
- **THEN** an author can select its example without changing the Arve image or converting the component to React

#### Scenario: Server code supplied
- **WHEN** a manifest attempts to register a Payload hook or executable expression
- **THEN** registration fails without executing or installing that contribution

### Requirement: Trusted registration and explicit identity mapping
Administrators SHALL register trusted package definitions and origins through deployment-controlled inputs. Package entries, handbook components and optional contract components SHALL use explicit identity bindings. Similar names MUST NOT create automatic confirmed mappings.

#### Scenario: Different names
- **WHEN** a package entry uses a different name than its handbook component
- **THEN** an explicit mapping connects their stable identities

#### Scenario: Untrusted URL
- **WHEN** an author enters an arbitrary renderer URL in page data
- **THEN** the system rejects it instead of fetching or embedding the URL

### Requirement: Bounded props validation
The package API SHALL define and version a bounded supported schema subset and resource limits before implementation. All writes and imports MUST validate props against the pinned schema. Unknown executable constructs, external schema references and excessive payloads MUST fail before data is activated.

#### Scenario: Wrong props
- **WHEN** a block contains props incompatible with its pinned schema
- **THEN** saving or importing reports the offending path without starting the example

### Requirement: Isolated browser host
External code SHALL execute only in a separate-origin sandboxed browser environment with an administrative allowlist and least-privilege capabilities. Messaging MUST validate origin, source, instance and schema. CMS credentials, authorization and publication actions MUST NOT be exposed to examples.

#### Scenario: Forged message
- **WHEN** a sibling frame or wrong origin sends a resize or initialization message
- **THEN** the host ignores it and preserves its own state

#### Scenario: Disabled plugin
- **WHEN** a published page references an example whose plugin is disabled
- **THEN** the page renders the stored alternative without creating a frame or requesting its remote assets

### Requirement: Pinned assets and failure alternatives
Examples MUST use immutable version-specific asset URLs with explicit retention requirements. Manifest hashing SHALL NOT be presented as browser integrity verification. Missing assets, network errors or authentication failures SHALL preserve access to the semantic alternative without silently selecting another version.

#### Scenario: Remote failure
- **WHEN** the pinned example cannot load
- **THEN** the handbook remains readable and identifies the unavailable example without switching to latest

#### Scenario: Native platform claim
- **WHEN** an example is implemented in Angular for the web
- **THEN** its metadata does not claim proven native iOS or Android availability
