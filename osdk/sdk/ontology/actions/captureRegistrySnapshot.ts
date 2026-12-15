import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace captureRegistrySnapshot {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    capturedAt: {
      displayName: 'CapturedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    checksumHash: {
      displayName: 'ChecksumHash';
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
    snapshotVersion: {
      displayName: 'SnapshotVersion';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    totalCourtCount: {
      displayName: 'TotalCourtCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    totalJudgeCount: {
      displayName: 'TotalJudgeCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
   * Generates an immutable point-in-time snapshot of the current court and judge registry state with integrity checksum.
   */
  export interface Params {
    readonly capturedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly checksumHash?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly snapshotVersion: ActionParam.PrimitiveType<'string'>;

    readonly totalCourtCount: ActionParam.PrimitiveType<'integer'>;

    readonly totalJudgeCount: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Generates an immutable point-in-time snapshot of the current court and judge registry state with integrity checksum.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: captureRegistrySnapshot.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<captureRegistrySnapshot.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Generates an immutable point-in-time snapshot of the current court and judge registry state with integrity checksum.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} [capturedAt]
 * @param {ActionParam.PrimitiveType<"string">} [checksumHash]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} snapshotVersion
 * @param {ActionParam.PrimitiveType<"integer">} totalCourtCount
 * @param {ActionParam.PrimitiveType<"integer">} totalJudgeCount
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface captureRegistrySnapshot extends ActionDefinition<captureRegistrySnapshot.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'captureRegistrySnapshot';
    description: 'Generates an immutable point-in-time snapshot of the current court and judge registry state with integrity checksum.';
    displayName: 'Capture Registry Snapshot';
    modifiedEntities: {
      SaibanRegistrySnapshot: {
        created: true;
        modified: false;
      };
    };
    parameters: captureRegistrySnapshot.ParamsDefinition;
    rid: 'ri.action.capture-registry-snapshot';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'capture-registry-snapshot';

    signatures: captureRegistrySnapshot.Signatures;
  };
  apiName: 'captureRegistrySnapshot';
  type: 'action';
  unsanitizedApiName: 'capture-registry-snapshot';
  osdkMetadata: typeof $osdkMetadata;
}

export const captureRegistrySnapshot: captureRegistrySnapshot = {
  apiName: 'captureRegistrySnapshot',
  type: 'action',
  unsanitizedApiName: 'capture-registry-snapshot',
  osdkMetadata: $osdkMetadata,
};
