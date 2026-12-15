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
    cadenceIntervalMs: {
      displayName: 'CadenceIntervalMs';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    consecutiveFailures: {
      displayName: 'ConsecutiveFailures';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
    isHealthy: {
      displayName: 'IsHealthy';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    lastBeatTimestamp: {
      displayName: 'LastBeatTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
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
   * Records a new durable heartbeat checkpoint datom, advancing the scheduler state and resetting consecutive failure count on success.
   */
  export interface Params {
    readonly cadenceIntervalMs: ActionParam.PrimitiveType<'integer'>;

    readonly consecutiveFailures: ActionParam.PrimitiveType<'integer'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isHealthy?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly lastBeatTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Records a new durable heartbeat checkpoint datom, advancing the scheduler state and resetting consecutive failure count on success.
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
 * Records a new durable heartbeat checkpoint datom, advancing the scheduler state and resetting consecutive failure count on success.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"integer">} cadenceIntervalMs
 * @param {ActionParam.PrimitiveType<"integer">} consecutiveFailures
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isHealthy]
 * @param {ActionParam.PrimitiveType<"timestamp">} lastBeatTimestamp
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface emitHeartbeatCheckpoint extends ActionDefinition<emitHeartbeatCheckpoint.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'emitHeartbeatCheckpoint';
    description: 'Records a new durable heartbeat checkpoint datom, advancing the scheduler state and resetting consecutive failure count on success.';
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
