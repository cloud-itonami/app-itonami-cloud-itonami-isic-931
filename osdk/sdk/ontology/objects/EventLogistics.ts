import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { FacilityBooking } from './FacilityBooking.js';
import type { TeamRoster } from './TeamRoster.js';
import type { CoordinationPhase } from './CoordinationPhase.js';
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

export namespace EventLogistics {
  export type PropertyKeys =
    | 'createdAt'
    | 'egressPermitted'
    | 'eventDate'
    | 'eventName'
    | 'executionMode'
    | 'expectedAttendance'
    | 'governanceStatus'
    | 'isConfirmed'
    | 'logisticsId'
    | 'phaseId'
    | 'rosterId'
    | 'updatedAt'
    | 'validationDigest'
    | 'venueId';

  export interface Links {
    readonly bookings: FacilityBooking.ObjectSet;
    readonly phase: $SingleLinkAccessor<CoordinationPhase>;
    readonly roster: $SingleLinkAccessor<TeamRoster>;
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
     *   display name: 'EventDate'
     */
    readonly eventDate: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EventName'
     */
    readonly eventName: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExpectedAttendance'
     */
    readonly expectedAttendance: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsConfirmed'
     */
    readonly isConfirmed: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LogisticsId'
     */
    readonly logisticsId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'PhaseId'
     */
    readonly phaseId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RosterId'
     */
    readonly rosterId: $PropType['string'] | undefined;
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
    /**
     *   property status: active
     *
     *   display name: 'VenueId'
     */
    readonly venueId: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<EventLogistics, EventLogistics.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof EventLogistics.Props = keyof EventLogistics.Props,
  > = $Osdk.Instance<EventLogistics, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof EventLogistics.Props = keyof EventLogistics.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface EventLogistics extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'EventLogistics';
  primaryKeyApiName: 'logisticsId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: EventLogistics.ObjectSet;
    props: EventLogistics.Props;
    linksType: EventLogistics.Links;
    strictProps: EventLogistics.StrictProps;
    requiredProps: 'logisticsId';
    apiName: 'EventLogistics';
    description: 'Event or league logistics coordination record covering schedule administration and non-competitive operational planning.';
    displayName: 'Event Logistics';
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
      bookings: $ObjectMetadata.Link<FacilityBooking, true>;
      phase: $ObjectMetadata.Link<CoordinationPhase, false>;
      roster: $ObjectMetadata.Link<TeamRoster, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'logisticsId';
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
       *   display name: 'EventDate'
       */
      eventDate: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EventName'
       */
      eventName: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExpectedAttendance'
       */
      expectedAttendance: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsConfirmed'
       */
      isConfirmed: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LogisticsId'
       */
      logisticsId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PhaseId'
       */
      phaseId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RosterId'
       */
      rosterId: $PropertyDef<'string', 'nullable', 'single'>;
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
      /**
       *   property status: active
       *
       *   display name: 'VenueId'
       */
      venueId: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.EventLogistics';
    status: 'ACTIVE';
    titleProperty: 'logisticsId';
    type: 'object';
    visibility: undefined;
  };
}

export const EventLogistics = {
  type: 'object',
  apiName: 'EventLogistics',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'logisticsId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.EventLogistics',
  },
} satisfies EventLogistics & { internalDoNotUseMetadata: { rid: string } } as EventLogistics;
