import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objHeartbeatCheckpoint = defineObject({
  apiName: "HeartbeatCheckpoint",
  displayName: "Heartbeat Checkpoint",
  pluralDisplayName: "Heartbeat Checkpoints",
  description: "A durable heartbeat emission recording the organism's liveness state at a point in time.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    organismId: str(),
    beatSequence: int(),
    emittedAt: ts(),
    healthy: bool(),
    latencyMs: dbl(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDatomLogEntry = defineObject({
  apiName: "DatomLogEntry",
  displayName: "Datom Log Entry",
  pluralDisplayName: "Datom Log Entrys",
  description: "An append-only, content-addressed entry in the kotoba Datom log (ADR-2605312345).",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    contentDigest: str(),
    datomType: str(),
    sealedAt: ts(),
    sealed: bool(),
    payloadSizeBytes: int(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objKaizenOutcome = defineObject({
  apiName: "KaizenOutcome",
  displayName: "Kaizen Outcome",
  pluralDisplayName: "Kaizen Outcomes",
  description: "A recorded improvement outcome from the kaizen feedback loop, closing the organism's learning cycle.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    outcomeCategory: str(),
    deltaScore: dbl(),
    recordedAt: ts(),
    verified: bool(),
    feedbackLoopId: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSymbioticDelegation = defineObject({
  apiName: "SymbioticDelegation",
  displayName: "Symbiotic Delegation",
  pluralDisplayName: "Symbiotic Delegations",
  description: "A governed delegation of authority between organisms, member-signed and charter-gated.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    delegatorOrganismId: str(),
    delegateeOrganismId: str(),
    grantedAt: ts(),
    revoked: bool(),
    scopeDigest: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objColonyHealthSignal = defineObject({
  apiName: "ColonyHealthSignal",
  displayName: "Colony Health Signal",
  pluralDisplayName: "Colony Health Signals",
  description: "An aggregated health signal for the colony, derived from heartbeat, metabolism, and perception methods.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    colonyId: str(),
    healthScore: dbl(),
    assessedAt: ts(),
    escalationRequired: bool(),
    memberCount: int(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMemberEnvelope = defineObject({
  apiName: "MemberEnvelope",
  displayName: "Member Envelope",
  pluralDisplayName: "Member Envelopes",
  description: "A member-signed outward envelope prepared by Ibuki for governed egress.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    memberSignature: str(),
    preparedAt: ts(),
    dispatched: bool(),
    payloadDigest: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkHeartbeatForColony = defineLink({
  apiName: "heartbeatForColony",
  one: {
    object: objHeartbeatCheckpoint,
    metadata: {
      apiName: "colonyHealthSignals",
      displayName: "colonyHealthSignals",
      pluralDisplayName: "colonyHealthSignals",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objColonyHealthSignal,
    metadata: {
      apiName: "heartbeatCheckpoints",
      displayName: "heartbeatCheckpoints",
      pluralDisplayName: "heartbeatCheckpoints",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkKaizenOutcomeFromDatom = defineLink({
  apiName: "kaizenOutcomeFromDatom",
  one: {
    object: objKaizenOutcome,
    metadata: {
      apiName: "datomLogEntries",
      displayName: "datomLogEntries",
      pluralDisplayName: "datomLogEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDatomLogEntry,
    metadata: {
      apiName: "kaizenOutcomes",
      displayName: "kaizenOutcomes",
      pluralDisplayName: "kaizenOutcomes",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkDelegationEnablesEnvelope = defineLink({
  apiName: "delegationEnablesEnvelope",
  one: {
    object: objSymbioticDelegation,
    metadata: {
      apiName: "memberEnvelopes",
      displayName: "memberEnvelopes",
      pluralDisplayName: "memberEnvelopes",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMemberEnvelope,
    metadata: {
      apiName: "symbioticDelegations",
      displayName: "symbioticDelegations",
      pluralDisplayName: "symbioticDelegations",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkHealthSignalTriggersEnvelope = defineLink({
  apiName: "healthSignalTriggersEnvelope",
  one: {
    object: objColonyHealthSignal,
    metadata: {
      apiName: "memberEnvelopes",
      displayName: "memberEnvelopes",
      pluralDisplayName: "memberEnvelopes",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMemberEnvelope,
    metadata: {
      apiName: "colonyHealthSignals",
      displayName: "colonyHealthSignals",
      pluralDisplayName: "colonyHealthSignals",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkDatomSealedByDelegation = defineLink({
  apiName: "datomSealedByDelegation",
  one: {
    object: objDatomLogEntry,
    metadata: {
      apiName: "symbioticDelegations",
      displayName: "symbioticDelegations",
      pluralDisplayName: "symbioticDelegations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSymbioticDelegation,
    metadata: {
      apiName: "datomLogEntries",
      displayName: "datomLogEntries",
      pluralDisplayName: "datomLogEntries",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "ibukiOrganismAutonomyToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "ibukiOrganismAutonomyGovernedRecords",
      displayName: "ibukiOrganismAutonomyGovernedRecords",
      pluralDisplayName: "ibukiOrganismAutonomyGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objHeartbeatCheckpoint,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "ibukiOrganismAutonomyToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "ibukiOrganismAutonomyDomainItems",
      displayName: "ibukiOrganismAutonomyDomainItems",
      pluralDisplayName: "ibukiOrganismAutonomyDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objHeartbeatCheckpoint,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionSealDatomEntry = defineCreateObjectAction({
  objectType: objDatomLogEntry,
  apiName: "seal-datom-entry",
  displayName: "Seal Datom Entry",
  description: "Seals a datom log entry into the append-only kotoba Datom log, making it immutable and content-addressed.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    contentDigest: reqStr(),
    datomType: reqStr(),
    sealedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionEmitHeartbeatCheckpoint = defineCreateObjectAction({
  objectType: objHeartbeatCheckpoint,
  apiName: "emit-heartbeat-checkpoint",
  displayName: "Emit Heartbeat Checkpoint",
  description: "Records a new heartbeat checkpoint for the organism's liveness cycle.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    organismId: reqStr(),
    beatSequence: reqInt(),
    emittedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordKaizenOutcome = defineCreateObjectAction({
  objectType: objKaizenOutcome,
  apiName: "record-kaizen-outcome",
  displayName: "Record Kaizen Outcome",
  description: "Records a verified improvement outcome from the kaizen feedback loop.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    outcomeCategory: reqStr(),
    deltaScore: reqDbl(),
    recordedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRevokeSymbioticDelegation = defineCreateObjectAction({
  objectType: objSymbioticDelegation,
  apiName: "revoke-symbiotic-delegation",
  displayName: "Revoke Symbiotic Delegation",
  description: "Revokes an active symbiotic delegation, halting delegated authority.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    delegatorOrganismId: reqStr(),
    delegateeOrganismId: reqStr(),
    grantedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionEscalateColonyHealth = defineCreateObjectAction({
  objectType: objColonyHealthSignal,
  apiName: "escalate-colony-health",
  displayName: "Escalate Colony Health",
  description: "Flags a colony health signal for escalation when health score falls below threshold.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    colonyId: reqStr(),
    healthScore: reqDbl(),
    assessedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDispatchMemberEnvelope = defineCreateObjectAction({
  objectType: objMemberEnvelope,
  apiName: "dispatch-member-envelope",
  displayName: "Dispatch Member Envelope",
  description: "Dispatches a prepared member-signed envelope for governed egress.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    memberSignature: reqStr(),
    preparedAt: reqTs(),
    dispatched: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
