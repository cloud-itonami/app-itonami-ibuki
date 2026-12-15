import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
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

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-ibuki under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objHeartbeatCheckpoint = defineObject({
  apiName: "HeartbeatCheckpoint",
  displayName: "Heartbeat Checkpoint",
  pluralDisplayName: "Heartbeat Checkpoints",
  description: "A durable checkpoint datom in the kotoba append-only log that records the state of a heartbeat cycle for the Ibuki substrate organ.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    cadenceIntervalMs: int(),
    lastBeatTimestamp: ts(),
    consecutiveFailures: int(),
    isHealthy: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDatomLogEntry = defineObject({
  apiName: "DatomLogEntry",
  displayName: "Kotoba Datom Log Entry",
  pluralDisplayName: "Kotoba Datom Log Entrys",
  description: "An append-only, content-addressed entry in the kotoba Datom log (ADR-2605312345) that serves as the canonical durable state substrate.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    contentAddress: str(),
    schemaKeyword: str(),
    payloadDigest: str(),
    appendedAt: ts(),
    isSealed: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMemberEnvelope = defineObject({
  apiName: "MemberEnvelope",
  displayName: "Member-Signed Envelope",
  pluralDisplayName: "Member-Signed Envelopes",
  description: "An outward-bound communication envelope prepared by Ibuki that carries a member signature and charter-compliance gate.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    memberId: str(),
    signatureHash: str(),
    charterVersion: str(),
    preparedAt: ts(),
    isDispatched: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objKaizenOutcome = defineObject({
  apiName: "KaizenOutcome",
  displayName: "Kaizen Outcome Record",
  pluralDisplayName: "Kaizen Outcome Records",
  description: "A record of a Kaizen feedback outcome captured from the organism's improvement loop, closing the feedback gap in the autonomy substrate.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    feedbackSource: str(),
    outcomeScore: dbl(),
    improvementDelta: dbl(),
    recordedAt: ts(),
    isActionable: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objColonyHealthSignal = defineObject({
  apiName: "ColonyHealthSignal",
  displayName: "Colony Health Signal",
  pluralDisplayName: "Colony Health Signals",
  description: "A health signal emitted by the colony monitoring subsystem, reflecting the vital signs of the Ibuki substrate organ within the broader organism.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    signalType: str(),
    severity: int(),
    measuredAt: ts(),
    isRecoverable: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSymbioticDelegation = defineObject({
  apiName: "SymbioticDelegation",
  displayName: "Symbiotic Delegation Record",
  pluralDisplayName: "Symbiotic Delegation Records",
  description: "A record of a delegation from one organism member to another, governed by charter rules and tracked through the symbiosis subsystem.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    delegatorId: str(),
    delegateeId: str(),
    scopeKeyword: str(),
    grantedAt: ts(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkHeartbeatCheckpointDatom = defineLink({
  apiName: "heartbeatCheckpointDatom",
  one: {
    object: objHeartbeatCheckpoint,
    metadata: {
      apiName: "checkpointDatoms",
      displayName: "checkpointDatoms",
      pluralDisplayName: "checkpointDatoms",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDatomLogEntry,
    metadata: {
      apiName: "checkpoint",
      displayName: "checkpoint",
      pluralDisplayName: "checkpoint",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkEnvelopeDatomRecord = defineLink({
  apiName: "envelopeDatomRecord",
  one: {
    object: objMemberEnvelope,
    metadata: {
      apiName: "envelopeDatoms",
      displayName: "envelopeDatoms",
      pluralDisplayName: "envelopeDatoms",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDatomLogEntry,
    metadata: {
      apiName: "envelope",
      displayName: "envelope",
      pluralDisplayName: "envelope",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkKaizenFeedbackOutcome = defineLink({
  apiName: "kaizenFeedbackOutcome",
  one: {
    object: objKaizenOutcome,
    metadata: {
      apiName: "feedbackOutcomes",
      displayName: "feedbackOutcomes",
      pluralDisplayName: "feedbackOutcomes",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objColonyHealthSignal,
    metadata: {
      apiName: "healthSignal",
      displayName: "healthSignal",
      pluralDisplayName: "healthSignal",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkDelegationHealthCheck = defineLink({
  apiName: "delegationHealthCheck",
  one: {
    object: objSymbioticDelegation,
    metadata: {
      apiName: "delegationSignals",
      displayName: "delegationSignals",
      pluralDisplayName: "delegationSignals",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objColonyHealthSignal,
    metadata: {
      apiName: "healthSignalRef4",
      displayName: "healthSignalRef4",
      pluralDisplayName: "healthSignalRef4",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCheckpointDelegationTrigger = defineLink({
  apiName: "checkpointDelegationTrigger",
  one: {
    object: objHeartbeatCheckpoint,
    metadata: {
      apiName: "checkpointDelegations",
      displayName: "checkpointDelegations",
      pluralDisplayName: "checkpointDelegations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSymbioticDelegation,
    metadata: {
      apiName: "checkpoint",
      displayName: "checkpoint",
      pluralDisplayName: "checkpoint",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionEmitHeartbeatCheckpoint = defineCreateObjectAction({
  objectType: objHeartbeatCheckpoint,
  apiName: "emit-heartbeat-checkpoint",
  displayName: "Emit Heartbeat Checkpoint",
  description: "Records a new durable heartbeat checkpoint datom, advancing the scheduler state and resetting consecutive failure count on success.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    cadenceIntervalMs: reqInt(),
    lastBeatTimestamp: reqTs(),
    consecutiveFailures: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSealDatomEntry = defineCreateObjectAction({
  objectType: objDatomLogEntry,
  apiName: "seal-datom-entry",
  displayName: "Seal Datom Log Entry",
  description: "Marks a kotoba Datom log entry as sealed and immutable, preventing further mutation and enabling content-address verification.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    contentAddress: reqStr(),
    schemaKeyword: reqStr(),
    payloadDigest: reqStr(),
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
  description: "Marks a member-signed envelope as dispatched outward after charter-compliance gate verification passes.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    memberId: reqStr(),
    signatureHash: reqStr(),
    charterVersion: reqStr(),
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
  description: "Appends a new Kaizen feedback outcome to the improvement loop, computing the delta and determining actionability.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    feedbackSource: reqStr(),
    outcomeScore: reqDbl(),
    improvementDelta: reqDbl(),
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
  description: "Deactivates an active symbiotic delegation, revoking the delegatee's scoped authority and logging the revocation.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    delegatorId: reqStr(),
    delegateeId: reqStr(),
    scopeKeyword: reqStr(),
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
  description: "Escalates a colony health signal to critical severity when consecutive failures or unrecoverable conditions are detected.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    signalType: reqStr(),
    severity: reqInt(),
    measuredAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
