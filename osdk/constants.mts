export const REPO_FULL_NAME = "cloud-itonami/app-itonami-ibuki" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-ibuki-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.ibukiorganismautonomy" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiIbuki" as const;
export const ONTOLOGY_DISPLAY_NAME = "Ibuki Organism Autonomy Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for the Ibuki bounded-autonomy substrate organ of the Tamaki-centered artificial organism, governing heartbeat, durable state, member-signed envelopes, and Kaizen feedback loops." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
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
  "MemberEnvelope": "entityId",
  "KaizenOutcome": "entityId",
  "ColonyHealthSignal": "entityId",
  "SymbioticDelegation": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "emit-heartbeat-checkpoint": {
    "objectType": "HeartbeatCheckpoint",
    "primaryKey": "entityId"
  },
  "seal-datom-entry": {
    "objectType": "DatomLogEntry",
    "primaryKey": "entityId"
  },
  "dispatch-member-envelope": {
    "objectType": "MemberEnvelope",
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
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
