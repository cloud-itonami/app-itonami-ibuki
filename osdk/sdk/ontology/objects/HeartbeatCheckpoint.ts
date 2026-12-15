import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { DatomLogEntry } from './DatomLogEntry.js';
import type { SymbioticDelegation } from './SymbioticDelegation.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace HeartbeatCheckpoint {
  export type PropertyKeys =
    | 'cadenceIntervalMs'
    | 'consecutiveFailures'
    | 'createdAt'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'governanceStatus'
    | 'isHealthy'
    | 'lastBeatTimestamp'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly checkpointDatoms: DatomLogEntry.ObjectSet;
    readonly checkpointDelegations: SymbioticDelegation.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CadenceIntervalMs'
     */
    readonly cadenceIntervalMs: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ConsecutiveFailures'
     */
    readonly consecutiveFailures: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EntityId'
     */
    readonly entityId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsHealthy'
     */
    readonly isHealthy: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LastBeatTimestamp'
     */
    readonly lastBeatTimestamp: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<HeartbeatCheckpoint, HeartbeatCheckpoint.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof HeartbeatCheckpoint.Props = keyof HeartbeatCheckpoint.Props,
  > = $Osdk.Instance<HeartbeatCheckpoint, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof HeartbeatCheckpoint.Props = keyof HeartbeatCheckpoint.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface HeartbeatCheckpoint extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'HeartbeatCheckpoint';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: HeartbeatCheckpoint.ObjectSet;
    props: HeartbeatCheckpoint.Props;
    linksType: HeartbeatCheckpoint.Links;
    strictProps: HeartbeatCheckpoint.StrictProps;
    requiredProps: 'entityId';
    apiName: 'HeartbeatCheckpoint';
    description: 'A durable checkpoint datom in the kotoba append-only log that records the state of a heartbeat cycle for the Ibuki substrate organ.';
    displayName: 'Heartbeat Checkpoint';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      checkpointDatoms: $ObjectMetadata.Link<DatomLogEntry, true>;
      checkpointDelegations: $ObjectMetadata.Link<SymbioticDelegation, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entityId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CadenceIntervalMs'
       */
      cadenceIntervalMs: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ConsecutiveFailures'
       */
      consecutiveFailures: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EntityId'
       */
      entityId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsHealthy'
       */
      isHealthy: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LastBeatTimestamp'
       */
      lastBeatTimestamp: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.HeartbeatCheckpoint';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const HeartbeatCheckpoint = {
  type: 'object',
  apiName: 'HeartbeatCheckpoint',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.HeartbeatCheckpoint',
  },
} satisfies HeartbeatCheckpoint & { internalDoNotUseMetadata: { rid: string } } as HeartbeatCheckpoint;
