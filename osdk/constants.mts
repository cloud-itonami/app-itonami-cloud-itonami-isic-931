export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-931" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-931-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.sportsfacilityleaguecoordination" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic931" as const;
export const ONTOLOGY_DISPLAY_NAME = "Sports Activities Facility & League Administrative Coordination" as const;
export const ONTOLOGY_SUMMARY = "Ontology for coordinating non-competitive administrative operations of sports clubs, facilities, and leagues including booking, supply, event logistics, and safety flagging." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/sports-facility-league-coordination-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "FacilityBooking": "bookingId",
  "TeamRoster": "rosterId",
  "SupplyOrder": "orderId",
  "EventLogistics": "logisticsId",
  "SafetyConcern": "concernId",
  "CoordinationPhase": "phaseId"
} as const;
export const ACTION_BINDINGS = {
  "create-facility-booking": {
    "objectType": "FacilityBooking",
    "primaryKey": "bookingId"
  },
  "flag-safety-concern": {
    "objectType": "SafetyConcern",
    "primaryKey": "concernId"
  },
  "submit-supply-order": {
    "objectType": "SupplyOrder",
    "primaryKey": "orderId"
  },
  "advance-coordination-phase": {
    "objectType": "CoordinationPhase",
    "primaryKey": "phaseId"
  },
  "confirm-event-logistics": {
    "objectType": "EventLogistics",
    "primaryKey": "logisticsId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
