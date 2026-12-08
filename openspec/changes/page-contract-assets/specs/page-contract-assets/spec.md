## ADDED Requirements

### Requirement: Database-native immutable asset sets
Contract files uploaded for a component page SHALL be stored as an immutable `contract-asset-set` in the database. A set MUST contain path, SHA-256, size and encoded content for every file, plus a content revision. Uploaded files MUST NOT be written to `src/contracts/libraries`, `src/contracts/registry.json` or another application filesystem path.

#### Scenario: Upload without package import
- **WHEN** an administrator uploads contract files for a component page
- **THEN** the files are stored in the database and no library revision, registry entry or package import is created

#### Scenario: Immutable set
- **WHEN** a set has been created
- **THEN** later uploads create a new set and do not modify the existing set

### Requirement: Admin upload per component page
Administrators SHALL upload contract files on a saved component page through the prescribed ui-contracts fields: technical interface (`interface.json`), visual tokens (`tokens.json`), layout CSS (`layout.css`), behavior (`behavior.scxml`) and accessibility (`accessibility.html`, optional `accessibility.rules.json`). An additional field SHALL accept preview, README, stories and UX files. Each field MUST accept only its prescribed file name. The upload SHALL generate `component.json` from the files present and mark the set `complete` only when interface, tokens, CSS, behavior and accessibility are all present. The upload SHALL support merging with the currently pinned set, overwriting equal paths and keeping files that were not uploaded, as well as an explicit replacement mode. A free-form folder upload MAY remain as an advanced fallback. Non-administrators MUST NOT upload or read asset sets.

#### Scenario: Prescribed field
- **WHEN** an administrator assigns `tokens.json` to the technical-interface field and uploads it
- **THEN** the upload is rejected and the interface field keeps only `interface.json`

#### Scenario: Generated structure
- **WHEN** an administrator uploads the five prescribed domain files without a component manifest
- **THEN** the stored set contains a generated `component.json` with status `complete` and the five domain references

#### Scenario: Merge upload
- **WHEN** an administrator uploads `interface.json` while merging with a set that also contains `behavior.scxml`
- **THEN** the new set contains the new `interface.json` and the unchanged `behavior.scxml`

#### Scenario: Replace upload
- **WHEN** an administrator chooses replacement and uploads only `interface.json`
- **THEN** the new set contains only the uploaded file and reports no other files

#### Scenario: Unauthorized upload
- **WHEN** an author or publisher without administrator rights calls the upload endpoint
- **THEN** the request is rejected and no set is created

### Requirement: Explicit page assignment and publication pin
An upload MUST NOT change the page automatically. The administrator SHALL explicitly apply a set to the page. The published page version SHALL pin the applied set; changing the set or publishing a different version MUST NOT alter an already published page without a new save and publication.

#### Scenario: Upload does not switch the page
- **WHEN** an administrator uploads a new set but does not choose “Auf dieser Seite verwenden”
- **THEN** the page still renders its previous contract source

#### Scenario: Published pin
- **WHEN** a page is published with a set and a newer set is uploaded later
- **THEN** the published page continues to serve the pinned set until the page is updated and published again

### Requirement: Existing contract section with page precedence
The published component page SHALL render page asset sets in the existing “Technischer Contract” section. When a valid `component.json` is present, the interface, CSS, tokens, behavior, accessibility, UX and stories SHALL be projected like a library contract. Without that structure, the page SHALL show a file list with downloads and MUST NOT invent domains. When both a library contract and a page asset set are present, the page asset set SHALL take precedence and a visible note SHALL explain the choice.

#### Scenario: Structured files
- **WHEN** a set contains `component.json`, `interface.json` and `behavior.scxml`
- **THEN** the contract section shows the interface and behavior sources with their hashes and download links

#### Scenario: Unstructured files
- **WHEN** a set contains only `README.md` and `layout.css`
- **THEN** the contract section shows a file list instead of empty domain claims

#### Scenario: Library and page files
- **WHEN** a page has both `contract` and `contractAssets`
- **THEN** the page renders the asset set and explains that the library pin is not the displayed source

### Requirement: Access and draft isolation
Asset sets SHALL be readable only by administrators through the CMS API. Public file delivery MUST require a published component page and its pinned set. Draft pages, unpublished sets and unlinked sets MUST NOT be exposed on public routes, static exports or MCP responses.

#### Scenario: Draft page
- **WHEN** a draft component page pins a set
- **THEN** the public file route does not serve that set

#### Scenario: Public file
- **WHEN** a published component page pins a set and a visitor requests an artifact path
- **THEN** the route serves exactly that file after verifying the stored SHA-256

#### Scenario: Unknown path
- **WHEN** a request names a path that is not in the pinned set
- **THEN** the route returns not found without reading another file

### Requirement: Bounded, safe uploads
Uploads SHALL enforce explicit limits and a static file-type allowlist. Paths MUST be relative, POSIX-normalized and free of traversal, backslashes, null bytes, empty segments, `.` and `..`. The server MUST reject duplicate paths, oversized uploads and executable or server-side file types before creating a set.

#### Scenario: Traversal
- **WHEN** a file path contains `..` or an absolute path
- **THEN** the upload is rejected and no set is created

#### Scenario: Oversized upload
- **WHEN** the upload exceeds the configured file count, per-file size or total size
- **THEN** the upload is rejected with the offending limit

#### Scenario: Script file
- **WHEN** the upload contains a `.js`, `.mjs`, `.php` or `.sh` file
- **THEN** the upload is rejected

### Requirement: No filesystem or registry dependency
The page asset path MUST NOT require a package directory, registry entry, CLI command or deployment-time file copy. Existing library contracts SHALL continue to work unchanged, but a component page with uploaded asset sets MUST render without them.

#### Scenario: Container without imported package
- **WHEN** an installation has no UI-Contracts package on disk but has a page asset set
- **THEN** the component page and its file downloads work from the database

### Requirement: Reference system and database path coexist per page
The shadcn reference system SHALL remain file-based. The system MUST NOT require a global switch between the filesystem library path and the database asset path. Resolution SHALL happen per page: a page with `contractAssets` uses the database set; otherwise a page with `contract` uses the installed library.

#### Scenario: shadcn stays file-based
- **WHEN** a shadcn component page without `contractAssets` is rendered
- **THEN** its library contract is resolved from the installed package exactly as before

#### Scenario: Company page uses the database
- **WHEN** a company component page pins a database asset set
- **THEN** it renders from the database while shadcn pages continue to render from the library

#### Scenario: No global mode
- **WHEN** an installation contains both library-backed and database-backed pages
- **THEN** no environment flag, restart or separate reference mode is required to serve either page

### Requirement: Seeded reference assets are isolated
An optional seed MAY copy selected files from an installed reference component into a database asset set. The seed MUST require an explicitly named test page and an isolated database. It MUST NOT change reference pages, library files or registry entries.

#### Scenario: Seed for a test page
- **WHEN** an operator seeds the reference button files for a named test page in the isolated database
- **THEN** a database set exists for that test page and the shadcn pages and library remain unchanged

### Requirement: MCP-readable export projection
Page asset sets SHALL be projected into static and MCP exports as structured individual files with a contract model. The MCP MUST read those individual files; it MUST NOT be required to read Git objects, a single archive or the database JSON field directly. Live MCP MAY read the database through the application data adapter. An archive MAY be used for storage only if the build unpacks it before the MCP export.

#### Scenario: Live MCP
- **WHEN** the live MCP reads a published component page with a page asset set
- **THEN** it loads the pinned set from the database and reads its text or binary file through the application loader

#### Scenario: Static MCP
- **WHEN** the export runs for a published page with a page asset set
- **THEN** it writes each file as an individual artifact and includes a contract model with `library: 'page'` and the set revision

#### Scenario: No opaque source
- **WHEN** an operator supplies only a Git blob or an unopened archive
- **THEN** the MCP export does not treat it as readable contract content

#### Scenario: Missing exported file
- **WHEN** a contract model lists a file that the export cannot produce
- **THEN** the export fails with the page and path instead of publishing an incomplete MCP release

### Requirement: System export carries page asset sets
System export SHALL carry the pinned page asset sets in a structured form. The import MUST recreate the sets and link them to the imported pages. A page with `contractAssets` MUST NOT be silently exported without its files.

#### Scenario: Export and import
- **WHEN** a system with a published page asset set is exported and imported into an empty database
- **THEN** the imported page references a recreated set with the same files, hashes and revision

#### Scenario: Incomplete export
- **WHEN** a pinned set cannot be read during export
- **THEN** the export fails before writing a snapshot that omits the files
