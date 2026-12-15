export const REPO_FULL_NAME = "cloud-itonami/app-itonami-saiban" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-saiban-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.saibanregistry" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiSaiban" as const;
export const ONTOLOGY_DISPLAY_NAME = "Saiban Court Registry" as const;
export const ONTOLOGY_SUMMARY = "Ontology for court registry, judge assignments, jurisdiction mapping, case tracking, and trial event scheduling within the Itonami Saiban system." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/saiban-registry-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "SaibanCourt": "entityId",
  "SaibanJudge": "entityId",
  "SaibanJiken": "entityId",
  "SaibanTrialEvent": "entityId",
  "SaibanKankatsu": "entityId",
  "SaibanRegistrySnapshot": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-saiban-court": {
    "objectType": "SaibanCourt",
    "primaryKey": "entityId"
  },
  "assign-judge-to-court": {
    "objectType": "SaibanJudge",
    "primaryKey": "entityId"
  },
  "file-saiban-jiken": {
    "objectType": "SaibanJiken",
    "primaryKey": "entityId"
  },
  "schedule-trial-event": {
    "objectType": "SaibanTrialEvent",
    "primaryKey": "entityId"
  },
  "capture-registry-snapshot": {
    "objectType": "SaibanRegistrySnapshot",
    "primaryKey": "entityId"
  },
  "resolve-saiban-jiken": {
    "objectType": "SaibanJiken",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
