import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace escalateColonyHealth {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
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
    isRecoverable: {
      displayName: 'IsRecoverable';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    measuredAt: {
      displayName: 'MeasuredAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    severity: {
      displayName: 'Severity';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    signalType: {
      displayName: 'SignalType';
      multiplicity: false;
      nullable: false;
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
   * Escalates a colony health signal to critical severity when consecutive failures or unrecoverable conditions are detected.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isRecoverable?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly measuredAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly severity: ActionParam.PrimitiveType<'integer'>;

    readonly signalType: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Escalates a colony health signal to critical severity when consecutive failures or unrecoverable conditions are detected.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: escalateColonyHealth.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<escalateColonyHealth.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Escalates a colony health signal to critical severity when consecutive failures or unrecoverable conditions are detected.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isRecoverable]
 * @param {ActionParam.PrimitiveType<"timestamp">} measuredAt
 * @param {ActionParam.PrimitiveType<"integer">} severity
 * @param {ActionParam.PrimitiveType<"string">} signalType
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface escalateColonyHealth extends ActionDefinition<escalateColonyHealth.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'escalateColonyHealth';
    description: 'Escalates a colony health signal to critical severity when consecutive failures or unrecoverable conditions are detected.';
    displayName: 'Escalate Colony Health';
    modifiedEntities: {
      ColonyHealthSignal: {
        created: true;
        modified: false;
      };
    };
    parameters: escalateColonyHealth.ParamsDefinition;
    rid: 'ri.action.escalate-colony-health';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'escalate-colony-health';

    signatures: escalateColonyHealth.Signatures;
  };
  apiName: 'escalateColonyHealth';
  type: 'action';
  unsanitizedApiName: 'escalate-colony-health';
  osdkMetadata: typeof $osdkMetadata;
}

export const escalateColonyHealth: escalateColonyHealth = {
  apiName: 'escalateColonyHealth',
  type: 'action',
  unsanitizedApiName: 'escalate-colony-health',
  osdkMetadata: $osdkMetadata,
};
