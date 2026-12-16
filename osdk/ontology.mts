import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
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

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objCourtRegistry = defineObject({
  apiName: "CourtRegistry",
  displayName: "Court Registry",
  pluralDisplayName: "Court Registrys",
  description: "A registered court entity within the Saiban jurisdictional registry, representing a physical or virtual court venue.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    courtName: str(),
    courtCode: str(),
    jurisdictionLevel: int(),
    isActive: bool(),
    registrationTimestamp: ts(),
    lastVerifiedTimestamp: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objJudgeAssignment = defineObject({
  apiName: "JudgeAssignment",
  displayName: "Judge Assignment",
  pluralDisplayName: "Judge Assignments",
  description: "An assignment record linking a judge to a specific court or case, tracking judicial appointments and rotations.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    judgeName: str(),
    judgeRank: int(),
    assignmentStart: ts(),
    assignmentEnd: ts(),
    isRotationActive: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objJurisdictionBoundary = defineObject({
  apiName: "JurisdictionBoundary",
  displayName: "Jurisdiction Boundary",
  pluralDisplayName: "Jurisdiction Boundarys",
  description: "A defined jurisdictional boundary mapping geographic or subject-matter scope to courts and cases.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    boundaryName: str(),
    geographicScope: str(),
    subjectMatterType: str(),
    priorityOrder: int(),
    isActive: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCaseRecord = defineObject({
  apiName: "CaseRecord",
  displayName: "Case Record",
  pluralDisplayName: "Case Records",
  description: "A case (jiken) tracked within the Saiban system, representing a legal matter under adjudication.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    caseNumber: str(),
    caseType: str(),
    filingDate: ts(),
    status: str(),
    complexityScore: dbl(),
    isEscalated: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objTrialEvent = defineObject({
  apiName: "TrialEvent",
  displayName: "Trial Event",
  pluralDisplayName: "Trial Events",
  description: "A scheduled trial event (kiin) associated with a case, tracking hearings, deadlines, and procedural milestones.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    eventDate: ts(),
    eventCategory: str(),
    estimatedDurationMinutes: int(),
    isConfirmed: bool(),
    continuationOrder: int(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRegistryIntegrityRecord = defineObject({
  apiName: "RegistryIntegrityRecord",
  displayName: "Registry Integrity Record",
  pluralDisplayName: "Registry Integrity Records",
  description: "An integrity verification record ensuring the registry data matches its authoritative source, supporting the byte-level equivalence checks described in the repository documentation",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    sourceDigest: str(),
    verifiedDigest: str(),
    byteCount: int(),
    verificationTimestamp: ts(),
    isIntegrityPass: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkCourtHasJudgeAssignment = defineLink({
  apiName: "courtHasJudgeAssignment",
  one: {
    object: objCourtRegistry,
    metadata: {
      apiName: "judgeAssignments",
      displayName: "judgeAssignments",
      pluralDisplayName: "judgeAssignments",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objJudgeAssignment,
    metadata: {
      apiName: "court",
      displayName: "court",
      pluralDisplayName: "court",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkJurisdictionCoversCourt = defineLink({
  apiName: "jurisdictionCoversCourt",
  one: {
    object: objJurisdictionBoundary,
    metadata: {
      apiName: "coveredCourts",
      displayName: "coveredCourts",
      pluralDisplayName: "coveredCourts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCourtRegistry,
    metadata: {
      apiName: "jurisdiction",
      displayName: "jurisdiction",
      pluralDisplayName: "jurisdiction",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCaseAssignedToCourt = defineLink({
  apiName: "caseAssignedToCourt",
  one: {
    object: objCaseRecord,
    metadata: {
      apiName: "assignedCases",
      displayName: "assignedCases",
      pluralDisplayName: "assignedCases",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCourtRegistry,
    metadata: {
      apiName: "court",
      displayName: "court",
      pluralDisplayName: "court",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCaseHasTrialEvents = defineLink({
  apiName: "caseHasTrialEvents",
  one: {
    object: objCaseRecord,
    metadata: {
      apiName: "trialEvents",
      displayName: "trialEvents",
      pluralDisplayName: "trialEvents",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objTrialEvent,
    metadata: {
      apiName: "case",
      displayName: "case",
      pluralDisplayName: "case",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkTrialEventAssignedToJudge = defineLink({
  apiName: "trialEventAssignedToJudge",
  one: {
    object: objTrialEvent,
    metadata: {
      apiName: "assignedTrialEvents",
      displayName: "assignedTrialEvents",
      pluralDisplayName: "assignedTrialEvents",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objJudgeAssignment,
    metadata: {
      apiName: "judgeAssignment",
      displayName: "judgeAssignment",
      pluralDisplayName: "judgeAssignment",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "saibanRegistryToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "saibanRegistryGovernedRecords",
      displayName: "saibanRegistryGovernedRecords",
      pluralDisplayName: "saibanRegistryGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCourtRegistry,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "saibanRegistryToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "saibanRegistryDomainItems",
      displayName: "saibanRegistryDomainItems",
      pluralDisplayName: "saibanRegistryDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCourtRegistry,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionRegisterCourt = defineCreateObjectAction({
  objectType: objCourtRegistry,
  apiName: "register-court",
  displayName: "Register Court",
  description: "Registers a new court entity in the Saiban jurisdictional registry with validation against existing entries.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    courtName: reqStr(),
    courtCode: reqStr(),
    jurisdictionLevel: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAssignJudgeToCourt = defineCreateObjectAction({
  objectType: objJudgeAssignment,
  apiName: "assign-judge-to-court",
  displayName: "Assign Judge to Court",
  description: "Creates a judge assignment record linking a judge to a specific court, enforcing rank and rotation constraints.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    judgeName: reqStr(),
    judgeRank: reqInt(),
    assignmentStart: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionFileCase = defineCreateObjectAction({
  objectType: objCaseRecord,
  apiName: "file-case",
  displayName: "File Case",
  description: "Files a new case record, computing initial complexity score and routing to appropriate jurisdiction.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    caseNumber: reqStr(),
    caseType: reqStr(),
    filingDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionScheduleTrialEvent = defineCreateObjectAction({
  objectType: objTrialEvent,
  apiName: "schedule-trial-event",
  displayName: "Schedule Trial Event",
  description: "Schedules a new trial event for a case, validating against court availability and judge assignments.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    eventDate: reqTs(),
    eventCategory: reqStr(),
    estimatedDurationMinutes: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionVerifyRegistryIntegrity = defineCreateObjectAction({
  objectType: objRegistryIntegrityRecord,
  apiName: "verify-registry-integrity",
  displayName: "Verify Registry Integrity",
  description: "Performs a byte-level integrity verification of registry artifacts against their authoritative source digest.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    sourceDigest: reqStr(),
    verifiedDigest: reqStr(),
    byteCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionEscalateCase = defineCreateObjectAction({
  objectType: objCaseRecord,
  apiName: "escalate-case",
  displayName: "Escalate Case",
  description: "Escalates a case to a higher jurisdictional court, updating the case status and reassigning trial events.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    caseNumber: reqStr(),
    caseType: reqStr(),
    filingDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
