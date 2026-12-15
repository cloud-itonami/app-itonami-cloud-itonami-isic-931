import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { EventLogistics } from './EventLogistics.js';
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

export namespace CoordinationPhase {
  export type PropertyKeys =
    | 'createdAt'
    | 'egressPermitted'
    | 'enteredAt'
    | 'executionMode'
    | 'governanceStatus'
    | 'isCommitReached'
    | 'phaseId'
    | 'phaseNumber'
    | 'phaseStatus'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly governedEvents: EventLogistics.ObjectSet;
  }

  export interface Props {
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
     *   display name: 'EnteredAt'
     */
    readonly enteredAt: $PropType['timestamp'] | undefined;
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
     *   display name: 'IsCommitReached'
     */
    readonly isCommitReached: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PhaseId'
     */
    readonly phaseId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'PhaseNumber'
     */
    readonly phaseNumber: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PhaseStatus'
     */
    readonly phaseStatus: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<CoordinationPhase, CoordinationPhase.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof CoordinationPhase.Props = keyof CoordinationPhase.Props,
  > = $Osdk.Instance<CoordinationPhase, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof CoordinationPhase.Props = keyof CoordinationPhase.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface CoordinationPhase extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'CoordinationPhase';
  primaryKeyApiName: 'phaseId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: CoordinationPhase.ObjectSet;
    props: CoordinationPhase.Props;
    linksType: CoordinationPhase.Links;
    strictProps: CoordinationPhase.StrictProps;
    requiredProps: 'phaseId';
    apiName: 'CoordinationPhase';
    description: 'Rollout phase tracking record (0-3) governing the maturity and deployment state of administrative coordination workflows.';
    displayName: 'Coordination Phase';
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
      governedEvents: $ObjectMetadata.Link<EventLogistics, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'phaseId';
    primaryKeyType: 'string';
    properties: {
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
       *   display name: 'EnteredAt'
       */
      enteredAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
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
       *   display name: 'IsCommitReached'
       */
      isCommitReached: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PhaseId'
       */
      phaseId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PhaseNumber'
       */
      phaseNumber: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PhaseStatus'
       */
      phaseStatus: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.CoordinationPhase';
    status: 'ACTIVE';
    titleProperty: 'phaseId';
    type: 'object';
    visibility: undefined;
  };
}

export const CoordinationPhase = {
  type: 'object',
  apiName: 'CoordinationPhase',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'phaseId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.CoordinationPhase',
  },
} satisfies CoordinationPhase & { internalDoNotUseMetadata: { rid: string } } as CoordinationPhase;
