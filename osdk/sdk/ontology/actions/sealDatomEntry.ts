import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace sealDatomEntry {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    appendedAt: {
      displayName: 'AppendedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    contentAddress: {
      displayName: 'ContentAddress';
      multiplicity: false;
      nullable: false;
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
    isSealed: {
      displayName: 'IsSealed';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    payloadDigest: {
      displayName: 'PayloadDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    schemaKeyword: {
      displayName: 'SchemaKeyword';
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
   * Marks a kotoba Datom log entry as sealed and immutable, preventing further mutation and enabling content-address verification.
   */
  export interface Params {
    readonly appendedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly contentAddress: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isSealed?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly payloadDigest: ActionParam.PrimitiveType<'string'>;

    readonly schemaKeyword: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Marks a kotoba Datom log entry as sealed and immutable, preventing further mutation and enabling content-address verification.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: sealDatomEntry.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<sealDatomEntry.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Marks a kotoba Datom log entry as sealed and immutable, preventing further mutation and enabling content-address verification.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} [appendedAt]
 * @param {ActionParam.PrimitiveType<"string">} contentAddress
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isSealed]
 * @param {ActionParam.PrimitiveType<"string">} payloadDigest
 * @param {ActionParam.PrimitiveType<"string">} schemaKeyword
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface sealDatomEntry extends ActionDefinition<sealDatomEntry.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'sealDatomEntry';
    description: 'Marks a kotoba Datom log entry as sealed and immutable, preventing further mutation and enabling content-address verification.';
    displayName: 'Seal Datom Log Entry';
    modifiedEntities: {
      DatomLogEntry: {
        created: true;
        modified: false;
      };
    };
    parameters: sealDatomEntry.ParamsDefinition;
    rid: 'ri.action.seal-datom-entry';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'seal-datom-entry';

    signatures: sealDatomEntry.Signatures;
  };
  apiName: 'sealDatomEntry';
  type: 'action';
  unsanitizedApiName: 'seal-datom-entry';
  osdkMetadata: typeof $osdkMetadata;
}

export const sealDatomEntry: sealDatomEntry = {
  apiName: 'sealDatomEntry',
  type: 'action',
  unsanitizedApiName: 'seal-datom-entry',
  osdkMetadata: $osdkMetadata,
};
