## ADDED Requirements

### Requirement: Compliant generated packages
The Storybook addon SHALL emit packages compliant with the base external-example contract: a manifest in format version 1 with stable entry identities, bounded props schemas, pinned render URLs and optional library provenance, plus static artifacts. The addon MUST NOT contribute server code, CMS writes or automatic uploads.

#### Scenario: Curated stories become entries
- **WHEN** a curation configuration selects stories for publication
- **THEN** the generated manifest contains one stable entry per curated story with its pinned render URL and library version

#### Scenario: Unstable story identity
- **WHEN** a curated story cannot be resolved to a stable identity at generation time
- **THEN** generation fails with the offending story identified instead of emitting a silently different entry

### Requirement: Same-origin protocol adapter
The static build SHALL contain an adapter page on the same origin as the stories that speaks `arve-extension` conformantly: it sends `ready`, renders after receiving `init` with validated props, reports bounded height, and follows the bidirectional target-origin rule.

#### Scenario: Props rendered
- **WHEN** the host sends `init` with props valid for the pinned schema
- **THEN** the adapter renders the story with those args and reports its height within the allowed bounds

#### Scenario: Forged parent message
- **WHEN** a message arrives from a wrong source or origin
- **THEN** the adapter ignores it and keeps its state

### Requirement: Version coupling and failure alternatives
Adapter versions SHALL declare the supported Storybook major versions. Missing or incompatible adapter versions, missing stories or unstable assets MUST NOT silently select another version and SHALL preserve the stored semantic alternative.

#### Scenario: Unsupported Storybook major
- **WHEN** a Storybook build uses a major version the adapter does not support
- **THEN** the example resolves as unavailable and the stored alternative remains readable

#### Scenario: Story removed
- **WHEN** a published binding references a story that no longer exists in the pinned deployment
- **THEN** the alternative is shown without falling back to another story or version

### Requirement: Bounded curation and provenance
Curation SHALL expose only a bounded subset of story args as props and record framework and library provenance. Props outside the declared schema MUST NOT be offered to authors or accepted at render.

#### Scenario: Unsupported arg
- **WHEN** a curated story exposes an arg outside the supported schema subset
- **THEN** generation rejects it rather than widening the props contract

#### Scenario: Library provenance
- **WHEN** a package demonstrates a released component library
- **THEN** the published semantic data includes the library name and exact version
