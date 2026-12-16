<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-ibuki — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-ibuki-v1`
- **Display Name**: Ibuki Organism Autonomy Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `ibukiOrganismAutonomyToRepositoryAnchor` -> `gov.RepositoryAnchor`, `ibukiOrganismAutonomyToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 3 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `HeartbeatCheckpoint` (PK: `entityId`) — A durable heartbeat emission recording the organism's liveness state at a point in time.
- `DatomLogEntry` (PK: `entityId`) — An append-only, content-addressed entry in the kotoba Datom log (ADR-2605312345).
- `KaizenOutcome` (PK: `entityId`) — A recorded improvement outcome from the kaizen feedback loop, closing the organism's learning cycle.
- `SymbioticDelegation` (PK: `entityId`) — A governed delegation of authority between organisms, member-signed and charter-gated.
- `ColonyHealthSignal` (PK: `entityId`) — An aggregated health signal for the colony, derived from heartbeat, metabolism, and perception methods.
- `MemberEnvelope` (PK: `entityId`) — A member-signed outward envelope prepared by Ibuki for governed egress.
