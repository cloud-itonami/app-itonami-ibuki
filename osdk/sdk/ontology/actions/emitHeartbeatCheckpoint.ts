import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace emitHeartbeatCheckpoint {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    beatSequence: {
      displayName: 'BeatSequence';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    emittedAt: {
      displayName: 'EmittedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    healthy: {
      displayName: 'Healthy';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    latencyMs: {
      displayName: 'LatencyMs';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    organismId: {
      displayName: 'OrganismId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Records a new heartbeat checkpoint for the organism's liveness cycle.
   */
  export interface Params {
    readonly beatSequence: ActionParam.PrimitiveType<'integer'>;

    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly emittedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly healthy?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly latencyMs?: ActionParam.PrimitiveType<'double'> | null;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly organismId: ActionParam.PrimitiveType<'string'>;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Records a new heartbeat checkpoint for the organism's liveness cycle.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: emitHeartbeatCheckpoint.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<emitHeartbeatCheckpoint.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Records a new heartbeat checkpoint for the organism's liveness cycle.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"integer">} beatSequence
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"timestamp">} emittedAt
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [healthy]
 * @param {ActionParam.PrimitiveType<"double">} [latencyMs]
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} organismId
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface emitHeartbeatCheckpoint extends ActionDefinition<emitHeartbeatCheckpoint.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'emitHeartbeatCheckpoint';
    description: "Records a new heartbeat checkpoint for the organism's liveness cycle.";
    displayName: 'Emit Heartbeat Checkpoint';
    modifiedEntities: {
      HeartbeatCheckpoint: {
        created: true;
        modified: false;
      };
    };
    parameters: emitHeartbeatCheckpoint.ParamsDefinition;
    rid: 'ri.action.emit-heartbeat-checkpoint';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'emit-heartbeat-checkpoint';

    signatures: emitHeartbeatCheckpoint.Signatures;
  };
  apiName: 'emitHeartbeatCheckpoint';
  type: 'action';
  unsanitizedApiName: 'emit-heartbeat-checkpoint';
  osdkMetadata: typeof $osdkMetadata;
}

export const emitHeartbeatCheckpoint: emitHeartbeatCheckpoint = {
  apiName: 'emitHeartbeatCheckpoint',
  type: 'action',
  unsanitizedApiName: 'emit-heartbeat-checkpoint',
  osdkMetadata: $osdkMetadata,
};
