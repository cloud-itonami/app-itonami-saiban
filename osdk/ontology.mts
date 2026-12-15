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
  description: "Common governed interface for cloud-itonami/app-itonami-saiban under ADR-2608130100 and ADR-0093.",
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

export const objSaibanCourt = defineObject({
  apiName: "SaibanCourt",
  displayName: "Court Registry Entry",
  pluralDisplayName: "Court Registry Entrys",
  description: "A registered court entity within the Saiban jurisdictional registry, representing a judicial body with defined authority scope.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    courtName: str(),
    courtRomaji: str(),
    jurisdictionLevel: int(),
    isActive: bool(),
    registeredAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSaibanJudge = defineObject({
  apiName: "SaibanJudge",
  displayName: "Judge Record",
  pluralDisplayName: "Judge Records",
  description: "A judicial officer assigned to a court, tracking appointment status and specialization areas.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    judgeName: str(),
    judgeRomaji: str(),
    specializationCode: str(),
    appointmentDate: ts(),
    activeStatus: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSaibanJiken = defineObject({
  apiName: "SaibanJiken",
  displayName: "Case Record",
  pluralDisplayName: "Case Records",
  description: "A legal case (jiken) tracked within the Saiban system, representing a dispute or matter brought before a court.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    caseNumber: str(),
    caseTitle: str(),
    caseTypeCode: str(),
    filingDate: ts(),
    isResolved: bool(),
    complexityScore: dbl(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSaibanTrialEvent = defineObject({
  apiName: "SaibanTrialEvent",
  displayName: "Trial Event",
  pluralDisplayName: "Trial Events",
  description: "A scheduled trial event (kiwa) associated with a case, tracking hearing dates and outcomes.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    eventDate: ts(),
    eventStatus: str(),
    durationMinutes: int(),
    isVirtual: bool(),
    resultSummary: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSaibanKankatsu = defineObject({
  apiName: "SaibanKankatsu",
  displayName: "Jurisdiction Mapping",
  pluralDisplayName: "Jurisdiction Mappings",
  description: "A mapping record linking a court to its defined jurisdictional scope, determining which cases fall under its authority.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    scopeCode: str(),
    priorityRank: int(),
    effectiveFrom: ts(),
    effectiveTo: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSaibanRegistrySnapshot = defineObject({
  apiName: "SaibanRegistrySnapshot",
  displayName: "Registry Snapshot",
  pluralDisplayName: "Registry Snapshots",
  description: "An immutable point-in-time snapshot of the court registry state, used for audit and migration verification.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    snapshotVersion: str(),
    totalCourtCount: int(),
    totalJudgeCount: int(),
    capturedAt: ts(),
    checksumHash: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkCourtAssignedJudge = defineLink({
  apiName: "courtAssignedJudge",
  one: {
    object: objSaibanCourt,
    metadata: {
      apiName: "assignedJudges",
      displayName: "assignedJudges",
      pluralDisplayName: "assignedJudges",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSaibanJudge,
    metadata: {
      apiName: "servingCourt",
      displayName: "servingCourt",
      pluralDisplayName: "servingCourt",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCaseFiledInCourt = defineLink({
  apiName: "caseFiledInCourt",
  one: {
    object: objSaibanJiken,
    metadata: {
      apiName: "filedCases",
      displayName: "filedCases",
      pluralDisplayName: "filedCases",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSaibanCourt,
    metadata: {
      apiName: "caseRecord",
      displayName: "caseRecord",
      pluralDisplayName: "caseRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCaseHasTrialEvent = defineLink({
  apiName: "caseHasTrialEvent",
  one: {
    object: objSaibanJiken,
    metadata: {
      apiName: "trialEvents",
      displayName: "trialEvents",
      pluralDisplayName: "trialEvents",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSaibanTrialEvent,
    metadata: {
      apiName: "parentCase",
      displayName: "parentCase",
      pluralDisplayName: "parentCase",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCourtHasJurisdiction = defineLink({
  apiName: "courtHasJurisdiction",
  one: {
    object: objSaibanCourt,
    metadata: {
      apiName: "jurisdictionMappings",
      displayName: "jurisdictionMappings",
      pluralDisplayName: "jurisdictionMappings",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSaibanKankatsu,
    metadata: {
      apiName: "governingCourt",
      displayName: "governingCourt",
      pluralDisplayName: "governingCourt",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSnapshotCapturesCourt = defineLink({
  apiName: "snapshotCapturesCourt",
  one: {
    object: objSaibanRegistrySnapshot,
    metadata: {
      apiName: "capturedCourts",
      displayName: "capturedCourts",
      pluralDisplayName: "capturedCourts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSaibanCourt,
    metadata: {
      apiName: "snapshotRecord",
      displayName: "snapshotRecord",
      pluralDisplayName: "snapshotRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionRegisterSaibanCourt = defineCreateObjectAction({
  objectType: objSaibanCourt,
  apiName: "register-saiban-court",
  displayName: "Register Court",
  description: "Creates a new court registry entry with validated jurisdiction level and assigns initial operational status.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    courtName: reqStr(),
    courtRomaji: reqStr(),
    jurisdictionLevel: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAssignJudgeToCourt = defineCreateObjectAction({
  objectType: objSaibanJudge,
  apiName: "assign-judge-to-court",
  displayName: "Assign Judge to Court",
  description: "Links a judge record to a court entity, updating the judge's active assignment and recording the appointment.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    judgeName: reqStr(),
    judgeRomaji: reqStr(),
    specializationCode: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionFileSaibanJiken = defineCreateObjectAction({
  objectType: objSaibanJiken,
  apiName: "file-saiban-jiken",
  displayName: "File New Case",
  description: "Registers a new case matter, assigns a case number, and links it to the appropriate court based on jurisdiction mapping.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    caseNumber: reqStr(),
    caseTitle: reqStr(),
    caseTypeCode: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionScheduleTrialEvent = defineCreateObjectAction({
  objectType: objSaibanTrialEvent,
  apiName: "schedule-trial-event",
  displayName: "Schedule Trial Event",
  description: "Creates a new trial event linked to an existing case, setting the hearing date and determining virtual or in-person format.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    eventDate: reqTs(),
    eventStatus: reqStr(),
    durationMinutes: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCaptureRegistrySnapshot = defineCreateObjectAction({
  objectType: objSaibanRegistrySnapshot,
  apiName: "capture-registry-snapshot",
  displayName: "Capture Registry Snapshot",
  description: "Generates an immutable point-in-time snapshot of the current court and judge registry state with integrity checksum.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    snapshotVersion: reqStr(),
    totalCourtCount: reqInt(),
    totalJudgeCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionResolveSaibanJiken = defineCreateObjectAction({
  objectType: objSaibanJiken,
  apiName: "resolve-saiban-jiken",
  displayName: "Resolve Case",
  description: "Marks a case as resolved, closes all pending trial events, and records the final disposition.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    caseNumber: reqStr(),
    caseTitle: reqStr(),
    caseTypeCode: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
