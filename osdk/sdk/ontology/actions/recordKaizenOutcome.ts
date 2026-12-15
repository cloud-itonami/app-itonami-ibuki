import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace recordKaizenOutcome {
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
    feedbackSource: {
      displayName: 'FeedbackSource';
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
    improvementDelta: {
      displayName: 'ImprovementDelta';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    isActionable: {
      displayName: 'IsActionable';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    outcomeScore: {
      displayName: 'OutcomeScore';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    recordedAt: {
      displayName: 'RecordedAt';
      multiplicity: false;
      nullable: true;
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
   * Appends a new Kaizen feedback outcome to the improvement loop, computing the delta and determining actionability.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly feedbackSource: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly improvementDelta: ActionParam.PrimitiveType<'double'>;

    readonly isActionable?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly outcomeScore: ActionParam.PrimitiveType<'double'>;

    readonly recordedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Appends a new Kaizen feedback outcome to the improvement loop, computing the delta and determining actionability.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: recordKaizenOutcome.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<recordKaizenOutcome.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Appends a new Kaizen feedback outcome to the improvement loop, computing the delta and determining actionability.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} feedbackSource
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"double">} improvementDelta
 * @param {ActionParam.PrimitiveType<"boolean">} [isActionable]
 * @param {ActionParam.PrimitiveType<"double">} outcomeScore
 * @param {ActionParam.PrimitiveType<"timestamp">} [recordedAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface recordKaizenOutcome extends ActionDefinition<recordKaizenOutcome.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'recordKaizenOutcome';
    description: 'Appends a new Kaizen feedback outcome to the improvement loop, computing the delta and determining actionability.';
    displayName: 'Record Kaizen Outcome';
    modifiedEntities: {
      KaizenOutcome: {
        created: true;
        modified: false;
      };
    };
    parameters: recordKaizenOutcome.ParamsDefinition;
    rid: 'ri.action.record-kaizen-outcome';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'record-kaizen-outcome';

    signatures: recordKaizenOutcome.Signatures;
  };
  apiName: 'recordKaizenOutcome';
  type: 'action';
  unsanitizedApiName: 'record-kaizen-outcome';
  osdkMetadata: typeof $osdkMetadata;
}

export const recordKaizenOutcome: recordKaizenOutcome = {
  apiName: 'recordKaizenOutcome',
  type: 'action',
  unsanitizedApiName: 'record-kaizen-outcome',
  osdkMetadata: $osdkMetadata,
};
