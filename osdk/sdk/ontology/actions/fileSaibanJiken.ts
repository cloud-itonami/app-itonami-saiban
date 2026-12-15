import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace fileSaibanJiken {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    caseNumber: {
      displayName: 'CaseNumber';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    caseTitle: {
      displayName: 'CaseTitle';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    caseTypeCode: {
      displayName: 'CaseTypeCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    complexityScore: {
      displayName: 'ComplexityScore';
      multiplicity: false;
      nullable: true;
      type: 'double';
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
    filingDate: {
      displayName: 'FilingDate';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isResolved: {
      displayName: 'IsResolved';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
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
   * Registers a new case matter, assigns a case number, and links it to the appropriate court based on jurisdiction mapping.
   */
  export interface Params {
    readonly caseNumber: ActionParam.PrimitiveType<'string'>;

    readonly caseTitle: ActionParam.PrimitiveType<'string'>;

    readonly caseTypeCode: ActionParam.PrimitiveType<'string'>;

    readonly complexityScore?: ActionParam.PrimitiveType<'double'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly filingDate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isResolved?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Registers a new case matter, assigns a case number, and links it to the appropriate court based on jurisdiction mapping.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: fileSaibanJiken.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<fileSaibanJiken.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Registers a new case matter, assigns a case number, and links it to the appropriate court based on jurisdiction mapping.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} caseNumber
 * @param {ActionParam.PrimitiveType<"string">} caseTitle
 * @param {ActionParam.PrimitiveType<"string">} caseTypeCode
 * @param {ActionParam.PrimitiveType<"double">} [complexityScore]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"timestamp">} [filingDate]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isResolved]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface fileSaibanJiken extends ActionDefinition<fileSaibanJiken.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'fileSaibanJiken';
    description: 'Registers a new case matter, assigns a case number, and links it to the appropriate court based on jurisdiction mapping.';
    displayName: 'File New Case';
    modifiedEntities: {
      SaibanJiken: {
        created: true;
        modified: false;
      };
    };
    parameters: fileSaibanJiken.ParamsDefinition;
    rid: 'ri.action.file-saiban-jiken';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'file-saiban-jiken';

    signatures: fileSaibanJiken.Signatures;
  };
  apiName: 'fileSaibanJiken';
  type: 'action';
  unsanitizedApiName: 'file-saiban-jiken';
  osdkMetadata: typeof $osdkMetadata;
}

export const fileSaibanJiken: fileSaibanJiken = {
  apiName: 'fileSaibanJiken',
  type: 'action',
  unsanitizedApiName: 'file-saiban-jiken',
  osdkMetadata: $osdkMetadata,
};
