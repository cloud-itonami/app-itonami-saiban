<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-saiban — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-saiban-v1`
- **Display Name**: Saiban Court Registry
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `saibanRegistryToRepositoryAnchor` -> `gov.RepositoryAnchor`, `saibanRegistryToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 4 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `CourtRegistry` (PK: `entityId`) — A registered court entity within the Saiban jurisdictional registry, representing a physical or virtual court venue.
- `JudgeAssignment` (PK: `entityId`) — An assignment record linking a judge to a specific court or case, tracking judicial appointments and rotations.
- `JurisdictionBoundary` (PK: `entityId`) — A defined jurisdictional boundary mapping geographic or subject-matter scope to courts and cases.
- `CaseRecord` (PK: `entityId`) — A case (jiken) tracked within the Saiban system, representing a legal matter under adjudication.
- `TrialEvent` (PK: `entityId`) — A scheduled trial event (kiin) associated with a case, tracking hearings, deadlines, and procedural milestones.
- `RegistryIntegrityRecord` (PK: `entityId`) — An integrity verification record ensuring the registry data matches its authoritative source, supporting the byte-level equivalence checks described in the repository documentation
