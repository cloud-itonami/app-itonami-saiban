import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace verifyRegistryIntegrity {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    byteCount: {
      displayName: 'ByteCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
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
    isIntegrityPass: {
      displayName: 'IsIntegrityPass';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    sourceDigest: {
      displayName: 'SourceDigest';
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
    verificationTimestamp: {
      displayName: 'VerificationTimestamp';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    verifiedDigest: {
      displayName: 'VerifiedDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Performs a byte-level integrity verification of registry artifacts against their authoritative source digest.
   */
  export interface Params {
    readonly byteCount: ActionParam.PrimitiveType<'integer'>;

    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isIntegrityPass?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly sourceDigest: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly verificationTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly verifiedDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Performs a byte-level integrity verification of registry artifacts against their authoritative source digest.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: verifyRegistryIntegrity.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<verifyRegistryIntegrity.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Performs a byte-level integrity verification of registry artifacts against their authoritative source digest.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"integer">} byteCount
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isIntegrityPass]
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"string">} sourceDigest
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"timestamp">} [verificationTimestamp]
 * @param {ActionParam.PrimitiveType<"string">} verifiedDigest
 */
export interface verifyRegistryIntegrity extends ActionDefinition<verifyRegistryIntegrity.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'verifyRegistryIntegrity';
    description: 'Performs a byte-level integrity verification of registry artifacts against their authoritative source digest.';
    displayName: 'Verify Registry Integrity';
    modifiedEntities: {
      RegistryIntegrityRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: verifyRegistryIntegrity.ParamsDefinition;
    rid: 'ri.action.verify-registry-integrity';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'verify-registry-integrity';

    signatures: verifyRegistryIntegrity.Signatures;
  };
  apiName: 'verifyRegistryIntegrity';
  type: 'action';
  unsanitizedApiName: 'verify-registry-integrity';
  osdkMetadata: typeof $osdkMetadata;
}

export const verifyRegistryIntegrity: verifyRegistryIntegrity = {
  apiName: 'verifyRegistryIntegrity',
  type: 'action',
  unsanitizedApiName: 'verify-registry-integrity',
  osdkMetadata: $osdkMetadata,
};
