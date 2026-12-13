## ADDED Requirements

### Requirement: URL-based external embed block
A native content block SHALL embed an existing HTTPS URL without requiring a manifest or protocol adapter in the source system. The block SHALL store URL, title, alternative text, optional height and optional handbook component ID.

#### Scenario: Existing Storybook example
- **WHEN** an author enters an existing Storybook `iframe.html` URL from an allowlisted origin
- **THEN** the block stores the URL and the page renders the example without a source-side adapter

#### Scenario: Missing alternative
- **WHEN** an author saves a URL embed without alternative text
- **THEN** the save is rejected

### Requirement: Admin-managed origin allowlist
The CMS SHALL provide an admin-only `extension-origins` collection. Origins MUST be exact HTTPS origins; wildcards, paths, query strings, fragments and credentials MUST be rejected. Localhost HTTP MAY be allowed for development only. The existing `extension-origin-blocks` collection SHALL remain an immediate deny switch.

#### Scenario: Admin allows an origin
- **WHEN** an administrator adds `https://storybook.company.example`
- **THEN** authors may embed URLs on exactly that origin

#### Scenario: Wildcard or path
- **WHEN** an administrator enters `*`, a path or a URL with credentials
- **THEN** the origin is rejected

#### Scenario: Denied origin
- **WHEN** an allowed origin is also present in `extension-origin-blocks`
- **THEN** the embed renders the stored alternative and performs no remote request

### Requirement: Server-side URL validation on write and render
New or changed URL embeds SHALL be validated against the allowlist and deny list on save. The renderer SHALL validate again. Invalid or blocked URLs MUST render the stored alternative; unchanged legacy blocks with a removed origin MUST remain editable but MUST NOT be embedded.

#### Scenario: New invalid URL
- **WHEN** an author saves a URL whose origin is not allowlisted
- **THEN** the save is rejected with the offending URL

#### Scenario: Origin removed later
- **WHEN** an administrator removes an origin that a published page used
- **THEN** the published page shows the alternative and the iframe is not loaded

### Requirement: Isolated host and honest framing boundary
The URL embed SHALL use the same sandboxed iframe as the package block: scripts and same-origin only, no popups, top-level navigation, downloads or forms. The host MUST NOT require the `arve-extension` protocol; a fixed height is the default, optional height messages may adjust it. The alternative and a link to open the example in a new tab SHALL remain available.

#### Scenario: No protocol
- **WHEN** the embedded page does not send `arve-extension` messages
- **THEN** the iframe keeps the configured height and remains usable

#### Scenario: Source forbids framing
- **WHEN** the source sends `X-Frame-Options: DENY` or a CSP `frame-ancestors` without the Arve origin
- **THEN** the admin sees a warning and the page keeps the alternative/link instead of claiming a working embed

### Requirement: Advisory framing check
An admin-only endpoint SHALL inspect `X-Frame-Options` and `frame-ancestors` only for allowlisted origins. It MUST NOT fetch arbitrary URLs and MUST NOT be presented as a guarantee. Redirects and missing headers SHALL be reported honestly.

#### Scenario: Check on an allowed origin
- **WHEN** an administrator previews an allowlisted URL
- **THEN** the preview reports allowed, denied or unknown and the observed header reason

#### Scenario: Non-allowlisted URL
- **WHEN** the preview URL's origin is not allowlisted
- **THEN** the server performs no remote request and reports the origin as not allowed

#### Scenario: Preview examples from the sources tab
- **GIVEN** a page has URL embeds in its content blocks
- **WHEN** an editor opens the sources and examples tab
- **THEN** the tab shows the same sandboxed previews in content order using the current form values
- **AND** a changed URL is checked before its iframe loads

### Requirement: Package block remains advanced
The existing `extensionExample` package block SHALL remain available with its manifest, exact version, bounded props and protocol. It MUST be presented as an advanced option; the URL block is the default. Existing package pins and retention rules MUST remain unchanged.

#### Scenario: Advanced package example
- **WHEN** a team provides a compatible manifest and adapter
- **THEN** the package block continues to provide exact versions and validated props

### Requirement: CSP generation includes URL origins
The `extension:csp` generator SHALL include allowlisted URL origins in the example-origin policies and the host `frame-src` directive. Header application remains the source origin's responsibility.

#### Scenario: Storybook origin
- **WHEN** an allowlisted Storybook origin is included in the CSP run
- **THEN** its policy lists the Arve origin in `frame-ancestors` and the host directive allows it
