export const REPO_FULL_NAME = "cloud-itonami/app-itonami-ibuki" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-ibuki-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.ibukiorganismautonomy" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiIbuki" as const;
export const ONTOLOGY_DISPLAY_NAME = "Ibuki Organism Autonomy Ontology" as const;
export const ONTOLOGY_SUMMARY = "Governed ontology for the Ibuki bounded-autonomy substrate organ, covering heartbeat, datom log, kaizen feedback, symbiotic delegation, and colony health within the Tamaki-centered artificial organism" as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "ibukiOrganismAutonomyToRepositoryAnchor",
    "fromObject": "HeartbeatCheckpoint",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "ibukiOrganismAutonomyToCanonicalParent",
    "fromObject": "HeartbeatCheckpoint",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 3 as const;
export const SDK_PACKAGE_NAME = "@itonami/ibuki-organism-autonomy-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "HeartbeatCheckpoint": "entityId",
  "DatomLogEntry": "entityId",
  "KaizenOutcome": "entityId",
  "SymbioticDelegation": "entityId",
  "ColonyHealthSignal": "entityId",
  "MemberEnvelope": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "seal-datom-entry": {
    "objectType": "DatomLogEntry",
    "primaryKey": "entityId"
  },
  "emit-heartbeat-checkpoint": {
    "objectType": "HeartbeatCheckpoint",
    "primaryKey": "entityId"
  },
  "record-kaizen-outcome": {
    "objectType": "KaizenOutcome",
    "primaryKey": "entityId"
  },
  "revoke-symbiotic-delegation": {
    "objectType": "SymbioticDelegation",
    "primaryKey": "entityId"
  },
  "escalate-colony-health": {
    "objectType": "ColonyHealthSignal",
    "primaryKey": "entityId"
  },
  "dispatch-member-envelope": {
    "objectType": "MemberEnvelope",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
