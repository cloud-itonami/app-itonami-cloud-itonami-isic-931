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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isic-931 under ADR-2608130100 and ADR-0093.",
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

export const objFacilityBooking = defineObject({
  apiName: "FacilityBooking",
  displayName: "Facility Booking",
  pluralDisplayName: "Facility Bookings",
  description: "A reservation record for a sports facility court, field, or room managed through administrative scheduling.",
  primaryKeyPropertyApiName: "bookingId",
  titlePropertyApiName: "bookingId",
  implementsInterfaces: interfaceMapping,
  properties: {
    bookingId: str(),
    facilityName: str(),
    scheduledStart: ts(),
    scheduledEnd: ts(),
    bookingStatus: str(),
    isRecurring: bool(),
    logisticsId: str(),
    orderId: str(),
    concernId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objTeamRoster = defineObject({
  apiName: "TeamRoster",
  displayName: "Team Roster",
  pluralDisplayName: "Team Rosters",
  description: "Administrative roster logistics record tracking team membership and availability for non-competitive coordination purposes.",
  primaryKeyPropertyApiName: "rosterId",
  titlePropertyApiName: "rosterId",
  implementsInterfaces: interfaceMapping,
  properties: {
    rosterId: str(),
    teamName: str(),
    memberCount: int(),
    lastUpdated: ts(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSupplyOrder = defineObject({
  apiName: "SupplyOrder",
  displayName: "Supply Order",
  pluralDisplayName: "Supply Orders",
  description: "Non-competitive consumables supply coordination record for equipment, office supplies, and cleaning materials.",
  primaryKeyPropertyApiName: "orderId",
  titlePropertyApiName: "orderId",
  implementsInterfaces: interfaceMapping,
  properties: {
    orderId: str(),
    itemCategory: str(),
    quantity: int(),
    estimatedCost: dbl(),
    orderDate: ts(),
    isFulfilled: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objEventLogistics = defineObject({
  apiName: "EventLogistics",
  displayName: "Event Logistics",
  pluralDisplayName: "Event Logisticses",
  description: "Event or league logistics coordination record covering schedule administration and non-competitive operational planning.",
  primaryKeyPropertyApiName: "logisticsId",
  titlePropertyApiName: "logisticsId",
  implementsInterfaces: interfaceMapping,
  properties: {
    logisticsId: str(),
    eventName: str(),
    venueId: str(),
    expectedAttendance: int(),
    eventDate: ts(),
    isConfirmed: bool(),
    rosterId: str(),
    phaseId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSafetyConcern = defineObject({
  apiName: "SafetyConcern",
  displayName: "Safety Concern",
  pluralDisplayName: "Safety Concerns",
  description: "Flagged facility or player-safety concern record that escalates to appropriate authorities rather than resolving internally.",
  primaryKeyPropertyApiName: "concernId",
  titlePropertyApiName: "concernId",
  implementsInterfaces: interfaceMapping,
  properties: {
    concernId: str(),
    concernType: str(),
    severityLevel: int(),
    reportedAt: ts(),
    isEscalated: bool(),
    reporterName: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCoordinationPhase = defineObject({
  apiName: "CoordinationPhase",
  displayName: "Coordination Phase",
  pluralDisplayName: "Coordination Phases",
  description: "Rollout phase tracking record (0-3) governing the maturity and deployment state of administrative coordination workflows.",
  primaryKeyPropertyApiName: "phaseId",
  titlePropertyApiName: "phaseId",
  implementsInterfaces: interfaceMapping,
  properties: {
    phaseId: str(),
    phaseNumber: int(),
    phaseStatus: str(),
    enteredAt: ts(),
    isCommitReached: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkFacilityBookingForEvent = defineLink({
  apiName: "facilityBookingForEvent",
  one: {
    object: objEventLogistics,
    metadata: {
      apiName: "bookings",
      displayName: "bookings",
      pluralDisplayName: "bookings",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFacilityBooking,
    metadata: {
      apiName: "event",
      displayName: "event",
      pluralDisplayName: "event",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "logisticsId",
});

export const linkRosterAssignedToEvent = defineLink({
  apiName: "rosterAssignedToEvent",
  one: {
    object: objTeamRoster,
    metadata: {
      apiName: "events",
      displayName: "events",
      pluralDisplayName: "events",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objEventLogistics,
    metadata: {
      apiName: "roster",
      displayName: "roster",
      pluralDisplayName: "roster",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "rosterId",
});

export const linkSupplyOrderForFacility = defineLink({
  apiName: "supplyOrderForFacility",
  one: {
    object: objSupplyOrder,
    metadata: {
      apiName: "orders",
      displayName: "orders",
      pluralDisplayName: "orders",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFacilityBooking,
    metadata: {
      apiName: "facility",
      displayName: "facility",
      pluralDisplayName: "facility",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "orderId",
});

export const linkSafetyConcernAtFacility = defineLink({
  apiName: "safetyConcernAtFacility",
  one: {
    object: objSafetyConcern,
    metadata: {
      apiName: "concerns",
      displayName: "concerns",
      pluralDisplayName: "concerns",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFacilityBooking,
    metadata: {
      apiName: "facilityRef4",
      displayName: "facilityRef4",
      pluralDisplayName: "facilityRef4",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "concernId",
});

export const linkPhaseGovernsCoordination = defineLink({
  apiName: "phaseGovernsCoordination",
  one: {
    object: objCoordinationPhase,
    metadata: {
      apiName: "governedEvents",
      displayName: "governedEvents",
      pluralDisplayName: "governedEvents",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objEventLogistics,
    metadata: {
      apiName: "phase",
      displayName: "phase",
      pluralDisplayName: "phase",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "phaseId",
});

export const actionCreateFacilityBooking = defineCreateObjectAction({
  objectType: objFacilityBooking,
  apiName: "create-facility-booking",
  displayName: "Create Facility Booking",
  description: "Creates a new facility booking record with scheduling parameters and validates against existing conflicts.",
  status: "active",
  parameterConfiguration: {
    bookingId: reqStr(),
    facilityName: reqStr(),
    scheduledStart: reqTs(),
    scheduledEnd: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionFlagSafetyConcern = defineCreateObjectAction({
  objectType: objSafetyConcern,
  apiName: "flag-safety-concern",
  displayName: "Flag Safety Concern",
  description: "Registers a new facility or player-safety concern and triggers escalation workflow if severity exceeds threshold.",
  status: "active",
  parameterConfiguration: {
    concernId: reqStr(),
    concernType: reqStr(),
    severityLevel: reqInt(),
    reportedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSubmitSupplyOrder = defineCreateObjectAction({
  objectType: objSupplyOrder,
  apiName: "submit-supply-order",
  displayName: "Submit Supply Order",
  description: "Submits a non-competitive consumables supply order for equipment, office supplies, or cleaning materials.",
  status: "active",
  parameterConfiguration: {
    orderId: reqStr(),
    itemCategory: reqStr(),
    quantity: reqInt(),
    estimatedCost: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAdvanceCoordinationPhase = defineCreateObjectAction({
  objectType: objCoordinationPhase,
  apiName: "advance-coordination-phase",
  displayName: "Advance Coordination Phase",
  description: "Transitions the coordination phase to the next maturity level after governance checks pass.",
  status: "active",
  parameterConfiguration: {
    phaseId: reqStr(),
    phaseNumber: reqInt(),
    phaseStatus: reqStr(),
    enteredAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionConfirmEventLogistics = defineCreateObjectAction({
  objectType: objEventLogistics,
  apiName: "confirm-event-logistics",
  displayName: "Confirm Event Logistics",
  description: "Confirms all logistical arrangements for an event including venue, roster, and supply readiness.",
  status: "active",
  parameterConfiguration: {
    logisticsId: reqStr(),
    eventName: reqStr(),
    venueId: reqStr(),
    expectedAttendance: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
